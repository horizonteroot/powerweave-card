import type { FocusApi, Overlay } from './api';

const POINTS = 60;

// Every rule is scoped to the overlay: the style element lives in the card's shadow root.
const CSS = `
.fo{position:absolute;left:0;top:0;width:100%;height:100%;z-index:3;display:flex;align-items:center;justify-content:center;opacity:1}
.fo .bk{position:absolute;left:0;top:0;width:100%;height:100%;background:var(--ha-card-background,var(--card-background-color,#fff));opacity:.86}
.fo .pn{position:relative;box-sizing:border-box;width:min(360px,100% - 24px);max-height:calc(100% - 16px);overflow:auto;padding:16px;border-radius:16px;border:1px solid var(--divider-color);background:var(--ha-card-background,var(--card-background-color,#fff));transform-origin:0 0}
.fo .hd{display:flex;align-items:center;margin:0 0 8px}
.fo .hd ha-icon{display:flex;color:var(--c);margin-right:8px}
.fo .hd b{flex:1;font-size:16px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fo .pw{font-size:34px;font-weight:300;line-height:1.2;font-variant-numeric:tabular-nums}
.fo .kv{display:flex;flex-wrap:wrap;margin:4px 0 10px;font-size:13px;color:var(--secondary-text-color)}
.fo .kv span{margin-right:14px}
.fo svg{display:block;width:100%;height:56px}
.fo path{fill:none;stroke:var(--c);stroke-width:1.5;vector-effect:non-scaling-stroke}
.fo .ax{display:flex;justify-content:space-between;font-size:9px;color:var(--secondary-text-color)}
.fo .ac{display:flex;margin-top:12px}
.fo button{min-width:44px;height:44px;margin-right:8px;padding:0 14px;border:0;border-radius:22px;font:inherit;font-size:13px;cursor:pointer;color:var(--primary-text-color);background:var(--secondary-background-color)}
.fo button[on]{color:var(--text-primary-color,#fff);background:var(--c)}
.fo .x{margin:0;padding:0;font-size:20px;line-height:1}
`;

/** Line through a day of 5-minute values, averaged down to at most 60 points. */
export function dayPath(series: ArrayLike<number>): string {
  const size = series.length / POINTS;
  const values: number[] = [];
  let max = 0;
  for (let i = 0; i < POINTS; i++) {
    let sum = 0;
    let count = 0;
    for (let j = Math.floor(i * size); j < Math.floor((i + 1) * size); j++) {
      const value = series[j];
      if (value === value) {
        sum += value;
        count++;
      }
    }
    values.push(count ? sum / count : 0);
    max = Math.max(max, values[i]);
  }
  if (max <= 0) return '';
  return values
    .map((value, i) => `${i ? 'L' : 'M'}${i} ${(38 - (value / max) * 36).toFixed(1)}`)
    .join('');
}

/** Opens the detail view of one consumer inside the card. */
export function openFocus(card: HTMLElement, api: FocusApi): Overlay {
  const node = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '') => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const root = node('div', 'fo');
  const style = node('style', '', CSS);
  const back = node('div', 'bk');
  const panel = node('div', 'pn');
  panel.style.setProperty('--c', api.color);
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', api.title);

  const head = node('div', 'hd');
  const icon = document.createElement('ha-icon');
  icon.setAttribute('icon', api.icon);
  const close = node('button', 'x', '×');
  close.title = api.t('close');
  close.setAttribute('aria-label', api.t('close'));
  head.append(icon, node('b', '', api.title), close);

  const power = node('div', 'pw', api.power());
  const facts = node('div', 'kv');
  if (api.energy) facts.append(node('span', '', api.t('energy_today') + ' ' + api.energy));
  if (api.solar) facts.append(node('span', '', api.solar));
  panel.append(head, power, facts);

  const d = dayPath(api.series);
  if (d) {
    const chart = node('div');
    chart.innerHTML = `<svg viewBox="0 0 ${POINTS - 1} 40" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg><div class="ax"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>`;
    panel.append(chart);
  }

  const actions = node('div', 'ac');
  let toggle: HTMLButtonElement | undefined;
  if (api.control) {
    toggle = node('button', '', api.t('control'));
    toggle.toggleAttribute('on', api.control.on());
    toggle.addEventListener('click', () => api.control!.toggle());
    actions.append(toggle);
  }
  const more = node('button', '', api.t('more_info'));
  more.addEventListener('click', () => api.moreInfo());
  actions.append(more);
  panel.append(actions);
  root.append(style, back, panel);
  card.append(root);

  // FLIP: the panel starts over the row it comes from. Only transform and opacity move.
  const to = panel.getBoundingClientRect();
  const from = api.from;
  const start =
    to.width && to.height && !api.lite
      ? `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width},${from.height / to.height})`
      : 'none';
  const frames = [
    { transform: start, opacity: 0 },
    { transform: 'none', opacity: 1 },
  ];
  const timing = { duration: api.lite ? 150 : 240, easing: 'cubic-bezier(.2,0,0,1)' };
  panel.animate?.(frames, timing);
  back.animate?.([{ opacity: 0 }, { opacity: 0.86 }], timing);

  let open = true;
  const done = (): void => {
    root.remove();
    api.closed();
  };
  const shut = (): void => {
    if (!open) return;
    open = false;
    document.removeEventListener('keydown', onKey);
    const leaving = root.isConnected ? panel.animate?.(frames.slice().reverse(), timing) : null;
    back.animate?.([{ opacity: 0.86 }, { opacity: 0 }], { ...timing, fill: 'forwards' });
    if (leaving) leaving.onfinish = done;
    else done();
  };
  const onKey = (ev: KeyboardEvent): void => {
    if (ev.key === 'Escape') shut();
  };
  back.addEventListener('click', shut);
  close.addEventListener('click', shut);
  // Clicks inside the overlay never reach the rows underneath.
  root.addEventListener('click', (ev) => ev.stopPropagation());
  root.addEventListener('pointerdown', (ev) => ev.stopPropagation());
  document.addEventListener('keydown', onKey);
  close.focus();

  let shown = '';
  return {
    update: () => {
      const text = api.power();
      if (text !== shown) power.textContent = shown = text;
      if (toggle && api.control) toggle.toggleAttribute('on', api.control.on());
    },
    close: shut,
  };
}
