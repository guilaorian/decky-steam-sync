import { getSettings } from "./api";
import { loggedIn } from "./steam";
import { syncNow } from "./sync";

const DAY = 24 * 3600 * 1000;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** On plugin load: wait for a Steam user, then sync if the last sync is over a day old or the plugin was updated. */
export async function autoSync() {
  for (let i = 0; i < 24 && !loggedIn(); i++) await wait(5000);
  const cfg = await getSettings();
  if (loggedIn() && (Date.now() - cfg.last_sync > DAY || cfg.synced_version !== cfg.version)) await syncNow(() => {});
}
