import { sgdbArt } from "./api";
import { cover } from "./cover";

const w = window as any;
const TYPE = { grid: 0, hero: 1, logo: 2, wide: 3 } as const;
const fmt = (b64: string) => (b64.startsWith("iVBOR") ? "png" : "jpg");

/** Cover, hero, logo and wide cover from SteamGridDB; true when at least the cover was set. */
export async function setSgdbArt(id: number, title: string) {
  const art = await sgdbArt(title).catch(() => ({}) as Record<string, string | null>);
  for (const [k, t] of Object.entries(TYPE)) {
    const b = (art as any)[k] as string | null | undefined;
    if (b) w.SteamClient.Apps.SetCustomArtworkForApp(id, k === "grid" ? await cover(b) : b, k === "grid" ? "jpg" : fmt(b), t);
  }
  return !!(art as any).grid;
}
