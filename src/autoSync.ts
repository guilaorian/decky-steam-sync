import { disableLegacy, getSettings } from "./api";
import { loggedIn } from "./steam";
import { syncNow } from "./sync";
import { showBadges } from "./badges/load";
import { migrate } from "./migrate";

const DAY = 24 * 3600 * 1000;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** On plugin load: wait for a Steam user, then sync if the last sync is over a day old. */
export async function autoSync() {
  for (let i = 0; i < 24 && !loggedIn(); i++) await wait(5000);
  const old = await getSettings();
  if (old.legacy) await disableLegacy(); // the old scripts' timers, every load: cheap and idempotent
  await migrate(old);
  const cfg = await getSettings();
  if (loggedIn() && Date.now() - cfg.last_sync > DAY) await syncNow(() => {});
  await showBadges();
}
