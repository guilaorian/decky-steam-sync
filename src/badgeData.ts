import { controllerSupport, getSettings, heroicShortcuts } from "./api";
import { refreshShared } from "./badgeInfo";
import { startBadges, stopBadges } from "./badges";
import { accountId, loggedIn, titleOf } from "./steam";

/** Load what the badges need (Heroic launch lines, controller support) and turn them on or off. */
export async function refreshBadges() {
  const cfg = await getSettings();
  if (!cfg.badges || !loggedIn()) return stopBadges();
  refreshShared();
  const rows = await heroicShortcuts(accountId());
  const opts = Object.fromEntries(rows.map(([id, , o]) => [id, o]));
  startBadges(opts, {});
  const titles = rows.map(([id, name]) => titleOf(id) ?? name);
  startBadges(opts, await controllerSupport(titles));
}
