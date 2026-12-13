import { css, unsafeCSS } from 'lit';

/** Steps of the particle keyframes: the flow curve as this many straight pieces. */
const STEPS = 20;

/**
 * Height of the flow curve at a fraction `p` of its length. A flow is the cubic
 * `M x1 y1 C mx y1 mx y2 x2 y2`, with mx half way: the same curve for every flow once
 * both axes are scaled to 0..1.
 */
export function curve(p: number): number {
  let low = 0;
  let high = 1;
  for (let i = 0; i < 24; i++) {
    const t = (low + high) / 2;
    if (1.5 * t * (1 - t) + t * t * t < p) low = t;
    else high = t;
  }
  const t = (low + high) / 2;
  return 3 * t * t - 2 * t * t * t;
}

/**
 * Keyframes that carry a dot along a flow with one transform animation. A single
 * animation per element runs on the compositor; an animated dot inside an animated
 * element (one axis each) made the browser recalculate styles on every frame.
 */
function along(name: string, vertical: boolean): string {
  let frames = '';
  for (let i = 0; i <= STEPS; i++) {
    const p = i / STEPS;
    const q = Math.round(curve(p) * 1000) / 1000;
    // Fades in and out over the first and last tenth of the way.
    const edge = Math.min(i, STEPS - i);
    frames += `${(i * 100) / STEPS}%{transform:translate(calc(var(--dx)*${vertical ? q : p}),calc(var(--dy)*${vertical ? p : q}));opacity:${edge > 1 ? 1 : edge / 2}}`;
  }
  return `@keyframes ${name}{${frames}}`;
}

/*
 * Rules of the house: only transform and opacity are ever animated, there are no
 * filters, blurs or shadows in motion, and nothing newer than Chrome 90 / Safari 14.
 */
export const styles = css`
  :host {
    display: block;
    height: 100%;
  }
  ha-card {
    position: relative;
    box-sizing: border-box;
    height: 100%;
    padding: 12px 12px 10px;
    overflow: hidden;
    contain: layout paint style;
    font-variant-numeric: tabular-nums;
  }
  ha-card[fit] {
    overflow-y: auto;
  }
  ha-card[dim] > * {
    opacity: 0.55;
  }
  ha-card > * {
    transition: opacity 0.15s linear;
  }

  /* Header */
  .hd {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 8px;
  }
  .tt {
    flex: 1;
    min-width: 110px;
  }
  .ti,
  .st,
  .nm,
  .s2 {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ti {
    font-size: 18px;
    font-weight: 500;
  }
  .st,
  .s2 {
    color: var(--secondary-text-color);
  }
  .st {
    font-size: 12px;
  }
  .bd {
    margin-left: 6px;
    padding: 1px 7px;
    border: 1px solid;
    border-radius: 9px;
    font-size: 11px;
    font-weight: 500;
    vertical-align: 2px;
    color: var(--energy-solar-color, #ff9800);
  }
  .bd:empty {
    display: none;
  }
  .bd[warn] {
    color: var(--error-color, #db4437);
  }
  .ch {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    margin: 2px 0 2px 6px;
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 12px;
    white-space: nowrap;
    background: var(--secondary-background-color);
  }
  .chip ha-icon {
    margin-right: 4px;
  }
  .chip b {
    margin-left: 4px;
  }
  .chip ha-icon,
  .tb ha-icon {
    --mdc-icon-size: 16px;
  }
  .tb {
    min-width: 28px;
    height: 28px;
    margin-left: 4px;
    padding: 0 6px;
    border: 0;
    border-radius: 14px;
    font: inherit;
    font-size: 12px;
    color: var(--secondary-text-color);
    background: none;
    cursor: pointer;
  }
  .tb[on] {
    color: var(--primary-color);
  }

  /* Sky */
  .sky {
    display: block;
    width: 100%;
    height: 58px;
    margin-bottom: 8px;
    border-radius: 10px;
    background: linear-gradient(rgba(120, 180, 255, 0.22), rgba(120, 180, 255, 0));
  }
  .sky[night] {
    background: linear-gradient(#0b1533, #1c2c58);
  }
  .sky text {
    font-size: 10px;
    fill: var(--secondary-text-color);
  }
  .sky[night] text {
    fill: #c9d4f5;
  }
  .arc {
    fill: none;
    stroke: var(--secondary-text-color);
    stroke-opacity: 0.45;
    stroke-dasharray: 2 4;
  }
  .su {
    fill: var(--energy-solar-color, #ff9800);
  }
  .mo {
    fill: #e8ecf8;
  }
  .mo,
  .sky[night] .su,
  .sky[off] {
    display: none;
  }
  .sky[night] .mo {
    display: inline;
  }

  /* Stage and flows */
  .body {
    display: flex;
  }
  .stage {
    position: relative;
    flex: none;
  }
  .fl {
    position: absolute;
    left: 0;
    top: 0;
    overflow: visible;
  }
  .f {
    color: var(--c);
    --w: 0px;
  }
  .f path,
  path.f {
    fill: none;
    stroke-linecap: round;
  }
  .f[data-t='grid'][rev] {
    color: var(--energy-grid-return-color, #8353d1);
  }
  .b {
    stroke: currentColor;
    stroke-width: var(--w);
    opacity: 0.6;
  }
  /* Origin split across the width: a solar stroke next to a stroke for the rest. */
  .sf {
    --sr: var(--sf, 0);
  }
  .sx .bs {
    stroke: var(--so);
    stroke-width: calc(var(--w) * var(--sr, 0));
    transform: translateY(calc(var(--w) * (var(--sr, 0) - 1) / 2));
    opacity: 0.8;
  }
  .sx .og .b {
    stroke: var(--gc);
    stroke-width: calc(var(--w) * (1 - var(--sr, 0)));
    transform: translateY(calc(var(--w) * var(--sr, 0) / 2));
    opacity: 0.8;
  }
  [off] .bs {
    display: none;
  }
  .stage [off] .b,
  .stage .b[off] {
    stroke: currentColor !important;
    stroke-width: 1px;
    transform: none;
    opacity: 0.2;
  }
  .f[out] .b {
    stroke: var(--disabled-text-color, #9e9e9e);
    stroke-width: 2px;
    stroke-dasharray: 2 8;
    opacity: 0.8;
  }

  /* Particles: one element and one transform animation each, along the flow curve */
  .pt {
    position: absolute;
    width: 0;
    height: 0;
    pointer-events: none;
    animation: px var(--d, 3s) linear infinite;
  }
  .pt::before {
    content: '';
    position: absolute;
    left: -2.5px;
    top: -2.5px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--c);
  }
  .pt.og::before {
    background: var(--primary-text-color);
  }
  .pt.vy {
    animation-name: py;
  }
  .pt.d2 {
    animation-delay: calc(var(--d, 3s) / -2);
  }
  .pt[rev] {
    animation-direction: reverse;
  }
  .stage[paused] .pt {
    animation-play-state: paused;
  }
  .pt[off],
  .nop .pt {
    display: none;
  }
  ${unsafeCSS(along('px', false) + along('py', true))}
  @keyframes pulse {
    from {
      transform: scale(0.4);
      opacity: 0.7;
    }
    to {
      transform: scale(3.2);
      opacity: 0;
    }
  }

  .stage[hl] .f:not([on]),
  .stage[hl] .n:not([on]),
  .stage[hl] .pt:not([on]) {
    opacity: 0.22;
  }
  .f,
  .n {
    transition: opacity 0.15s linear;
  }
  .rb {
    fill: var(--card-background-color, #fff);
    stroke: var(--divider-color, #ddd);
    stroke-width: 5px;
  }
  .rg {
    fill: none;
    stroke-width: 5px;
    stroke-dasharray: 0 100;
  }

  /* Nodes */
  .n {
    position: absolute;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto auto;
    align-content: center;
    align-items: center;
    column-gap: 8px;
    border-radius: 10px;
    outline: 0;
    line-height: 1.25;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .n:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .n > ha-icon {
    grid-row: 1 / span 3;
    color: var(--c);
    --mdc-icon-size: 20px;
  }
  .nm,
  .s2 {
    grid-column: 2;
  }
  .nm {
    font-size: 12px;
  }
  .s2 {
    font-size: 10px;
  }
  .s2:empty {
    display: none;
  }
  .v {
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
  }
  .nc .v {
    grid-column: 3;
    grid-row: 1 / span 3;
  }
  .ns {
    padding: 0 8px;
    background: var(--secondary-background-color);
  }
  .ns .v {
    grid-column: 2;
    font-size: 14px;
  }
  .nh {
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-radius: 50%;
    line-height: 1.2;
  }
  .nh .v {
    font-size: 14px;
  }
  .nc {
    padding: 0 6px 0 8px;
    overflow: hidden;
  }
  .head .nm {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .head > ha-icon {
    --mdc-icon-size: 16px;
  }
  /* Sparkline: a clipped pseudo-element, so it costs no node */
  .spk .nc::before {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 70%;
    opacity: 0.16;
    background: var(--c);
    -webkit-clip-path: var(--sp, inset(100%));
    clip-path: var(--sp, inset(100%));
    pointer-events: none;
  }
  /* Long lists write the second line into an attribute instead of an element */
  .nm[data-s]::after {
    content: attr(data-s);
    display: block;
    overflow: hidden;
    font-size: 10px;
    color: var(--secondary-text-color);
    text-overflow: ellipsis;
  }
  .ct {
    grid-column: 4;
    grid-row: 1 / span 3;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: var(--secondary-text-color);
    background: var(--secondary-background-color);
    cursor: pointer;
    --mdc-icon-size: 16px;
  }
  .ct[on] {
    color: var(--text-primary-color, #fff);
    background: var(--c);
  }
  [na] {
    opacity: 0.55;
  }
  [na] .v {
    font-size: 11px;
    font-weight: 400;
    font-style: italic;
  }
  .n[out] > ha-icon {
    color: var(--disabled-text-color, #9e9e9e);
  }
  .n[pulse] > ha-icon::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 20px;
    height: 20px;
    border: 2px solid var(--c);
    border-radius: 50%;
    box-sizing: border-box;
    pointer-events: none;
    animation: pulse 0.9s ease-out 1 both;
  }
  .n > ha-icon {
    position: relative;
  }
  .dense .n {
    line-height: 1.1;
  }
  .dense .nc .nm {
    grid-row: 1 / span 3;
  }
  .cm .nc {
    line-height: 1.15;
  }
  .cm:not(.cp) .nc .v {
    grid-column: 2;
    grid-row: auto;
  }

  /* Compact layout */
  .cm .nh > ha-icon {
    --mdc-icon-size: 16px;
  }
  .cm .ns {
    column-gap: 6px;
    padding: 0 6px;
  }
  .cp .nc {
    padding-bottom: 4px;
  }

  /* Today panel */
  .td {
    display: none;
    box-sizing: border-box;
    flex: 1;
    min-width: 0;
    padding: 4px 0 4px 16px;
  }
  .side .td,
  ha-card[today] .td {
    display: block;
  }
  ha-card[today] .stage {
    display: none;
  }
  ha-card[today] .td {
    padding-left: 0;
  }
  .dr {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 9px 0;
    border-bottom: 1px solid var(--divider-color, #ddd);
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  .dr b {
    font-size: 15px;
    color: var(--primary-text-color);
  }
  .th {
    margin: 0 0 4px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* Mini layout */
  .mm {
    display: flex;
  }
  .mc {
    flex: 1;
    min-width: 0;
    color: var(--c);
    cursor: pointer;
  }
  .mc ha-icon {
    --mdc-icon-size: 18px;
  }
  .mv {
    display: block;
    font-size: 20px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    color: var(--primary-text-color);
  }
  .ml {
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .mb {
    position: relative;
    display: flex;
    justify-content: space-between;
    margin-top: 7px;
    padding-bottom: 5px;
    font-size: 12px;
  }
  .mb b {
    font-weight: 600;
  }
  .mb i {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 3px;
    border-radius: 2px;
    background: var(--c);
    transform-origin: 0 0;
    transform: scaleX(0);
  }
  .mb::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 3px;
    border-radius: 2px;
    background: var(--c);
    opacity: 0.18;
  }

  /* Tile layout */
  .tile {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-content: center;
    align-items: center;
    column-gap: 12px;
    height: 100%;
    min-height: 56px;
    cursor: pointer;
    outline: 0;
  }
  .tile ha-icon {
    grid-row: 1 / span 3;
    color: var(--c);
    --mdc-icon-size: 28px;
  }
  .tile .ml,
  .tile .tc {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tile .mv {
    font-size: 22px;
  }
  .tc {
    font-size: 12px;
    color: var(--secondary-text-color);
  }

  /* Ambient display: large figures, no chrome */
  ha-card[amb] {
    border: 0;
    box-shadow: none;
    background: none;
  }
  [amb] .v {
    font-size: 17px;
  }
  [amb] .nh .v,
  [amb] .ns .v {
    font-size: 19px;
  }
  [amb] .mv {
    font-size: 30px;
  }
  [amb] .tile .mv {
    font-size: 34px;
  }
  [amb] .ns,
  [amb] .chip {
    background: none;
  }

  /* Style: minimal */
  [data-st='minimal'] .ns,
  [data-st='minimal'] .chip,
  [data-st='minimal'] .sky {
    background: none;
  }
  [data-st='minimal'] .b,
  [data-st='minimal'] .sx .bs,
  [data-st='minimal'] .sx .og .b {
    opacity: 0.45;
  }
  [data-st='minimal'] .spk .nc::before {
    opacity: 0.08;
  }
  [data-st='minimal'] .rb,
  [data-st='minimal'] .rg {
    stroke-width: 3px;
  }

  /* Style: blueprint */
  [data-st='blueprint'] {
    font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  }
  [data-st='blueprint'] .stage {
    background-image:
      linear-gradient(var(--divider-color, #ddd) 1px, transparent 1px),
      linear-gradient(90deg, var(--divider-color, #ddd) 1px, transparent 1px);
    background-size: 24px 24px;
  }
  [data-st='blueprint'] .ns,
  [data-st='blueprint'] .nc,
  [data-st='blueprint'] .chip {
    border: 1px solid var(--c, var(--divider-color, #ddd));
    border-radius: 3px;
    background: var(--card-background-color, #fff);
  }
  [data-st='blueprint'] .nm,
  [data-st='blueprint'] .ti {
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  [data-st='blueprint'] .f path,
  [data-st='blueprint'] path.f {
    stroke-linecap: butt;
  }
  [data-st='blueprint'] .sky {
    border: 1px dashed var(--divider-color, #ddd);
    border-radius: 3px;
    background: none;
  }

  /* Lite performance and reduced motion: no particles, no pulse */
  ha-card[lite] .pt,
  ha-card[lite] .n[pulse] > ha-icon::after {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .pt,
    .n[pulse] > ha-icon::after {
      display: none;
    }
  }
`;
