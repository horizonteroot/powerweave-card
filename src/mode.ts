export type Mode = 'wide' | 'compact' | 'mini' | 'tile';

/** Size limits of the automatic layout, in px of the card itself. */
export const LIMITS = { wide: 640, mini: 360, miniHeight: 215, tileHeight: 150 };
const HYSTERESIS = 16;

/**
 * Picks the layout for a card of the given size. `height` is 0 when the card is free
 * to grow (masonry views) and the real height when the dashboard fixes it (sections).
 * Once a layout is showing, a limit must be crossed by 16 px before it changes, so a
 * card sitting on a limit does not flicker between two layouts.
 */
export function pickLayout(
  preference: 'auto' | Mode,
  width: number,
  height: number,
  previous?: Mode,
): Mode {
  if (preference !== 'auto') return preference;
  const below = (value: number, limit: number, was: boolean) =>
    value < (previous === undefined ? limit : limit + (was ? HYSTERESIS : -HYSTERESIS));
  if (height > 0 && below(height, LIMITS.tileHeight, previous === 'tile')) return 'tile';
  if (
    below(width, LIMITS.mini, previous === 'mini') ||
    (height > 0 && below(height, LIMITS.miniHeight, previous === 'mini' || previous === 'tile'))
  )
    return 'mini';
  return below(width, LIMITS.wide, previous !== 'wide') ? 'compact' : 'wide';
}
