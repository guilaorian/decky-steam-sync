import { getGames, getSettings } from "./api";
import { Game } from "./types";
import { exists, hasTitle, loggedIn, titleOf } from "./steam";

const isNew = (g: Game, created: Record<string, number>) =>
  !(created[g.key] && exists(created[g.key])) && !(g.installed && hasTitle(g.title));

export async function previewSync() {
  if (!loggedIn()) throw new Error("Steam has no user logged in yet");
  const [cfg, games] = await Promise.all([getSettings(), getGames()]);
  const wanted = new Set(games.map((g) => g.key));
  return {
    create: games.filter((g) => isNew(g, cfg.created)).map((g) => g.title),
    remove: Object.entries(cfg.created).filter(([k]) => !wanted.has(k)).map(([k, id]) => titleOf(id) ?? k),
  };
}
