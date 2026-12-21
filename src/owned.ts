import { base } from "./match";

const w = window as any;

/** Titles of Steam games this account owns; family-shared games don't count. */
export function ownedOnSteam(): Set<string> {
  const shared = new Set<number>();
  w.collectionStore.sharedLibrariesCollections?.forEach((c: any) => c.allApps.forEach((a: any) => shared.add(a.appid)));
  const own = w.appStore.allApps.filter((a: any) => a.app_type === 1 && !shared.has(a.appid));
  return new Set(own.map((a: any) => base(a.display_name)));
}
