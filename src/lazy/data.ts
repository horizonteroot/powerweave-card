import type { Hass } from '../types';
import type { Day } from './api';
import { report } from './energy';

export { readEnergy, totals } from './energy';

const SLOT = 300000;
const SLOTS = 288;
const DB = 'powerweave';
const STORE = 'days';
/** Size limit of the cache: days kept in IndexedDB and entities per day. */
const KEEP_DAYS = 3;
const MAX_IDS = 200;

interface Cached {
  key: string;
  n: number;
  ids: string[];
  data: Float32Array[];
}

interface StatRow {
  start: number | string;
  mean?: number | null;
}

const memory = new Map<string, Day>();

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'key' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function done<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/** IndexedDB can hang in some embedded browsers: never wait for it more than this. */
const patient = <T>(work: Promise<T>): Promise<T | undefined> =>
  Promise.race([work, new Promise<undefined>((resolve) => setTimeout(resolve, 1500))]);

async function read(key: string): Promise<Cached | undefined> {
  try {
    const db = await open();
    try {
      return await done<Cached | undefined>(db.transaction(STORE).objectStore(STORE).get(key));
    } finally {
      db.close();
    }
  } catch {
    return undefined;
  }
}

async function write(entry: Cached): Promise<void> {
  try {
    const db = await open();
    try {
      const store = db.transaction(STORE, 'readwrite').objectStore(STORE);
      store.put(entry);
      // Keys end in the day's timestamp: keep only the newest days.
      const keys = (await done(store.getAllKeys())) as string[];
      const stamp = (key: string) => Number(key.slice(key.lastIndexOf(':') + 1));
      const days = [...new Set(keys.map(stamp))].sort((a, b) => b - a).slice(0, KEEP_DAYS);
      for (const key of keys) if (!days.includes(stamp(key))) store.delete(key);
    } finally {
      db.close();
    }
  } catch {
    // The cache is optional.
  }
}

/** Places 5-minute statistic rows into the slots of a day. */
export function resample(rows: StatRow[], start: number, into: Float32Array): void {
  for (const row of rows) {
    const time = typeof row.start === 'number' ? row.start : Date.parse(row.start);
    const slot = Math.round((time - start) / SLOT);
    if (slot >= 0 && slot < into.length && row.mean != null) into[slot] = row.mean;
  }
}

/**
 * Loads today's 5-minute mean power of every entity with a single statistics call.
 * Slots already cached (in memory or IndexedDB) are not requested again.
 */
export async function loadDay(
  hass: Hass,
  all: string[],
  key: string,
  now: number,
  debug = false,
): Promise<Day> {
  const ids = all.slice(0, MAX_IDS);
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  const start = midnight.getTime();
  const cacheKey = `${key}:${start}`;
  let day = memory.get(cacheKey);
  if (!day) {
    const cached = await patient(read(cacheKey));
    if (cached && cached.ids.join() === ids.join())
      day = { start, n: cached.n, ids, data: cached.data, none: [] };
  }
  if (!day || day.ids.join() !== ids.join())
    day = { start, n: 0, ids, data: ids.map(() => new Float32Array(SLOTS).fill(NaN)), none: [] };

  const from = Math.max(0, day.n - 1);
  const stats = await hass.callWS!<Record<string, StatRow[]>>({
    type: 'recorder/statistics_during_period',
    start_time: new Date(start + from * SLOT).toISOString(),
    end_time: new Date(now).toISOString(),
    statistic_ids: ids,
    period: '5minute',
    types: ['mean'],
    units: { power: 'W' },
  });
  ids.forEach((id, k) => resample(stats[id] ?? [], start, day.data[k]));
  day.n = Math.min(SLOTS, Math.floor((now - start) / SLOT) + 1);
  // An entity without state_class has no statistics at all. One that has it may
  // simply not have its first statistic yet in the first minutes of the day.
  const early = now - start < 3 * SLOT;
  day.none = ids.filter(
    (id, k) =>
      !day.data[k].subarray(0, day.n).some((value) => value === value) &&
      !(early && hass.states[id]?.attributes?.state_class),
  );
  report(debug, day.none);

  if (memory.size > KEEP_DAYS) memory.clear();
  memory.set(cacheKey, day);
  void write({ key: cacheKey, n: day.n, ids, data: day.data });
  return day;
}
