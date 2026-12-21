import { getGames, getSettings } from "./api";
import { ownedTitles } from "./library";
import { base } from "./titles";
import { Game } from "./types";

/** Games to sync: not owned on Steam, not on the skip list, one per normalised title. */
export function keep(games: Game[], skip: string[]) {
  const seen = new Set([...ownedTitles(), ...skip.map(base)]);
  return games.filter((g) => !seen.has(base(g.title)) && !!seen.add(base(g.title)));
}

export async function wanted() {
  const [cfg, games] = await Promise.all([getSettings(), getGames()]);
  return { cfg, games: keep(games, cfg.skip) };
}
