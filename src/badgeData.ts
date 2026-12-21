import { getSettings } from "./api";
import { refreshShared } from "./badgeInfo";
import { startBadges, stopBadges } from "./badges";
import { padsFor } from "./padNames";
import { shortcutKinds } from "./shortcutKinds";
import { loggedIn } from "./steam";

/** Load what the badges need (stores, controller support) and turn them on or off. */
export async function refreshBadges() {
  const cfg = await getSettings();
  if (!cfg.badges || !loggedIn()) return stopBadges();
  refreshShared();
  const { kinds, titles, folders } = await shortcutKinds();
  startBadges(kinds, {});
  startBadges(kinds, await padsFor(titles, folders));
}
