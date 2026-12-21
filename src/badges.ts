import { findSP } from "@decky/ui";
import { badgeInfo } from "./badgeInfo";
import { ICONS } from "./icons";

/** Bump when badge drawing changes, so badges from an older load are redrawn. */
const V = "4";
const ID = /(?:customimages\/(\d+)p|assets\/(\d+)\/)/;
const STYLE = "position:absolute;left:6px;bottom:6px;display:flex;gap:4px;padding:4px 6px;" +
  "border-radius:8px;background:rgba(0,0,0,.65);z-index:20;pointer-events:none";

/** Put a small corner badge on one portrait cover, once. */
function decorate(img: HTMLImageElement, opts: Record<number, string>, pads: Record<string, string | null>) {
  const m = ID.exec(img.src), box = img.parentElement;
  if (!m || !box || img.naturalWidth / img.naturalHeight > 0.8) return;
  const old = box.querySelector<HTMLElement>(".ss-badge");
  if (old?.dataset.v === V) return;
  old?.remove();
  const info = badgeInfo(Number(m[1] ?? m[2]), opts, pads);
  if (!info) return;
  const b = box.ownerDocument.createElement("div");
  b.className = "ss-badge"; b.dataset.v = V; b.style.cssText = STYLE;
  const pad = info.pad === "full" ? ICONS.pad : info.pad === "partial" ? `<span style="opacity:.45">${ICONS.pad}</span>` : "";
  b.innerHTML = ICONS[info.store] + (info.family ? ICONS.family : "") + pad;
  if (getComputedStyle(box).position === "static") box.style.position = "relative";
  box.appendChild(b);
}

// Kept on window so a reloaded plugin can stop the watcher of the copy it replaces.
const g = window as any;

/** Watch the library and badge covers as Steam draws them; returns a stop function. */
export function startBadges(opts: Record<number, string>, pads: Record<string, string | null>) {
  stopBadges();
  const doc = findSP()?.document;
  if (!doc) return;
  const scan = () => doc.querySelectorAll("img").forEach((i) => i.complete ? decorate(i, opts, pads) : i.addEventListener("load", () => decorate(i, opts, pads), { once: true }));
  let t = 0;
  g.__ssBadges = new MutationObserver(() => { clearTimeout(t); t = window.setTimeout(scan, 250); });
  g.__ssBadges.observe(doc.body, { childList: true, subtree: true });
  scan();
}

export function stopBadges() {
  g.__ssBadges?.disconnect(); g.__ssBadges = null;
  findSP()?.document.querySelectorAll(".ss-badge").forEach((b) => b.remove());
}
