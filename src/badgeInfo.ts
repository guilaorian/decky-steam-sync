import { sharedIds } from "./shared";

const w = window as any;
let shared = new Set<number>();
export const refreshShared = () => { shared = sharedIds(); };

/** Which badges an app gets: its store, family sharing, and full controller support. */
export function badgeInfo(appid: number, opts: Record<number, string>, pads: Record<string, string | null>) {
  const a = w.appStore.GetAppOverviewByAppID(appid);
  if (!a) return null;
  if (a.app_type !== 1073741824) return { store: "steam", pad: a.xbox_controller_support === 2, family: shared.has(appid) };
  const runner = /runner=(legendary|gog|nile)/.exec(opts[appid] ?? "")?.[1];
  return runner ? { store: runner, pad: pads[a.display_name] === "full", family: false } : null;
}
