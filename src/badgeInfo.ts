import { sharedIds } from "./shared";

const w = window as any;
let shared = new Set<number>();
export const refreshShared = () => { shared = sharedIds(); };

/** Controller level for a Steam app: full (or Deck Verified), partial (or Deck Playable), or none. */
const steamPad = (a: any) =>
  a.xbox_controller_support === 2 || a.steam_deck_compat_category === 3 ? "full"
  : a.xbox_controller_support === 1 || a.steam_deck_compat_category === 2 ? "partial" : null;

/** Which badges an app gets: its store, family sharing, and controller support. */
export function badgeInfo(appid: number, opts: Record<number, string>, pads: Record<string, string | null>) {
  const a = w.appStore.GetAppOverviewByAppID(appid);
  if (!a) return null;
  if (a.app_type !== 1073741824) return { store: "steam", pad: steamPad(a), family: shared.has(appid) };
  const runner = /runner=(legendary|gog|nile)/.exec(opts[appid] ?? "")?.[1];
  return runner ? { store: runner, pad: pads[a.display_name] ?? null, family: false } : null;
}
