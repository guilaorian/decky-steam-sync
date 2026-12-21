import { setSettings } from "./api";
import { shortcutId } from "./library";
import { syncCollections } from "./storeSets";
import { addShortcut, exists, loggedIn, removeShortcut, updateShortcut } from "./steam";
import { Game } from "./types";
import { wanted } from "./wanted";
import { loadBadges } from "./badges/load";

export const STORES = ["Epic", "GOG", "Amazon", "Ubisoft", "EA", "Battle.net"];

async function ensure(g: Game, created: Record<string, number>) {
  const id = created[g.key];
  if (id && exists(id)) return updateShortcut(id, g);
  delete created[g.key];
  const old = shortcutId(g.title); // e.g. made by Heroic or the old Legion scripts
  if (old && g.installed) return;
  if (old) return updateShortcut((created[g.key] = old), g);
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

async function ensureAll(games: Game[], created: Record<string, number>, progress: Progress) {
  let done = 0;
  for (const g of games) {
    await ensure(g, created);
    progress(++done, games.length);
  }
}

type Progress = (done: number, total: number) => void;

export async function syncNow(progress: Progress) {
  if (!loggedIn()) throw new Error("Steam has no user logged in yet");
  const { cfg, games } = await wanted();
  const created = { ...cfg.created };
  dropStale(games, created);
  try {
    await ensureAll(games, created, progress);
    await syncCollections(games, created, STORES);
  } catch (e) {
    await setSettings({ created }); // keep ids of shortcuts already made, or the next sync duplicates them
    throw e;
  }
  loadBadges(games, created, cfg.badges, true).catch(() => {});
  return setSettings({ created, last_sync: Date.now(), counts: countBy(games) });
}
