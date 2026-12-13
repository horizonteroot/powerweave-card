<p align="center">
  <img src="assets/banner.png" alt="PowerWeave — Every watt, every load — beautifully light" width="100%">
</p>

<p align="center">
  <a href="https://github.com/hacs/integration"><img src="https://img.shields.io/badge/HACS-Custom-41BDF5.svg" alt="HACS custom repository"></a>
  <img src="https://img.shields.io/github/package-json/v/horizonteroot/powerweave-card?label=version" alt="Version">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/horizonteroot/powerweave-card" alt="License"></a>
  <a href="https://github.com/horizonteroot/powerweave-card/actions/workflows/ci.yml"><img src="https://github.com/horizonteroot/powerweave-card/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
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
- **Origin tracking.** Each consumer flow is coloured by the sources feeding it right
  now, with a "72 % solar" text per consumer and the self-sufficiency of the moment in the
  header. Choose a proportional split or let chosen consumers take solar power first.
- **A list that stays put.** Rows are sorted by power, but two rows only swap after a
  clear difference has lasted a while.
- **Sky and sun.** An arc with the sun where it is now, sunrise and sunset times, and a
  moon at night. Optional solar forecast next to the solar sources.
- **Live money.** With a price entity: what the house costs per hour right now and how
  much self-consumption has saved today.
- **Time machine.** Today's timeline, striped by the dominant source. Drag it to see the
  flows of any moment, or play the whole day in ten seconds.
- **Sparklines.** The last hour of every consumer, drawn behind its row.
- **Built for slow devices.** About 19 KB at load, no work per animation frame, and
  everything pauses when the card is off screen. See [Performance](#performance).
- **Responsive and accessible.** Compact vertical layout on narrow cards, sections
  dashboards supported, keyboard navigation, labels for screen readers, and no particles
  when the device asks for reduced motion.
- **Visual editor** with drag-to-reorder lists and an importer for power-flow-card-plus.
- English and Spanish.

| Time machine                                                                | Compact layout                                                       |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| ![Timeline of the day under the card](docs/images/preview-time-machine.png) | ![Vertical layout on a narrow card](docs/images/preview-compact.png) |

## Installation

PowerWeave is installed with [HACS](https://hacs.xyz) as a custom repository.

1. In Home Assistant open **HACS**, then the menu in the top right corner and
   **Custom repositories**.
2. Add `https://github.com/horizonteroot/powerweave-card` with the type **Dashboard**.
3. Find **PowerWeave** in HACS, open it and press **Download**.
4. Reload the browser when HACS asks for it.
5. Edit a dashboard, press **Add card** and choose **PowerWeave**.

Home Assistant 2024.11 or newer is required.

<details>
<summary>Manual installation</summary>

Copy **every** file from [`dist/`](dist) to `config/www/powerweave-card/` and add
`/local/powerweave-card/powerweave-card.js` as a dashboard resource of type _JavaScript
module_. The other files in `dist/` are loaded on demand and must sit next to it.

</details>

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

| Option                     | Default        | What it does                                                               |
| -------------------------- | -------------- | -------------------------------------------------------------------------- |
| `title`                    | none           | Title in the header.                                                       |
| `sources`                  | `[]`           | Where power comes from. See [Sources](docs/configuration.md#sources).      |
| `home`                     | `{}`           | The home node. Without `entity`, home power is the balance of the sources. |
| `consumers`                | `[]`           | Where power goes. See [Consumers](docs/configuration.md#consumers).        |
| `groups`                   | `[]`           | Foldable groups of consumers.                                              |
| `chips`                    | `[]`           | Extra values in the header, for example today's energy.                    |
| `layout`                   | `auto`         | `auto`, `wide` or `compact`.                                               |
| `compact_width`            | `420`          | Card width in px under which `auto` becomes compact.                       |
| `show_status`              | `true`         | Self-sufficiency and grid import or export under the title.                |
| `max_visible`              | `8`            | Consumer rows shown before the rest fold into "Others".                    |
| `min_power`                | `0`            | Consumers under this power (W) fold into "Others".                         |
| `show_untracked`           | `true`         | Show the home power no consumer accounts for.                              |
| `untracked_min_power`      | `10`           | Hide "Untracked" under this power (W).                                     |
| `sort_by_power`            | `true`         | Sort rows by power. Off keeps the configured order.                        |
| `sort_hysteresis`          | `15`           | Difference (%) two rows need before they swap.                             |
| `sort_hold`                | `10`           | Seconds that difference must last.                                         |
| `kilo_threshold`           | `1000`         | Power (W) from which values are shown in kW.                               |
| `watt_decimals`            | `0`            | Decimals for values in W.                                                  |
| `kilo_decimals`            | `1`            | Decimals for values in kW.                                                 |
| `flow_min_width`           | `1.5`          | Width (px) of the thinnest active flow.                                    |
| `flow_max_width`           | `14`           | Width (px) of a flow carrying all the power.                               |
| `particles`                | `true`         | Dots moving along each flow.                                               |
| `particle_duration_min`    | `0.4`          | Fastest particle cycle (s), at the reference power.                        |
| `particle_duration_max`    | `3`            | Slowest particle cycle (s), near 0 W.                                      |
| `particle_reference_power` | `5000`         | Power (W) at which particles reach top speed.                              |
| `origin_tracking`          | `true`         | Colour consumer flows by origin and show "% solar".                        |
| `origin_model`             | `proportional` | `proportional` or `priority` (solar first).                                |
| `sky`                      | `true`         | Sun arc with sunrise and sunset.                                           |
| `sun_entity`               | `sun.sun`      | Entity that provides `next_rising` and `next_setting`.                     |
| `sparklines`               | `true`         | Last-hour chart behind each consumer.                                      |
| `time_machine`             | `true`         | Button that opens today's timeline.                                        |
| `price_entity`             | none           | Import price per kWh. Adds the money chips.                                |
| `export_price_entity`      | none           | Price paid per exported kWh.                                               |
| `update_interval`          | `500`          | Minimum time (ms) between two screen updates.                              |
| `smoothing`                | `300`          | Length (ms) of the transition between values. `0` turns it off.            |
| `animation_fps`            | `0`            | Particle frame rate. `0` is smooth; 15–20 helps slow tablets.              |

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
  the configuration, the card width or the set of visible rows changes.
- Particles are a CSS animation. No script runs per frame.
- Timers, animations and transitions stop while the card is off screen, the tab is
  hidden or the card is removed.
- The editor, the time machine and the history loader are separate files that load the
  first time they are needed.

|                           |                                     |
| ------------------------- | ----------------------------------- |
| Loaded with the dashboard | 18.7 KB (minified + gzip)           |
| Update of 40 consumers    | 0.15 ms on average in the benchmark |

Method, full numbers and tuning tips for slow tablets are in
[docs/performance.md](docs/performance.md).

## Development

```sh
pnpm install
pnpm build   # writes dist/
pnpm test    # unit and render tests
pnpm lint
pnpm bench   # update benchmark with 40 consumers
pnpm size    # size budget of every file in dist/
pnpm demo    # writes demo/index.html, a playground with simulated data
```

`dist/` is committed because HACS installs straight from the `main` branch; CI fails if
it does not match the sources.

## Credits

Inspired by power-flow-card-plus by flixlix. PowerWeave is written from scratch and
shares no code with it.

## License

[MIT](LICENSE)
