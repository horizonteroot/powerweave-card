import { LitElement, css, html, nothing, svg, type TemplateResult } from 'lit';
import { runAction } from './actions';
import { DEFAULTS, normalize } from './config';
import type { Base, Day, FocusApi, Overlay, TimeApi, TimeMachine, Totals } from './lazy/api';
import { layout, type Box, type Layout } from './layout';
import { localize } from './localize';
import { LONG_FRAME, nextLevel, SLICES, sustained, THIN, WARMUP, WINDOW, type Level } from './auto';
import { pickLayout, type Mode } from './mode';
import { keyframes, trail } from './trail';
import { compute, type Model } from './model';
import { costRate, dayKey, price, step, type Money } from './money';
import { RowBuilder, rowPower, rowsKey, type Row } from './rows';
import { sunAt } from './sky';
import { SPARK, sparkClip } from './spark';
import { styles } from './styles';
import type { CardConfig, Cfg, Hass, HassEntity, NodeConfig, SourceConfig } from './types';
import { formatPower, formatState, separator, watts } from './units';
import { VERSION } from './version';

const SOURCE_COLOR: Record<string, string> = {
  solar: 'var(--energy-solar-color,#ff9800)',
  grid: 'var(--energy-grid-consumption-color,#488fc2)',
  battery: 'var(--energy-battery-out-color,#4db6ac)',
  generator: 'var(--energy-gas-color,#8e021b)',
};
const SOLAR_EXTRA = ['#ffc94d', '#ff7043', '#ffe082'];
const SOURCE_ICON: Record<string, string> = {
  solar: 'mdi:solar-power-variant',
  grid: 'mdi:transmission-tower',
  battery: 'mdi:battery',
  generator: 'mdi:engine',
};
const PALETTE = [
  '#4f8cff',
  '#f2a33a',
  '#3fbf8f',
  '#e5687a',
  '#9b7bea',
  '#3bb7c9',
  '#d98b4f',
  '#7fb84a',
  '#d06fc0',
  '#8a94a6',
];
const MUTED = 'var(--disabled-text-color,#9e9e9e)';
const SLOT = 300000;
const LEVELS = 12;
/** Pixel offsets used by the ambient display against screen burn-in. */
const SHIFT = [
  [0, 0],
  [1, 0],
  [1, 1],
  [2, 1],
  [2, 2],
  [1, 2],
  [0, 1],
];
const cap = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

const nz = (value: number): number => (value > 0 ? value : 0);
/** History is optional: a failure is reported once in the console and the card carries on. */
const noHistory = (err: unknown): void => console.warn('PowerWeave: history is not available', err);

function load<T>(key: string): T | undefined {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : undefined;
  } catch {
    return undefined;
  }
}

function store(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be disabled or full; the card works without it.
  }
}

/** A node on screen together with the last values written to the DOM. */
interface Item {
  id: string;
  /** 0 source, 1 home, 2 consumer row. */
  kind: number;
  /** Source index or row index. */
  i: number;
  name: string;
  el: HTMLElement;
  v: Element;
  /** Second line: state of charge, forecast, "% solar", secondary entity. */
  s: Element | null;
  f: SVGElement | null;
  /** Particles of the flow. */
  p: HTMLElement[];
  /** Whether the row draws a sparkline. */
  sp: boolean;
  /** The second line is written to an attribute of `s` instead of its text. */
  sa: boolean;
  /** Control button. */
  c: Element | null;
  cur: number;
  from: number;
  to: number;
  na: boolean;
  fresh: boolean;
  txt: string;
  aria: string;
  w: number;
  lv: number;
  bits: number;
  sub: string | null;
  cref: HassEntity | null | undefined;
}

type Metric = 'solar' | 'grid' | 'home' | 'self_consumption' | 'battery';

export class PowerWeaveCard extends LitElement {
  static styles = styles;

  private _cfg?: Cfg;
  private _raw?: CardConfig;
  private _hass?: Hass;
  private _last: (HassEntity | undefined)[] = [];
  private _lang?: string;
  private _sep = '.';
  /** Where the dashboard placed the card: "grid" (sections), "panel" or "masonry". */
  private _place?: string;
  private _hostW = 0;
  private _hostH = 0;
  private _w = 0;
  private _mode?: Mode;
  private _vert = false;
  private _side = false;
  /** Performance level in effect; `_lite` is the same as level "lite". */
  private _level: Level = 'full';
  private _lite = false;
  private _L?: Layout;
  /** Particle keyframes of the layout on screen, and the layout they were made for. */
  private _kf = '';
  private _kfL?: Layout;
  private _rows: Row[] = [];
  private _key = '';
  private _builder?: RowBuilder;
  private _open: Record<string, boolean | undefined> = {};
  private _m?: Model;
  private _items: Item[] = [];
  private _ref = 1;
  /** Elements and last values of the mini and tile layouts. */
  private _sx: HTMLElement[] = [];
  private _sxv: string[] = [];

  private _dirty = false;
  private _timer = 0;
  private _raf = 0;
  private _t0 = 0;
  private _lastApply = 0;
  private _active = false;
  private _visible = true;
  private _ro?: ResizeObserver;
  private _io?: IntersectionObserver;
  /** "auto" performance: still measuring, may try full once, timer, frame, window. */
  private _watching = false;
  private _rise = false;
  private _wt = 0;
  private _wr = 0;
  private _w0 = 0;
  private _wl = 0;
  private _ws: number[] = [];

  private _card: HTMLElement | null = null;
  private _stage: Element | null = null;
  private _stops: Element[][] = [];
  private _ring: SVGElement[] = [];
  private _mixKey = '';
  private _stEl: Element | null = null;
  private _bdEl: Element | null = null;
  private _status = '';
  private _badge = '';
  private _chips: { el: Element; ref: HassEntity | null | undefined }[] = [];
  private _costEl: Element | null = null;
  private _savedEl: Element | null = null;
  private _moneyTxt = '';
  private _skyEl: Element | null = null;
  private _minT = 0;
  private _hl: string | null = null;
  private _hold = 0;
  private _held = false;
  private _downX = 0;
  private _downY = 0;
  private _shift = 0;
  private _shiftT = 0;
  private _sunUp?: boolean;

  private _sp: Float32Array[] = [];
  private _acc: number[] = [];
  private _accN = 0;
  private _min = 0;
  private _sparkDirty = false;
  private _spFilled = false;

  private _money?: Money;
  private _moneyKey = '';
  private _moneyT = 0;
  private _moneyFix = false;
  private _cur?: Intl.NumberFormat;
  private _tf?: Intl.DateTimeFormat;

  private _day?: Day;
  private _dayMap = new Map<string, Float32Array>();
  private _dayP?: Promise<Day>;
  private _dayT = 0;
  private _scrubAt = -1;
  private _tm?: TimeMachine;
  private _tmOpen = false;
  private _today = false;
  private _tot?: Totals;
  private _totT = 0;
  private _dv: Element[] = [];
  private _dlg?: { update(hass: Hass): void; close(): void };
  private _focus?: Overlay;

  static async getConfigElement(): Promise<HTMLElement> {
    const editor = await import('./lazy/editor');
    editor.define({ LitElement, html, css, nothing }, DEFAULTS);
    return document.createElement('powerweave-card-editor');
  }

  static getStubConfig(hass: Hass): CardConfig {
    const power = Object.keys(hass.states).filter(
      (id) => id.startsWith('sensor.') && hass.states[id]!.attributes.device_class === 'power',
    );
    const solar = power.find((id) => SOLAR_ID.test(id));
    const grid = power.find((id) => GRID_ID.test(id));
    const sources: SourceConfig[] = [];
    if (solar) sources.push({ type: 'solar', entity: solar });
    if (grid) sources.push({ type: 'grid', entity: grid });
    return {
      type: 'custom:powerweave-card',
      title: 'Power',
      sources,
      consumers: power
        .filter((id) => id !== solar && id !== grid)
        .slice(0, 5)
        .map((entity) => ({ entity })),
    };
  }

  setConfig(raw: CardConfig): void {
    const cfg = normalize(raw);
    this._closeTime();
    this._focus?.close();
    this._cfg = cfg;
    this._raw = raw;
    this._last = [];
    this._builder = new RowBuilder(cfg);
    this._open = load('powerweave-open-' + cfg.key) ?? {};
    this._moneyKey = 'powerweave-money-' + cfg.key;
    this._money = cfg.price_entity
      ? (load<Money>(this._moneyKey) ?? { day: '', saved: 0, t: 0 })
      : undefined;
    this._moneyFix = false;
    this._sp = cfg.consumers.map(() => new Float32Array(SPARK).fill(NaN));
    this._acc = cfg.consumers.map(() => 0);
    this._accN = this._min = 0;
    this._spFilled = false;
    this._day = undefined;
    this._dayP = undefined;
    this._tot = undefined;
    this._mode = undefined;
    this._key = '';
    this._L = undefined;
    this._initLevel();
    this._dirty = true;
    this.requestUpdate();
    if (this._hass) {
      this._sync(this._hass);
      this._apply();
    }
  }

  set hass(hass: Hass) {
    this._hass = hass;
    this._dlg?.update(hass);
    if (this._cfg && this._sync(hass)) {
      this._dirty = true;
      this._schedule();
    }
  }

  get hass(): Hass | undefined {
    return this._hass;
  }

  /** Set by Home Assistant: "grid" in sections views, "panel" in panel views. */
  set layout(place: string | undefined) {
    if (place === this._place) return;
    this._place = place;
    this._L = undefined;
    this._apply();
  }

  get layout(): string | undefined {
    return this._place;
  }

  getCardSize(): number {
    const layout = this._cfg?.layout;
    if (layout === 'tile') return 2;
    if (layout === 'mini') return 3;
    return this._L ? Math.ceil((this._L.h + 70) / 50) : 7;
  }

  getGridOptions(): Record<string, number | string> {
    switch (this._cfg?.layout) {
      case 'wide':
        return { columns: 'full', min_columns: 12, min_rows: 6 };
      case 'mini':
        return { columns: 12, rows: 3, min_columns: 6, min_rows: 2 };
      case 'tile':
        return { columns: 4, rows: 2, min_columns: 3, min_rows: 1 };
      default:
        return { columns: 12, rows: 6, min_columns: 6, min_rows: 3 };
    }
  }

  /** Compares only the entities the card uses, by state object reference. */
  private _sync(hass: Hass): boolean {
    const ids = this._cfg!.entities;
    const last = this._last;
    const states = hass.states;
    let changed = false;
    for (let i = 0; i < ids.length; i++) {
      const state = states[ids[i]];
      if (state !== last[i]) {
        last[i] = state;
        changed = true;
      }
    }
    const lang = hass.locale?.language ?? hass.language;
    const sep = separator(hass);
    if (lang !== this._lang || sep !== this._sep) {
      this._lang = lang;
      this._sep = sep;
      this._cur = undefined;
      this._tf = undefined;
      this._key = '';
      changed = true;
    }
    return changed;
  }

  /**
   * Sets the starting performance level. "auto" goes straight to lite only when the
   * user asked for less motion or less data. The cores and memory the browser reports
   * are often low or missing on phones and web views, so they are only a hint: the
   * card starts in reduced and tries full if the first measured window is smooth.
   */
  private _initLevel(): void {
    const mode = this._cfg!.performance_mode;
    this._stopWatch();
    this._watching = this._rise = false;
    if (mode !== 'auto') return this._setLevel(mode, 'set in the configuration');
    const nav = navigator as any;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
      return this._setLevel('lite', 'the device asks for reduced motion');
    if (nav.connection?.saveData) return this._setLevel('lite', 'data saving is on');
    this._rise = nav.hardwareConcurrency <= 4 || nav.deviceMemory <= 2;
    this._watching = true;
    this._setLevel(
      this._rise ? 'reduced' : 'full',
      (this._rise ? 'few cores or little memory reported; ' : '') + 'measuring frames',
    );
    if (this._cfg!.debug) console.info('PowerWeave: ' + navigator.userAgent);
    this._watch();
  }

  private _setLevel(level: Level, why: string): void {
    this._level = level;
    this._lite = level === 'lite';
    this._card?.toggleAttribute('lite', this._lite);
    this._card?.toggleAttribute('reduced', level === 'reduced');
    // Thin flows lose or regain their particles.
    if (this._items.length && !this._raf) this._paint(1);
    const mode = this._cfg!.performance_mode;
    const detail = { level, mode, why };
    // The editor shows the level in effect on this device.
    (window as any).powerweaveLevel = detail;
    window.dispatchEvent(new CustomEvent('powerweave-level', { detail }));
    if (this._cfg!.debug)
      console.info(`PowerWeave: performance level "${level}" (performance_mode: ${mode}; ${why})`);
  }

  /** "auto": after the start-up, counts long frames for one window. */
  private _watch(): void {
    if (!this._watching || !this._active || this._wt || this._wr) return;
    this._wt = window.setTimeout(() => {
      this._wt = 0;
      this._begin();
    }, WARMUP);
  }

  private _begin(): void {
    this._ws = new Array(SLICES).fill(0);
    this._w0 = 0;
    this._wr = requestAnimationFrame(this._tick);
  }

  private _tick = (now: number): void => {
    if (!this._w0) this._w0 = this._wl = now;
    const elapsed = now - this._w0;
    if (now - this._wl > LONG_FRAME)
      this._ws[Math.min(SLICES - 1, Math.floor((elapsed / WINDOW) * SLICES))]++;
    this._wl = now;
    if (elapsed < WINDOW) {
      this._wr = requestAnimationFrame(this._tick);
      return;
    }
    this._wr = 0;
    const stutter = sustained(this._ws);
    const [level, more] = nextLevel(this._level, stutter, this._rise);
    const why = `long frames per ${WINDOW / SLICES / 1000} s: ${this._ws.join(', ')}; ${
      stutter ? 'sustained stutter' : 'smooth'
    }${more ? '; measuring again' : ''}`;
    this._rise = false;
    this._watching = more;
    this._setLevel(level, why);
    this._watch();
  };

  private _stopWatch(): void {
    clearTimeout(this._wt);
    if (this._wr) cancelAnimationFrame(this._wr);
    this._wt = this._wr = 0;
  }

  connectedCallback(): void {
    super.connectedCallback();
    // Resizes are handled on the next frame, outside the observer's own delivery loop.
    this._ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      requestAnimationFrame(() => this._setSize(Math.round(width), Math.round(height)));
    });
    this._ro.observe(this);
    if (typeof IntersectionObserver !== 'undefined') {
      this._io = new IntersectionObserver((entries) => {
        this._visible = entries[entries.length - 1].isIntersecting;
        this._setActive();
      });
      this._io.observe(this);
    }
    document.addEventListener('visibilitychange', this._setActive);
    this._setActive();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._ro?.disconnect();
    this._io?.disconnect();
    this._ro = this._io = undefined;
    document.removeEventListener('visibilitychange', this._setActive);
    clearTimeout(this._hold);
    this._closeTime();
    this._focus?.close();
    this._dlg?.close();
    this._setActive();
    if (this._money) store(this._moneyKey, this._money);
  }

  /** Size of the card in px. Triggers a new layout when the width or the mode changes. */
  private _setSize(width: number, height: number): void {
    if (width <= 0 || (width === this._hostW && height === this._hostH)) return;
    const resized = width !== this._hostW || this._place === 'grid';
    this._hostW = width;
    this._hostH = height;
    if (resized) this._L = undefined;
    this._apply();
  }

  /** Stops every timer and animation while the card is hidden or detached. */
  private _setActive = (): void => {
    const active = this.isConnected && this._visible && !document.hidden;
    if (active === this._active) return;
    this._active = active;
    this._stage?.toggleAttribute('paused', !active);
    if (active) {
      if (this._dirty) this._schedule();
      this._wantSparks();
      this._watch();
      return;
    }
    this._stopWatch();
    clearTimeout(this._timer);
    this._timer = 0;
    this._tm?.pause();
    if (this._raf) {
      cancelAnimationFrame(this._raf);
      this._raf = 0;
      this._paint(1);
    }
  };

  private _schedule(): void {
    if (!this._active || this._timer || this._scrubAt >= 0) return;
    const wait = this._cfg!.update_interval - (Date.now() - this._lastApply);
    if (wait <= 0) this._apply();
    else
      this._timer = window.setTimeout(() => {
        this._timer = 0;
        this._apply();
      }, wait);
  }

  private _val = (id: string | undefined): number => (id ? watts(this._hass!.states[id]) : NaN);

  private _valAt = (id: string | undefined): number => {
    const data = id ? this._dayMap.get(id) : undefined;
    return data ? data[this._scrubAt] : NaN;
  };

  /** An effect that is on by default only in the wide layout. */
  private _fx(name: 'sky' | 'sparklines' | 'time_machine'): boolean {
    const cfg = this._cfg!;
    if (this._mode !== 'wide' && this._mode !== 'compact') return false;
    return cfg[name] && (!cfg.auto[name] || this._mode === 'wide');
  }

  /** Recomputes the model and updates the screen; lays out again only when needed. */
  private _apply(): void {
    const cfg = this._cfg;
    if (!cfg || !this._hass || this._hostW <= 0) return;
    const now = Date.now();
    const live = this._scrubAt < 0;
    const fixed = this._place === 'grid' ? this._hostH : 0;
    this._dirty = false;
    this._lastApply = now;
    const mode = pickLayout(cfg.layout, this._hostW, fixed, this._mode);
    if (mode !== this._mode) {
      this._mode = mode;
      this._key = '';
      if (mode !== 'wide' && mode !== 'compact') this._closeTime();
    }
    const model = (this._m = compute(cfg, live ? this._val : this._valAt));
    if (live) this._account(model, now);

    if (mode === 'mini' || mode === 'tile') {
      let key: string = mode;
      if (mode === 'mini') {
        this._rows = this._builder!.build(model, {}, now, 3).filter((row) => row.kind < 'h');
        key += rowsKey(this._rows);
      }
      if (key !== this._key) {
        this._key = key;
        this._L = undefined;
        this.requestUpdate();
      } else this._paintSimple(model);
      return;
    }

    const compact = mode === 'compact';
    const vertical =
      compact &&
      (cfg.orientation === 'vertical' ||
        (cfg.orientation === 'auto' && !fixed && this._hostW < cfg.compact_width));
    // Height left for the drawing when the dashboard fixes the size of the card.
    const avail = compact && fixed && !vertical ? fixed - 22 - (this._header() ? 46 : 0) : 0;
    if (live) {
      const limit = compact ? Math.min(5, Math.max(1, avail ? Math.floor(avail / 36) - 2 : 5)) : 0;
      const rows = this._builder!.build(model, this._open, now, limit);
      const key = mode + (vertical ? 'v' : '') + rowsKey(rows);
      if (key !== this._key) {
        this._key = key;
        this._rows = rows;
        this._L = undefined;
      }
    }
    if (!this._L) {
      this._vert = vertical;
      this._side = mode === 'wide' && this._place === 'panel' && this._hostW >= 900;
      this._w = this._hostW - 24 - (this._side ? 220 : 0);
      this._L = layout(this._w, cfg.sources.length, this._rows, {
        vertical,
        small: compact,
        avail,
      });
      this.requestUpdate();
      return;
    }
    this._target(model, live && cfg.smoothing > 0 && this._active && !this._lite);
  }

  /** Per-minute sparkline buckets and the running savings total. */
  private _account(model: Model, now: number): void {
    const cfg = this._cfg!;
    if (cfg.sparklines) {
      const minute = Math.floor(now / 60000);
      if (this._min && minute !== this._min) {
        const gap = Math.min(SPARK, minute - this._min);
        this._sp.forEach((buffer, i) => {
          buffer.copyWithin(0, gap);
          buffer.fill(NaN, SPARK - gap);
          if (this._accN) buffer[SPARK - gap] = this._acc[i] / this._accN;
          this._acc[i] = 0;
        });
        this._accN = 0;
        this._sparkDirty = true;
      }
      this._min = minute;
      for (let i = 0; i < model.cons.length; i++) this._acc[i] += nz(model.cons[i]);
      this._accN++;
    }
    const money = this._money;
    if (money) {
      const buy = price(this._hass!.states[cfg.price_entity!]);
      if (
        !step(money, now, model.home * model.self, buy) &&
        !this._moneyFix &&
        this._hass!.callWS
      ) {
        this._moneyFix = true;
        this._loadDay().then((day) => {
          if (dayKey(day.start) !== dayKey(Date.now())) return;
          money.saved = this._totals(day).saved;
          this._moneyTxt = '';
        }, noHistory);
      }
      if (now - this._moneyT > 60000) {
        this._moneyT = now;
        store(this._moneyKey, money);
      }
    }
  }

  /** Energy and money of a day, integrated from its 5-minute power history. */
  private _totals(day: Day): Base {
    const cfg = this._cfg!;
    const states = this._hass!.states;
    const buys = this._dayMap.get(cfg.price_entity ?? '');
    const sells = this._dayMap.get(cfg.export_price_entity ?? '');
    const buyNow = price(states[cfg.price_entity ?? '']) || 0;
    const sellNow = price(states[cfg.export_price_entity ?? '']) || 0;
    const keep = this._scrubAt;
    const total: Base = {
      pos: cfg.sources.map(() => 0),
      neg: cfg.sources.map(() => 0),
      home: 0,
      buy: 0,
      sell: 0,
      saved: 0,
    };
    const hours = SLOT / 3600000 / 1000;
    for (let i = 0; i < day.n; i++) {
      this._scrubAt = i;
      const model = compute(cfg, this._valAt);
      const buy = buys && buys[i] === buys[i] ? buys[i] : buyNow;
      const sell = sells && sells[i] === sells[i] ? sells[i] : sellNow;
      const self = model.home * model.self;
      model.src.forEach((power, k) => {
        total.pos[k] += nz(power) * hours;
        total.neg[k] += nz(-power) * hours;
      });
      total.home += model.home * hours;
      total.buy += model.imp * buy * hours;
      total.sell += model.exp * sell * hours;
      total.saved += self * buy * hours;
    }
    this._scrubAt = keep;
    return total;
  }

  /** Totals of the day: energy counters where there are any, integrated power elsewhere. */
  private async _dayTotals(): Promise<Totals> {
    const day = await this._loadDay();
    const data = await import('./lazy/data');
    return data.totals(this._hass!, this._cfg!, day, this._totals(day), Date.now());
  }

  private _loadDay(): Promise<Day> {
    const cfg = this._cfg!;
    const hass = this._hass!;
    if (!this._dayP) {
      const ids = cfg.history.slice();
      for (const id of [cfg.price_entity, cfg.export_price_entity]) if (id) ids.push(id);
      this._dayT = Date.now();
      this._dayP = import('./lazy/data')
        .then((data) => data.loadDay(hass, ids, cfg.key, Date.now(), cfg.debug))
        .then((day) => {
          this._day = day;
          this._dayMap = new Map(day.ids.map((id, k) => [id, day.data[k]]));
          return day;
        });
      this._dayP.catch(() => (this._dayP = undefined));
    }
    return this._dayP;
  }

  /** Sparklines ask for their history only once the card is visible, in the wide layout. */
  private _wantSparks(): void {
    if (
      this._spFilled ||
      !this._active ||
      this._mode !== 'wide' ||
      !this._fx('sparklines') ||
      !this._hass?.callWS
    )
      return;
    this._spFilled = true;
    this._loadDay().then((day) => this._fillSparks(day), noHistory);
  }

  /** Fills the empty sparkline minutes with the 5-minute history of the last hour. */
  private _fillSparks(day: Day): void {
    const cfg = this._cfg!;
    const first = Math.floor(Date.now() / 60000) - SPARK;
    cfg.consumers.forEach((consumer, i) => {
      const data = consumer.entity ? this._dayMap.get(consumer.entity) : undefined;
      if (!data) return;
      const buffer = this._sp[i];
      for (let j = 0; j < SPARK; j++) {
        const slot = Math.floor(((first + j) * 60000 - day.start) / SLOT);
        if (buffer[j] !== buffer[j] && slot >= 0 && slot < day.n)
          buffer[j] = Math.max(0, data[slot] * (consumer.invert ? -1 : 1));
      }
    });
    this._sparkDirty = true;
    if (this._m && this._L && this._scrubAt < 0) this._target(this._m, false);
  }

  /** Loads (or refreshes) the totals shown in the "Today" panel. */
  private _wantTotals(): void {
    if (!this._dv.length || !this._hass?.callWS || Date.now() - this._totT < SLOT) return;
    this._totT = Date.now();
    if (Date.now() - this._dayT > SLOT) this._dayP = undefined;
    this._dayTotals().then((total) => {
      this._tot = total;
      this._paintTotals();
    }, noHistory);
  }

  private _paintTotals(): void {
    const total = this._tot;
    if (!total || this._dv.length < 5) return;
    // A figure without data is a dash, never a zero.
    const energy = (value: number) => (value === value ? this._num(value, 1) + ' kWh' : '—');
    const share =
      total.home > 0 && total.self === total.self
        ? Math.round(Math.min(1, total.self / total.home) * 100) + ' % · '
        : '';
    const values = [total.solar, total.imp, total.exp, total.self, total.cost];
    [
      energy(total.solar),
      energy(total.imp),
      energy(total.exp),
      share + energy(total.self),
      total.cost === total.cost ? this._currency(total.cost) : '—',
    ].forEach((text, i) => (this._dv[i].textContent = text));
    this._dv[0].closest('.td')!.toggleAttribute('gap', values.some(isNaN));
  }

  private _num(value: number, decimals: number): string {
    const text = value.toFixed(decimals);
    return this._sep === '.' ? text : text.replace('.', this._sep);
  }

  private _fmt(value: number): string {
    return formatPower(value, this._cfg!, this._sep);
  }

  private _t(key: string, value?: string | number): string {
    return localize(this._lang, key, value);
  }

  /** "exporting 1.1 kW", "importing 400 W" or nothing when the grid is idle. */
  private _gridText(model: Model): string {
    const net = model.imp - model.exp;
    return Math.abs(net) >= 10 ? this._t(net > 0 ? 'importing' : 'exporting', this._fmt(net)) : '';
  }

  /** Sets the target value of every node and updates everything that is not animated. */
  private _target(model: Model, tween: boolean): void {
    const cfg = this._cfg!;
    const rows = this._rows;
    const states = this._hass!.states;
    const live = this._scrubAt < 0;
    const wide = this._mode === 'wide';
    const origin = wide && cfg.origin_tracking && model.supply > 0;
    const moments = live && cfg.moments && !this._lite;
    const val = live ? this._val : this._valAt;
    this._ref = Math.max(model.home, model.supply, 1);
    for (const it of this._items) {
      let power: number;
      let sub = '';
      let out = false;
      if (it.kind === 0) {
        const source = cfg.sources[it.i];
        power = model.src[it.i];
        if (source.soc_entity) sub = formatState(states[source.soc_entity], this._sep);
        else if (source.forecast_entity)
          sub = this._t('forecast', this._fmt(val(source.forecast_entity) || 0));
        // Grid outage: reported by an entity, or the grid power itself is gone.
        if (source.type === 'grid')
          out = states[source.outage_entity ?? '']?.state === 'on' || (live && power !== power);
      } else if (it.kind === 1) {
        power = model.home;
        if (model.supply > 0) sub = Math.round(model.self * 100) + ' %';
      } else {
        const row = rows[it.i];
        const consumer = row.ci >= 0 ? cfg.consumers[row.ci] : undefined;
        power = rowPower(row, model);
        if (origin && power >= 1) {
          let share = model.solarRest;
          if (consumer) {
            if (consumer.solar_first) share = model.solarFirst;
          } else if (row.members && model.solarFirst !== share) {
            share = 0;
            for (const i of row.members)
              share +=
                nz(model.cons[i]) *
                (cfg.consumers[i].solar_first ? model.solarFirst : model.solarRest);
            share /= power;
          }
          sub = this._t('pct_solar', Math.round(share * 100));
        }
        if (consumer) {
          const extra = formatState(states[consumer.secondary_entity ?? ''], this._sep);
          if (extra) sub += (sub ? ' · ' : '') + extra;
          if (it.c) {
            const state = states[consumer.control_entity!];
            if (state !== it.cref) {
              it.cref = state;
              it.c.toggleAttribute('on', state?.state === 'on');
            }
          }
          // Moment: a pulse the first time the consumer crosses its threshold.
          const threshold = consumer.threshold ?? cfg.pulse_threshold;
          if (moments && !it.fresh && it.to < threshold && power >= threshold) {
            it.el.removeAttribute('pulse');
            void it.el.offsetWidth;
            it.el.setAttribute('pulse', '');
          }
        }
      }
      if (it.s && sub !== it.sub) {
        it.sub = sub;
        if (it.sa) it.s.setAttribute('data-s', sub);
        else it.s.textContent = sub;
      }
      it.fresh = false;
      it.na = power !== power;
      it.to = it.na ? 0 : power;
      it.from = it.cur;
      if (out !== it.el.hasAttribute('out')) {
        it.el.toggleAttribute('out', out);
        it.f?.toggleAttribute('out', out);
        it.bits = -1;
      }
    }
    this._statics(model);
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    if (tween) {
      this._t0 = performance.now();
      this._raf = requestAnimationFrame(this._frame);
    } else {
      this._paint(1);
    }
    this._focus?.update();
  }

  private _frame = (time: number): void => {
    const k = Math.min(1, Math.max(0, (time - this._t0) / this._cfg!.smoothing));
    this._paint(k * (2 - k));
    this._raf = k < 1 && this._active ? requestAnimationFrame(this._frame) : 0;
  };

  /** Writes numbers and flow widths; `k` is the progress of the smoothing tween. */
  private _paint(k: number): void {
    const cfg = this._cfg!;
    const done = k >= 1;
    const small = this._mode === 'compact';
    const min = cfg.flow_min_width;
    const max = Math.min(cfg.flow_max_width, this._vert ? 6 : small ? 10 : 99);
    const scale = max / this._ref;
    for (const it of this._items) {
      const power = (it.cur = done ? it.to : it.from + (it.to - it.from) * k);
      const abs = Math.abs(power);
      const txt = it.na ? this._t('unavailable') : this._fmt(abs);
      if (txt !== it.txt) it.v.textContent = it.txt = txt;
      const flow = it.f;
      if (flow) {
        const w = abs < 1 ? 0 : Math.round(Math.min(max, Math.max(min, abs * scale)) * 2) / 2;
        if (w !== it.w) {
          it.w = w;
          flow.style.setProperty('--w', w + 'px');
        }
      }
      if (!done) continue;
      const off = abs < 1 || it.el.hasAttribute('out');
      // No particles on a flow whose figure reads zero ("0 W", "0.0 kW"), nor, in
      // reduced performance, on the flows that carry a small share.
      const thin = !/[1-9]/.test(txt) || (this._level === 'reduced' && abs < this._ref * THIN);
      const bits = (it.na ? 1 : 0) | (off ? 2 : 0) | (power < -1 ? 4 : 0) | (thin ? 8 : 0);
      if (bits !== it.bits) {
        it.bits = bits;
        it.el.toggleAttribute('na', it.na);
        if (flow) {
          flow.toggleAttribute('off', abs < 1);
          flow.toggleAttribute('rev', power < -1);
        }
        for (const dot of it.p) {
          dot.toggleAttribute('off', off || thin);
          dot.toggleAttribute('rev', power < -1);
        }
      }
      if (it.p.length && !off) {
        const lv = Math.round(Math.min(1, abs / cfg.particle_reference_power) * LEVELS);
        if (lv !== it.lv) {
          it.lv = lv;
          const slow = 1 / cfg.particle_duration_max;
          const fast = 1 / cfg.particle_duration_min;
          const duration = (1 / (slow + ((fast - slow) * lv) / LEVELS)).toFixed(2) + 's';
          for (const dot of it.p) dot.style.setProperty('--d', duration);
        }
      }
      if (txt !== it.aria) it.el.setAttribute('aria-label', it.name + ': ' + (it.aria = txt));
    }
  }

  /** Origin shares, ring, header, chips, sky and sparklines: only written on change. */
  private _statics(model: Model): void {
    const cfg = this._cfg!;
    const states = this._hass!.states;
    const mix = model.mix;
    let key = `${Math.round(model.solarRest * 100)},${Math.round(model.solarFirst * 100)};`;
    for (let k = 0; k < mix.rest.length; k++)
      key += `${Math.round(mix.rest[k] * 200)},${Math.round(mix.first[k] * 200)},${Math.round(mix.home[k] * 200)};`;
    if (key !== this._mixKey) {
      this._mixKey = key;
      const stage = this._stage as HTMLElement | null;
      stage?.style.setProperty('--sr', model.solarRest.toFixed(2));
      stage?.style.setProperty('--sf', model.solarFirst.toFixed(2));
      [mix.rest, mix.first].forEach((shares, g) => {
        const stops = this._stops[g];
        let acc = 0;
        if (stops)
          shares.forEach((share, k) => {
            stops[2 * k].setAttribute('offset', acc.toFixed(3));
            acc += share;
            stops[2 * k + 1].setAttribute('offset', acc.toFixed(3));
          });
      });
      let acc = 0;
      this._ring.forEach((circle, k) => {
        circle.style.strokeDasharray = (mix.home[k] * 100).toFixed(1) + ' 100';
        circle.style.strokeDashoffset = (-acc * 100).toFixed(1);
        acc += mix.home[k];
      });
    }

    if (this._stEl) {
      let text = model.supply > 0 ? this._t('self', Math.round(model.self * 100)) : '';
      const grid = this._gridText(model);
      if (grid) text += (text ? ' · ' : '') + grid;
      if (text !== this._status) this._stEl.textContent = this._status = text;
    }
    if (this._bdEl) {
      const outage = this._items.some((it) => it.el.hasAttribute('out'));
      let badge = '';
      if (outage) badge = this._t('outage');
      else if (!cfg.moments) badge = '';
      else if (model.supply > 0 && model.self >= 0.995 && model.imp < 10)
        badge = model.exp >= 10 ? this._t('grid_export') : this._t('all_solar');
      if (badge !== this._badge) {
        this._bdEl.textContent = this._badge = badge;
        this._bdEl.toggleAttribute('warn', outage);
      }
    }
    for (let i = 0; i < this._chips.length; i++) {
      const chip = this._chips[i];
      const state = states[cfg.chips[i].entity];
      if (state !== chip.ref) {
        chip.ref = state;
        chip.el.textContent = formatState(state, this._sep);
      }
    }
    if (this._money && this._costEl) {
      const rate = costRate(
        model.imp,
        model.exp,
        price(states[cfg.price_entity!]),
        price(states[cfg.export_price_entity!]),
      );
      const cost = this._t('per_hour', this._currency(rate));
      const saved = this._currency(this._money.saved);
      if (cost + saved !== this._moneyTxt) {
        this._moneyTxt = cost + saved;
        this._costEl.textContent = cost;
        if (this._savedEl) this._savedEl.textContent = saved;
      }
    }

    const now = Date.now();
    const scrub = this._scrubAt >= 0;
    if (scrub || now - this._minT >= 60000) {
      this._minT = scrub ? 0 : now;
      this._minute(scrub ? this._day!.start + (this._scrubAt + 0.5) * SLOT : now, !scrub);
    }
    if (this._sparkDirty && !scrub) {
      this._sparkDirty = false;
      for (const it of this._items) {
        if (!it.sp) continue;
        const row = this._rows[it.i];
        const one = row.ci >= 0 ? this._sp[row.ci] : null;
        const at = (j: number) => {
          if (one) return one[j];
          let sum = 0;
          for (const i of row.members!) sum += nz(this._sp[i][j]);
          return sum;
        };
        it.el.style.setProperty('--sp', sparkClip(at));
      }
    }
  }

  private _currency(value: number): string {
    try {
      this._cur ??= new Intl.NumberFormat(this._lang, {
        style: 'currency',
        currency: this._hass!.config?.currency || 'EUR',
      });
      return this._cur.format(value || 0);
    } catch {
      return (value || 0).toFixed(2);
    }
  }

  private _clock(): Intl.DateTimeFormat {
    const clock = this._hass!.locale?.time_format;
    return (this._tf ??= new Intl.DateTimeFormat(this._lang, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: clock === '12' ? true : clock === '24' ? false : undefined,
    }));
  }

  /**
   * Everything that changes slowly, run at most once a minute: the sun, the night
   * dimming and pixel shift of the ambient display, the "Today" totals and the check
   * for a 100 % solar day at sunset.
   */
  private _minute(time: number, live: boolean): void {
    const cfg = this._cfg!;
    const sunState = this._hass!.states[cfg.sun_entity];
    const attrs = sunState?.attributes;
    const rising = Date.parse(attrs?.next_rising);
    const setting = Date.parse(attrs?.next_setting);
    const known = rising === rising && setting === setting;
    const sun = known ? sunAt(time, rising, setting) : undefined;
    const sky = this._skyEl;
    if (sky) {
      sky.toggleAttribute('off', !sun);
      if (sun) {
        const x = 20 + sun.t * (this._w - 40);
        const y = 42 - 136 * sun.t * (1 - sun.t);
        sky.toggleAttribute('night', sun.night);
        sky
          .querySelector('g')!
          .setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        const labels = sky.querySelectorAll('text');
        labels[0].textContent = '↑ ' + this._clock().format(sun.rise);
        labels[1].textContent = this._clock().format(sun.set) + ' ↓';
      }
    }
    if (!live) return;
    const card = this._card;
    if (card && cfg.display_mode === 'ambient') {
      card.toggleAttribute('dim', !!sun?.night);
      if (time - this._shiftT >= 120000) {
        this._shiftT = time;
        const [x, y] = SHIFT[(this._shift = (this._shift + 1) % SHIFT.length)];
        card.style.transform = `translate(${x}px,${y}px)`;
      }
    }
    this._wantTotals();
    const up = sun ? !sun.night : undefined;
    if (this._sunUp && up === false) this._sunset();
    this._sunUp = up;
  }

  /** At sunset: a little confetti, once, if the whole day ran without the grid. */
  private _sunset(): void {
    const cfg = this._cfg!;
    const key = 'powerweave-confetti-' + cfg.key;
    const today = dayKey(Date.now());
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!cfg.moments || !cfg.confetti || this._lite || reduced || !this._active) return;
    if (!this._hass?.callWS || load<string>(key) === today) return;
    this._dayP = undefined;
    this._dayTotals().then((total) => {
      // Without data for the home or the grid nobody knows: no confetti.
      if (!(total.home > 0) || !(total.imp <= total.home * 0.005) || !this._card) return;
      store(key, today);
      return import('./lazy/confetti').then((chunk) => chunk.confetti(this._card!));
    }, noHistory);
  }

  private _toggleTime = async (): Promise<void> => {
    if (this._tmOpen) {
      this._closeTime();
      return;
    }
    const host = this.renderRoot.querySelector('.tm');
    if (!host || !this._cfg) return;
    this._tmOpen = true;
    this.renderRoot.querySelector('.tb.th0')?.setAttribute('on', '');
    if (Date.now() - this._dayT > SLOT) this._dayP = undefined;
    try {
      const [chunk, day] = await Promise.all([import('./lazy/timemachine'), this._loadDay()]);
      if (!this._tmOpen) return;
      this._tm?.destroy();
      this._tm = chunk.mount(host as HTMLElement, this._timeApi(day));
    } catch (err) {
      noHistory(err);
      if (this._tmOpen) host.textContent = this._t('no_history');
    }
  };

  private _timeApi(day: Day): TimeApi {
    const cfg = this._cfg!;
    return {
      day,
      colors: cfg.sources.map((_, k) => this._sourceColor(k)),
      t: (key) => this._t(key),
      time: (stamp) => this._clock().format(stamp),
      slot: (index) => {
        const keep = this._scrubAt;
        this._scrubAt = index;
        const model = compute(cfg, this._valAt);
        let best = -1;
        let solar = 0;
        let forecast = 0;
        cfg.sources.forEach((source, k) => {
          const power = model.src[k];
          if (power > 1 && (best < 0 || power > model.src[best])) best = k;
          if (source.type === 'solar') {
            solar += nz(power);
            forecast += nz(this._valAt(source.forecast_entity));
          }
        });
        this._scrubAt = keep;
        return [best, solar, forecast];
      },
      scrub: (index) => {
        this._scrubAt = index;
        this._minT = 0;
        this._apply();
      },
    };
  }

  private _closeTime(): void {
    this._tmOpen = false;
    this._tm?.destroy();
    this._tm = undefined;
    const root = this.renderRoot;
    root?.querySelector('.tb.th0')?.removeAttribute('on');
    const host = root?.querySelector('.tm');
    if (host) host.textContent = '';
    if (this._scrubAt >= 0) {
      this._scrubAt = -1;
      this._minT = 0;
      this._apply();
    }
  }

  /** Compact layout: opens the wide view in a dialog. */
  private _expand = async (): Promise<void> => {
    if (this._dlg || !this._raw || !this._hass) return;
    try {
      const chunk = await import('./lazy/dialog');
      this._dlg = chunk.openDialog(
        { ...this._raw, layout: 'wide', display_mode: 'normal' },
        this._hass,
        this._t('close'),
        () => (this._dlg = undefined),
      );
    } catch (err) {
      console.warn('PowerWeave: the detail view could not be opened', err);
    }
  };

  /** Focus view of one consumer, with today's numbers. */
  private async _openFocus(it: Item, index: number): Promise<void> {
    const cfg = this._cfg!;
    const consumer = cfg.consumers[index];
    const card = this._card;
    if (this._focus || !card) return;
    const from = it.el.getBoundingClientRect();
    try {
      const chunk = await import('./lazy/focus');
      const day = this._hass?.callWS ? await this._loadDay().catch(() => undefined) : undefined;
      const data =
        day && consumer.entity && !day.none.includes(consumer.entity)
          ? this._dayMap.get(consumer.entity)
          : undefined;
      // The energy counter of the consumer, when it has one, wins over its power.
      const meter = consumer.energy_entity;
      const counted = meter
        ? (
            await (
              await import('./lazy/data')
            ).readEnergy(this._hass!, [{ id: meter, reset: consumer.energy_reset }], [], Date.now())
          ).kwh[meter]
        : data
          ? 0
          : NaN;
      let energy = 0;
      let solar = 0;
      const series = new Float32Array(288);
      if (day && data) {
        const keep = this._scrubAt;
        for (let i = 0; i < day.n; i++) {
          this._scrubAt = i;
          const model = compute(cfg, this._valAt);
          const power = nz(model.cons[index]);
          series[i] = power;
          energy += power;
          solar += power * (consumer.solar_first ? model.solarFirst : model.solarRest);
        }
        this._scrubAt = keep;
      }
      const control = consumer.control_entity;
      const api: FocusApi = {
        title: it.name,
        icon: it.el.querySelector('ha-icon')?.getAttribute('icon') ?? 'mdi:flash',
        color: it.el.style.getPropertyValue('--c'),
        from,
        lite: this._lite,
        power: () => this._find(it.id)?.txt ?? this._fmt(nz(this._m?.cons[index] ?? 0)),
        energy: !day
          ? ''
          : counted === counted
            ? this._num(meter ? counted : (energy * SLOT) / 3600000 / 1000, 1) + ' kWh'
            : '—',
        solar: data && energy > 0 ? this._t('pct_solar', Math.round((solar / energy) * 100)) : '',
        series,
        control: control
          ? {
              on: () => this._hass?.states[control]?.state === 'on',
              toggle: () => this._control(index),
            }
          : undefined,
        moreInfo: () => runAction(this, { entity: consumer.entity }, false),
        t: (key) => this._t(key),
        closed: () => (this._focus = undefined),
      };
      if (!this._focus && this.isConnected) this._focus = chunk.openFocus(card, api);
    } catch (err) {
      console.warn('PowerWeave: the focus view could not be opened', err);
    }
  }

  /** Toggles (or presses) the control entity of a consumer. */
  private _control(index: number): void {
    const consumer = this._cfg!.consumers[index];
    const id = consumer.control_entity;
    if (!id || !this._hass?.callService) return;
    const name = this._name(consumer, id);
    if (consumer.control_confirm && !window.confirm(this._t('confirm', name))) return;
    const domain = id.split('.')[0];
    this._hass.callService(domain, /button$/.test(domain) ? 'press' : 'toggle', {
      entity_id: id,
    });
  }

  private _id(ev: Event): string | undefined {
    return (ev.target as Element).closest<HTMLElement>('[data-n]')?.dataset.n;
  }

  private _find(id: string | null | undefined): Item | undefined {
    return id ? this._items.find((it) => it.id === id) : undefined;
  }

  private _act(id: string | undefined, hold: boolean): void {
    const it = this._find(id);
    const cfg = this._cfg!;
    if (!it || !id) return;
    if (it.kind === 1) runAction(it.el, cfg.home, hold);
    else if (it.kind === 0) runAction(it.el, this._sourceNode(it.i), hold);
    else {
      const row = this._rows[it.i];
      if (row.ci >= 0) {
        const consumer = cfg.consumers[row.ci];
        const action = (hold ? consumer.hold_action : consumer.tap_action)?.action;
        if (action === 'focus' || (!action && !hold && cfg.focus)) this._openFocus(it, row.ci);
        else runAction(it.el, consumer, hold);
      } else if (row.members && !hold) {
        // The compact layout has no room to unfold a list: it opens the wide view.
        if (this._mode === 'compact') this._expand();
        else {
          this._open[id] = !row.head;
          store('powerweave-open-' + cfg.key, this._open);
          this._apply();
        }
      }
    }
  }

  private _sourceNode(index: number): NodeConfig {
    const source = this._cfg!.sources[index];
    return {
      ...source,
      entity: source.entity ?? source.import_entity ?? source.discharge_entity,
    };
  }

  private _onClick = (ev: Event): void => {
    const target = ev.target as Element;
    const control = target.closest<HTMLElement>('.ct');
    if (this._held) this._held = false;
    else if (control) this._control(Number(control.dataset.c));
    else this._act(this._id(ev), false);
  };

  /** Taps on the mini and tile layouts open more-info of the metric. */
  private _onMetric = (ev: Event): void => {
    const cell = (ev.target as Element).closest<HTMLElement>('[data-m]');
    const key = (ev as KeyboardEvent).key;
    if (!cell || (key && key !== 'Enter' && key !== ' ')) return;
    runAction(cell, this._metricNode(cell.dataset.m as Metric), false);
  };

  private _onDown = (ev: Event): void => {
    const id = this._id(ev);
    clearTimeout(this._hold);
    this._held = false;
    if (id && !(ev.target as Element).closest('.ct'))
      this._hold = window.setTimeout(() => {
        this._held = true;
        this._act(id, true);
      }, 500);
  };

  private _onUp = (): void => clearTimeout(this._hold);

  /** Swipe on the vertical compact layout: switches between "Now" and "Today". */
  private _swipeDown = (ev: PointerEvent): void => {
    this._downX = ev.clientX;
    this._downY = ev.clientY;
  };

  private _swipeUp = (ev: PointerEvent): void => {
    const dx = ev.clientX - this._downX;
    if (this._vert && Math.abs(dx) > 60 && Math.abs(ev.clientY - this._downY) < 40) {
      clearTimeout(this._hold);
      this._held = true;
      this._setToday(dx < 0);
    }
  };

  private _setToday(today: boolean): void {
    this._today = today;
    this._card?.toggleAttribute('today', today);
    this.renderRoot.querySelectorAll('.tv').forEach((tab, i) => {
      tab.toggleAttribute('on', (i === 1) === today);
      tab.setAttribute('aria-pressed', String((i === 1) === today));
    });
    if (today) this._wantTotals();
  }

  private _onKey = (ev: KeyboardEvent): void => {
    const id = this._id(ev);
    if (!id || (ev.target as Element).closest('.ct')) return;
    const step = (
      { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>
    )[ev.key];
    if (step) this._items[this._items.findIndex((it) => it.id === id) + step]?.el.focus();
    else if (ev.key === 'Enter' || ev.key === ' ') this._act(id, false);
    else return;
    ev.preventDefault();
  };

  private _onOver = (ev: Event): void => {
    if ((ev as PointerEvent).pointerType !== 'touch') this._highlight(this._id(ev) ?? null);
  };

  private _onFocus = (ev: Event): void => this._highlight(this._id(ev) ?? null);

  private _onOut = (): void => this._highlight(null);

  /** Emphasises one node and its flow, dimming everything else. */
  private _highlight(id: string | null): void {
    if (id === this._hl) return;
    const set = (target: string | null, on: boolean) => {
      const it = this._find(target);
      if (!it) return;
      it.el.toggleAttribute('on', on);
      it.f?.toggleAttribute('on', on);
      for (const dot of it.p) dot.toggleAttribute('on', on);
    };
    set(this._hl, false);
    this._hl = id;
    set(id, true);
    this._stage?.toggleAttribute('hl', !!id && id !== 'h');
  }

  private _sourceColor(index: number): string {
    const sources = this._cfg!.sources;
    const source = sources[index];
    if (source.color) return source.color;
    let nth = 0;
    for (let k = 0; k < index; k++) if (sources[k].type === source.type) nth++;
    return source.type === 'solar' && nth
      ? SOLAR_EXTRA[(nth - 1) % SOLAR_EXTRA.length]
      : SOURCE_COLOR[source.type];
  }

  private _name(config: { name?: string; entity?: string }, fallback: string): string {
    return (
      config.name ??
      this._hass?.states[config.entity ?? '']?.attributes.friendly_name ??
      config.entity ??
      fallback
    );
  }

  private _header(): boolean {
    const cfg = this._cfg!;
    return !!(
      cfg.title ||
      cfg.show_status ||
      cfg.chips.length ||
      cfg.price_entity ||
      cfg.time_machine
    );
  }

  /** Index of the first source of a type, or -1. */
  private _first(type: string): number {
    return this._cfg!.sources.findIndex((source) => source.type === type);
  }

  /** Entity, colour, icon and label behind a metric of the mini and tile layouts. */
  private _metricNode(metric: Metric): NodeConfig {
    const cfg = this._cfg!;
    if (metric === 'home')
      return {
        ...cfg.home,
        name: cfg.home.name ?? this._t('home'),
        icon: cfg.home.icon ?? 'mdi:home',
        color: cfg.home.color ?? 'var(--primary-color)',
      };
    const type = metric === 'self_consumption' ? 'solar' : metric;
    const index = this._first(type);
    const source = index >= 0 ? this._sourceNode(index) : {};
    return {
      entity: source.entity,
      tap_action: source.tap_action,
      name: this._t(metric === 'self_consumption' ? 'self_short' : type),
      icon: metric === 'self_consumption' ? 'mdi:leaf' : SOURCE_ICON[type],
      color: index >= 0 ? this._sourceColor(index) : SOURCE_COLOR[type],
    };
  }

  /** Value and context line of a metric. */
  private _metric(metric: Metric, model: Model): [string, string] {
    const cfg = this._cfg!;
    const sum = (type: string) =>
      cfg.sources.reduce((total, s, k) => total + (s.type === type ? model.src[k] || 0 : 0), 0);
    const grid = cap(this._gridText(model));
    const self = model.supply > 0 ? this._t('self', Math.round(model.self * 100)) : '';
    switch (metric) {
      case 'solar':
        return [this._fmt(sum('solar')), grid || self];
      case 'grid': {
        const net = model.imp - model.exp;
        const word = Math.abs(net) < 10 ? 'grid_idle' : net > 0 ? 'grid_import' : 'grid_export';
        return [this._fmt(net), this._t(word)];
      }
      case 'self_consumption':
        return [model.supply > 0 ? Math.round(model.self * 100) + ' %' : '–', grid];
      case 'battery': {
        const power = sum('battery');
        const soc = cfg.sources[this._first('battery')]?.soc_entity;
        const word = Math.abs(power) < 10 ? '' : this._t(power > 0 ? 'discharging' : 'charging');
        const level = formatState(this._hass!.states[soc ?? ''], this._sep);
        return [this._fmt(power), word && level ? word + ' · ' + level : word || level];
      }
      default:
        return [this._fmt(model.home), self || grid];
    }
  }

  /** Metrics on the first row of the mini layout: the source types present, then home. */
  private _miniCells(): Metric[] {
    const cells: Metric[] = [];
    if (this._first('solar') >= 0) cells.push('solar');
    if (this._first('grid') >= 0) cells.push('grid');
    if (this._first('battery') >= 0 && cells.length < 2) cells.push('battery');
    cells.push('home');
    return cells;
  }

  /** Mini and tile layouts: a handful of texts and bars, written only on change. */
  private _paintSimple(model: Model): void {
    const out: string[] = [];
    if (this._mode === 'tile') out.push(...this._metric(this._cfg!.metric, model));
    else {
      for (const cell of this._miniCells()) out.push(...this._metric(cell, model));
      const max = Math.max(model.home, 1);
      for (const row of this._rows) {
        const power = nz(rowPower(row, model));
        out.push(this._fmt(power), `scaleX(${Math.min(1, power / max).toFixed(3)})`);
      }
    }
    this._sx.forEach((el, i) => {
      if (out[i] === this._sxv[i]) return;
      this._sxv[i] = out[i];
      if (el.tagName === 'I') el.style.transform = out[i];
      else el.textContent = out[i];
    });
    if (this._m && this._cfg!.display_mode === 'ambient' && Date.now() - this._minT >= 60000) {
      this._minT = Date.now();
      this._minute(this._minT, true);
    }
  }

  private _rowView(row: Row): { name: string; icon: string; color: string } {
    const cfg = this._cfg!;
    const states = this._hass?.states ?? {};
    if (row.ci >= 0) {
      const consumer = cfg.consumers[row.ci];
      return {
        name: this._name(consumer, ''),
        icon: consumer.icon ?? states[consumer.entity ?? '']?.attributes.icon ?? 'mdi:flash',
        color: consumer.color ?? PALETTE[row.ci % PALETTE.length],
      };
    }
    if (row.kind === 'g') {
      const group = cfg.groups[row.gi];
      return {
        name: group.name ?? group.id,
        icon: group.icon ?? 'mdi:folder-outline',
        color: group.color ?? PALETTE[(row.gi + 5) % PALETTE.length],
      };
    }
    return row.kind === 'o'
      ? {
          name: this._t('others', row.members!.length),
          icon: 'mdi:dots-horizontal-circle-outline',
          color: MUTED,
        }
      : { name: this._t('untracked'), icon: 'mdi:help-circle-outline', color: MUTED };
  }

  protected render(): TemplateResult | typeof nothing {
    const cfg = this._cfg;
    if (!cfg) return nothing;
    const mode = this._mode;
    const ambient = cfg.display_mode === 'ambient';
    let body: unknown = nothing;
    if (mode === 'tile') body = this._renderTile(cfg);
    else if (mode === 'mini') body = this._renderMini();
    else if (mode && this._L) body = this._renderFull(cfg, this._L);
    return html`<ha-card
      data-st=${cfg.style}
      ?amb=${ambient}
      ?lite=${this._lite}
      ?reduced=${this._level === 'reduced'}
      ?fit=${this._place === 'grid' && mode === 'wide'}
      @pointerdown=${this._swipeDown}
      @pointerup=${this._swipeUp}
      >${body}</ha-card
    >`;
  }

  private _renderTile(cfg: Cfg): TemplateResult {
    const node = this._metricNode(cfg.metric);
    return html`<div
      class="tile"
      data-m=${cfg.metric}
      role="button"
      tabindex="0"
      style="--c:${node.color}"
      @click=${this._onMetric}
      @keydown=${this._onMetric}
    >
      <ha-icon icon=${node.icon!}></ha-icon><span class="ml">${node.name}</span
      ><b class="mv" data-x></b><span class="tc" data-x></span>
    </div>`;
  }

  private _renderMini(): TemplateResult {
    return html`<div class="mm" @click=${this._onMetric} @keydown=${this._onMetric}>
        ${this._miniCells().map((cell) => {
          const node = this._metricNode(cell);
          return html`<div
            class="mc"
            data-m=${cell}
            role="button"
            tabindex="0"
            style="--c:${node.color}"
          >
            <ha-icon icon=${node.icon!}></ha-icon><b class="mv" data-x></b
            ><span class="ml" data-x></span>
          </div>`;
        })}
      </div>
      ${this._rows.map((row) => {
        const view = this._rowView(row);
        return html`<div class="mb" style="--c:${view.color}">
          <span>${view.name}</span><b data-x></b><i data-x></i>
        </div>`;
      })}`;
  }

  private _renderFull(cfg: Cfg, L: Layout): TemplateResult {
    const compact = this._mode === 'compact';
    const sky = this._fx('sky');
    const time = this._fx('time_machine');
    const today = this._side || this._vert;
    const chip = (icon: string, label: string, cls: string) =>
      html`<span class="chip" title=${label}
        ><ha-icon icon=${icon}></ha-icon>${label && !compact ? label : nothing}<b class=${cls}></b
      ></span>`;
    const tab = (key: string, on: boolean) =>
      html`<button
        class="tb tv"
        ?on=${on}
        aria-pressed=${on}
        @click=${() => this._setToday(key === 'today')}
      >
        ${this._t(key)}
      </button>`;
    return html`${
        this._header()
          ? html`<div class="hd">
              <div class="tt">
                ${
                  cfg.title
                    ? html`<span class="ti">${cfg.title}<span class="bd"></span></span>`
                    : nothing
                }
                ${cfg.show_status ? html`<span class="st"></span>` : nothing}
              </div>
              <div class="ch">
                ${
                  compact
                    ? nothing
                    : cfg.chips.map((c) => chip(c.icon ?? 'mdi:lightning-bolt', c.name ?? '', 'cv'))
                }
                ${cfg.price_entity ? chip('mdi:cash-clock', this._t('cost'), 'cc') : nothing}
                ${
                  cfg.price_entity && !compact
                    ? chip('mdi:piggy-bank-outline', this._t('saved'), 'cs')
                    : nothing
                }
                ${this._vert ? [tab('now', !this._today), tab('today', this._today)] : nothing}
                ${
                  time
                    ? html`<button
                        class="tb th0"
                        title=${this._t('history')}
                        aria-label=${this._t('history')}
                        @click=${this._toggleTime}
                      >
                        <ha-icon icon="mdi:history"></ha-icon>
                      </button>`
                    : nothing
                }
                ${
                  compact
                    ? html`<button
                        class="tb"
                        title=${this._t('expand')}
                        aria-label=${this._t('expand')}
                        @click=${this._expand}
                      >
                        <ha-icon icon="mdi:arrow-expand"></ha-icon>
                      </button>`
                    : nothing
                }
              </div>
            </div>`
          : nothing
      }
      ${
        sky
          ? html`<svg
              class="sky"
              off
              viewBox="0 0 ${L.w} 58"
              role="img"
              aria-label=${this._t('sunrise') + ' / ' + this._t('sunset')}
            >
              <path class="arc" d="M20 42Q${L.w / 2} -26 ${L.w - 20} 42" />
              <g>
                <circle class="su" r="12" opacity=".25" />
                <circle class="su" r="6.5" />
                <path class="mo" d="M2-8a8 8 0 1 0 6 12A7 7 0 0 1 2-8z" />
              </g>
              <text x="6" y="54"></text>
              <text x=${L.w - 6} y="54" text-anchor="end"></text>
            </svg>`
          : nothing
      }
      <div class="body ${this._side ? 'side' : ''}">
        ${this._renderStage(cfg, L)}
        ${
          today
            ? html`<div class="td">
                <p class="th">${this._t('today')}</p>
                ${['solar', 'imported', 'exported', 'self_short', 'cost_today'].map(
                  (key) => html`<div class="dr">${this._t(key)}<b class="dv">–</b></div>`,
                )}
                <p class="tn">${this._t('no_data')}</p>
              </div>`
            : nothing
        }
      </div>
      <div class="tm"></div>`;
  }

  private _renderStage(cfg: Cfg, L: Layout): TemplateResult {
    const rows = this._rows;
    const compact = this._mode === 'compact';
    const flows = rows.reduce((count, row) => count + (row.head ? 0 : 1), 0);
    const solar = this._first('solar');
    const origin = cfg.origin_tracking && solar >= 0;
    // Wide layout with up to 16 flows: each one is split across its width. Longer
    // lists and the compact layout share one gradient along the flow.
    const split = origin && !compact && flows <= 16;
    // The compact layout has particles only when the mode is set by hand.
    const quiet = cfg.performance_mode === 'auto' || cfg.performance_mode === 'lite';
    const particles = cfg.particles && !this._lite && !(compact && quiet);
    // Long lists stay light: one element per flow, particles only on the sources.
    const dense = !compact && rows.length > 16;
    const dots = dense ? 1 : 2;
    const grid = this._first('grid');
    const rest = grid >= 0 ? this._sourceColor(grid) : MUTED;
    const place = (box: Box, color: string) =>
      `left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;--c:${color}`;
    const flow = (id: string, box: Box, color: string, type: string, cls: string) =>
      !box.d
        ? nothing
        : dense && type === 'c'
          ? svg`<path class="f b ${cls}" data-f=${id} d=${box.d} style="--c:${color}${cls ? `;stroke:url(#${cls.includes('sf') ? 'gf' : 'gr'})` : ''}"></path>`
          : svg`<g class="f ${cls}" data-f=${id} data-t=${type} style="--c:${color}"><path class="b" d=${box.d} style=${cls && !split ? `stroke:url(#${cls.includes('sf') ? 'gf' : 'gr'})` : nothing}></path>${
              cls && split ? svg`<path class="bs" d=${box.d}></path>` : nothing
            }</g>`;
    // One set of keyframes per flow, from the curve of that flow. They are text in a
    // single <style>, written again only when the layout changes.
    const fresh = this._kfL !== L || (particles && !this._kf);
    let kf = '';
    let flowIndex = 0;
    const particle = (id: string, box: Box, color: string, cls: string) => {
      if (!particles || !box.c) return nothing;
      const name = 'k' + flowIndex++;
      if (fresh) kf += keyframes(name, trail(box.c));
      return Array.from(
        { length: dots },
        (_, k) =>
          html`<i
            class="pt ${cls} ${k ? 'd2' : ''}"
            data-p=${id}
            style="left:${box.c![0]}px;top:${box.c![1]}px;animation-name:${name};--c:${color}"
          ></i>`,
      );
    };
    const sourceDots = cfg.sources.map((_, k) =>
      particle('s' + k, L.src[k], this._sourceColor(k), ''),
    );
    const gradient = (id: string) =>
      svg`<linearGradient id=${id} gradientUnits="userSpaceOnUse" x1=${L.gx1} x2=${L.gx2} y1="0" y2="0">${cfg.sources.map(
        (_, k) =>
          svg`<stop style="stop-color:${this._sourceColor(k)}"></stop><stop style="stop-color:${this._sourceColor(k)}"></stop>`,
      )}</linearGradient>`;
    const views = rows.map((row, i) => {
      const first = row.ci >= 0 && cfg.consumers[row.ci].solar_first;
      return {
        row,
        i,
        ...this._rowView(row),
        cls: origin ? (first ? 'og sf' : 'og') : '',
      };
    });
    const sparks = this._fx('sparklines') && !this._vert;
    const rowDots = dense
      ? []
      : views.map((view) => particle(view.row.id, L.rows[view.i], view.color, view.cls && 'og'));
    if (fresh) {
      this._kfL = L;
      this._kf = kf;
    }

    return html`<div
      class="stage ${compact ? 'cm' : ''} ${this._vert ? 'cp' : ''} ${split ? 'sx' : ''} ${
        dense ? 'dense' : ''
      } ${sparks ? 'spk' : ''} ${particles ? '' : 'nop'}"
      style="width:${L.w}px;height:${L.h}px;--so:${
        solar >= 0 ? this._sourceColor(solar) : MUTED
      };--gc:${rest}"
      @click=${this._onClick}
      @keydown=${this._onKey}
      @pointerdown=${this._onDown}
      @pointerup=${this._onUp}
      @pointercancel=${this._onUp}
      @pointerover=${this._onOver}
      @pointerleave=${this._onOut}
      @focusin=${this._onFocus}
      @focusout=${this._onOut}
    >
      <svg class="fl" width=${L.w} height=${L.h} aria-hidden="true">
        ${origin && !split ? svg`<defs>${gradient('gr')}${gradient('gf')}</defs>` : nothing}
        ${cfg.sources.map((s, k) => flow('s' + k, L.src[k], this._sourceColor(k), s.type, ''))}
        ${views.map((view) => flow(view.row.id, L.rows[view.i], view.color, 'c', view.cls))}
        <circle class="rb" cx=${L.hx} cy=${L.hy} r=${L.r - 3}></circle>
        <g transform="rotate(-90 ${L.hx} ${L.hy})">
          ${cfg.sources.map(
            (_, k) =>
              svg`<circle class="rg" cx=${L.hx} cy=${L.hy} r=${L.r - 3} pathLength="100" style="stroke:${this._sourceColor(k)}"></circle>`,
          )}
        </g>
      </svg>
      <style class="kf"></style>
      ${sourceDots}${rowDots}
      ${cfg.sources.map((s, k) => {
        const name = this._name(s.name ? s : {}, this._t(s.type));
        return html`<div
          class="n ns"
          data-n=${'s' + k}
          data-l=${name}
          role="button"
          tabindex="0"
          style=${place(L.src[k], this._sourceColor(k))}
        >
          <ha-icon icon=${s.icon ?? SOURCE_ICON[s.type]}></ha-icon><span class="nm">${name}</span
          ><span class="v"></span>${
            s.soc_entity || s.forecast_entity ? html`<span class="s2"></span>` : nothing
          }
        </div>`;
      })}
      <div
        class="n nh"
        data-n="h"
        data-l=${cfg.home.name ?? this._t('home')}
        role="button"
        tabindex="0"
        style=${place(
          { x: L.hx - L.r, y: L.hy - L.r, w: 2 * L.r, h: 2 * L.r, d: '' },
          cfg.home.color ?? 'var(--primary-color)',
        )}
      >
        <ha-icon icon=${cfg.home.icon ?? 'mdi:home'}></ha-icon><span class="v"></span
        ><span class="s2"></span>
      </div>
      ${views.map(({ row, i, name, color, icon }) => {
        const consumer = row.ci >= 0 ? cfg.consumers[row.ci] : undefined;
        return html`<div
          class="n nc ${row.head ? 'head' : ''}"
          data-n=${row.id}
          data-i=${i}
          data-l=${name}
          ?data-k=${sparks && !row.head && row.kind !== 'u'}
          role="button"
          tabindex="0"
          aria-expanded=${row.members && !compact ? String(row.head) : nothing}
          style=${place(L.rows[i], color)}
        >
          <ha-icon icon=${row.head ? 'mdi:chevron-down' : icon}></ha-icon
          ><span class="nm">${name}</span>${
            // The horizontal compact layout has no second line: the secondary value
            // goes after the power, and only rows that have one get the element.
            row.head || dense || (compact && !this._vert && !consumer?.secondary_entity)
              ? nothing
              : html`<span class="s2"></span>`
          }<span class="v"></span>${
            consumer?.control_entity && !compact
              ? html`<button
                  class="ct"
                  data-c=${row.ci}
                  title=${this._t('control')}
                  aria-label=${this._t('control') + ': ' + name}
                >
                  <ha-icon icon="mdi:power"></ha-icon>
                </button>`
              : nothing
          }
        </div>`;
      })}
    </div>`;
  }

  /** After a structural render: grabs the elements once and repaints every value. */
  protected updated(): void {
    const root = this.renderRoot;
    const all = <T extends Element>(selector: string) =>
      Array.from(root.querySelectorAll<T>(selector));
    this._card = root.querySelector('ha-card');
    this._stage = root.querySelector('.stage');
    const sheet = root.querySelector('.kf');
    if (sheet && sheet.textContent !== this._kf) sheet.textContent = this._kf;
    this._hl = null;
    this._sx = all<HTMLElement>('[data-x]');
    this._sxv = [];
    this._mixKey = this._status = this._moneyTxt = '';
    this._badge = '\0';
    this._minT = 0;
    this._sparkDirty = true;
    if (this._mode === 'mini' || this._mode === 'tile') {
      this._items = [];
      if (this._m) this._paintSimple(this._m);
      return;
    }

    const flows = new Map<string, SVGElement>();
    for (const el of all<SVGElement>('[data-f]')) flows.set(el.dataset.f!, el);
    const dots = new Map<string, HTMLElement[]>();
    for (const el of all<HTMLElement>('[data-p]')) {
      const list = dots.get(el.dataset.p!);
      if (list) list.push(el);
      else dots.set(el.dataset.p!, [el]);
      el.removeAttribute('on');
    }
    const old = new Map(this._items.map((it) => [it.id, it.cur]));
    const dense = !!this._stage?.classList.contains('dense');
    this._items = all<HTMLElement>('[data-n]').map((el) => {
      const id = el.dataset.n!;
      const kind = id === 'h' ? 1 : id[0] === 's' ? 0 : 2;
      const cur = old.get(id) ?? 0;
      el.removeAttribute('on');
      flows.get(id)?.removeAttribute('on');
      return {
        id,
        kind,
        i: Number(kind === 2 ? el.dataset.i : id.slice(1)),
        name: el.dataset.l ?? '',
        el,
        v: el.querySelector('.v')!,
        s: el.querySelector('.s2') ?? (dense && kind === 2 ? el.querySelector('.nm') : null),
        sa: dense && kind === 2,
        f: flows.get(id) ?? null,
        p: dots.get(id) ?? [],
        sp: el.hasAttribute('data-k'),
        c: el.querySelector('.ct'),
        cur,
        from: cur,
        to: cur,
        na: false,
        fresh: !old.has(id),
        txt: '',
        aria: '',
        w: -1,
        lv: -1,
        bits: -1,
        sub: null,
        cref: null,
      };
    });
    this._stage?.removeAttribute('hl');
    this._stage?.toggleAttribute('paused', !this._active);
    this._stops = all('linearGradient').map((gradient) => Array.from(gradient.children));
    this._ring = all<SVGElement>('.rg');
    this._stEl = root.querySelector('.st');
    this._bdEl = root.querySelector('.bd');
    this._chips = all('.cv').map((el) => ({ el, ref: null }));
    this._costEl = root.querySelector('.cc');
    this._savedEl = root.querySelector('.cs');
    this._skyEl = root.querySelector('.sky');
    this._dv = all('.dv');
    if (!this._vert && this._today) this._today = false;
    this._card?.toggleAttribute('today', this._today);
    this._paintTotals();
    if (!this._m || !this._L) return;
    this._target(this._m, false);
    this._wantSparks();
  }
}

/** Entity ids that the stub configuration and the card picker take as solar or grid. */
const SOLAR_ID = /solar|pv/;
const GRID_ID = /grid/;

/**
 * Card picker suggestion: only for a power sensor that the stub configuration would
 * take as the solar or the grid source, so the card is not offered for every plug.
 */
export function suggest(hass: Hass, entityId: string): { config: CardConfig } | null {
  const entity = entityId.startsWith('sensor.') ? hass.states[entityId] : undefined;
  if (!entity || entity.attributes.device_class !== 'power') return null;
  const type = SOLAR_ID.test(entityId) ? 'solar' : GRID_ID.test(entityId) ? 'grid' : undefined;
  return type
    ? {
        config: {
          type: 'custom:powerweave-card',
          sources: [{ type, entity: entityId }],
          consumers: [],
        },
      }
    : null;
}

if (!customElements.get('powerweave-card')) {
  customElements.define('powerweave-card', PowerWeaveCard);
  const cards = ((window as any).customCards ??= []);
  cards.push({
    type: 'powerweave-card',
    name: 'PowerWeave',
    description: 'Power flow with unlimited consumers, origin tracking and a time machine',
    preview: true,
    documentationURL: 'https://github.com/horizonteroot/powerweave-card',
    getEntitySuggestion: suggest,
  });
  console.info(`%c POWERWEAVE %c v${VERSION} `, 'background:#006fff;color:#fff', '');
}
