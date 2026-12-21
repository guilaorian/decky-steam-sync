import { getSettings, heroicShortcuts, otherShortcuts } from "./api";
import { isApp, storeOf } from "./launcher";
import { folderOf } from "./padNames";
import { accountId, titleOf } from "./steam";

const MADE: Record<string, string> = { "Battle.net": "battlenet", Ubisoft: "ubisoft", EA: "ea" };

/** Every non-Steam shortcut's store: Heroic's runner, or where your own shortcut's game lives. */
export async function shortcutKinds() {
  const [heroic, others] = await Promise.all([heroicShortcuts(accountId()), otherShortcuts(accountId())]);
  const kinds: Record<number, string> = {}, titles: string[] = [], folders: Record<string, string> = {};
  for (const [id, name, o] of heroic) {
    const r = /runner=(legendary|gog|nile)/.exec(o)?.[1];
    if (r) { kinds[id] = r; titles.push(titleOf(id) ?? name); }
  }
  for (const [id, name, t] of others.filter(([, n, t]) => !isApp(n, t))) {
    const title = titleOf(id) ?? name, f = folderOf(t);
    titles.push(title);
    if (f) folders[title] = f;
  }
  for (const [id, , t] of others) kinds[id] = storeOf(t);
  for (const [key, id] of Object.entries((await getSettings()).created)) kinds[id] = MADE[key.split(":")[0]] ?? kinds[id];
  return { kinds, titles, folders };
}
