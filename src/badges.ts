import { findSP } from "@decky/ui";
import { badgeInfo } from "./badgeInfo";
import { ICONS } from "./icons";

const ID = /(?:customimages\/(\d+)p|assets\/(\d+)\/)/;
const STYLE = "position:absolute;left:6px;bottom:6px;display:flex;gap:4px;padding:4px 6px;" +
  "border-radius:8px;background:rgba(0,0,0,.65);z-index:20;pointer-events:none";

/** Put a small corner badge on one portrait cover, once. */
function decorate(img: HTMLImageElement, opts: Record<number, string>, pads: Record<string, string | null>) {
  const m = ID.exec(img.src), box = img.parentElement;
  if (!m || !box || box.querySelector(".ss-badge") || img.naturalWidth / img.naturalHeight > 0.8) return;
  const info = badgeInfo(Number(m[1] ?? m[2]), opts, pads);
  if (!info) return;
  const b = box.ownerDocument.createElement("div");
  b.className = "ss-badge"; b.style.cssText = STYLE;
  const pad = info.pad === "full" ? ICONS.pad : info.pad === "partial" ? `<span style="opacity:.45">${ICONS.pad}</span>` : "";
  b.innerHTML = ICONS[info.store] + (info.family ? ICONS.family : "") + pad;
  if (getComputedStyle(box).position === "static") box.style.position = "relative";
  box.appendChild(b);
}

let observer: MutationObserver | null = null;

/** Watch the library and badge covers as Steam draws them; returns a stop function. */
export function startBadges(opts: Record<number, string>, pads: Record<string, string | null>) {
  stopBadges();
  const doc = findSP()?.document;
  if (!doc) return;
  const scan = () => doc.querySelectorAll("img").forEach((i) => i.complete ? decorate(i, opts, pads) : i.addEventListener("load", () => decorate(i, opts, pads), { once: true }));
  let t = 0;
  observer = new MutationObserver(() => { clearTimeout(t); t = window.setTimeout(scan, 250); });
  observer.observe(doc.body, { childList: true, subtree: true });
  scan();
}

export function stopBadges() {
  observer?.disconnect(); observer = null;
  findSP()?.document.querySelectorAll(".ss-badge").forEach((b) => b.remove());
}
