import { base, JUNK } from "./match";
import { ownedOnSteam } from "./owned";
import { Game } from "./types";

/** Games worth a shortcut: not owned on Steam, not extras, not skipped, one per title. */
export function wanted(games: Game[], skip: string[]) {
  const owned = ownedOnSteam(), no = new Set(skip.map(base)), seen = new Set<string>();
  return [...games].sort((a, b) => Number(b.installed) - Number(a.installed)).filter((g) => {
    const k = base(g.title);
    if (!g.title || JUNK.test(g.title) || owned.has(k) || no.has(k) || seen.has(k)) return false;
    return seen.add(k), true;
  });
}
