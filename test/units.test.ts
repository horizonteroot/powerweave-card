import { describe, expect, it } from 'vitest';
import { formatPower, formatState, separator, watts } from '../src/units';
import { power } from './helpers';

const format = { kilo_threshold: 1000, watt_decimals: 0, kilo_decimals: 1 };

describe('units', () => {
  it('converts every power unit to watts', () => {
    expect(watts(power(850))).toBe(850);
    expect(watts(power(1.5, 'kW'))).toBe(1500);
    expect(watts(power(0.002, 'MW'))).toBe(2000);
    expect(watts(power(-320))).toBe(-320);
  });

  it('returns NaN for missing or unavailable entities', () => {
    expect(watts(undefined)).toBeNaN();
    expect(watts(power('unavailable'))).toBeNaN();
    expect(watts(power('unknown'))).toBeNaN();
    expect(watts(power(''))).toBeNaN();
  });

  it('switches between W and kW at the threshold', () => {
    expect(formatPower(999, format)).toBe('999 W');
    expect(formatPower(1000, format)).toBe('1.0 kW');
    expect(formatPower(7360, format)).toBe('7.4 kW');
    expect(formatPower(-1100, format)).toBe('1.1 kW');
    expect(formatPower(1234, { ...format, kilo_decimals: 2 })).toBe('1.23 kW');
    expect(formatPower(1500, { ...format, kilo_threshold: 10000 })).toBe('1500 W');
  });

  it('uses the decimal separator of the locale', () => {
    expect(formatPower(1100, format, ',')).toBe('1,1 kW');
    expect(
      separator({ states: {}, locale: { language: 'en', number_format: 'decimal_comma' } }),
    ).toBe(',');
    expect(
      separator({ states: {}, locale: { language: 'es', number_format: 'comma_decimal' } }),
    ).toBe('.');
    expect(separator({ states: {}, locale: { language: 'es' } })).toBe(',');
  });

  it('formats secondary states', () => {
    expect(formatState({ state: '52.44', attributes: { unit_of_measurement: '°C' } })).toBe(
      '52.4 °C',
    );
    expect(formatState({ state: 'heating', attributes: {} })).toBe('heating');
    expect(formatState(undefined)).toBe('');
  });
});
