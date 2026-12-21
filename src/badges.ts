import { findSP } from "@decky/ui";
import { decorate } from "./badgeDraw";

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
