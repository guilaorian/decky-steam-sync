import { syncCollections } from "./storeSets";
import { STORES } from "./sync";
import { wanted } from "./wanted";

let busy = false;

/** Re-sort collections (e.g. "Heroic Installed") without touching shortcuts; one run at a time. */
export async function refreshCollections() {
  if (busy) return;
  busy = true;
  try {
    const { cfg, games } = await wanted();
    await syncCollections(games, cfg.created, STORES);
  } finally { busy = false; }
}
