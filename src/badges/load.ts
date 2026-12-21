import { getController, refreshController } from "../api";
import { shortcutId } from "../library";
import { Game } from "../types";
import { wanted } from "../wanted";
import { setBadges } from "./state";

const HEROIC = ["Epic", "GOG", "Amazon"];

function storeIds(games: Game[], created: Record<string, number>) {
  const out = new Map<number, string>();
  for (const g of games.filter((g) => HEROIC.includes(g.store))) {
    const id = created[g.key] ?? shortcutId(g.title);
    if (id) out.set(id, g.store);
  }
  return out;
}

/** Point badges at the current shortcuts; `fetch` also asks the Steam store about new titles. */
export async function loadBadges(games: Game[], created: Record<string, number>, show: boolean, fetch = false) {
  const titles = games.filter((g) => HEROIC.includes(g.store)).map((g) => g.title);
  const pads = await (fetch ? refreshController(titles) : getController());
  setBadges({ show, stores: storeIds(games, created), pads: new Set(pads) });
}

export async function showBadges() {
  const { cfg, games } = await wanted();
  await loadBadges(games, cfg.created, cfg.badges);
}
