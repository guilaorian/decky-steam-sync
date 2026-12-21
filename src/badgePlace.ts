// No box behind the icons (it showed as a dark pill on bright covers): a shadow keeps them readable.
export const STYLE = "position:absolute;left:8px;bottom:8px;display:flex;gap:5px;z-index:20;pointer-events:none;" +
  "filter:drop-shadow(0 0 2px rgba(0,0,0,.9)) drop-shadow(0 1px 3px rgba(0,0,0,.7))";

/** Sit the badge on the bottom edge of the picture itself, even when the tile is taller than it. */
export function place(b: HTMLElement, img: HTMLImageElement) {
  const box = img.parentElement!, gap = box.clientHeight - (img.offsetTop + img.offsetHeight);
  b.style.bottom = `${Math.max(gap, 0) + 8}px`;
}
