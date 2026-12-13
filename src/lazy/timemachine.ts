import type { TimeApi, TimeMachine } from './api';

const SLOT = 300000;
const SLOTS = 288;
/** The whole day plays in this many ms, drawing at most one frame every FRAME ms. */
const PLAY = 10000;
const FRAME = 33;

// Every rule is scoped to the host: the style element lives in the card's shadow root.
const CSS = `
.tm .w{display:flex;align-items:center;margin-top:10px}
.tm .w>*+*{margin-left:8px}
.tm button{border:0;border-radius:14px;min-width:28px;height:28px;padding:0 8px;font:inherit;font-size:12px;cursor:pointer;color:var(--primary-text-color);background:var(--secondary-background-color)}
.tm button[on]{color:var(--text-primary-color,#fff);background:var(--primary-color)}
.tm .bar{position:relative;flex:1;height:34px;border-radius:8px;overflow:hidden;cursor:ew-resize;touch-action:none;outline:0;background:var(--secondary-background-color)}
.tm .bar:focus-visible{box-shadow:0 0 0 2px var(--primary-color)}
.tm .bg{position:absolute;left:0;top:0;width:100%;height:100%;opacity:.45}
.tm svg{position:absolute;left:0;top:0;width:100%;height:100%}
.tm path{fill:none;stroke:var(--primary-text-color);stroke-width:1.5;vector-effect:non-scaling-stroke}
.tm .fc{stroke-dasharray:3 3;opacity:.45}
.tm .cur{position:absolute;top:0;width:2px;height:100%;margin-left:-1px;background:var(--primary-text-color);display:none}
.tm .tl{min-width:38px;font-size:12px;font-variant-numeric:tabular-nums;text-align:center}
.tm .ax{display:flex;justify-content:space-between;margin:2px 82px 0 36px;font-size:9px;color:var(--secondary-text-color)}
`;

/** Builds a CSS gradient with one hard-edged stripe per run of slots. */
export function stripes(dominant: number[], colors: string[]): string {
  const parts: string[] = [];
  let from = 0;
  for (let i = 1; i <= SLOTS; i++) {
    const current = i < dominant.length ? dominant[i] : -1;
    const previous = i - 1 < dominant.length ? dominant[i - 1] : -1;
    if (i === SLOTS || current !== previous) {
      const color = previous >= 0 ? colors[previous] : 'transparent';
      parts.push(
        `${color} ${((from / SLOTS) * 100).toFixed(2)}% ${((i / SLOTS) * 100).toFixed(2)}%`,
      );
      from = i;
    }
  }
  return `linear-gradient(90deg,${parts.join(',')})`;
}

/** Line through one value per slot, scaled to a 288 x 100 box. */
export function line(values: number[], max: number): string {
  let d = '';
  let pen = false;
  values.forEach((value, i) => {
    if (value !== value || max <= 0) {
      pen = false;
      return;
    }
    d += `${pen ? 'L' : 'M'}${i + 0.5} ${(96 - (value / max) * 88).toFixed(1)}`;
    pen = true;
  });
  return d;
}

/** Mounts the time bar inside `host`. Everything is plain DOM: no dependencies. */
export function mount(host: HTMLElement, api: TimeApi): TimeMachine {
  const count = api.day.n;
  const dominant: number[] = [];
  const solar: number[] = [];
  const forecast: number[] = [];
  let max = 0;
  for (let i = 0; i < count; i++) {
    const [best, sun, expected] = api.slot(i);
    dominant.push(best);
    solar.push(sun);
    forecast.push(expected);
    max = Math.max(max, sun || 0, expected || 0);
  }
  const hasForecast = forecast.some((value) => value > 0);

  host.innerHTML = `<style>${CSS}</style><div class="w"><button class="pl"></button><div class="bar" role="slider" tabindex="0" aria-valuemin="0"><div class="bg"></div><svg viewBox="0 0 288 100" preserveAspectRatio="none"><path class="fc"/><path class="so"/></svg><div class="cur"></div></div><span class="tl"></span><button class="lv" on></button></div><div class="ax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`;
  const $ = <T extends Element>(selector: string) => host.querySelector<T>(selector)!;
  const play = $<HTMLButtonElement>('.pl');
  const live = $<HTMLButtonElement>('.lv');
  const bar = $<HTMLElement>('.bar');
  const cursor = $<HTMLElement>('.cur');
  const label = $<HTMLElement>('.tl');
  $<HTMLElement>('.bg').style.background = stripes(dominant, api.colors);
  $('.so').setAttribute('d', line(solar, max));
  if (hasForecast) $('.fc').setAttribute('d', line(forecast, max));
  bar.setAttribute('aria-label', api.t('history'));
  bar.setAttribute('aria-valuemax', String(count - 1));
  live.textContent = api.t('live');

  let current = -1;
  let raf = 0;
  let started = 0;
  let drawn = 0;
  let dragging = false;

  const show = (index: number) => {
    if (index === current) return;
    current = index;
    api.scrub(index);
    const on = index >= 0;
    live.toggleAttribute('on', !on);
    cursor.style.display = on ? 'block' : 'none';
    const text = on ? api.time(api.day.start + index * SLOT) : '';
    label.textContent = text;
    if (on) {
      cursor.style.left = (((index + 0.5) / SLOTS) * 100).toFixed(2) + '%';
      bar.setAttribute('aria-valuenow', String(index));
      bar.setAttribute('aria-valuetext', text);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    play.textContent = '▶';
    play.setAttribute('aria-label', api.t('play'));
    play.title = api.t('play');
  };
  const tick = (time: number) => {
    raf = requestAnimationFrame(tick);
    if (time - drawn < FRAME) return;
    drawn = time;
    const index = Math.floor(((time - started) / PLAY) * count);
    if (index >= count - 1) {
      show(count - 1);
      stop();
    } else show(Math.max(0, index));
  };
  const start = () => {
    if (count < 2) return;
    const from = current >= 0 && current < count - 1 ? current : 0;
    started = performance.now() - (from / count) * PLAY;
    drawn = 0;
    play.textContent = '❚❚';
    play.setAttribute('aria-label', api.t('pause'));
    play.title = api.t('pause');
    raf = requestAnimationFrame(tick);
  };
  const at = (ev: PointerEvent) => {
    const rect = bar.getBoundingClientRect();
    const index = Math.floor(((ev.clientX - rect.left) / (rect.width || 1)) * SLOTS);
    show(Math.min(count - 1, Math.max(0, index)));
  };

  stop();
  play.onclick = () => (raf ? stop() : start());
  live.onclick = () => {
    stop();
    show(-1);
  };
  bar.onpointerdown = (ev) => {
    if (!count) return;
    stop();
    dragging = true;
    bar.setPointerCapture?.(ev.pointerId);
    at(ev);
  };
  bar.onpointermove = (ev) => {
    if (dragging) at(ev);
  };
  bar.onpointerup = bar.onpointercancel = () => (dragging = false);
  bar.onkeydown = (ev) => {
    const step = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
    if (!step || !count) return;
    ev.preventDefault();
    stop();
    show(Math.min(count - 1, Math.max(0, (current < 0 ? count - 1 : current) + step)));
  };
  if (!dominant.some((value) => value >= 0)) label.textContent = api.t('no_history');

  return {
    pause: stop,
    destroy() {
      stop();
      host.textContent = '';
    },
  };
}
