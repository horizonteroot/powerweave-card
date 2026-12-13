import type { Hass, HassEntity } from './types';

const FACTOR: Record<string, number> = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9 };

/** Power of a state object in watts, NaN when missing, unavailable or not numeric. */
export function watts(entity: HassEntity | undefined): number {
  if (!entity || entity.state === '' || entity.state == null) return NaN;
  return Number(entity.state) * (FACTOR[entity.attributes?.unit_of_measurement] ?? 1);
}

/** Decimal separator for the user's Home Assistant number format. */
export function separator(hass: Hass | undefined): string {
  const format = hass?.locale?.number_format;
  if (format === 'comma_decimal') return '.';
  if (format === 'decimal_comma' || format === 'space_comma') return ',';
  try {
    return new Intl.NumberFormat(hass?.locale?.language).format(1.5).charAt(1);
  } catch {
    return '.';
  }
}

export interface PowerFormat {
  kilo_threshold: number;
  watt_decimals: number;
  kilo_decimals: number;
}

/** Formats watts as "850 W" or "1.2 kW" depending on the kilo threshold. */
export function formatPower(value: number, format: PowerFormat, sep = '.'): string {
  const abs = Math.abs(value);
  const text =
    abs >= format.kilo_threshold
      ? (abs / 1000).toFixed(format.kilo_decimals) + ' kW'
      : abs.toFixed(format.watt_decimals) + ' W';
  return sep === '.' ? text : text.replace('.', sep);
}

/** Short text for any state: numbers get sensible decimals and their unit. */
export function formatState(entity: HassEntity | undefined, sep = '.'): string {
  if (!entity) return '';
  const value = Number(entity.state);
  if (entity.state === '' || isNaN(value)) return entity.state;
  const abs = Math.abs(value);
  const text = value.toFixed(abs >= 100 ? 0 : abs >= 10 ? 1 : 2);
  const unit = entity.attributes?.unit_of_measurement;
  return (sep === '.' ? text : text.replace('.', sep)) + (unit ? ' ' + unit : '');
}
