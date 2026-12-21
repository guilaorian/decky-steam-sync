import { art } from "./steam";
import { Game } from "./types";

/** Give every managed shortcut a cover once; failed downloads are retried on the next sync. */
export async function artPass(games: Game[], created: Record<string, number>, done: string[]) {
  const ok = new Set(done);
  for (const g of games) {
    const id = created[g.key];
    if (!id || ok.has(g.key)) continue;
    if (await art(id, g.art).catch(() => false)) ok.add(g.key);
  }
  return [...ok];
}
