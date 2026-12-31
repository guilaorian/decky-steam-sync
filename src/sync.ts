import { getGames, getSettings, heroicShortcuts, setSettings } from "./api";
import { claimed, syncsHere } from "./accounts";
import { afterSync } from "./afterSync";
import { dropDuplicates } from "./dedupe";
import { dropStale, ensure } from "./ensure";
import { wanted } from "./filter";
import { accountId, loggedIn } from "./steam";
import { Game } from "./types";

const STORES = ["Epic", "GOG", "Amazon", "Ubisoft", "EA", "Battle.net"];
const countBy = (games: Game[]) => Object.fromEntries(STORES.map((s) => [s, games.filter((g) => g.store === s).length]));
/** Make Steam's shortcuts match the wanted games, then sort and decorate them. */
export async function syncNow(progress: (done: number, total: number) => void) {
  if (!loggedIn()) throw new Error("Steam has no user logged in yet");
  const [cfg, all, rows] = await Promise.all([getSettings(), getGames(), heroicShortcuts(accountId())]);
  if (!syncsHere(cfg)) throw new Error("Sync is off for this Steam account (turn it on below)");
  const games = wanted(all, cfg.skip ?? []), created = { ...cfg.created };
  const known = Object.fromEntries(rows.map(([id, name]) => [name, id]));
  dropStale(games, created);
  let done = 0, arted = cfg.arted ?? [];
  try {
    for (const g of games) { await ensure(g, created, known); progress(++done, games.length); }
    await dropDuplicates(games, created);
    arted = await afterSync(games, created, arted, !!cfg.sgdb_key, STORES);
  } catch (e) {
    await setSettings({ created, arted }); // keep ids of shortcuts already made, or the next sync duplicates them
    throw e;
  }
  return setSettings({ accounts: claimed(await getSettings()), created, arted, last_sync: Date.now(), counts: countBy(games), synced_version: cfg.version, last_error: "", last_error_at: 0 });
}
