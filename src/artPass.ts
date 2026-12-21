import { applyArt, fullArt } from "./fullArt";
import { art } from "./steam";
import { Game } from "./types";

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Give every managed shortcut a cover, hero, logo, wide cover and icon once per source: the matching
 *  Steam store page (plus SteamGridDB when a key is set), falling back to the store's own cover.
 *  Games whose art could not be fetched keep what they have and are retried on the next sync. */
export async function artPass(games: Game[], created: Record<string, number>, done: string[], sgdb: boolean,
  save: (done: string[]) => Promise<unknown>) {
  const src = sgdb ? "full+sgdb" : "full", ok = new Set(done);
  for (const g of games) {
    const id = created[g.key], tag = `${src}:${g.key}`;
    if (!id || ok.has(tag)) continue;
    const a = await fullArt(g.title, sgdb);
    if (a === null) continue;
    if ((await applyArt(id, a)) || (await art(id, g.art).catch(() => false))) ok.add(tag);
    await pause(300);
    if (ok.size % 20 === 0) await save([...ok]); // keep progress if Steam or the plugin restarts mid-pass
  }
  return [...ok];
}
