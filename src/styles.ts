import { css } from 'lit';

export const styles = css`
  :host {
    display: block;
  }
  ha-card {
    overflow: hidden;
    contain: content;
    padding: 12px 12px 10px;
  }
  .hd {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 8px;
  }
  .tt {
    flex: 1;
    min-width: 120px;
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
  .ch {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    align-items: center;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 12px;
    white-space: nowrap;
    background: var(--secondary-background-color);
  }
  .chip ha-icon,
  .tb ha-icon {
    --mdc-icon-size: 16px;
  }
  .tb {
    border: 0;
    padding: 4px;
    border-radius: 50%;
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
  }
  .tb[on] {
    color: var(--primary-color);
  }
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
  .stage {
    position: relative;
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
  .f path {
    fill: none;
    stroke-linecap: round;
  }
  .f[data-t='grid'][rev] {
    color: var(--energy-grid-return-color, #8353d1);
  }
  .b {
    stroke-width: var(--w);
    opacity: 0.6;
  }
  .p {
    stroke: currentColor;
    stroke-width: 3.5px;
    stroke-dasharray: 0.1 27.9;
    animation: pw var(--d, 2s) linear infinite;
    will-change: stroke-dashoffset;
  }
  .og .p {
    stroke: var(--primary-text-color);
    stroke-width: 3px;
    opacity: 0.75;
  }
  .stp .p {
    animation-timing-function: steps(var(--n, 20));
  }
  [rev] .p {
    animation-direction: reverse;
  }
  .stage[paused] .p {
    animation-play-state: paused;
  }
  [off] .p,
  .nop .p {
    display: none;
  }
  [off] .b {
    stroke: currentColor;
    stroke-width: 1px;
    opacity: 0.2;
  }
  @keyframes pw {
    from {
      stroke-dashoffset: 28;
    }
    to {
      stroke-dashoffset: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .p {
      display: none;
    }
  }
  .stage[hl] .f:not([on]),
  .stage[hl] .n:not([on]) {
    opacity: 0.22;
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
  .n {
    position: absolute;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: 10px;
    outline: 0;
    cursor: pointer;
    contain: layout style;
    -webkit-tap-highlight-color: transparent;
  }
  .n:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }
  .n ha-icon {
    flex: none;
    color: var(--c);
    --mdc-icon-size: 20px;
  }
  .tx {
    flex: 1;
    min-width: 0;
    line-height: 1.25;
  }
  .nm {
    font-size: 12px;
  }
  .s2 {
    font-size: 10px;
  }
  .v {
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .ns {
    padding: 0 8px;
    background: var(--secondary-background-color);
  }
  .ns .v {
    display: block;
    font-size: 14px;
  }
  .nh {
    flex-direction: column;
    justify-content: center;
    gap: 0;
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
  .head ha-icon {
    --mdc-icon-size: 16px;
  }
  .sp {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 70%;
    opacity: 0.16;
    fill: var(--c);
    pointer-events: none;
  }
  [na] {
    opacity: 0.55;
  }
  [na] .v {
    font-size: 11px;
    font-weight: 400;
    font-style: italic;
  }
  .dense .nc .s2 {
    display: none;
  }
  .o:not(:empty) + .e:not(:empty)::before {
    content: ' · ';
  }
  .cp .nc {
    align-items: flex-start;
    padding: 4px 6px 0 8px;
  }
  .cp .ns {
    gap: 6px;
    padding: 0 6px;
  }
  .cp .sp {
    display: none;
  }
`;
