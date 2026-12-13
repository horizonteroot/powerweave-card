const PIECES = 24;
const COLORS = ['#ffb300', '#43a047', '#29b6f6', '#ec407a', '#7e57c2'];

/**
 * A short, small burst from the top of the card. Each piece is one element that
 * animates transform and opacity once and removes itself; nothing keeps running.
 */
export function confetti(card: HTMLElement): void {
  if (!card.animate) return;
  const layer = document.createElement('div');
  layer.style.cssText =
    'position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:4';
  layer.setAttribute('aria-hidden', 'true');
  const width = card.clientWidth;
  const height = Math.min(card.clientHeight, 260);
  let left = PIECES;
  for (let i = 0; i < PIECES; i++) {
    const piece = document.createElement('i');
    const x = ((i + 0.5) / PIECES) * width;
    const drift = (Math.random() - 0.5) * 80;
    piece.style.cssText = `position:absolute;left:${x.toFixed(0)}px;top:-8px;width:6px;height:9px;border-radius:1px;opacity:0;background:${COLORS[i % COLORS.length]}`;
    layer.append(piece);
    piece.animate(
      [
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${drift.toFixed(0)}px,${(height * (0.6 + Math.random() * 0.4)).toFixed(0)}px) rotate(${Math.round(Math.random() * 540)}deg)`,
          opacity: 0,
        },
      ],
      { duration: 1400 + Math.random() * 800, delay: Math.random() * 300, easing: 'ease-in' },
    ).onfinish = () => {
      if (--left === 0) layer.remove();
    };
  }
  card.append(layer);
}
