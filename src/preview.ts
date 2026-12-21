import { Game } from "./types";
import { exists, hasTitle, loggedIn, titleOf } from "./steam";
import { wanted } from "./wanted";

const isNew = (g: Game, created: Record<string, number>) =>
  !(created[g.key] && exists(created[g.key])) && !hasTitle(g.title);

export async function previewSync() {
  if (!loggedIn()) throw new Error("Steam has no user logged in yet");
  const { cfg, games } = await wanted();
  const keys = new Set(games.map((g) => g.key));
  return {
    create: games.filter((g) => isNew(g, cfg.created)).map((g) => g.title),
    remove: Object.entries(cfg.created).filter(([k]) => !keys.has(k)).map(([k, id]) => titleOf(id) ?? k),
  };
}
