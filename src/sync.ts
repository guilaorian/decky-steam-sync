import { getGames, getSettings, setSettings } from "./api";
import { syncCollections } from "./storeSets";
import { addShortcut, exists, hasTitle, loggedIn, removeShortcut, updateShortcut } from "./steam";
import { Game } from "./types";

const STORES = ["Epic", "GOG", "Amazon", "Ubisoft", "EA", "Battle.net"];

async function ensure(g: Game, created: Record<string, number>) {
  const id = created[g.key];
  if (id && exists(id)) return updateShortcut(id, g);
  delete created[g.key];
  if (g.installed && hasTitle(g.title)) return;
  created[g.key] = await addShortcut(g);
}

function dropStale(games: Game[], created: Record<string, number>) {
  const wanted = new Set(games.map((g) => g.key));
  for (const k of Object.keys(created)) {
    if (wanted.has(k)) continue;
    removeShortcut(created[k]);
    delete created[k];
  }
}

const countBy = (games: Game[]) =>
  Object.fromEntries(STORES.map((s) => [s, games.filter((g) => g.store === s).length]));

export async function syncNow(progress: (done: number, total: number) => void) {
  if (!loggedIn()) throw new Error("Steam has no user logged in yet");
  const [cfg, games] = await Promise.all([getSettings(), getGames()]);
  const created = { ...cfg.created };
  dropStale(games, created);
  let done = 0;
  try {
    for (const g of games) {
      await ensure(g, created);
      progress(++done, games.length);
    }
    await syncCollections(games, created, STORES);
  } catch (e) {
    await setSettings({ created }); // keep ids of shortcuts already made, or the next sync duplicates them
    throw e;
  }
  return setSettings({ created, last_sync: Date.now(), counts: countBy(games) });
}
