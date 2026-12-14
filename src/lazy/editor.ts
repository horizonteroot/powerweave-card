import type * as Lit from 'lit';
import en from '../translations/editor/en.json';
import es from '../translations/editor/es.json';
import type { CardConfig, Hass, Options } from '../types';
import { convertPfcp } from './pfcp';
import { parseYaml } from './yaml';

export interface LitDeps {
  LitElement: typeof Lit.LitElement;
  html: typeof Lit.html;
  css: typeof Lit.css;
  nothing: typeof Lit.nothing;
}

type Obj = Record<string, any>;
type ListKey = 'sources' | 'consumers' | 'groups' | 'chips';
interface Field {
  name: string;
  selector: Obj;
  required?: boolean;
  /** The power entity chosen in this field has no state_class. */
  warn?: boolean;
}

const LANGS: Record<string, Record<string, string>> = { en, es };
const POWER = { entity: { filter: { domain: 'sensor', device_class: 'power' } } };
const sensor = (device_class: string) => ({
  entity: { filter: { domain: 'sensor', device_class } },
});
const ENERGY = sensor('energy');
const ANY = { entity: {} };
const TEXT = { text: {} };
const BOOL = { boolean: {} };
const ACTION = { ui_action: {} };
const number = (min: number, max: number, step = 1) => ({
  number: { min, max, step, mode: 'box' },
});
const field = (name: string, selector: Obj, required = false): Field => ({
  name,
  selector,
  required,
});
const CONTROL = {
  entity: { filter: { domain: ['switch', 'input_boolean', 'button', 'input_button'] } },
};
/** Effects that follow the layout until the user sets them by hand. */
const AUTO = ['sky', 'sparklines', 'time_machine'];
/** Layout thumbnails: [value, recommended size, drawing on a 48 x 30 grid]. */
const THUMBS: [string, string, string][] = [
  ['auto', '', 'M4 5h14v20H4zM22 5h10v9H22zM22 16h10v9H22zM36 5h8v4h-8zM36 11h8v4h-8z'],
  [
    'wide',
    '≥ 640 px',
    'M3 9h10v4H3zM3 17h10v4H3zM20 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0M34 4h11v3H34zM34 10h11v3H34zM34 16h11v3H34zM34 22h11v3H34z',
  ],
  [
    'compact',
    '12 × 6',
    'M9 8h8v4H9zM9 18h8v4H9zM20 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0M31 6h8v3h-8zM31 13h8v3h-8zM31 20h8v3h-8z',
  ],
  ['mini', '12 × 3', 'M6 9h9v5H6zM19 9h9v5h-9zM32 9h9v5h-9zM6 18h36v1.5H6zM6 22h24v1.5H6z'],
  ['tile', '4 × 2', 'M14 9h20v12H14zM18 13h6v4h-6z'],
];
/** Fields that hold a power entity whose statistics feed today's totals. */
const POWER_FIELDS = /^(entity|(import|export|charge|discharge)_entity)$/;
const LOOK = [field('name', TEXT), field('icon', { icon: {} }), field('color', TEXT)];
const ACTIONS = [field('tap_action', ACTION), field('hold_action', ACTION)];

/**
 * Registers the visual editor. Lit is handed over by the card so this chunk never
 * loads a second copy of it.
 */
export function define(lit: LitDeps, defaults: Options): void {
  if (customElements.get('powerweave-card-editor')) return;
  const { LitElement, html, css, nothing } = lit;

  class PowerWeaveCardEditor extends LitElement {
    static properties = {
      hass: { attribute: false },
      _config: { state: true },
      _open: { state: true },
      _message: { state: true },
    };

    static styles = css`
      ha-expansion-panel {
        display: block;
        margin-bottom: 8px;
      }
      .it {
        display: flex;
        align-items: center;
        margin-top: 6px;
        border-radius: 8px;
        background: var(--secondary-background-color);
      }
      .it[over] {
        outline: 2px dashed var(--primary-color);
      }
      .it ha-icon {
        --mdc-icon-size: 18px;
      }
      .hdl {
        padding: 6px;
        cursor: grab;
        color: var(--secondary-text-color);
      }
      button {
        border: 0;
        padding: 8px 6px;
        font: inherit;
        color: var(--primary-text-color);
        background: none;
        cursor: pointer;
      }
      .ttl {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-align: left;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .add {
        margin-top: 8px;
        color: var(--primary-color);
        font-weight: 500;
      }
      ha-form {
        display: block;
        padding: 8px 0 12px;
      }
      textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 140px;
        font-family: var(--code-font-family, monospace);
      }
      h4 {
        margin: 12px 0 0;
      }
      .lay {
        display: flex;
        flex-wrap: wrap;
        margin: 4px -3px 2px;
      }
      .lay button {
        flex: 1;
        min-width: 84px;
        margin: 0 3px 6px;
        padding: 6px 4px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        font-size: 12px;
      }
      .lay button[on] {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      .lay svg {
        display: block;
        width: 60px;
        height: 38px;
        margin: 0 auto 2px;
        fill: currentColor;
        opacity: 0.7;
      }
      .lay small {
        display: block;
        color: var(--secondary-text-color);
      }
      p {
        margin: 6px 0;
        color: var(--secondary-text-color);
      }
    `;

    declare hass?: Hass;
    declare _config?: CardConfig;
    declare _open: string;
    declare _message: string;
    private _drag?: { key: ListKey; index: number };

    constructor() {
      super();
      this._open = '';
      this._message = '';
    }

    setConfig(config: CardConfig): void {
      this._config = config;
    }

    private _t = (key: string): string => {
      const lang = this.hass?.locale?.language ?? this.hass?.language ?? 'en';
      const strings = LANGS[lang] ?? LANGS[lang.split('-')[0]] ?? en;
      return strings[key] ?? (en as Record<string, string>)[key] ?? '';
    };

    private _label = (schema: Field): string => this._t('l.' + schema.name) || schema.name;

    private _helper = (schema: Field): string | undefined => {
      let text = this._t('h.' + schema.name);
      if (schema.warn) text = '⚠ ' + this._t('no_state_class') + ' ' + text;
      // The level in effect on this device, as the last card on screen reported it.
      const now = (window as any).powerweaveLevel;
      if (schema.name === 'performance_mode' && now)
        text += ' ' + this._t('level_now').replace('{level}', this._t(now.level));
      return text || undefined;
    };

    private _onLevel = (): void => this.requestUpdate();

    connectedCallback(): void {
      super.connectedCallback();
      window.addEventListener('powerweave-level', this._onLevel);
    }

    disconnectedCallback(): void {
      super.disconnectedCallback();
      window.removeEventListener('powerweave-level', this._onLevel);
    }

    private _select(name: string, values: string[]): Field {
      return field(name, {
        select: {
          mode: 'dropdown',
          options: values.map((value) => ({ value, label: this._t(value) })),
        },
      });
    }

    private _fire(config: CardConfig): void {
      const clean: Obj = {};
      for (const [key, value] of Object.entries(config)) {
        const empty = value === '' || value == null || (Array.isArray(value) && !value.length);
        if (!empty && ((defaults as Obj)[key] !== value || AUTO.includes(key))) clean[key] = value;
      }
      this._config = clean as CardConfig;
      this.dispatchEvent(
        new CustomEvent('config-changed', {
          detail: { config: clean },
          bubbles: true,
          composed: true,
        }),
      );
    }

    private _items(key: ListKey): Obj[] {
      return ((this._config as Obj)?.[key] as Obj[] | undefined) ?? [];
    }

    private _setList(key: ListKey, items: Obj[]): void {
      this._fire({ ...this._config!, [key]: items });
    }

    private _move(key: ListKey, from: number, to: number): void {
      const items = [...this._items(key)];
      if (to < 0 || to >= items.length || from === to) return;
      items.splice(to, 0, items.splice(from, 1)[0]);
      this._open = '';
      this._setList(key, items);
    }

    /** Marks the power fields whose entity has no state_class, so no statistics. */
    private _warn(item: Obj, fields: Field[]): Field[] {
      return fields.map((entry) => {
        const state = POWER_FIELDS.test(entry.name)
          ? this.hass?.states[item[entry.name]]
          : undefined;
        return state && !state.attributes.state_class ? { ...entry, warn: true } : entry;
      });
    }

    /** Each energy counter sits next to its power entity; then how they are read. */
    private _reset(): Field {
      return this._select('energy_reset', ['auto', 'daily', 'cumulative']);
    }

    private _schema(key: ListKey, item: Obj): Field[] {
      if (key === 'sources') {
        const fields = [this._select('type', ['solar', 'grid', 'battery', 'generator'])];
        fields[0].required = true;
        fields.push(field('entity', POWER));
        if (item.type === 'grid')
          fields.push(
            field('import_entity', POWER),
            field('import_energy_entity', ENERGY),
            field('export_entity', POWER),
            field('export_energy_entity', ENERGY),
            this._reset(),
            field('outage_entity', { entity: { filter: { domain: 'binary_sensor' } } }),
          );
        else if (item.type === 'battery')
          fields.push(
            field('discharge_entity', POWER),
            field('discharge_energy_entity', ENERGY),
            field('charge_entity', POWER),
            field('charge_energy_entity', ENERGY),
            this._reset(),
            field('soc_entity', sensor('battery')),
          );
        else fields.push(field('energy_entity', ENERGY), this._reset());
        if (item.type === 'solar') fields.push(field('forecast_entity', POWER));
        return this._warn(item, [...fields, ...LOOK, field('invert', BOOL), ...ACTIONS]);
      }
      if (key === 'consumers') {
        const groups = this._items('groups').map((g) => ({ value: g.id, label: g.name ?? g.id }));
        return this._warn(item, [
          field('entity', POWER, true),
          field('energy_entity', ENERGY),
          this._reset(),
          ...LOOK,
          field('group', { select: { mode: 'dropdown', custom_value: true, options: groups } }),
          field('secondary_entity', ANY),
          field('control_entity', CONTROL),
          field('control_confirm', BOOL),
          field('threshold', number(0, 100000)),
          field('solar_first', BOOL),
          field('invert', BOOL),
          ...ACTIONS,
        ]);
      }
      if (key === 'groups') return [field('id', TEXT, true), ...LOOK, field('collapsed', BOOL)];
      return [
        field('entity', sensor('energy'), true),
        field('name', TEXT),
        field('icon', { icon: {} }),
      ];
    }

    private _form(data: Obj, schema: Field[], changed: (value: Obj) => void) {
      return html`<ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${schema}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${(ev: CustomEvent) => {
          ev.stopPropagation();
          changed(ev.detail.value);
        }}
      ></ha-form>`;
    }

    private _list(key: ListKey, blank: Obj) {
      const items = this._items(key);
      const button = (icon: string, label: string, run: () => void) =>
        html`<button title=${this._t(label)} aria-label=${this._t(label)} @click=${run}>
          <ha-icon icon=${icon}></ha-icon>
        </button>`;
      return html`${items.map((item, index) => {
          const id = key + index;
          const state = this.hass?.states[item.entity ?? ''];
          const title =
            item.name ??
            state?.attributes.friendly_name ??
            item.entity ??
            item.id ??
            (item.type ? this._t(item.type) : this._t('untitled'));
          return html`<div
              class="it"
              draggable="true"
              @dragstart=${(ev: DragEvent) => {
                this._drag = { key, index };
                ev.dataTransfer?.setData('text/plain', id);
              }}
              @dragover=${(ev: DragEvent) => {
                if (this._drag?.key !== key) return;
                ev.preventDefault();
                (ev.currentTarget as Element).setAttribute('over', '');
              }}
              @dragleave=${(ev: DragEvent) => (ev.currentTarget as Element).removeAttribute('over')}
              @drop=${(ev: DragEvent) => {
                ev.preventDefault();
                (ev.currentTarget as Element).removeAttribute('over');
                if (this._drag?.key === key) this._move(key, this._drag.index, index);
                this._drag = undefined;
              }}
            >
              <ha-icon class="hdl" icon="mdi:drag" title=${this._t('drag')}></ha-icon>
              <button
                class="ttl"
                aria-expanded=${this._open === id}
                @click=${() => (this._open = this._open === id ? '' : id)}
              >
                ${title}
              </button>
              ${button('mdi:arrow-up', 'up', () => this._move(key, index, index - 1))}
              ${button('mdi:arrow-down', 'down', () => this._move(key, index, index + 1))}
              ${button('mdi:content-copy', 'duplicate', () => {
                const copy = [...items];
                copy.splice(index + 1, 0, { ...item });
                this._setList(key, copy);
              })}
              ${button('mdi:delete-outline', 'delete', () => {
                this._open = '';
                this._setList(
                  key,
                  items.filter((_, i) => i !== index),
                );
              })}
            </div>
            ${
              this._open === id
                ? this._form(item, this._schema(key, item), (value) => {
                    const copy = [...items];
                    copy[index] = value;
                    this._setList(key, copy);
                  })
                : nothing
            }`;
        })}
        <button
          class="add"
          @click=${() => {
            this._open = key + items.length;
            this._setList(key, [...items, blank]);
          }}
        >
          + ${this._t('add')}
        </button>`;
    }

    private _import = (): void => {
      const text = this.renderRoot.querySelector('textarea')!.value;
      try {
        const converted = convertPfcp(parseYaml(text));
        const merged: Obj = { ...this._config, ...converted };
        for (const key of ['sources', 'home', 'consumers'])
          if (!(key in converted)) delete merged[key];
        this._fire(merged as CardConfig);
        this._message = this._t('import.ok')
          .replace('{0}', String(converted.sources?.length ?? 0))
          .replace('{1}', String(converted.consumers?.length ?? 0));
      } catch (err) {
        this._message = this._t('import.error').replace('{0}', (err as Error).message);
      }
    };

    protected render() {
      const config = this._config;
      if (!config || !this.hass) return nothing;
      const data = { ...defaults, ...config };
      const panel = (name: string, body: unknown, expanded = false) =>
        html`<ha-expansion-panel outlined .expanded=${expanded} .header=${this._t('sec.' + name)}>
          ${body}
        </ha-expansion-panel>`;
      // An effect that follows the layout stays that way until its switch is touched.
      const options = (schema: Field[]) =>
        this._form(data, schema, (value) => {
          const next: Obj = { ...value };
          for (const key of AUTO)
            if (!(key in config) && next[key] === (data as Obj)[key]) delete next[key];
          this._fire(next as CardConfig);
        });
      const chosen: string = config.layout ?? 'auto';
      const current = chosen === 'extended' ? 'wide' : chosen;
      return html`
        ${panel('sources', this._list('sources', { type: 'solar' }), true)}
        ${panel(
          'home',
          this._form(
            config.home ?? {},
            this._warn(config.home ?? {}, [
              field('entity', POWER),
              field('energy_entity', ENERGY),
              this._reset(),
              ...LOOK,
              ...ACTIONS,
            ]),
            (home) => this._fire({ ...config, home }),
          ),
        )}
        ${panel('consumers', this._list('consumers', {}), true)}
        ${panel('groups', this._list('groups', { id: 'group' + (this._items('groups').length + 1) }))}
        ${panel(
          'layout',
          html`<p>${this._t('layout.help')}</p>
            <div class="lay" role="radiogroup" aria-label=${this._t('sec.layout')}>
              ${THUMBS.map(
                ([value, size, d]) =>
                  html`<button
                    role="radio"
                    aria-checked=${current === value}
                    ?on=${current === value}
                    title=${this._t('layout.' + value)}
                    @click=${() => this._fire({ ...config, layout: value as CardConfig['layout'] })}
                  >
                    <svg viewBox="0 0 48 30" aria-hidden="true"><path d=${d}></path></svg>
                    ${this._t(value)}<small>${size || this._t('layout.any')}</small>
                  </button>`,
              )}
            </div>
            <p>${this._t('layout.' + current)}</p>
            ${options([
              this._select('metric', ['home', 'solar', 'grid', 'self_consumption', 'battery']),
              this._select('orientation', ['auto', 'horizontal', 'vertical']),
              field('compact_width', number(200, 1200)),
              field('title', TEXT),
              field('show_status', BOOL),
              field('max_visible', number(1, 200)),
              field('min_power', number(0, 100000)),
              field('show_untracked', BOOL),
              field('untracked_min_power', number(0, 100000)),
              field('sort_by_power', BOOL),
              field('sort_hysteresis', number(0, 100)),
              field('sort_hold', number(0, 3600)),
              field('kilo_threshold', number(0, 1000000)),
              field('watt_decimals', number(0, 3)),
              field('kilo_decimals', number(0, 3)),
            ])}`,
        )}
        ${panel(
          'origin',
          options([
            field('origin_tracking', BOOL),
            this._select('origin_model', ['proportional', 'priority']),
          ]),
        )}
        ${panel(
          'sky',
          options([
            field('sky', BOOL),
            field('sun_entity', { entity: { filter: { domain: 'sun' } } }),
          ]),
        )}
        ${panel(
          'money',
          html`${options([field('price_entity', ANY), field('export_price_entity', ANY)])}
            <h4>${this._t('sec.chips')}</h4>
            ${this._list('chips', {})}`,
        )}
        ${panel('time', options([field('time_machine', BOOL), field('sparklines', BOOL)]))}
        ${panel('focus', options([field('focus', BOOL)]))}
        ${panel(
          'moments',
          options([
            field('moments', BOOL),
            field('pulse_threshold', number(0, 100000, 50)),
            field('confetti', BOOL),
          ]),
        )}
        ${panel('ambient', options([this._select('display_mode', ['normal', 'ambient'])]))}
        ${panel(
          'style',
          options([
            this._select('style', ['aurora', 'minimal', 'blueprint']),
            field('flow_min_width', number(0.5, 20, 0.5)),
            field('flow_max_width', number(1, 40, 0.5)),
          ]),
        )}
        ${panel(
          'performance',
          options([
            this._select('performance_mode', ['auto', 'full', 'reduced', 'lite']),
            field('particles', BOOL),
            field('particle_duration_min', number(0.1, 10, 0.1)),
            field('particle_duration_max', number(0.1, 30, 0.1)),
            field('particle_reference_power', number(100, 100000, 100)),
            field('update_interval', number(0, 10000, 50)),
            field('smoothing', number(0, 2000, 50)),
            field('debug', BOOL),
          ]),
        )}
        ${panel(
          'import',
          html`<p>${this._t('import.help')}</p>
            <textarea spellcheck="false" aria-label=${this._t('sec.import')}></textarea>
            <button class="add" @click=${this._import}>${this._t('import.button')}</button>
            <p role="status">${this._message}</p>`,
        )}
      `;
    }
  }

  customElements.define('powerweave-card-editor', PowerWeaveCardEditor);
}
