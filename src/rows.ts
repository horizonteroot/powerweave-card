import type { Model } from './model';
import { StableSorter } from './sorter';
import type { Cfg } from './types';

export interface Row {
  id: string;
  kind: 'c' | 'g' | 'o' | 'u';
  /** Consumer index, or -1 for aggregated rows. */
  ci: number;
  /** Group index, or -1. */
  gi: number;
  /** Consumers summed into this row (groups and "Others"). */
  members: number[] | null;
  /** Indented row that belongs to the open header above it. */
  child: boolean;
  /** Open header of a group or of "Others": shows the total, draws no flow. */
  head: boolean;
}

const nz = (value: number): number => (value > 0 ? value : 0);

/** Power shown by a row. */
export function rowPower(row: Row, model: Model): number {
  if (row.ci >= 0) return model.cons[row.ci];
  if (row.kind === 'u') return model.untracked;
  let sum = 0;
  for (const i of row.members!) sum += nz(model.cons[i]);
  return sum;
}

/** Text key that changes whenever the set or order of rows changes. */
export function rowsKey(rows: Row[]): string {
  let key = '';
  for (const row of rows)
    key += row.id + (row.head ? '^' : '') + (row.kind === 'o' ? row.members!.length : '') + ',';
  return key;
}

/** Turns consumers into the visible rows: sorting, groups, "Others" and "Untracked". */
export class RowBuilder {
  private top: StableSorter;
  private subs = new Map<number, StableSorter>();
  private shown = new Set<number>();
  private untracked = false;

  constructor(private cfg: Cfg) {
    this.top = this.sorter();
  }

  private sorter(): StableSorter {
    return new StableSorter(this.cfg.sort_hysteresis / 100, this.cfg.sort_hold * 1000);
  }

  private sorted(sorter: StableSorter, ids: string[], power: (id: string) => number, now: number) {
    if (!this.cfg.sort_by_power) return ids;
    sorter.update(ids, power, now);
    return sorter.order;
  }

  /**
   * `limit` > 0 builds the short list of the compact layouts: at most that many rows,
   * groups always folded and "Others" never opened in place.
   */
  build(model: Model, open: Record<string, boolean | undefined>, now: number, limit = 0): Row[] {
    const cfg = this.cfg;
    const cons = model.cons;
    const members: number[][] = cfg.groups.map(() => []);
    const ids: string[] = [];
    cfg.groupOf.forEach((g, i) => {
      if (g < 0) ids.push('c' + i);
      else members[g].push(i);
    });
    members.forEach((list, g) => {
      if (list.length) ids.push('g' + g);
    });
    const index = (id: string) => Number(id.slice(1));
    const single = (id: string) => nz(cons[index(id)]);
    const sum = (list: number[]) => list.reduce((total, i) => total + nz(cons[i]), 0);
    const power = (id: string) => (id[0] === 'g' ? sum(members[index(id)]) : single(id));
    const consumer = (i: number, child: boolean): Row => ({
      id: 'c' + i,
      kind: 'c',
      ci: i,
      gi: cfg.groupOf[i],
      members: null,
      child,
      head: false,
    });

    const max = limit || cfg.max_visible;
    const rows: Row[] = [];
    const others: number[] = [];
    const shown = new Set<number>();
    let count = 0;
    for (const id of this.sorted(this.top, ids, power, now)) {
      const i = index(id);
      if (id[0] === 'g') {
        if (limit && count >= max) {
          others.push(...members[i]);
          continue;
        }
        const isOpen = !limit && (open[id] ?? !cfg.groups[i].collapsed);
        rows.push({
          id,
          kind: 'g',
          ci: -1,
          gi: i,
          members: members[i],
          child: false,
          head: isOpen,
        });
        count++;
        if (isOpen) {
          let sorter = this.subs.get(i);
          if (!sorter) this.subs.set(i, (sorter = this.sorter()));
          const inner = members[i].map((m) => 'c' + m);
          for (const child of this.sorted(sorter, inner, single, now))
            rows.push(consumer(index(child), true));
        }
        continue;
      }
      const floor = cfg.min_power * (this.shown.has(i) ? 0.85 : 1);
      if (count < max && nz(cons[i]) >= floor) {
        rows.push(consumer(i, false));
        shown.add(i);
        count++;
      } else {
        others.push(i);
      }
    }
    this.shown = shown;

    if (others.length === 1) {
      rows.push(consumer(others[0], false));
    } else if (others.length) {
      const isOpen = !limit && !!open.o;
      rows.push({
        id: 'o',
        kind: 'o',
        ci: -1,
        gi: -1,
        members: others,
        child: false,
        head: isOpen,
      });
      if (isOpen) for (const i of others) rows.push(consumer(i, true));
    }

    const threshold = cfg.untracked_min_power * (this.untracked ? 0.5 : 1);
    this.untracked = cfg.show_untracked && model.untracked >= threshold && model.untracked > 0;
    if (this.untracked)
      rows.push({ id: 'u', kind: 'u', ci: -1, gi: -1, members: null, child: false, head: false });
    return rows;
  }
}
