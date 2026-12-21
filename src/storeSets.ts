import { setMembers } from "./collections";
import { shortcutId } from "./library";
import { Game } from "./types";

const HEROIC = ["Epic", "GOG", "Amazon"];

/** One collection per store, plus "Heroic" (all) and "Heroic Installed" (really installed). */
export async function syncCollections(games: Game[], created: Record<string, number>, stores: string[]) {
  const idOf = (g: Game) => created[g.key] ?? shortcutId(g.title); // Heroic's own shortcuts too
  const managed = games.map(idOf).filter((i): i is number => !!i);
  const ids = (f: (g: Game) => boolean) => games.filter(f).map(idOf).filter((i): i is number => !!i);
  for (const s of stores) await setMembers(s, ids((g) => g.store === s), managed);
  const heroic = (g: Game) => HEROIC.includes(g.store);
  await setMembers("Heroic", ids(heroic), managed);
  await setMembers("Heroic Installed", ids((g) => heroic(g) && g.installed), managed);
}
