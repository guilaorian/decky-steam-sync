import { setSettings } from "./api";
import { setArt } from "./steam";
import { syncNow } from "./sync";
import { Settings } from "./types";
import { wanted } from "./wanted";

const HEROIC = ["Epic", "GOG", "Amazon"];

/** Swap the badge-baked covers the old scripts made for clean ones. */
async function cleanCovers(created: Record<string, number>) {
  const { games } = await wanted();
  for (const g of games.filter((g) => HEROIC.includes(g.store) && created[g.key]))
    await setArt(created[g.key], g.art, true).catch(() => {});
}

/** Once, on a device that ran the old Legion scripts: adopt their shortcuts and clean their covers. */
export async function migrate(cfg: Settings) {
  if (cfg.migrated) return;
  if (cfg.legacy) {
    const { created } = await syncNow(() => {});
    await cleanCovers(created);
  }
  await setSettings({ migrated: true });
}
