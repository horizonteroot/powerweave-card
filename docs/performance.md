# Performance

PowerWeave is designed for dashboards that stay open all day on old tablets, with
sensors that report every second or two. This page explains what the card does to stay
light, how it is measured and what to tune on a slow device.

## Results

Measured on version 0.1.0.

| File                          | Loaded                       | Size (minified + gzip) | Budget |
| ----------------------------- | ---------------------------- | ---------------------- | ------ |
| `powerweave-card.js`          | with the dashboard           | 18.7 KB                | 30 KB  |
| `powerweave-editor-*.js`      | when the card editor opens   | 7.9 KB                 | 20 KB  |
| `powerweave-timemachine-*.js` | when the time machine opens  | 1.8 KB                 | 20 KB  |
| `powerweave-data-*.js`        | when history is first needed | 0.9 KB                 | 20 KB  |

| Benchmark (40 visible consumers)                         | Mean     | 95th percentile |
| -------------------------------------------------------- | -------- | --------------- |
| Full update, every entity changed                        | 0.15 ms  | 0.19 ms         |
| Home Assistant update that touches no entity of the card | 0.015 ms | 0.016 ms        |
| One frame of the value transition, every value moving    | 0.06 ms  | 0.06 ms         |

The target is under 1 ms of script per update. The benchmark runs in Node with a
simulated DOM (happy-dom) on an Apple M-series laptop, so it measures the card's own
script, not the browser's style and paint work. An old tablet is many times slower, but
the proportions hold: an update is a small fraction of a frame.

Run it yourself with `pnpm bench`, and check the sizes with `pnpm build && pnpm size`.
CI fails when a file goes over its budget.

## What the benchmark does

`bench/update.bench.ts` mounts a card with two solar strings, a grid sensor, a home
sensor and 40 consumers, all visible. It then:

1. replaces every state object and assigns the new `hass`, 3,000 times, timing each
   assignment. With the throttle and the transition turned off, the assignment includes
   the whole update: the power model, origin tracking, row bookkeeping and every write
   to the DOM;
2. does the same while changing only an entity the card does not use;
3. times single frames of the value transition while every value is changing.

## How the card stays light

**It only looks at its own entities.** When the configuration is set, the card builds
the list of entities it reads. Every time Home Assistant delivers new state, it compares
those entries by object identity. If none changed, nothing else happens.

**Updates are throttled.** However often sensors report, the screen is updated at most
once every `update_interval` (500 ms by default).

**Layout is computed rarely.** Positions and flow paths depend only on the
configuration, the card width and the set of visible rows. They are recomputed when one
of those changes, which includes a row changing place after the sorting hysteresis. A
normal update writes only what changed: a text, a flow width, an animation speed. Each
written value is remembered, so a value that did not change costs no DOM access.

**No script per animation frame.** Particles are dashes moved by a CSS animation.
Speed is a CSS variable that takes one of twelve steps, so it changes rarely. The only
script that runs on animation frames is the short transition between two values
(`smoothing`, 300 ms by default), and only while the card is visible.

**Origin tracking is nearly free.** All ordinary consumers share one gradient and all
"solar first" consumers share another. An update moves the stops of those two
gradients instead of repainting forty flows one by one.

**Everything stops when nobody is looking.** An IntersectionObserver, the page
visibility event and the disconnect callback pause the particles and cancel timers and
animation frames. New state is noted and applied once when the card becomes visible
again. Observers and listeners are removed when the card is detached.

**The sky and the sparklines are redrawn at most once a minute.**

**What is not on screen is not loaded.** The editor, the time machine and the history
loader are separate files fetched on first use. The time machine and the sparklines
share one statistics request, cached in memory and in IndexedDB.

**One dependency.** Lit is the only runtime dependency and accounts for about a third
of the core file.

## Tuning for slow tablets

Start with the first item and stop when the dashboard feels smooth.

1. `animation_fps: 15` — particles move in steps instead of every frame. This cuts the
   browser's painting work, which is the largest cost on old hardware.
2. `particles: false` — no animation at all; widths, colours and numbers still update.
3. `max_visible: 6` and a `min_power` of a few watts — fewer rows on screen.
4. `smoothing: 0` — values jump instead of gliding.
5. `update_interval: 1000` or more.
6. `sparklines: false`, `sky: false` — small savings; neither animates.

The time machine costs nothing until it is opened.

The device's own "reduce motion" setting also turns particles off.
