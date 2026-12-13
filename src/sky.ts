const DAY = 86400000;

export interface Sun {
  /** Progress of the sun (or of the moon at night) along the arc, 0..1. */
  t: number;
  night: boolean;
  /** Sunrise and sunset of the day that contains `time`, in ms. */
  rise: number;
  set: number;
}

/** Moves a timestamp to the same time of day on the day that starts at `midnight`. */
const align = (stamp: number, midnight: number) =>
  midnight + ((((stamp - midnight) % DAY) + DAY) % DAY);

/**
 * Position of the sun at `time` from any known sunrise and sunset (for example the
 * `next_rising` and `next_setting` attributes of sun.sun). Day length is assumed to
 * be the same as on the known dates, which is accurate to a couple of minutes.
 */
export function sunAt(time: number, rising: number, setting: number): Sun {
  const date = new Date(time);
  date.setHours(0, 0, 0, 0);
  const midnight = date.getTime();
  const rise = align(rising, midnight);
  const set = align(setting, midnight);
  if (rise < set && time >= rise && time <= set)
    return { t: (time - rise) / (set - rise), night: false, rise, set };
  const start = time < rise ? set - DAY : set;
  const end = time < rise ? rise : rise + DAY;
  const t = end > start ? (time - start) / (end - start) : 0;
  return { t: Math.min(1, Math.max(0, t)), night: true, rise, set };
}
