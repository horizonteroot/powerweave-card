<p align="center">
  <img src="assets/banner.png" alt="PowerWeave — Every watt, every load — beautifully light" width="100%">
</p>

<p align="center">
  <a href="#installation"><img src="https://img.shields.io/badge/Marketplace-Home%20Assistant-41BDF5.svg" alt="Home Assistant Marketplace"></a>
  <img src="https://img.shields.io/github/package-json/v/horizonteroot/powerweave-card?label=version" alt="Version">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/horizonteroot/powerweave-card" alt="License"></a>
  <a href="https://github.com/horizonteroot/powerweave-card/actions/workflows/ci.yml"><img src="https://github.com/horizonteroot/powerweave-card/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/horizonteroot/powerweave-card/actions/workflows/validate.yml"><img src="https://github.com/horizonteroot/powerweave-card/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
</p>

# PowerWeave

A power flow card for Home Assistant dashboards that shows **every** consumer you
measure, tells you where the power of each one comes from, and stays light enough for an
old wall tablet.

![PowerWeave with two solar strings, the grid and ten consumer rows](docs/images/preview.png)

## Features

- **Unlimited consumers.** Any number of sources (solar strings, grid, battery,
  generator) and any number of consumers. Small ones fold into "Others (n)"; groups fold
  and unfold; the home power nobody accounts for appears as "Untracked".
- **Four layouts.** Wide for the desktop, compact for a tablet tile, mini for a strip
  and tile for a single figure. The card picks one from its own size, or you pin it. See
  [Layouts](#layouts).
- **Origin tracing.** Each consumer flow is split into its solar part and the rest, with
  a "72 % solar" text per consumer and the self-sufficiency of the moment in the header.
  Choose a proportional split or let chosen consumers take solar power first.
- **A list that stays put.** Rows are sorted by power, but two rows only swap after a
  clear difference has lasted a while.
- **Sky and sun.** An arc with the sun where it is now, sunrise and sunset times, and a
  moon at night. Optional solar forecast next to the solar sources.
- **Live money.** With a price entity: what the house costs per hour right now, how much
  self-consumption has saved today, and the cost of the day.
- **Today from your meters.** Give the card your energy counters and the totals of the
  day match them; without data it shows "—", never a made-up zero.
- **Time machine.** Today's timeline, striped by the dominant source. Drag it to see the
  flows of any moment, or play the whole day in ten seconds.
- **Sparklines and controls.** The last hour of every consumer behind its row, and an
  optional switch next to it.
- **Focus view.** Tap a consumer to see its power, today's energy and solar share, its
  day as a chart and its switch.
- **Moments.** A single pulse when a consumer starts, a "100 % solar" or "Exporting"
  badge, a clear notice during a grid outage and, if you like, a little confetti at
  sunset after a day without the grid.
- **Ambient display** for wall tablets and three **styles**: aurora, minimal and
  blueprint, each in light and dark.
- **Built for slow devices.** About 25 KB at load, only transform and opacity are ever
  animated, no work per animation frame, at most 300 elements on screen, and everything
  pauses when the card is off screen. Effects step down on their own where the device stutters.
  See [Performance](#performance).
- **Accessible.** Keyboard navigation, labels for screen readers, 44 px touch targets on
  phones, and no motion when the device asks for less.
- **Visual editor** with drag-to-reorder lists, a layout picker and an importer for
  power-flow-card-plus.
- English and Spanish.

| Time machine                                                                | In a panel view, with the day                                         |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| ![Timeline of the day under the card](docs/images/preview-time-machine.png) | ![Wide layout with a column of totals](docs/images/preview-panel.png) |

| Focus view                                                 | Blueprint style                                                    | Ambient display                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------- |
| ![Focus view of a consumer](docs/images/preview-focus.png) | ![Blueprint style, light theme](docs/images/preview-blueprint.png) | ![Ambient display](docs/images/preview-ambient.png) |

## Layouts

![The four layouts: wide, compact, mini and tile](docs/images/layouts.svg)

With `layout: auto` (the default) the card chooses by **its own** width and height, not
by the size of the window, so the same card works in a full-width panel, in a sections
tile and on a phone. A limit must be crossed by 16 px before the layout changes, so a
card sitting on a limit never flickers.

| Layout    | Chosen when the card is                    | Recommended size                            | What it shows                                                                                                                                                                            |
| --------- | ------------------------------------------ | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wide`    | 640 px or wider                            | the full width; 12 columns × 6 rows or more | Everything: sky, origin percentages, sparklines, money chips, time machine, controls. In a panel view, a side column with the day: solar, imported, exported, self-consumption and cost. |
| `compact` | 360 to 639 px wide                         | 12 columns × 6 rows (about 400 × 376 px)    | Sources, home with its ring, the top 5 consumers, "Others" and "Untracked". Origin as the colour of the flow, one cost chip, and a button that opens the wide view.                      |
| `mini`    | under 360 px wide, or 3 rows high or fewer | 12 columns × 3 rows                         | One row with solar, grid and home, the self-sufficiency, and the top 3 consumers as thin bars. No drawing and nothing animated.                                                          |
| `tile`    | 2 rows high or fewer                       | 4 or 6 columns × 2 rows                     | One figure chosen with `metric` (`home`, `solar`, `grid`, `self_consumption` or `battery`) and a line of context such as "Exporting 1.1 kW". Nothing animated.                           |

The height only counts where the dashboard fixes it (sections views). `extended` is
accepted as another name for `wide`.

On a phone the compact layout turns vertical: sources on top, home in the middle and
consumers below as rows at least 44 px high. Swipe sideways, or use the two tabs, to
switch between **Now** and **Today**. This happens when the card is narrower than
`compact_width` and free to grow; `orientation` forces it either way.

| Compact, 400 × 376                                 | Phone                                                                 | Mini                                         | Tile                                         |
| -------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| ![Compact layout](docs/images/preview-compact.png) | ![Vertical compact layout on a phone](docs/images/preview-mobile.png) | ![Mini layout](docs/images/preview-mini.png) | ![Tile layout](docs/images/preview-tile.png) |

Sky, sparklines and the time machine are on in the wide layout and off in the others
unless you switch them on yourself. Particles run in the compact layout only with
`performance_mode: full` or `reduced`.

### Examples

Desktop, as the only card of a panel view:

```yaml
type: custom:powerweave-card
title: Power
layout: wide
price_entity: sensor.electricity_price
focus: true
sources: [...]
consumers: [...]
```

Tablet, in a sections view: one compact card and three tiles next to it.

```yaml
type: sections
sections:
  - cards:
      - type: custom:powerweave-card
        title: Power
        layout: compact
        grid_options: { columns: 12, rows: 6 }
        sources: [...]
        consumers: [...]
      - type: custom:powerweave-card
        layout: tile
        metric: solar
        grid_options: { columns: 4, rows: 2 }
        sources: [...]
      - type: custom:powerweave-card
        layout: tile
        metric: grid
        grid_options: { columns: 4, rows: 2 }
        sources: [...]
      - type: custom:powerweave-card
        layout: tile
        metric: self_consumption
        grid_options: { columns: 4, rows: 2 }
        sources: [...]
```

Phone: leave `layout: auto`. The card turns compact and vertical on its own. To keep a
phone dashboard short, pin the strip instead:

```yaml
type: custom:powerweave-card
layout: mini
sources: [...]
consumers: [...]
```

## Requirements

Home Assistant 2024.11 or newer.

<!-- ha-marketplace:exclude-start -->

## Installation

### Marketplace (Home Assistant 2026.11 or newer)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=horizonteroot&repository=powerweave-card&category=plugin)

The button opens the repository in the Marketplace of your own Home Assistant instance.
For now PowerWeave is added as a custom repository, which needs an administrator account
and GitHub connected in the Marketplace.

1. Press the button, confirm that you want to add the repository and press **Install**.
2. Reload the browser when the installation ends.
3. Edit a dashboard, press **Add card** and choose **PowerWeave**.

Without the button: open **Settings > Marketplace > Add from link** and paste
`https://github.com/horizonteroot/powerweave-card`.

### HACS (Home Assistant before 2026.11)

1. Open **HACS**, then the menu in the top right corner and **Custom repositories**.
2. Add `https://github.com/horizonteroot/powerweave-card` with the type **Dashboard**.
3. Find **PowerWeave**, press **Download** and reload the browser.

Both the Marketplace and HACS install the latest release.

### Manual

Copy **every** file from [`dist/`](dist) to `config/www/powerweave-card/` and add
`/local/powerweave-card/powerweave-card.js` as a dashboard resource of type _JavaScript
module_. The other files in `dist/` are loaded on demand and must sit next to it.

<!-- ha-marketplace:exclude-end -->

## Configuration

Everything can be set from the visual editor. In YAML, the smallest useful card is:

```yaml
type: custom:powerweave-card
sources:
  - type: solar
    entity: sensor.pv_string_1_power
  - type: grid
    entity: sensor.grid_power
consumers:
  - entity: sensor.water_heater_power
  - entity: sensor.ev_charger_power
```

A complete example for a house with two solar strings, a signed grid sensor and a long
list of consumers:

```yaml
type: custom:powerweave-card
title: Power
origin_model: priority
price_entity: sensor.electricity_price
export_price_entity: sensor.electricity_export_price
max_visible: 8
min_power: 5
chips:
  - entity: sensor.pv_energy_today
    name: PV today
    icon: mdi:solar-power
sources:
  - type: solar
    entity: sensor.pv_string_1_power
    name: PV string 1
    forecast_entity: sensor.pv_forecast_power
  - type: solar
    entity: sensor.pv_string_2_power
    name: PV string 2
  - type: grid
    entity: sensor.grid_power # positive = import, negative = export
home:
  entity: sensor.home_power
consumers:
  - entity: sensor.water_heater_power
    name: Water heater
    icon: mdi:water-boiler
    secondary_entity: sensor.water_heater_temperature
    solar_first: true
  - entity: sensor.ev_charger_power
    name: EV charger
    icon: mdi:ev-station
    solar_first: true
  - entity: sensor.pool_pump_power
    name: Pool pump
    icon: mdi:pool
  - entity: sensor.kitchen_ac_power
    name: Kitchen AC
    icon: mdi:air-conditioner
  - entity: sensor.critical_loads_power
    name: Critical loads
    icon: mdi:server
  - entity: sensor.bedroom_1_power
    name: Bedroom 1
    group: bedrooms
  - entity: sensor.bedroom_2_power
    name: Bedroom 2
    group: bedrooms
groups:
  - id: bedrooms
    name: Bedrooms
    icon: mdi:bed
    collapsed: true
```

### Options

| Option                     | Default        | What it does                                                                                 |
| -------------------------- | -------------- | -------------------------------------------------------------------------------------------- |
| `title`                    | none           | Title in the header.                                                                         |
| `sources`                  | `[]`           | Where power comes from. See [Sources](docs/configuration.md#sources).                        |
| `home`                     | `{}`           | The home node. Without `entity`, home power is the balance of the sources.                   |
| `consumers`                | `[]`           | Where power goes. See [Consumers](docs/configuration.md#consumers).                          |
| `groups`                   | `[]`           | Foldable groups of consumers.                                                                |
| `chips`                    | `[]`           | Extra values in the header, for example today's energy.                                      |
| `layout`                   | `auto`         | `auto`, `wide`, `compact`, `mini` or `tile`. See [Layouts](#layouts).                        |
| `metric`                   | `home`         | Figure of the tile layout: `home`, `solar`, `grid`, `self_consumption` or `battery`.         |
| `orientation`              | `auto`         | Compact layout: `auto`, `horizontal` or `vertical`.                                          |
| `compact_width`            | `440`          | Card width in px under which the compact layout turns vertical, if the card is free to grow. |
| `style`                    | `aurora`       | `aurora`, `minimal` or `blueprint`.                                                          |
| `display_mode`             | `normal`       | `ambient` for wall tablets: large figures, no borders, dimmed at night, pixel shift.         |
| `performance_mode`         | `auto`         | `auto`, `full`, `reduced` or `lite`. See [Performance](#performance).                        |
| `debug`                    | `false`        | Write the performance level in effect, and why, to the browser console.                      |
| `show_status`              | `true`         | Self-sufficiency and grid import or export under the title.                                  |
| `max_visible`              | `8`            | Consumer rows shown before the rest fold into "Others".                                      |
| `min_power`                | `0`            | Consumers under this power (W) fold into "Others".                                           |
| `show_untracked`           | `true`         | Show the home power no consumer accounts for.                                                |
| `untracked_min_power`      | `10`           | Hide "Untracked" under this power (W).                                                       |
| `sort_by_power`            | `true`         | Sort rows by power. Off keeps the configured order.                                          |
| `sort_hysteresis`          | `15`           | Difference (%) two rows need before they swap.                                               |
| `sort_hold`                | `10`           | Seconds that difference must last.                                                           |
| `kilo_threshold`           | `1000`         | Power (W) from which values are shown in kW.                                                 |
| `watt_decimals`            | `0`            | Decimals for values in W.                                                                    |
| `kilo_decimals`            | `1`            | Decimals for values in kW.                                                                   |
| `flow_min_width`           | `1.5`          | Width (px) of the thinnest active flow.                                                      |
| `flow_max_width`           | `14`           | Width (px) of a flow carrying all the power.                                                 |
| `particles`                | `true`         | Dots moving along each flow.                                                                 |
| `particle_duration_min`    | `1.2`          | Seconds a dot takes to cross its flow at the reference power.                                |
| `particle_duration_max`    | `6`            | Seconds a dot takes near 0 W.                                                                |
| `particle_reference_power` | `5000`         | Power (W) at which particles reach top speed.                                                |
| `origin_tracking`          | `true`         | Colour consumer flows by origin and show "% solar".                                          |
| `origin_model`             | `proportional` | `proportional` or `priority` (solar first).                                                  |
| `sky`                      | wide only      | Sun arc with sunrise and sunset. `true` shows it in the compact layout too.                  |
| `sun_entity`               | `sun.sun`      | Entity that provides `next_rising` and `next_setting`.                                       |
| `sparklines`               | wide only      | Last-hour chart behind each consumer.                                                        |
| `time_machine`             | wide only      | Button that opens today's timeline. `true` shows it in the compact layout too.               |
| `price_entity`             | none           | Import price per kWh. Adds the money chips and the cost of the day.                          |
| `export_price_entity`      | none           | Price paid per exported kWh.                                                                 |
| `focus`                    | `false`        | Tapping a consumer opens its focus view instead of more-info.                                |
| `moments`                  | `true`         | Pulse when a consumer starts and the "100 % solar" / "Exporting" badge.                      |
| `pulse_threshold`          | `1000`         | Power (W) a consumer must rise above to pulse. Each consumer can set its own `threshold`.    |
| `confetti`                 | `true`         | A short burst at sunset after a day in which the home took nothing from the grid.            |
| `update_interval`          | `500`          | Minimum time (ms) between two screen updates.                                                |
| `smoothing`                | `300`          | Length (ms) of the transition between values. `0` turns it off.                              |

### Today totals

The "Today" figures (solar, imported, exported, self-consumption and cost) are added up
from the 5-minute statistics of the power sensors. That is an estimate, and it needs
sensors with a `state_class`: without statistics the card shows "—" rather than a zero.
If you have energy counters, a daily `utility_meter` or a cumulative
`total_increasing` counter, give them to the card and "Today" matches your meters:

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

Counters are more exact because they count every watt-hour, while a sum of 5-minute
mean powers smooths peaks, skips gaps and loses what cancels out in a signed sensor.
Every counter is optional; the figures without one keep using the power sensor. See
[Today totals](docs/configuration.md#today-totals) for cumulative counters, the battery
and consumer options and `energy_reset`.

The options of each source, consumer, group and chip, the sign conventions and the way
origin tracking, money and the time machine work are described in
[docs/configuration.md](docs/configuration.md).

## Migrating from power-flow-card-plus

1. Open your power-flow-card-plus card, switch to the code editor and copy its YAML.
2. Add a PowerWeave card and open **Import from power-flow-card-plus** at the bottom of
   its editor.
3. Paste the YAML and press **Convert**.

The importer brings over the solar, grid and battery entities (including split
import/export and charge/discharge sensors and the battery state of charge), the home
entity, every individual device with its name, icon, colour and secondary entity, the
title and the W/kW and flow-speed settings.

| power-flow-card-plus                                  | PowerWeave                                         |
| ----------------------------------------------------- | -------------------------------------------------- |
| `entities.solar`                                      | a source with `type: solar`                        |
| `entities.grid.entity` (text)                         | `entity` of a `grid` source                        |
| `entities.grid.entity.consumption` / `.production`    | `import_entity` / `export_entity`                  |
| `entities.battery.entity.consumption` / `.production` | `discharge_entity` / `charge_entity`               |
| `entities.battery.state_of_charge`                    | `soc_entity`                                       |
| `entities.home.entity`                                | `home.entity`                                      |
| `entities.individual[]`                               | `consumers[]`                                      |
| `secondary_info.entity`                               | `secondary_entity`                                 |
| `invert_state`                                        | `invert`                                           |
| `watt_threshold`, `kw_decimals`, `w_decimals`         | `kilo_threshold`, `kilo_decimals`, `watt_decimals` |
| `min_flow_rate`, `max_flow_rate`                      | `particle_duration_min`, `particle_duration_max`   |

Things to check afterwards: the direction of the battery flow (set `invert` if it is
reversed), and any option without an equivalent, such as the fossil-fuel percentage or
templates in secondary information, which the importer leaves out.

## Performance

PowerWeave is meant for dashboards that stay open all day on modest hardware.

- Only the entities in the configuration are watched. A Home Assistant update that does
  not touch them costs a few comparisons and nothing else.
- Screen updates are limited to one every `update_interval`. A normal update changes
  texts, flow widths and animation speeds; positions and paths are only recalculated when
  the configuration, the card size or the set of visible rows changes.
- Only `transform` and `opacity` are animated. There are no filters, blurs, glows or
  moving shadows anywhere, and no script runs per frame.
- At most 300 elements are on screen, even with 40 consumers unfolded.
- Timers, animations and transitions stop while the card is off screen, the tab is
  hidden or the card is removed.
- The editor, the time machine, the focus view, the dialog, the confetti and the history
  loader are separate files that load the first time they are needed.
- `performance_mode: auto` starts with every effect and measures how smoothly the device
  draws. With sustained stutter it steps down to **reduced** (half the particles, only on
  the larger flows) and, if that is not enough, to **lite** (no particles, animated
  figures or moments). Reduced motion and data saving go straight to lite. See
  [Performance mode](docs/configuration.md#performance-mode).
- Uses nothing newer than Chrome and Android WebView 90 or Safari 14, and is tested on
  every push in Chromium 90, current Chromium and WebKit with an iPhone profile.

|                                                     |                                     |
| --------------------------------------------------- | ----------------------------------- |
| Loaded with the dashboard                           | 25.4 KB (minified + gzip)           |
| Update of 40 consumers, origin and sparklines on    | 0.12 ms on average in the benchmark |
| Script time on a four times slower CPU, wide layout | 0.2 % with sensors at 1 Hz          |

Method, full numbers per layout and tuning tips for slow tablets are in
[docs/performance.md](docs/performance.md).

## Development

```sh
pnpm install
pnpm build   # writes dist/
pnpm test    # unit and render tests
pnpm lint
pnpm bench   # update benchmark with 40 consumers
pnpm size    # size budget of every file in dist/
pnpm browsers # render and particle checks in Chromium and WebKit (as an iPhone 15)
pnpm perf    # every layout on a CPU slowed down four times (needs Chrome or Chromium);
             # add --quick for a 6 s per case local check
pnpm demo    # writes demo/index.html, a playground with simulated data
```

`dist/` is committed because the Marketplace installs it from the tag of each release;
CI fails if it does not match the sources.

## Credits

Inspired by power-flow-card-plus by flixlix. PowerWeave is written from scratch and
shares no code with it.

## License

[MIT](LICENSE)
