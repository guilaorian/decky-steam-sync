import { managedShortcuts } from "./api";
import { removeShortcut } from "./shortcuts";
import { accountId } from "./steam";
import { Game } from "./types";

/** Remove extra copies of our games' shortcuts that we aren't tracking (left by overlapping syncs). */
export async function dropDuplicates(games: Game[], created: Record<string, number>) {
  const ours = new Set(Object.values(created)), titles = new Set(games.map((g) => g.title));
  const rows = await managedShortcuts(accountId());
  for (const [id, name] of rows) if (titles.has(name) && !ours.has(id)) removeShortcut(id);
}
