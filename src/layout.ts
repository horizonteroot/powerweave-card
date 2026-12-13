export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Flow path, empty when the node draws none. */
  d: string;
  /** Ends of the flow [x1, y1, x2, y2], used to move the particles. */
  a?: number[];
  /** The flow runs top to bottom (sources of the vertical layout). */
  v?: boolean;
}

export interface Layout {
  w: number;
  h: number;
  compact: boolean;
  /** Home circle. */
  hx: number;
  hy: number;
  r: number;
  src: Box[];
  rows: Box[];
  /** Horizontal span of the origin gradient on consumer flows. */
  gx1: number;
  gx2: number;
}

export interface RowShape {
  head: boolean;
  child: boolean;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const n = (value: number) => Math.round(value * 10) / 10;
const curveX = (x1: number, y1: number, x2: number, y2: number) => {
  const mid = n((x1 + x2) / 2);
  return `M${n(x1)} ${n(y1)}C${mid} ${n(y1)} ${mid} ${n(y2)} ${n(x2)} ${n(y2)}`;
};
const curveY = (x1: number, y1: number, x2: number, y2: number) => {
  const mid = n((y1 + y2) / 2);
  return `M${n(x1)} ${n(y1)}C${n(x1)} ${mid} ${n(x2)} ${mid} ${n(x2)} ${n(y2)}`;
};
/** Offsets that spread `count` flows over a band of the home circle. */
const spread = (i: number, count: number, band: number) =>
  count > 1 ? (i / (count - 1) - 0.5) * 2 * band : 0;

const PAD = 8;
const HEAD = 26;

export interface LayoutOptions {
  /** Sources on top, home in the middle, consumers as a list below. */
  vertical?: boolean;
  /** Tighter metrics for the compact layout. */
  small?: boolean;
  /** Height the drawing must fit in, or 0 when it is free to grow. */
  avail?: number;
}

/** Positions of every node and flow. Pure: depends only on the size and the row shapes. */
export function layout(
  width: number,
  sources: number,
  rows: RowShape[],
  options: LayoutOptions = {},
): Layout {
  return options.vertical
    ? vertical(width, sources, rows)
    : wide(width, sources, rows, !!options.small, options.avail ?? 0);
}

function wide(w: number, ns: number, rows: RowShape[], small: boolean, avail: number): Layout {
  const r = small ? 36 : 44;
  const sw = small ? clamp(w * 0.27, 90, 130) : clamp(w * 0.26, 96, 170);
  const cw = small ? clamp(w * 0.34, 120, 180) : clamp(w * 0.38, 140, 260);
  const hx = Math.round(sw + (w - sw - cw) / 2);
  let slots = 0;
  let flows = 0;
  for (const row of rows) {
    slots += row.head ? HEAD / 46 : 1;
    if (!row.head) flows++;
  }
  let pitch = rows.length <= 8 ? 46 : rows.length <= 16 ? 38 : 32;
  let sp = small ? 52 : 58;
  if (avail > 0) {
    // Fixed height: squeeze rows and sources until they fit.
    pitch = clamp(Math.floor((avail - 2 * PAD) / Math.max(1, slots)), 30, 46);
    sp = clamp(Math.floor((avail - 2 * PAD) / Math.max(1, ns)), 40, sp);
  }
  const listH = rows.reduce((sum, row) => sum + (row.head ? HEAD : pitch), 0);
  const half = Math.max(r + 6, (ns * sp) / 2, Math.min(listH / 2, 170));
  const hy = PAD + half;
  const h = Math.max(hy + half, PAD + listH) + PAD;

  const src: Box[] = [];
  for (let i = 0; i < ns; i++) {
    const yc = hy + (i - (ns - 1) / 2) * sp;
    const o = spread(i, ns, r * 0.5);
    src.push({
      x: 0,
      y: n(yc - (sp - 8) / 2),
      w: n(sw),
      h: sp - 8,
      d: curveX(sw, yc, hx - Math.sqrt(r * r - o * o), hy + o),
      a: [sw, yc, hx - Math.sqrt(r * r - o * o), hy + o],
    });
  }

  const out: Box[] = [];
  let y = listH / 2 <= half ? hy - listH / 2 : PAD;
  let f = 0;
  for (const row of rows) {
    const height = row.head ? HEAD : pitch;
    const indent = row.child ? 12 : 0;
    let d = '';
    let a: number[] | undefined;
    if (!row.head) {
      const o = spread(f++, flows, r * 0.6);
      a = [hx + Math.sqrt(r * r - o * o), hy + o, w - cw + indent, y + height / 2];
      d = curveX(a[0], a[1], a[2], a[3]);
    }
    out.push({ x: n(w - cw + indent), y: n(y + 2), w: n(cw - indent), h: height - 4, d, a });
    y += height;
  }
  return {
    w,
    h: n(h),
    compact: false,
    hx,
    hy: n(hy),
    r,
    src,
    rows: out,
    gx1: n(hx + r * 0.8),
    gx2: n(w - cw),
  };
}

function vertical(w: number, ns: number, rows: RowShape[]): Layout {
  const r = 40;
  const gap = 6;
  const cols = Math.min(ns, 3) || 1;
  const lines = Math.ceil(ns / cols);
  const bw = (w - (cols - 1) * gap) / cols;
  const bh = 48;
  const hx = Math.round(w / 2);
  const hy = PAD + lines * (bh + gap) + 20 + r;

  const src: Box[] = [];
  for (let i = 0; i < ns; i++) {
    const x = (i % cols) * (bw + gap);
    const y = PAD + Math.floor(i / cols) * (bh + gap);
    const o = spread(i, ns, r * 0.5);
    src.push({
      x: n(x),
      y,
      w: n(bw),
      h: bh,
      d: curveY(x + bw / 2, y + bh, hx + o, hy - Math.sqrt(r * r - o * o)),
      a: [x + bw / 2, y + bh, hx + o, hy - Math.sqrt(r * r - o * o)],
      v: true,
    });
  }

  const out: Box[] = [];
  let y = hy + r + 12;
  for (const row of rows) {
    const height = row.head ? HEAD : 48;
    const indent = row.child ? 12 : 0;
    const line = y + height - 6;
    out.push({
      x: indent,
      y,
      w: w - indent,
      h: height - 4,
      d: row.head ? '' : `M${indent + 4} ${line}L${w - 4} ${line}`,
      a: row.head ? undefined : [indent + 4, line, w - 4, line],
    });
    y += height;
  }
  return { w, h: y + PAD, compact: true, hx, hy, r, src, rows: out, gx1: 4, gx2: w - 4 };
}
