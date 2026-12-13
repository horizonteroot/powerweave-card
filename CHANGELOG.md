# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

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
[0.1.0]: https://github.com/horizonteroot/powerweave-card/commits/main
