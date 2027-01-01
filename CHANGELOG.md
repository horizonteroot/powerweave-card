# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.6] - 2027-01-01

### Changed

- README: PowerWeave is in the Marketplace catalog, so the installation starts by searching
  for it; the custom repository steps are gone.

### When updating

- Nothing to configure. The card itself does not change.

## [0.2.5] - 2027-01-01

Ready for Home Assistant 2027.1 and for the Marketplace. The card was reviewed against
the source code of the 2027.1 beta, not run on it, and an automated test reproduces how
that version hands `hass` to a card. No change was needed.

### Added

- Card picker suggestion: when you add a card from an entity, PowerWeave is offered for a
  power sensor that it recognises as solar or as the grid (the same rule as the card it
  proposes when added from the list), with that sensor already set as the source. It is
  not offered for other power sensors, so it does not show up on every metered plug.
- Test that feeds the card the way Home Assistant 2027.1 does: a new `hass` object on
  every state change, with a fixed `states`.

### Changed

- README: installation through the Marketplace (Home Assistant 2026.11 or newer), with
  HACS for earlier versions, and a Validate badge.
- The Validate workflow is named "Marketplace validation".

### When updating

- Nothing to configure.

## [0.2.4] - 2026-12-14

### Added

- Energy counters for the "Today" totals, all optional: `energy_entity` on solar and
  generator sources, `import_energy_entity` and `export_energy_entity` on the grid,
  `discharge_energy_entity` and `charge_energy_entity` on a battery, and `energy_entity`
  on `home` and on each consumer (used by the focus view). A figure with a counter uses
  it; the others keep adding up their power sensor. Counters in Wh, kWh and MWh are
  accepted.
- Both kinds of counter work. A daily one (reset at midnight, like a daily
  `utility_meter`) is read from its state. A cumulative one (`total` or
  `total_increasing`) is read as its change since midnight, from the hourly statistics
  plus the stretch since the last one. The card tells them apart by `last_reset`;
  `energy_reset: daily | cumulative` on the source, home or consumer decides when it
  cannot (default `auto`).
- The new fields are in the visual editor next to their power entity, and the editor
  marks every power entity that has no `state_class`.
- With `debug`, the browser console lists the entities that have no statistics.
- "Today totals" section in the README and in `docs/configuration.md`.

### Changed

- Self-consumption in "Today" is the solar production minus the exported energy, never
  below zero. Before, it was the home consumption covered by solar and battery, added
  up slot by slot.
- With `price_entity` and an import counter, the cost of the day is the energy imported
  in each hour times the mean price of that hour. The same goes for the export with
  `export_price_entity` and an export counter. Without counters it is worked out as
  before.
- Without a home entity, the home energy of the day is the balance of the sources using
  their counters where they have one.

### Fixed

- A power sensor without statistics (no `state_class`, as in many template sensors)
  made "Today" show 0.0 kWh as if it were a real figure: solar 0.0 kWh and
  self-consumption 0 % on a day with production. Those rows, and the self-consumption
  and cost that depend on them, now show "—" with the note "No data: add energy_entity
  or state_class: measurement". The focus view does the same for a consumer.
- "Today" did not match the energy meters of the house, because adding up 5-minute mean
  powers is an estimate (15.8 kWh imported against 17.04 kWh on the daily meter). With
  energy counters configured the figures are the meters' own.
- The confetti of a day without the grid is no longer shown when the home or grid data
  of the day is missing.

### When updating

- Nothing breaks: without the new options the card works as before, except that figures
  without data show "—" instead of 0.0 kWh.
- To make "Today" match your meters, add your energy counters next to each power entity,
  in the editor or in YAML:

  ```yaml
  sources:
    - type: solar
      entity: sensor.pv_power
      energy_entity: sensor.pv_energy_today
    - type: grid
      entity: sensor.grid_power
      import_energy_entity: sensor.grid_import_energy_today
      export_energy_entity: sensor.grid_export_energy_today
  home:
    entity: sensor.home_power
    energy_entity: sensor.home_energy_today
  ```

- If you have no counters, give your template power sensors `state_class: measurement`
  so Home Assistant keeps statistics for them. They count from the moment you add it.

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

[Unreleased]: https://github.com/horizonteroot/powerweave-card/compare/v0.2.6...HEAD
[0.2.6]: https://github.com/horizonteroot/powerweave-card/releases/tag/v0.2.6
[0.2.5]: https://github.com/horizonteroot/powerweave-card/releases/tag/v0.2.5
[0.2.4]: https://github.com/horizonteroot/powerweave-card/commit/e1c42c7
[0.2.3]: https://github.com/horizonteroot/powerweave-card/commit/8ee37b7
[0.2.2]: https://github.com/horizonteroot/powerweave-card/commit/e574141
[0.2.1]: https://github.com/horizonteroot/powerweave-card/commit/d06acff
[0.2.0]: https://github.com/horizonteroot/powerweave-card/commit/3b9ab1b
[0.1.0]: https://github.com/horizonteroot/powerweave-card/commit/f680a42
