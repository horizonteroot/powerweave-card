import { LitElement, css, html, nothing, svg, type TemplateResult } from 'lit';
import { runAction } from './actions';
import { DEFAULTS, normalize } from './config';
import type { Day, TimeApi, TimeMachine } from './lazy/api';
import { layout, type Box, type Layout } from './layout';
import { localize } from './localize';
import { compute, type Model } from './model';
import { costRate, dayKey, price, step, type Money } from './money';
import { RowBuilder, rowPower, rowsKey, type Row } from './rows';
import { sunAt } from './sky';
import { SPARK, sparkPath } from './spark';
import { styles } from './styles';
import type { CardConfig, Cfg, Hass, HassEntity, SourceConfig } from './types';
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
  e: Element | null;
  o: Element | null;
  f: SVGElement | null;
  sp: Element | null;
  cur: number;
  from: number;
  to: number;
  na: boolean;
  txt: string;
  aria: string;
  w: number;
  lv: number;
  bits: number;
  pct: string | null;
  ref: HassEntity | null | undefined;
}

export class PowerWeaveCard extends LitElement {
  static styles = styles;

  private _cfg?: Cfg;
  private _hass?: Hass;
  private _last: (HassEntity | undefined)[] = [];
  private _lang?: string;
  private _sep = '.';
  private _w = 0;
  private _L?: Layout;
  private _rows: Row[] = [];
  private _key = '';
  private _builder?: RowBuilder;
  private _open: Record<string, boolean | undefined> = {};
  private _m?: Model;
  private _items: Item[] = [];
  private _ref = 1;

  private _dirty = false;
  private _timer = 0;
  private _raf = 0;
  private _t0 = 0;
  private _lastApply = 0;
  private _active = false;
  private _visible = true;
  private _ro?: ResizeObserver;
  private _io?: IntersectionObserver;

  private _stage: Element | null = null;
  private _stops: Element[][] = [];
  private _ring: SVGElement[] = [];
  private _mixKey = '';
  private _stEl: Element | null = null;
  private _status = '';
  private _chips: { el: Element; ref: HassEntity | null | undefined }[] = [];
  private _costEl: Element | null = null;
  private _savedEl: Element | null = null;
  private _moneyTxt = '';
  private _skyEl: Element | null = null;
  private _skyT = 0;
  private _hl: string | null = null;
  private _hold = 0;
  private _held = false;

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

  static async getConfigElement(): Promise<HTMLElement> {
    const editor = await import('./lazy/editor');
    editor.define({ LitElement, html, css, nothing }, DEFAULTS);
    return document.createElement('powerweave-card-editor');
  }

  static getStubConfig(hass: Hass): CardConfig {
    const power = Object.keys(hass.states).filter(
      (id) => id.startsWith('sensor.') && hass.states[id]!.attributes.device_class === 'power',
    );
    const solar = power.find((id) => /solar|pv/.test(id));
    const grid = power.find((id) => /grid/.test(id));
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
    this._cfg = cfg;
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
    this._key = '';
    this._L = undefined;
    this._dirty = true;
    this.requestUpdate();
    if (this._hass) {
      this._sync(this._hass);
      this._apply();
    }
  }

  set hass(hass: Hass) {
    this._hass = hass;
    if (this._cfg && this._sync(hass)) {
      this._dirty = true;
      this._schedule();
    }
  }

  get hass(): Hass | undefined {
    return this._hass;
  }

  getCardSize(): number {
    return Math.ceil(((this._L?.h ?? 250) + 70) / 50);
  }

  getGridOptions(): Record<string, number | string> {
    return { columns: 12, min_columns: 6, min_rows: 3 };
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

  connectedCallback(): void {
    super.connectedCallback();
    // Resizes are handled on the next frame, outside the observer's own delivery loop.
    this._ro = new ResizeObserver((entries) => {
      const width = Math.round(entries[0].contentRect.width) - 24;
      requestAnimationFrame(() => this._setWidth(width));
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
    this._setActive();
    if (this._money) store(this._moneyKey, this._money);
  }

  /** Width of the drawing area in px. Triggers a new layout when it changes. */
  private _setWidth(width: number): void {
    if (width === this._w || width <= 0) return;
    this._w = width;
    this._L = undefined;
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
      return;
    }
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

  /** Recomputes the model and updates the screen; lays out again only when needed. */
  private _apply(): void {
    const cfg = this._cfg;
    if (!cfg || !this._hass || this._w <= 0) return;
    const now = Date.now();
    const live = this._scrubAt < 0;
    this._dirty = false;
    this._lastApply = now;
    const model = (this._m = compute(cfg, live ? this._val : this._valAt));
    if (live) {
      this._account(model, now);
      const rows = this._builder!.build(model, this._open, now);
      const key = rowsKey(rows);
      if (key !== this._key) {
        this._key = key;
        this._rows = rows;
        this._L = undefined;
      }
    }
    if (!this._L) {
      const compact =
        cfg.layout === 'compact' || (cfg.layout === 'auto' && this._w < cfg.compact_width);
      this._L = layout(this._w, cfg.sources.length, this._rows, compact);
      this.requestUpdate();
      return;
    }
    this._target(model, live && cfg.smoothing > 0 && this._active);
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
      if (!step(money, now, model.home * model.self, buy) && !this._moneyFix) {
        this._moneyFix = true;
        this._loadDay().then((day) => this._rebuildMoney(day), noHistory);
      }
      if (now - this._moneyT > 60000) {
        this._moneyT = now;
        store(this._moneyKey, money);
      }
    }
  }

  /** Recalculates today's savings from history after a gap or on first use. */
  private _rebuildMoney(day: Day): void {
    const cfg = this._cfg!;
    const money = this._money;
    if (!money || dayKey(day.start) !== dayKey(Date.now())) return;
    const prices = this._dayMap.get(cfg.price_entity!);
    const current = price(this._hass!.states[cfg.price_entity!]);
    const keep = this._scrubAt;
    let saved = 0;
    for (let i = 0; i < day.n; i++) {
      this._scrubAt = i;
      const model = compute(cfg, this._valAt);
      const buy = prices && prices[i] === prices[i] ? prices[i] : current;
      if (buy > 0) saved += ((model.home * model.self) / 1000) * buy * (SLOT / 3600000);
    }
    this._scrubAt = keep;
    money.saved = saved;
    this._moneyTxt = '';
  }

  private _loadDay(): Promise<Day> {
    const cfg = this._cfg!;
    const hass = this._hass!;
    if (!this._dayP) {
      const ids = cfg.history.slice();
      if (cfg.price_entity) ids.push(cfg.price_entity);
      this._dayT = Date.now();
      this._dayP = import('./lazy/data')
        .then((data) => data.loadDay(hass, ids, cfg.key, Date.now()))
        .then((day) => {
          this._day = day;
          this._dayMap = new Map(day.ids.map((id, k) => [id, day.data[k]]));
          return day;
        });
      this._dayP.catch(() => (this._dayP = undefined));
    }
    return this._dayP;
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
    if (this._m && this._scrubAt < 0) this._target(this._m, false);
  }

  private _fmt(value: number): string {
    return formatPower(value, this._cfg!, this._sep);
  }

  private _t(key: string, value?: string | number): string {
    return localize(this._lang, key, value);
  }

  /** Sets the target value of every node and updates everything that is not animated. */
  private _target(model: Model, tween: boolean): void {
    const cfg = this._cfg!;
    const rows = this._rows;
    const states = this._hass!.states;
    const origin = cfg.origin_tracking && model.supply > 0;
    const val = this._scrubAt < 0 ? this._val : this._valAt;
    this._ref = Math.max(model.home, model.supply, 1);
    for (const it of this._items) {
      let power: number;
      if (it.kind === 0) {
        const source = cfg.sources[it.i];
        power = model.src[it.i];
        if (it.e) {
          // The forecast follows the time machine; the state of charge is always live.
          const state = states[source.soc_entity ?? ''];
          const text = source.soc_entity
            ? formatState(state, this._sep)
            : this._t('forecast', this._fmt(val(source.forecast_entity) || 0));
          if (text !== it.pct) it.e.textContent = it.pct = text;
        }
      } else if (it.kind === 1) {
        power = model.home;
        const text = model.supply > 0 ? Math.round(model.self * 100) + ' %' : '';
        if (text !== it.pct) it.e!.textContent = it.pct = text;
      } else {
        const row = rows[it.i];
        power = rowPower(row, model);
        if (it.o) {
          let text = '';
          if (origin && power >= 1) {
            let share = model.solarRest;
            if (row.ci >= 0) {
              if (cfg.consumers[row.ci].solar_first) share = model.solarFirst;
            } else if (row.members && model.solarFirst !== share) {
              share = 0;
              for (const i of row.members)
                share +=
                  nz(model.cons[i]) *
                  (cfg.consumers[i].solar_first ? model.solarFirst : model.solarRest);
              share /= power;
            }
            text = this._t('pct_solar', Math.round(share * 100));
          }
          if (text !== it.pct) it.o.textContent = it.pct = text;
        }
        if (it.e && row.ci >= 0) {
          const id = cfg.consumers[row.ci].secondary_entity;
          const state = id ? states[id] : undefined;
          if (state !== it.ref) {
            it.ref = state;
            it.e.textContent = formatState(state, this._sep);
          }
        }
      }
      it.na = power !== power;
      it.to = it.na ? 0 : power;
      it.from = it.cur;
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
    const min = cfg.flow_min_width;
    const max = this._L!.compact ? Math.min(6, cfg.flow_max_width) : cfg.flow_max_width;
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
      const bits = (it.na ? 1 : 0) | (abs < 1 ? 2 : 0) | (power < -1 ? 4 : 0);
      if (bits !== it.bits) {
        it.bits = bits;
        it.el.toggleAttribute('na', it.na);
        if (flow) {
          flow.toggleAttribute('off', abs < 1);
          flow.toggleAttribute('rev', power < -1);
        }
      }
      if (flow && abs >= 1) {
        const lv = Math.round(Math.min(1, abs / cfg.particle_reference_power) * LEVELS);
        if (lv !== it.lv) {
          it.lv = lv;
          const slow = 1 / cfg.particle_duration_max;
          const fast = 1 / cfg.particle_duration_min;
          const duration = 1 / (slow + ((fast - slow) * lv) / LEVELS);
          flow.style.setProperty('--d', duration.toFixed(2) + 's');
          if (cfg.animation_fps > 0)
            flow.style.setProperty(
              '--n',
              String(Math.max(1, Math.round(duration * cfg.animation_fps))),
            );
        }
      }
      if (txt !== it.aria) it.el.setAttribute('aria-label', it.name + ': ' + (it.aria = txt));
    }
  }

  /** Origin gradient, ring, header, chips, sky and sparklines: only written on change. */
  private _statics(model: Model): void {
    const cfg = this._cfg!;
    const states = this._hass!.states;
    const mix = model.mix;
    let key = '';
    for (let k = 0; k < mix.rest.length; k++)
      key += `${Math.round(mix.rest[k] * 200)},${Math.round(mix.first[k] * 200)},${Math.round(mix.home[k] * 200)};`;
    if (key !== this._mixKey) {
      this._mixKey = key;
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
      const net = model.imp - model.exp;
      if (Math.abs(net) >= 10)
        text += (text ? ' · ' : '') + this._t(net > 0 ? 'importing' : 'exporting', this._fmt(net));
      if (text !== this._status) this._stEl.textContent = this._status = text;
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
        this._savedEl!.textContent = saved;
      }
    }

    const now = Date.now();
    const scrub = this._scrubAt >= 0;
    if (this._skyEl && (scrub || now - this._skyT >= 60000)) {
      this._skyT = scrub ? 0 : now;
      this._sky(scrub ? this._day!.start + (this._scrubAt + 0.5) * SLOT : now);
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
        it.sp.setAttribute('d', sparkPath(at));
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

  /** Moves the sun (or the moon) along the arc. Called at most once a minute. */
  private _sky(time: number): void {
    const sky = this._skyEl!;
    const attrs = this._hass!.states[this._cfg!.sun_entity]?.attributes;
    const rising = Date.parse(attrs?.next_rising);
    const setting = Date.parse(attrs?.next_setting);
    const known = rising === rising && setting === setting;
    sky.toggleAttribute('off', !known);
    if (!known) return;
    const sun = sunAt(time, rising, setting);
    const x = 20 + sun.t * (this._w - 40);
    const y = 42 - 136 * sun.t * (1 - sun.t);
    sky.toggleAttribute('night', sun.night);
    sky.querySelector('g')!.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    const format = this._clock();
    const labels = sky.querySelectorAll('text');
    labels[0].textContent = '↑ ' + format.format(sun.rise);
    labels[1].textContent = format.format(sun.set) + ' ↓';
  }

  private _toggleTime = async (): Promise<void> => {
    if (this._tmOpen) {
      this._closeTime();
      return;
    }
    const host = this.renderRoot.querySelector('.tm');
    if (!host || !this._cfg) return;
    this._tmOpen = true;
    this.renderRoot.querySelector('.tb')?.setAttribute('on', '');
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
        this._skyT = 0;
        this._apply();
      },
    };
  }

  private _closeTime(): void {
    this._tmOpen = false;
    this._tm?.destroy();
    this._tm = undefined;
    const root = this.renderRoot;
    root?.querySelector('.tb')?.removeAttribute('on');
    const host = root?.querySelector('.tm');
    if (host) host.textContent = '';
    if (this._scrubAt >= 0) {
      this._scrubAt = -1;
      this._skyT = 0;
      this._apply();
    }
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
    else if (it.kind === 0) {
      const source = cfg.sources[it.i];
      const entity = source.entity ?? source.import_entity ?? source.discharge_entity;
      runAction(it.el, { ...source, entity }, hold);
    } else {
      const row = this._rows[it.i];
      if (row.ci >= 0) runAction(it.el, cfg.consumers[row.ci], hold);
      else if (row.members && !hold) {
        this._open[id] = !row.head;
        store('powerweave-open-' + cfg.key, this._open);
        this._apply();
      }
    }
  }

  private _onClick = (ev: Event): void => {
    if (this._held) this._held = false;
    else this._act(this._id(ev), false);
  };

  private _onDown = (ev: Event): void => {
    const id = this._id(ev);
    clearTimeout(this._hold);
    this._held = false;
    if (id)
      this._hold = window.setTimeout(() => {
        this._held = true;
        this._act(id, true);
      }, 500);
  };

  private _onUp = (): void => clearTimeout(this._hold);

  private _onKey = (ev: KeyboardEvent): void => {
    const id = this._id(ev);
    if (!id) return;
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
      it?.el.toggleAttribute('on', on);
      it?.f?.toggleAttribute('on', on);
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

  protected render(): TemplateResult | typeof nothing {
    const cfg = this._cfg;
    if (!cfg) return nothing;
    const L = this._L;
    const header =
      cfg.title || cfg.show_status || cfg.chips.length || cfg.price_entity || cfg.time_machine;
    const chip = (icon: string, label: string, cls: string) =>
      html`<span class="chip" title=${label}
        ><ha-icon icon=${icon}></ha-icon>${label ? html`<span>${label}</span>` : nothing}<b
          class=${cls}
        ></b
      ></span>`;
    return html`<ha-card>
      ${
        header
          ? html`<div class="hd">
              <div class="tt">
                ${cfg.title ? html`<span class="ti">${cfg.title}</span>` : nothing}
                ${cfg.show_status ? html`<span class="st" aria-live="off"></span>` : nothing}
              </div>
              <div class="ch">
                ${cfg.chips.map((c) => chip(c.icon ?? 'mdi:lightning-bolt', c.name ?? '', 'cv'))}${
                  cfg.price_entity
                    ? [
                        chip('mdi:cash-clock', this._t('cost'), 'cc'),
                        chip('mdi:piggy-bank-outline', this._t('saved'), 'cs'),
                      ]
                    : nothing
                }${
                  cfg.time_machine
                    ? html`<button
                        class="tb"
                        title=${this._t('history')}
                        aria-label=${this._t('history')}
                        @click=${this._toggleTime}
                      >
                        <ha-icon icon="mdi:history"></ha-icon>
                      </button>`
                    : nothing
                }
              </div>
            </div>`
          : nothing
      }
      ${
        cfg.sky && L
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
      ${L ? this._renderStage(cfg, L) : nothing}
      <div class="tm"></div>
    </ha-card>`;
  }

  private _renderStage(cfg: Cfg, L: Layout): TemplateResult {
    const rows = this._rows;
    const states = this._hass?.states ?? {};
    const origin = cfg.origin_tracking;
    const place = (box: Box, color: string) =>
      `left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;--c:${color}`;
    const flow = (id: string, box: Box, color: string, type: string, stroke: string) =>
      box.d
        ? svg`<g class="f ${stroke === 'currentColor' ? '' : 'og'}" data-f=${id} data-t=${type} style="--c:${color}"><path class="b" d=${box.d} stroke=${stroke}></path><path class="p" d=${box.d}></path></g>`
        : nothing;
    const gradient = (id: string) =>
      svg`<linearGradient id=${id} gradientUnits="userSpaceOnUse" x1=${L.gx1} x2=${L.gx2} y1="0" y2="0">${cfg.sources.map(
        (_, k) =>
          svg`<stop style="stop-color:${this._sourceColor(k)}"></stop><stop style="stop-color:${this._sourceColor(k)}"></stop>`,
      )}</linearGradient>`;

    const rowView = rows.map((row, i) => {
      const consumer = row.ci >= 0 ? cfg.consumers[row.ci] : undefined;
      const group = row.kind === 'g' ? cfg.groups[row.gi] : undefined;
      let name: string;
      let icon: string;
      let color = MUTED;
      if (consumer) {
        name = this._name(consumer, '');
        icon = consumer.icon ?? states[consumer.entity ?? '']?.attributes.icon ?? 'mdi:flash';
        color = consumer.color ?? PALETTE[row.ci % PALETTE.length];
      } else if (group) {
        name = group.name ?? group.id;
        icon = group.icon ?? 'mdi:folder-outline';
        color = group.color ?? PALETTE[(row.gi + 5) % PALETTE.length];
      } else if (row.kind === 'o') {
        name = this._t('others', row.members!.length);
        icon = 'mdi:dots-horizontal-circle-outline';
      } else {
        name = this._t('untracked');
        icon = 'mdi:help-circle-outline';
      }
      const first = consumer
        ? consumer.solar_first
        : !!row.members?.length && row.members.every((m) => cfg.consumers[m].solar_first);
      return { row, i, name, color, icon: row.head ? 'mdi:chevron-down' : icon, first };
    });

    return html`<div
      class="stage ${L.compact ? 'cp' : ''} ${
        !L.compact && rows.length > 16 ? 'dense' : ''
      } ${cfg.particles ? '' : 'nop'} ${cfg.animation_fps > 0 ? 'stp' : ''}"
      style="height:${L.h}px"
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
        ${origin ? svg`<defs>${gradient('gr')}${gradient('gf')}</defs>` : nothing}
        ${cfg.sources.map((s, k) =>
          flow('s' + k, L.src[k], this._sourceColor(k), s.type, 'currentColor'),
        )}
        ${rowView.map((view) =>
          flow(
            view.row.id,
            L.rows[view.i],
            view.color,
            '',
            origin ? `url(#${view.first ? 'gf' : 'gr'})` : 'currentColor',
          ),
        )}
        <circle class="rb" cx=${L.hx} cy=${L.hy} r=${L.r - 3}></circle>
        <g transform="rotate(-90 ${L.hx} ${L.hy})">
          ${cfg.sources.map(
            (_, k) =>
              svg`<circle class="rg" cx=${L.hx} cy=${L.hy} r=${L.r - 3} pathLength="100" style="stroke:${this._sourceColor(k)}"></circle>`,
          )}
        </g>
      </svg>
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
          <ha-icon icon=${s.icon ?? SOURCE_ICON[s.type]}></ha-icon>
          <div class="tx">
            <span class="nm">${name}</span><span class="v"></span>${
              s.soc_entity || s.forecast_entity ? html`<span class="s2 e"></span>` : nothing
            }
          </div>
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
        ><span class="s2 e"></span>
      </div>
      ${rowView.map(
        ({ row, i, name, color, icon }) =>
          html`<div
            class="n nc ${row.head ? 'head' : ''}"
            data-n=${row.id}
            data-i=${i}
            data-l=${name}
            role="button"
            tabindex="0"
            aria-expanded=${row.members ? String(row.head) : nothing}
            style=${place(L.rows[i], color)}
          >
            ${
              cfg.sparklines && !row.head && row.kind !== 'u'
                ? html`<svg class="sp" viewBox="0 0 ${SPARK - 1} 20" preserveAspectRatio="none">
                    <path></path>
                  </svg>`
                : nothing
            }
            <ha-icon icon=${icon}></ha-icon>
            <div class="tx">
              <span class="nm">${name}</span>${
                row.head
                  ? nothing
                  : html`<span class="s2"><span class="o"></span><span class="e"></span></span>`
              }
            </div>
            <span class="v"></span>
          </div>`,
      )}
    </div>`;
  }

  /** After a structural render: grabs the elements once and repaints every value. */
  protected updated(): void {
    const root = this.renderRoot;
    const flows = new Map<string, SVGElement>();
    root.querySelectorAll<SVGElement>('[data-f]').forEach((el) => flows.set(el.dataset.f!, el));
    const old = new Map(this._items.map((it) => [it.id, it.cur]));
    this._hl = null;
    this._items = Array.from(root.querySelectorAll<HTMLElement>('[data-n]'), (el) => {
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
        e: el.querySelector('.e'),
        o: el.querySelector('.o'),
        f: flows.get(id) ?? null,
        sp: el.querySelector('.sp path'),
        cur,
        from: cur,
        to: cur,
        na: false,
        txt: '',
        aria: '',
        w: -1,
        lv: -1,
        bits: -1,
        pct: null,
        ref: null,
      };
    });
    this._stage = root.querySelector('.stage');
    this._stage?.removeAttribute('hl');
    this._stage?.toggleAttribute('paused', !this._active);
    this._stops = Array.from(root.querySelectorAll('linearGradient'), (g) =>
      Array.from(g.children),
    );
    this._ring = Array.from(root.querySelectorAll<SVGElement>('.rg'));
    this._stEl = root.querySelector('.st');
    this._chips = Array.from(root.querySelectorAll('.cv'), (el) => ({ el, ref: null }));
    this._costEl = root.querySelector('.cc');
    this._savedEl = root.querySelector('.cs');
    this._skyEl = root.querySelector('.sky');
    this._mixKey = this._status = this._moneyTxt = '';
    this._skyT = 0;
    this._sparkDirty = true;
    if (!this._m || !this._L) return;
    this._target(this._m, false);
    const cfg = this._cfg!;
    if (cfg.sparklines && !this._spFilled && this._hass?.callWS && !this._L.compact) {
      this._spFilled = true;
      this._loadDay().then((day) => this._fillSparks(day), noHistory);
    }
  }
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
  });
  console.info(`%c POWERWEAVE %c v${VERSION} `, 'background:#006fff;color:#fff', '');
}
