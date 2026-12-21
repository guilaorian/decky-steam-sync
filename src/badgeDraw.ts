import { badgeInfo } from "./badgeInfo";
import { ICONS } from "./icons";
import { place, STYLE } from "./badgePlace";

/** Bump when badge drawing changes, so badges from an older load are redrawn. */
const V = "7";
const ID = /(?:customimages\/(\d+)p|assets\/(\d+)\/)/;
/** Put a small corner badge on one portrait cover (store, family, controller). */
export function decorate(img: HTMLImageElement, kinds: Record<number, string>, pads: Record<string, string | null>) {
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
