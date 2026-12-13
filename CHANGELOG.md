# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.3] - 2026-12-13

### Fixed

- The horizontal compact layout did not show `secondary_entity`. It is now on the line
  of the power, after a dot, in the secondary colour and a smaller size, so the row
  keeps its height. When the line is too narrow the secondary value is cut, never the
  power.

## [0.2.2] - 2026-12-13

### Added

- Performance level `reduced`, between `full` and `lite`: one particle per flow instead
  of two, and only on the flows that carry at least a tenth of the larger of home
  consumption and supply. `performance_mode: reduced` sets it by hand.
- `debug` option: writes to the browser console the performance level in effect, why it
  was chosen and the browser's user agent. The editor shows the level in effect on the
  device under "Performance mode".
- A render test in real browsers, `pnpm browsers`, run in CI in Chromium, in WebKit as
  an iPhone 15 and in Chromium 90: the card draws, the particles move and every visible
  particle is within 2 px of its flow, in the wide, compact and vertical compact
  layouts.

### Changed

- `performance_mode: auto` decides by measured smoothness. It starts in `full`, ignores
  the first 10 seconds and then counts the long frames of a 20-second window; only
  sustained stutter takes it down to `reduced`, and to `lite` if the stutter goes on.
  Few processor cores or little memory no longer mean `lite`: they only make the card
  start in `reduced`, and it tries `full` after a smooth window. Reduced motion and data
  saving still go straight to `lite`.
- Particles are shown in the compact layout with `performance_mode: reduced` as well as
  `full`.
- Particles move at a constant speed along their flow. Before, they moved at a constant
  speed across it, and hurried through the steep part of a curve.
- The performance test measures three times the cases whose main-thread time has a
  limit that fails the test (compact in full mode, compact and mini in lite mode) and
  compares the median with the limit, so one noisy run in CI does not decide the
  result. It prints the three figures and the median. The full pass now takes about
  nine minutes, and the time limits in CI are longer.
- The performance test is a workflow of its own, "Performance". It runs only when a
  push or pull request changes the card (`src/`, `dist/`), the demo page, the test
  itself, `package.json` or the lockfile, and it can be started by hand. Lint, tests,
  build and validation still run on every push.
- The performance test also measures the reduced level in the wide and compact layouts.

### Fixed

- Particles left their flow or moved in jumps in some browsers. Every flow shared one
  set of keyframes scaled by CSS custom properties, which not every browser animates
  inside keyframes. Each flow now has its own keyframes in px, made from 31 points of
  its curve the same distance apart.
- A flow whose figure reads zero ("0 W") has no particles, also when the power behind it
  is not exactly zero.

### When updating

- Nothing to change. Devices that `auto` used to put in `lite` for having four cores or
  fewer now show particles unless they really stutter; set `performance_mode: lite` to
  keep them off.

## [0.2.1] - 2026-12-13

### Changed

- The performance test reports the main-thread time of each case split into script,
  style and layout, and the rest. It now fails over 25 % in the compact layout in full
  mode and over 15 % in the compact and mini layouts in lite mode, and warns over 35 %
  in the wide layout in full mode.
- The performance test has a `--quick` flag for a short local pass. CI always runs the
  full pass, with an explicit time limit.

### Fixed

- Particles made the browser recalculate styles on every frame. Each one is now a
  single transform animation that runs on the compositor, which cuts the main-thread
  time with particles on to less than half. They look and move as before.

### When updating

- Nothing to change.

## [0.2.0] - 2026-12-13

### Added

- Four layouts, chosen with `layout`: `wide`, `compact`, `mini` and `tile`. With `auto`
  the card picks one from its own width and height, with 16 px of hysteresis.
- Wide layout in a panel view: a side column with the day's solar, imported and exported
  energy, self-consumption and cost.
- Compact layout for tablet tiles (12 columns × 6 rows): the top five consumers, "Others"
  and "Untracked", and a button that opens the wide view in a dialog. On a phone it turns
  vertical, with 44 px rows and "Now" and "Today" views that switch with a swipe.
- Mini layout: one row of figures and the top three consumers as bars.
- Tile layout: one figure chosen with `metric` and a line of context.
- The card tells sections dashboards its preferred size for each layout.
- Origin bands split across the width of each flow, solar next to grid, in the wide
  layout with up to 16 flows.
- `control_entity` on a consumer: a switch, input boolean or button next to its row, with
  optional confirmation.
- Focus view of a consumer: power, today's energy and solar share, its day as a chart,
  its control and more-info. Opened with `focus: true` or the `focus` tap action.
- Moments: a pulse when a consumer rises above its threshold, a "100 % solar" or
  "Exporting" badge, and optional confetti at sunset after a day without the grid.
- Grid outage notice, from `outage_entity` or an unavailable grid power.
- Ambient display (`display_mode: ambient`) for wall tablets, with night dimming and
  pixel shift.
- Styles: `aurora`, `minimal` and `blueprint`.
- `performance_mode`: `auto`, `full` or `lite`. Automatic turns to lite on slow devices
  and when reduced motion or data saving is on.
- Editor sections for layout (with a picture of each one), origin tracing, sky, money,
  time machine, focus, moments, ambient, style and performance.
- A performance test that runs every layout on a CPU slowed down four times.

### Changed

- Particles are now dots that only animate `transform`; nothing in the card animates
  anything other than `transform` and `opacity`.
- Sparklines are drawn without extra elements and ask for their history only once the
  card is visible in the wide layout.
- Sky, sparklines and the time machine are on by default only in the wide layout.
- With more than 16 rows, particles run only on the source flows.
- At most 300 elements are on screen with 40 consumers unfolded.
- The automatic layout no longer depends on `compact_width` alone; see "When updating".

### Removed

- `animation_fps`. Use `performance_mode: lite` or `particles: false` instead.

### Fixed

- A card in a sections view now fits the height it is given.

### When updating

- `layout: compact` used to mean the vertical list. It is now the tablet layout, which
  is horizontal unless the card is narrow and free to grow. To keep the vertical list
  everywhere, add `orientation: vertical`.
- `compact_width` (now 440 by default) only decides when the compact layout turns
  vertical. The change from wide to compact happens at 640 px.
- A card between 360 and 639 px wide that used to show the wide layout now shows the
  compact one, without sky, sparklines or time machine. Set `layout: wide` to keep the
  old look, or set `sky`, `sparklines` or `time_machine` to `true` to keep those in the
  compact layout.
- `particle_duration_min` and `particle_duration_max` now mean the seconds a dot takes to
  cross its flow, and default to 1.2 and 6. Values tuned for 0.1.0 will look faster:
  roughly triple them.
- `animation_fps` is ignored; remove it.
- Manual installations must copy the new files in `dist/` as well.

## [0.1.0] - 2026-12-13

### Added

- Power flow card with any number of sources (solar, grid, battery, generator) and an
  unlimited list of consumers, drawn as a fan of flows whose width follows the power.
- Groups of consumers that fold and unfold, automatic "Others (n)" by `max_visible` and
  `min_power`, and an "Untracked" row for the home power no consumer accounts for.
- Sorting by power with hysteresis, so the list does not jump around.
- Origin tracking: every consumer flow is coloured by where its power comes from, with a
  "% solar" text per consumer and the current self-sufficiency in the header. Two models:
  proportional and "solar first".
- Sky strip with the position of the sun, sunrise and sunset, and a night style.
- Optional solar forecast next to the solar sources.
- Live money chips from a price entity: cost per hour and today's savings.
- Time machine: today's timeline with dominant-origin stripes, scrubbing and playback.
- Last-hour sparkline behind each consumer.
- Compact vertical layout for narrow cards, keyboard navigation and screen reader labels.
- Visual editor with unlimited, reorderable lists and an importer for
  power-flow-card-plus configurations.
- English and Spanish translations.

### Changed

- Nothing yet.

### Fixed

- Nothing yet.

### When updating

- First release: nothing to migrate. Coming from power-flow-card-plus, see the
  [migration guide](README.md#migrating-from-power-flow-card-plus).

[Unreleased]: https://github.com/horizonteroot/powerweave-card/compare/main...HEAD
[0.2.3]: https://github.com/horizonteroot/powerweave-card/commits/main
[0.2.2]: https://github.com/horizonteroot/powerweave-card/commit/e574141
[0.2.1]: https://github.com/horizonteroot/powerweave-card/commit/d06acff
[0.2.0]: https://github.com/horizonteroot/powerweave-card/commit/3b9ab1b
[0.1.0]: https://github.com/horizonteroot/powerweave-card/commit/f680a42
