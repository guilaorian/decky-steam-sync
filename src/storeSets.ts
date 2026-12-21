import { setMembers } from "./collections";
import { Game } from "./types";

const HEROIC = ["Epic", "GOG", "Amazon"];

/** One collection per store, plus "Heroic" (all), "Heroic Installed" (really installed) and
 *  "Not Installed" (every synced game you still have to install, from any store). */
export async function syncCollections(games: Game[], created: Record<string, number>, stores: string[]) {
  const managed = Object.values(created);
  const ids = (f: (g: Game) => boolean) => games.filter(f).map((g) => created[g.key]).filter(Boolean);
  for (const s of stores) await setMembers(s, ids((g) => g.store === s), managed);
  const heroic = (g: Game) => HEROIC.includes(g.store);
  await setMembers("Heroic", ids(heroic), managed);
  await setMembers("Heroic Installed", ids((g) => heroic(g) && g.installed), managed);
  await setMembers("Not Installed", ids((g) => !g.installed), managed);
}
