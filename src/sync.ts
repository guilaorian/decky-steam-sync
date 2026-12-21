import { getGames, getSettings, heroicShortcuts, otherShortcuts, setSettings } from "./api";
import { artPass } from "./artPass";
import { syncApps } from "./appsSet";
import { otherArt } from "./otherArt";
import { syncFamily } from "./familySet";
import { wanted } from "./filter";
import { syncCollections } from "./storeSets";
import { accountId, addShortcut, adoptShortcut, exists, hasTitle, loggedIn, removeShortcut, updateShortcut } from "./steam";
import { Game } from "./types";

const STORES = ["Epic", "GOG", "Amazon", "Ubisoft", "EA", "Battle.net"];

/** Keep, adopt (an older Heroic shortcut with the same title) or create one shortcut. */
async function ensure(g: Game, created: Record<string, number>, known: Record<string, number>) {
  const id = created[g.key];
  if (id && exists(id)) return updateShortcut(id, g);
  delete created[g.key];
  const old = known[g.title];
  if (old && exists(old) && !Object.values(created).includes(old)) return adoptShortcut((created[g.key] = old), g);
  if (g.installed && hasTitle(g.title)) return;
  created[g.key] = await addShortcut(g);
}

function dropStale(games: Game[], created: Record<string, number>) {
  const keep = new Set(games.map((g) => g.key));
  for (const k of Object.keys(created)) {
    if (keep.has(k)) continue;
    removeShortcut(created[k]);
    delete created[k];
  }
}

const countBy = (games: Game[]) =>
  Object.fromEntries(STORES.map((s) => [s, games.filter((g) => g.store === s).length]));

export async function syncNow(progress: (done: number, total: number) => void) {
  if (!loggedIn()) throw new Error("Steam has no user logged in yet");
  const [cfg, all, rows] = await Promise.all([getSettings(), getGames(), heroicShortcuts(accountId())]);
  const games = wanted(all, cfg.skip ?? []), created = { ...cfg.created };
  const known = Object.fromEntries(rows.map(([id, name]) => [name, id]));
  dropStale(games, created);
  let done = 0, arted = cfg.arted ?? [];
  try {
    for (const g of games) {
      await ensure(g, created, known);
      progress(++done, games.length);
    }
    await syncCollections(games, created, STORES);
    await syncFamily();
    const others = await otherShortcuts(accountId());
    await syncApps(others);
    arted = await artPass(games, created, arted, !!cfg.sgdb_key, (a) => setSettings({ arted: a }));
    arted = await otherArt(others, arted, !!cfg.sgdb_key);
  } catch (e) {
    await setSettings({ created, arted }); // keep ids of shortcuts already made, or the next sync duplicates them
    throw e;
  }
  return setSettings({ created, arted, last_sync: Date.now(), counts: countBy(games), synced_version: cfg.version });
}
