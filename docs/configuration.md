# Configuration

Every option can be set from the visual editor; this page is the YAML reference. The
[README](../README.md#options) lists the card-level options with their defaults.

- [Sources](#sources)
- [Home](#home)
- [Consumers](#consumers)
- [Groups](#groups)
- ["Others" and "Untracked"](#others-and-untracked)
- [Sorting](#sorting)
- [Units](#units)
- [Origin tracking](#origin-tracking)
- [Sky, sun and forecast](#sky-sun-and-forecast)
- [Live money](#live-money)
- [Time machine](#time-machine)
- [Sparklines](#sparklines)
- [Header chips](#header-chips)
- [Actions](#actions)
- [Colours and themes](#colours-and-themes)
- [Layout and accessibility](#layout-and-accessibility)

## Sources

`sources` is a list of any length. Each entry has a `type`: `solar`, `grid`, `battery`
or `generator`. Use one entry per solar string to see them separately.

| Option                              | Applies to | What it does                                                                                |
| ----------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| `type`                              | all        | `solar`, `grid`, `battery` or `generator`. Required.                                        |
| `entity`                            | all        | Power sensor in W, kW or MW.                                                                |
| `invert`                            | all        | Flip the sign of `entity`.                                                                  |
| `import_entity`, `export_entity`    | grid       | Use these instead of `entity` when import and export are separate, always-positive sensors. |
| `discharge_entity`, `charge_entity` | battery    | The same for a battery with separate sensors.                                               |
| `soc_entity`                        | battery    | State of charge, shown under the power.                                                     |
| `forecast_entity`                   | solar      | Expected power now. See [forecast](#sky-sun-and-forecast).                                  |
| `name`, `icon`, `color`             | all        | Appearance.                                                                                 |
| `tap_action`, `hold_action`         | all        | See [Actions](#actions).                                                                    |

**Signs.** A signed grid sensor is read as _positive = import, negative = export_. A
signed battery sensor is read as _positive = discharging, negative = charging_. If yours
is the other way round, set `invert: true`. Solar and generator values below zero are
shown as 0.

```yaml
sources:
  - type: solar
    entity: sensor.pv_string_1_power
  - type: solar
    entity: sensor.pv_string_2_power
  - type: grid
    entity: sensor.grid_power
  - type: battery
    discharge_entity: sensor.battery_discharge_power
    charge_entity: sensor.battery_charge_power
    soc_entity: sensor.battery_soc
```

When the grid is exporting or the battery is charging, the particles of that flow run
the other way and the grid flow takes the theme's "return to grid" colour.

## Home

| Option                      | What it does                                              |
| --------------------------- | --------------------------------------------------------- |
| `entity`                    | Sensor with the total consumption of the house. Optional. |
| `name`, `icon`, `color`     | Appearance.                                               |
| `tap_action`, `hold_action` | See [Actions](#actions).                                  |

Without `entity`, or while it is unavailable, home power is calculated as the balance of
the sources: everything they deliver minus what is exported or stored.

The ring around the home node shows the current mix of sources, and the percentage
inside it is the self-sufficiency: the share of the consumption covered by solar and
battery.

## Consumers

`consumers` is a list of any length.

| Option                      | What it does                                                          |
| --------------------------- | --------------------------------------------------------------------- |
| `entity`                    | Power sensor in W, kW or MW. Required.                                |
| `name`, `icon`, `color`     | Appearance. The name defaults to the entity's friendly name.          |
| `group`                     | `id` of the [group](#groups) the consumer belongs to.                 |
| `secondary_entity`          | Any entity shown under the name: a temperature, a state of charge…    |
| `solar_first`               | With `origin_model: priority`, this consumer takes solar power first. |
| `invert`                    | Flip the sign of the sensor.                                          |
| `tap_action`, `hold_action` | See [Actions](#actions).                                              |

A consumer whose entity is missing or unavailable stays in the list, dimmed and marked
"Unavailable", and counts as 0 W.

## Groups

Groups put related consumers under one row. Tap the row to unfold it and see its
members; tap again to fold it. Each browser remembers what you opened.

| Option                  | What it does                                                      |
| ----------------------- | ----------------------------------------------------------------- |
| `id`                    | Identifier used in the `group` option of the consumers. Required. |
| `name`, `icon`, `color` | Appearance.                                                       |
| `collapsed`             | Start folded on devices that have not opened it yet.              |

Groups are one level deep, and a group row always stays visible.

## "Others" and "Untracked"

- **Others (n)** collects the consumers that do not fit: everything beyond the
  `max_visible` rows with the most power, and everything under `min_power`. Tap it to
  list them in place. When only one consumer is left over it is shown directly.
- **Untracked** is the home power minus the sum of all consumers, never below zero. It
  is hidden under `untracked_min_power`, or always with `show_untracked: false`.

## Sorting

Rows are sorted by power. To keep the list calm, two neighbouring rows only swap when
the lower one has been more than `sort_hysteresis` percent bigger for at least
`sort_hold` seconds. `sort_by_power: false` keeps the order of the configuration.

## Units

Sensors in W, kW and MW are understood from their `unit_of_measurement`. Values are shown
in W below `kilo_threshold` and in kW from there on, with `watt_decimals` and
`kilo_decimals` decimals and the decimal separator of your Home Assistant profile.

## Origin tracking

With `origin_tracking: true` (the default) the card works out, on every update, which
sources are feeding the house and in what proportion:

- The flow of each consumer is painted in the colours of those sources, in hard-edged
  segments whose lengths are the shares.
- Each consumer shows its solar share, for example "72 % solar".
- The header shows the self-sufficiency of the moment.

Two models are available with `origin_model`:

- `proportional` — every consumer gets the same mix as the house. With 3 kW of solar
  and 1 kW from the grid, everything is 75 % solar.
- `priority` — consumers marked `solar_first: true` take solar power before anything
  else, and the rest share what is left. Useful for loads you run _because_ the sun is
  out, such as a water heater on a diverter or an EV charger in solar mode.

Power that is exported or stored is taken from the mix in the same proportions, so the
shares always describe the power actually used in the house.

## Sky, sun and forecast

`sky: true` adds a strip with the path of the sun, its current position and the sunrise
and sunset times, taken from `sun_entity` (`sun.sun` by default). At night it shows a
moon and a dark sky. It is redrawn at most once a minute and has no animation. If the
entity does not exist the strip is hidden.

Set `forecast_entity` on a solar source to a sensor with the power expected right now,
such as the "power now" sensors of Solcast or Forecast.Solar. The source then shows
"Forecast 3.2 kW", and the [time machine](#time-machine) draws the forecast of the day as
a dashed line next to the real production.

## Live money

Set `price_entity` to a sensor with the price you pay per kWh (prices per MWh are
converted). Optionally set `export_price_entity` to the price you are paid.

Two chips appear in the header:

- **Cost now** — what the house costs per hour at this moment: import × price minus
  export × export price. It is negative while you earn more than you spend.
- **Saved today** — the value, at the import price, of the energy covered by solar and
  battery since midnight.

The saving is added up in the browser and kept in its local storage. On a new device,
after midnight or after the dashboard has been closed for more than ten minutes, it is
recalculated from the recorder's history. Amounts use the currency of your Home
Assistant installation and the number format of your profile.

## Time machine

`time_machine: true` adds a clock button to the header. It opens a bar with the whole
day, from 00:00 to 24:00:

- The colour of each stretch is the source that was delivering the most power.
- The solid line is solar production; the dashed line is the forecast, if configured.
- Drag the bar, or use the arrow keys, to see the flows of any moment of the day.
- **Play** runs the whole day in ten seconds. **Live** returns to the present.

The code of the time machine and its data are loaded the first time you open it. The
data comes from a single request for the recorder's 5-minute statistics of every power
entity in the card, so those entities need a `state_class` (the power sensors of
practically every integration have one). The day is cached in memory and in the
browser's IndexedDB, limited to the three most recent days, and only the new part is
requested when you open the bar again.

While you look at the past, rows keep the order they had when you opened the bar, and
the secondary values keep showing the present.

## Sparklines

`sparklines: true` draws the last hour of each consumer behind its row, one point per
minute. It is filled from the same history as the time machine when the card loads and
then updated once a minute. Sparklines are not shown in the compact layout.

## Header chips

`chips` adds values to the header, typically energy totals:

```yaml
chips:
  - entity: sensor.pv_energy_today
    name: PV today
    icon: mdi:solar-power
```

## Actions

Every source, the home node and every consumer accept `tap_action` and `hold_action`
with the standard Home Assistant actions (`more-info`, `toggle`, `navigate`, `url`,
`perform-action`, `assist`, `none`). The default for both is `more-info`.

Group rows and "Others" unfold on tap.

## Colours and themes

Default colours come from the theme: the energy dashboard colours for sources
(`--energy-solar-color`, `--energy-grid-consumption-color`,
`--energy-grid-return-color`, `--energy-battery-out-color`), `--primary-color` for the
home node and the theme's text and background colours for everything else. Consumers
get colours from a built-in palette. Any `color` option accepts a CSS colour, including
theme variables:

```yaml
consumers:
  - entity: sensor.ev_charger_power
    color: var(--accent-color)
```

## Layout and accessibility

- Below `compact_width` the card switches to a vertical layout: sources on top, the
  home node, and consumers as a list with a bar each. `layout` forces one or the other.
- The card reports its size to masonry dashboards and works in sections dashboards.
- With more than 16 rows the list becomes denser and hides the second line of each row.
- Every node can be reached with Tab and the arrow keys and activated with Enter or
  Space. Hovering or focusing a node highlights its flow.
- When the device asks for reduced motion, particles are not drawn; widths and numbers
  still update.
