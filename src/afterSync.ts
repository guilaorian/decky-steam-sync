import { otherShortcuts, setSettings } from "./api";
import { syncApps } from "./appsSet";
import { artPass } from "./artPass";
import { syncFamily } from "./familySet";
import { otherArt } from "./otherArt";
import { syncOwnStores } from "./ownStoreSets";
import { syncPcStream } from "./pcStream";
import { accountId } from "./steam";
import { syncCollections } from "./storeSets";
import { Game } from "./types";

/** After shortcuts exist: sort them into collections, then fill in artwork; returns the art done list. */
export async function afterSync(games: Game[], created: Record<string, number>, arted: string[], sgdb: boolean, stores: string[]) {
  await syncCollections(games, created, stores);
  await syncFamily();
  const made = new Set(Object.values(created)); // the plugin's own Battle.net/EA/Ubisoft shortcuts aren't "yours"
  const others = (await otherShortcuts(accountId())).filter(([id]) => !made.has(id));
  await syncApps(others);
  await syncPcStream(others);
  await syncOwnStores(others);
  arted = await artPass(games, created, arted, sgdb, (a) => setSettings({ arted: a }));
  return otherArt(others, arted, sgdb);
}
