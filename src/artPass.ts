import { setSgdbArt } from "./sgdbArt";
import { art } from "./steam";
import { Game } from "./types";

/** Give every managed shortcut artwork once per source (SteamGridDB when a key is set, else the store's
 *  cover); failed downloads are retried on the next sync. */
export async function artPass(games: Game[], created: Record<string, number>, done: string[], sgdb: boolean) {
  const ok = new Set(done), src = sgdb ? "sgdb" : "store";
  for (const g of games) {
    const id = created[g.key], tag = `${src}:${g.key}`;
    if (!id || ok.has(tag) || (!sgdb && ok.has(g.key))) continue;
    const set = (sgdb && (await setSgdbArt(id, g.title))) || (await art(id, g.art).catch(() => false));
    if (set) ok.add(tag);
  }
  return [...ok];
}
