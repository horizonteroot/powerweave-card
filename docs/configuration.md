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
- [Layouts](#layouts)
- [Origin tracking](#origin-tracking)
- [Sky, sun and forecast](#sky-sun-and-forecast)
- [Today totals](#today-totals)
- [Live money](#live-money)
- [Time machine](#time-machine)
- [Sparklines](#sparklines)
- [Controls](#controls)
- [Focus view](#focus-view)
- [Moments](#moments)
- [Ambient display](#ambient-display)
- [Styles](#styles)
- [Performance mode](#performance-mode)
- [Header chips](#header-chips)
- [Actions](#actions)
- [Colours and themes](#colours-and-themes)
- [Accessibility](#accessibility)

## Sources

`sources` is a list of any length. Each entry has a `type`: `solar`, `grid`, `battery`
or `generator`. Use one entry per solar string to see them separately.

| Option                                        | Applies to | What it does                                                                                |
| --------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| `type`                                        | all        | `solar`, `grid`, `battery` or `generator`. Required.                                        |
| `entity`                                      | all        | Power sensor in W, kW or MW.                                                                |
| `invert`                                      | all        | Flip the sign of `entity`.                                                                  |
| `import_entity`, `export_entity`              | grid       | Use these instead of `entity` when import and export are separate, always-positive sensors. |
| `outage_entity`                               | grid       | Binary sensor that is on during a grid outage. See [Moments](#moments).                     |
| `discharge_entity`, `charge_entity`           | battery    | The same for a battery with separate sensors.                                               |
| `soc_entity`                                  | battery    | State of charge, shown under the power.                                                     |
| `forecast_entity`                             | solar      | Expected power now. See [forecast](#sky-sun-and-forecast).                                  |
| `energy_entity` and the other energy counters | all        | Optional counters for today's totals. See [Today totals](#today-totals).                    |
| `name`, `icon`, `color`                       | all        | Appearance.                                                                                 |
| `tap_action`, `hold_action`                   | all        | See [Actions](#actions).                                                                    |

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

| Option                          | What it does                                                             |
| ------------------------------- | ------------------------------------------------------------------------ |
| `entity`                        | Sensor with the total consumption of the house. Optional.                |
| `energy_entity`, `energy_reset` | Optional energy counter of the house. See [Today totals](#today-totals). |
| `name`, `icon`, `color`         | Appearance.                                                              |
| `tap_action`, `hold_action`     | See [Actions](#actions).                                                 |

Without `entity`, or while it is unavailable, home power is calculated as the balance of
the sources: everything they deliver minus what is exported or stored.

The ring around the home node shows the current mix of sources, and the percentage
inside it is the self-sufficiency: the share of the consumption covered by solar and
battery.

## Consumers

`consumers` is a list of any length.

| Option                          | What it does                                                                                                          |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `entity`                        | Power sensor in W, kW or MW. Required.                                                                                |
| `energy_entity`, `energy_reset` | Optional energy counter, used for today's energy in the [focus view](#focus-view). See [Today totals](#today-totals). |
| `name`, `icon`, `color`         | Appearance. The name defaults to the entity's friendly name.                                                          |
| `group`                         | `id` of the [group](#groups) the consumer belongs to.                                                                 |
| `secondary_entity`              | Any entity shown under the name (after the power in the horizontal compact layout): a temperature, a state of charge… |
| `control_entity`                | A switch, input boolean or button. See [Controls](#controls).                                                         |
| `control_confirm`               | Ask before switching.                                                                                                 |
| `threshold`                     | Power (W) above which this consumer pulses. See [Moments](#moments).                                                  |
| `solar_first`                   | With `origin_model: priority`, this consumer takes solar power first.                                                 |
| `invert`                        | Flip the sign of the sensor.                                                                                          |
| `tap_action`, `hold_action`     | See [Actions](#actions).                                                                                              |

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

## Layouts

`layout` is `auto`, `wide`, `compact`, `mini` or `tile`; the
[README](../README.md#layouts) shows each one with its recommended size.

- `auto` chooses from the card's own size: `wide` from 640 px, `compact` from 360 px,
  `mini` under that. Where the dashboard fixes the height (sections views), a card up to
  three rows high is `mini` and one up to two rows high is `tile`. A limit must be
  crossed by 16 px before the layout changes.
- `wide` adds a column with the totals of the day when the card is in a panel view and
  at least 900 px wide. The totals are added up from the recorder's 5-minute statistics.
- `compact` shows at most the five largest consumers, then "Others" and "Untracked".
  Groups are folded, and tapping "Others" or the expand button opens the wide view in a
  dialog. In a sections view it fits the height it is given, dropping rows if needed.
- `compact` turns vertical when the card is narrower than `compact_width` (440 px) and
  its height is free, as on a phone. `orientation: horizontal` or `vertical` forces it.
  The vertical form has two views, **Now** and **Today**; swipe or use the tabs.
- `mini` shows up to three figures (solar, grid and home; the battery takes the place of
  a missing one) and the three largest consumers as bars.
- `tile` shows the `metric` you choose with a line of context: the grid direction for
  `solar` and `self_consumption`, "Importing", "Exporting" or "Idle" for `grid`,
  "Charging" or "Discharging" and the state of charge for `battery`, and the
  self-sufficiency for `home`. Tapping it opens more-info of the entity behind it.

Sky, sparklines and the time machine follow the layout: on in `wide`, off elsewhere.
Setting one of them to `true` by hand shows it in `compact` as well; `false` hides it
everywhere. `mini` and `tile` never show them.

## Origin tracking

With `origin_tracking: true` (the default) the card works out, on every update, which
sources are feeding the house and in what proportion:

- In the wide layout with up to 16 flows, each consumer flow is split across its width
  into two parallel bands: the solar part in the solar colour and the rest in the grid
  colour, each as thick as its share.
- With more than 16 flows, and in the compact layout, the bands would be too thin to
  read, so the flow is painted along its length instead, in the colours of the sources
  and in segments whose lengths are the shares.
- Each consumer shows its solar share, for example "72 % solar" (wide layout).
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

## Today totals

The "Today" column of the wide layout in a panel view, and the "Today" view of the
vertical compact layout, show the solar production, the energy imported and exported,
the self-consumption and the cost of the day so far.

By default the card works these out from the power sensors: it adds up the 5-minute
mean power that Home Assistant keeps in its statistics. That has two limits:

- **It needs statistics.** Home Assistant only keeps statistics for sensors that have a
  `state_class`. A power sensor without one, typically a template sensor, has no history
  to add up. The card then shows "—" on the rows that depend on it, with the note "No
  data: add energy_entity or state_class: measurement", instead of a zero that looks
  real.
- **It is an estimate.** A sum of 5-minute means is not what a meter counts: short peaks
  are averaged, gaps while a sensor was unavailable count as nothing, and a signed grid
  sensor that crosses zero inside a slot loses the part that cancels out. On a real day
  the card added up 15.8 kWh imported where the daily meter read 17.04 kWh.

If you have energy counters, give them to the card and it uses them instead. They are
the same figures as the Energy dashboard and your utility meters.

| Option                                            | Where            | What it counts                                             |
| ------------------------------------------------- | ---------------- | ---------------------------------------------------------- |
| `energy_entity`                                   | solar, generator | Energy produced.                                           |
| `import_energy_entity`, `export_energy_entity`    | grid             | Energy imported from and exported to the grid.             |
| `discharge_energy_entity`, `charge_energy_entity` | battery          | Energy delivered and taken by the battery.                 |
| `energy_entity`                                   | `home`           | Energy used by the house.                                  |
| `energy_entity`                                   | each consumer    | Energy used by it, shown in the [focus view](#focus-view). |
| `energy_reset`                                    | all of the above | `auto` (default), `daily` or `cumulative`. See below.      |

Every one is optional and independent: a figure with a counter uses it, and a figure
without one keeps adding up its power sensor. Counters in Wh, kWh or MWh are accepted.
On a grid or a battery source, a plain `energy_entity` is read as the imported or
discharged energy.

Two kinds of counter work:

- **Daily** — it goes back to zero at midnight, like a daily `utility_meter`. The value
  of the day is simply its current state, so it needs no statistics.
- **Cumulative** — it only grows (`state_class: total_increasing` or `total`), like the
  lifetime counter of a meter or an inverter. The value of the day is its change since
  midnight: the hourly changes from the long-term statistics plus the stretch since the
  last statistic, taken from the current state. It needs a `state_class`.

With `energy_reset: auto` the card reads a counter as daily when its `last_reset`
attribute is from today, which is what a daily `utility_meter` has, and as cumulative
otherwise. A counter that resets every day but has no `last_reset` is still counted
right as cumulative as long as it has `state_class: total_increasing`. Set
`energy_reset: daily` or `energy_reset: cumulative` on the source, home or consumer
only when the card cannot tell, for example a daily template sensor with neither
`last_reset` nor `state_class`. The option applies to every counter of that entry.

A daily `utility_meter` for each figure:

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

The cumulative counters of the meter and the inverter, with no helper in between:

```yaml
sources:
  - type: solar
    entity: sensor.pv_power
    energy_entity: sensor.pv_total_energy # total_increasing
  - type: grid
    entity: sensor.grid_power
    import_energy_entity: sensor.grid_import_total_energy
    export_energy_entity: sensor.grid_export_total_energy
```

How the rows are worked out:

- **Self-consumption** is the solar production minus the exported energy, never below
  zero. The percentage in front of it is its share of the home consumption.
- **Home**, when it has neither a counter nor a power sensor, is the balance of the
  sources: solar and generator, plus import, minus export, plus battery discharge, minus
  charge.
- **Cost**, with `price_entity` and an import counter that has statistics, is the
  energy imported in each hour times the mean price of that hour, from the hourly
  statistics of the price; the hour in course uses the current price. The exported
  energy is paid the same way with `export_price_entity` and an export counter. Without
  counters the cost stays as before: 5-minute power times the 5-minute price.
- A row whose source has neither a counter nor statistics shows "—", and so do the
  self-consumption and the cost that depend on it.

With [`debug: true`](#performance-mode) the browser console lists the entities that
have no statistics. The visual editor also marks every power entity without
`state_class`.

## Live money

Set `price_entity` to a sensor with the price you pay per kWh (prices per MWh are
converted). Optionally set `export_price_entity` to the price you are paid.

Two chips appear in the header:

- **Cost now** — what the house costs per hour at this moment: import × price minus
  export × export price. It is negative while you earn more than you spend.
- **Saved today** — the value, at the import price, of the energy covered by solar and
  battery since midnight.

The compact layout keeps only the cost chip. The "Today" column and view add the cost
of the day so far; see [Today totals](#today-totals) for how it is worked out.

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

`sparklines` draws the last hour of each consumer behind its row, one point per minute
(60 points at most). The history is requested the first time the card is visible in the
wide layout, never on load, and shares the request of the time machine; after that the
card fills it from live values and redraws it once a minute.

## Controls

`control_entity` on a consumer adds a round button to its row in the wide layout and to
its [focus view](#focus-view). It toggles a `switch` or `input_boolean` and presses a
`button` or `input_button`. With `control_confirm: true` the card asks first.

```yaml
consumers:
  - entity: sensor.water_heater_power
    control_entity: switch.water_heater
    control_confirm: true
```

## Focus view

The focus view shows one consumer in detail: its power now, the energy it has used
today, how much of that was solar, its day as a chart, its control and a button for
more-info. It grows out of the row and closes with a tap outside or Escape. Today's
energy comes from the consumer's `energy_entity` when it has one, and from its power
statistics otherwise; without either it shows "—".

Open it by setting `focus: true` on the card, which makes it the tap action of every
consumer that has none of its own, or per consumer:

```yaml
consumers:
  - entity: sensor.ev_charger_power
    tap_action:
      action: focus
```

Its code loads the first time it opens.

## Moments

`moments: true` (the default) adds three small things:

- **Pulse.** A consumer sends out one expanding ring when its power rises above
  `pulse_threshold` (1000 W), or above its own `threshold`.
- **Badge.** The title carries "100 % solar" while the house runs without the grid, and
  "Exporting" while it also sends power out.
- **Confetti.** At sunset, once, if the home took nothing from the grid all day (less
  than 0.5 % of its consumption). `confetti: false` turns it off. It needs the card to
  be on screen at sunset.

A **grid outage** is always shown, with or without moments: the grid node turns grey,
its flow becomes a broken line and the title says "Grid outage". It is detected from
`outage_entity` on the grid source, or from the grid power becoming unavailable.

Pulse and confetti are off in lite performance and when the device asks for reduced
motion.

## Ambient display

`display_mode: ambient` is meant for a tablet on the wall: larger figures, no borders
or backgrounds, the whole card dimmed between sunset and sunrise (from `sun_entity`),
and shifted by one or two pixels every two minutes to protect the screen.

## Styles

`style` changes the look without changing what is shown, and always follows the light
or dark theme of Home Assistant:

- `aurora` — the default: filled source cards and coloured flows.
- `minimal` — no backgrounds and quieter flows.
- `blueprint` — a fine grid, outlined nodes and square line ends.

## Performance mode

`performance_mode` is `auto`, `full`, `reduced` or `lite`.

- `full` keeps every effect whatever the device.
- `reduced` has one particle per flow instead of two, and only on the flows that carry
  at least a tenth of the larger of home consumption and supply. Their speed and their
  path do not change, and nothing else does.
- `lite` has no particles, no animated figures and no moments, and its transitions
  last 150 ms at most.

`auto` decides by how smoothly the device actually draws:

1. It starts in `full`. The cores and memory a browser reports are often low or
   missing on phones and in web views, so they are only a hint: with four cores or
   fewer, or 2 GB of memory or less, the card starts in `reduced` instead.
2. It ignores the first 10 seconds, then counts for 20 seconds the frames that took
   longer than 50 ms. Stutter is _sustained_ when at least three of the four 5-second
   quarters of that window have three long frames or more; one bad moment is not.
3. With sustained stutter it goes down one level, from `full` to `reduced`, and
   measures again; from `reduced` it goes to `lite` only if the stutter goes on.
4. A smooth window ends the measuring. A card that started in `reduced` on the hint
   alone tries `full` once after a smooth window.

Two things send `auto` straight to `lite`, without measuring: the device asking for
reduced motion, and data saving. Measuring happens only while the card is on screen,
and starts again when the configuration changes or the dashboard is reloaded.

In the compact layout particles are shown only when the mode is set by hand to `full`
or `reduced`.

`debug: true` writes to the browser console the level in effect, why it was chosen
(with the long frames counted in each quarter of the window) and the browser's user
agent, so you can check a tablet or a phone:

```text
PowerWeave: Mozilla/5.0 (Linux; Android 9; …) Chrome/90.0.4430.91 Safari/537.36
PowerWeave: performance level "full" (performance_mode: auto; measuring frames)
PowerWeave: performance level "reduced" (performance_mode: auto; long frames per 5 s: 6, 4, 7, 5; sustained stutter; measuring again)
```

The editor shows the level in effect on the device it is open on, under "Performance
mode".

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

Consumers also accept `action: focus`, which opens the [focus view](#focus-view).

Group rows and "Others" unfold on tap. In the compact layout "Others" opens the wide
view instead.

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

## Accessibility

- Every node can be reached with Tab and the arrow keys and activated with Enter or
  Space. Hovering or focusing a node highlights its flow.
- Rows in the vertical layout are at least 44 px high.
- The card reports its size to masonry dashboards and its preferred grid size to
  sections dashboards.
- With more than 16 rows the list becomes denser, its flows lose their particles and
  the sparklines stay behind the rows.
- When the device asks for reduced motion nothing moves; widths and numbers still
  update.
