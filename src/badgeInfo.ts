import { sharedIds } from "./shared";

const w = window as any;
let shared = new Set<number>();
export const refreshShared = () => { shared = sharedIds(); };

/** Controller level for a Steam app: full (or Deck Verified), partial (or Deck Playable), or none. */
const steamPad = (a: any) =>
  a.xbox_controller_support === 2 || a.steam_deck_compat_category === 3 ? "full"
  : a.xbox_controller_support === 1 || a.steam_deck_compat_category === 2 ? "partial" : null;

/** Which badges an app gets: its store, family sharing, and controller support. `kinds` maps each
 *  non-Steam shortcut to its store (legendary, gog, nile, ea, battlenet, ubisoft or linux). */
export function badgeInfo(appid: number, kinds: Record<number, string>, pads: Record<string, string | null>) {
  const a = w.appStore.GetAppOverviewByAppID(appid);
  if (!a) return null;
  if (a.app_type !== 1073741824) return { store: "steam", pad: steamPad(a), family: shared.has(appid) };
  return kinds[appid] ? { store: kinds[appid], pad: pads[a.display_name] ?? null, family: false } : null;
}
