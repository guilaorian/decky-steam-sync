import { controllerSupport, getSettings, heroicShortcuts, otherShortcuts } from "./api";
import { refreshShared } from "./badgeInfo";
import { startBadges, stopBadges } from "./badges";
import { isApp, storeOf } from "./launcher";
import { accountId, loggedIn, titleOf } from "./steam";

/** Every non-Steam shortcut's store: Heroic's runner, or where your own shortcut's game lives. */
async function shortcutKinds() {
  const [heroic, others] = await Promise.all([heroicShortcuts(accountId()), otherShortcuts(accountId())]);
  const kinds: Record<number, string> = {}, titles: string[] = [];
  for (const [id, name, o] of heroic) {
    const r = /runner=(legendary|gog|nile)/.exec(o)?.[1];
    if (r) { kinds[id] = r; titles.push(titleOf(id) ?? name); }
  }
  for (const [id, name, t] of others) { kinds[id] = storeOf(t); if (!isApp(name, t)) titles.push(titleOf(id) ?? name); }
  return { kinds, titles };
}

/** Load what the badges need (stores, controller support) and turn them on or off. */
export async function refreshBadges() {
  const cfg = await getSettings();
  if (!cfg.badges || !loggedIn()) return stopBadges();
  refreshShared();
  const { kinds, titles } = await shortcutKinds();
  startBadges(kinds, {});
  startBadges(kinds, await controllerSupport(titles));
}
