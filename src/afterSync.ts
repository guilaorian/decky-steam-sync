import { otherShortcuts, setSettings } from "./api";
import { syncApps } from "./appsSet";
import { artPass } from "./artPass";
import { syncFamily } from "./familySet";
import { otherArt } from "./otherArt";
import { syncOwnStores } from "./ownStoreSets";
import { accountId } from "./steam";
import { syncCollections } from "./storeSets";
import { Game } from "./types";

/** After shortcuts exist: sort them into collections, then fill in artwork; returns the art done list. */
export async function afterSync(games: Game[], created: Record<string, number>, arted: string[], sgdb: boolean, stores: string[]) {
  await syncCollections(games, created, stores);
  await syncFamily();
  const others = await otherShortcuts(accountId());
  await syncApps(others);
  await syncOwnStores(others);
  arted = await artPass(games, created, arted, sgdb, (a) => setSettings({ arted: a }));
  return otherArt(others, arted, sgdb);
}
