import { sgdbArt, steamArt } from "./api";
import { cover } from "./cover";

const w = window as any;
const TYPE = { grid: 0, hero: 1, logo: 2, wide: 3 } as const;
export type Art = Partial<Record<"grid" | "hero" | "logo" | "wide" | "icon", string | null>>;
const fmt = (b64: string) => (b64.startsWith("iVBOR") ? "png" : "jpg");

/** Put every image we have on a shortcut (icon is a file path); true when the cover was among them. */
export async function applyArt(id: number, art: Art) {
  for (const [k, t] of Object.entries(TYPE)) {
    const b = art[k as keyof typeof TYPE];
    if (b) w.SteamClient.Apps.SetCustomArtworkForApp(id, k === "grid" ? await cover(b) : b, k === "grid" ? "jpg" : fmt(b), t);
  }
  if (art.icon) w.SteamClient.Apps.SetShortcutIcon(id, art.icon);
  return !!art.grid;
}

/** The matching Steam store page's art, with SteamGridDB's on top when a key is set; null when neither answered. */
export async function fullArt(title: string, sgdb: boolean): Promise<Art | null> {
  const steam = await steamArt(title).catch(() => null);
  const grid: Art = sgdb ? await sgdbArt(title).catch(() => ({})) : {};
  if (steam === null && !Object.values(grid).some(Boolean)) return null;
  return { ...(steam ?? {}), ...Object.fromEntries(Object.entries(grid).filter(([, v]) => v)) };
}
