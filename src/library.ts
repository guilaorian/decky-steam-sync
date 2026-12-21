import { base } from "./titles";

const w = window as any;
const SHORTCUT = 1073741824;

const sharedIds = () =>
  new Set<number>(w.collectionStore.sharedLibrariesCollections.flatMap((c: any) => c.allApps.map((a: any) => a.appid)));

/** Base titles of Steam games you own yourself (family-shared ones don't count). */
export function ownedTitles() {
  const shared = sharedIds();
  const mine = w.appStore.allApps.filter((a: any) => a.app_type === 1 && !shared.has(a.appid));
  if (!mine.length) throw new Error("Steam library not loaded yet");
  return new Set<string>(mine.map((a: any) => base(a.display_name)));
}

export const shortcutId = (title: string): number | undefined =>
  w.appStore.allApps.find((a: any) => a.app_type === SHORTCUT && a.display_name === title)?.appid;
