import { findSP } from "@decky/ui";
import { badgeInfo } from "./badgeInfo";
import { ICONS } from "./icons";

/** Bump when badge drawing changes, so badges from an older load are redrawn. */
const V = "7";
const ID = /(?:customimages\/(\d+)p|assets\/(\d+)\/)/;
// No box behind the icons (it showed as a dark pill on bright covers): a shadow keeps them readable.
const STYLE = "position:absolute;left:8px;bottom:8px;display:flex;gap:5px;z-index:20;pointer-events:none;" +
  "filter:drop-shadow(0 0 2px rgba(0,0,0,.9)) drop-shadow(0 1px 3px rgba(0,0,0,.7))";

/** Put a small corner badge on one portrait cover, once. */
function decorate(img: HTMLImageElement, kinds: Record<number, string>, pads: Record<string, string | null>) {
  const m = ID.exec(img.src), box = img.parentElement;
  const old = box?.querySelector<HTMLElement>(".ss-badge");
  if (!m || !box || img.naturalWidth / img.naturalHeight > 0.8) return old?.remove();
  // Steam reuses cover tiles while scrolling, so a badge belongs to one game, not to the tile.
  const key = `${V}:${m[1] ?? m[2]}`;
  if (old?.dataset.k === key) return place(old, img);
  old?.remove();
  const info = badgeInfo(Number(m[1] ?? m[2]), kinds, pads);
  if (!info) return;
  const b = box.ownerDocument.createElement("div");
  b.className = "ss-badge"; b.dataset.k = key; b.style.cssText = STYLE;
  const pad = info.pad === "full" ? ICONS.pad : info.pad === "partial" ? `<span style="opacity:.6">${ICONS.pad}</span>` : "";
  b.innerHTML = ICONS[info.store] + (info.family ? ICONS.family : "") + pad;
  if (getComputedStyle(box).position === "static") box.style.position = "relative";
  box.appendChild(b);
  place(b, img);
}

/** Sit the badge on the bottom edge of the picture itself, even when the tile is taller than it. */
function place(b: HTMLElement, img: HTMLImageElement) {
  const box = img.parentElement!, gap = box.clientHeight - (img.offsetTop + img.offsetHeight);
  b.style.bottom = `${Math.max(gap, 0) + 8}px`;
}

// Kept on window so a reloaded plugin can stop the watcher of the copy it replaces.
const g = window as any;

/** Watch the library and badge covers as Steam draws them; returns a stop function. */
export function startBadges(kinds: Record<number, string>, pads: Record<string, string | null>) {
  stopBadges();
  const doc = findSP()?.document;
  if (!doc) return;
  const later = (i: HTMLImageElement) => {
    i.parentElement?.querySelector(".ss-badge")?.remove(); // the tile is loading a different game
    i.addEventListener("load", () => decorate(i, kinds, pads), { once: true });
  };
  const scan = () => doc.querySelectorAll("img").forEach((i) => (i.complete ? decorate(i, kinds, pads) : later(i)));
  let t = 0;
  g.__ssBadges = new MutationObserver(() => { clearTimeout(t); t = window.setTimeout(scan, 250); });
  g.__ssBadges.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  scan();
}

export function stopBadges() {
  g.__ssBadges?.disconnect(); g.__ssBadges = null;
  findSP()?.document.querySelectorAll(".ss-badge").forEach((b) => b.remove());
}
