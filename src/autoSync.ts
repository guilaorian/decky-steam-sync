import { getSettings, setSettings } from "./api";
import { syncsHere } from "./accounts";
import { libraryReady } from "./ready";
import { syncNow } from "./sync";
import { once } from "./syncLock";

const DAY = 24 * 3600 * 1000;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const due = (c: { last_sync: number; synced_version: string; version: string }) =>
  Date.now() - c.last_sync > DAY || c.synced_version !== c.version;

/** On plugin load: wait (up to 10 min) for a user and a loaded library, then sync if a day has passed or the plugin was updated.
 *  A failure is kept in last_error so the panel can show it. */
export async function autoSync() {
  for (let i = 0; i < 120 && !libraryReady(); i++) await wait(5000);
  const cfg = await getSettings();
  if (!libraryReady() || !due(cfg) || !syncsHere(cfg)) return;
  await once(() => syncNow(() => {})).catch((e) => setSettings({ last_error: String(e?.stack ?? e).slice(0, 500), last_error_at: Date.now() }));
}
