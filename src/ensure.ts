import { exists, hasTitle } from "./steam";
import { addShortcut, adoptShortcut, removeShortcut, updateShortcut } from "./shortcuts";
import { Game } from "./types";

/** Keep, adopt (an older Heroic shortcut with the same title) or create one shortcut. */
export async function ensure(g: Game, created: Record<string, number>, known: Record<string, number>) {
  const id = created[g.key];
  if (id && exists(id)) return updateShortcut(id, g);
  delete created[g.key];
  const old = known[g.title];
  if (old && exists(old) && !Object.values(created).includes(old)) return adoptShortcut((created[g.key] = old), g);
  if (g.installed && hasTitle(g.title)) return;
  created[g.key] = await addShortcut(g);
}

/** Remove shortcuts we made for games that are gone or no longer wanted. */
export function dropStale(games: Game[], created: Record<string, number>) {
  const keep = new Set(games.map((g) => g.key));
  for (const k of Object.keys(created)) {
    if (keep.has(k)) continue;
    removeShortcut(created[k]);
    delete created[k];
  }
}
