import { findUserCollection } from "./userCols";
import { findSP } from "@decky/ui";

// Kept on window so a reloaded plugin can stop the watcher of the copy it replaces.
const g = window as any;
const LIST = "Not Installed";

const openApp = () => Number(/^\/library\/app\/(\d+)/.exec(
  g.SteamUIStore?.WindowStore?.GamepadUIMainWindowInstance?.m_history?.location?.pathname ?? "")?.[1]);
const notInstalled = (id: number) =>
  !!g.collectionStore && !!findUserCollection(LIST)?.apps.has(id);

/** On a game page, say "Install" instead of "Play" for games still to be installed. */
function relabel(doc: Document) {
  const id = openApp();
  if (!id || !notInstalled(id)) return;
  for (const d of doc.querySelectorAll("div")) {
    if (d.childElementCount === 0 && d.textContent === "Play" && d.parentElement?.classList.contains("Focusable"))
      d.textContent = "Install";
  }
}

export function startInstallLabel() {
  stopInstallLabel();
  const doc = findSP()?.document;
  if (!doc) return;
  g.__ssLabel = new MutationObserver(() => relabel(doc));
  g.__ssLabel.observe(doc.body, { childList: true, subtree: true, characterData: true });
}

export const stopInstallLabel = () => { g.__ssLabel?.disconnect(); g.__ssLabel = null; };
