const w = window as any;

/** App ids lent to this account through Steam Family sharing. */
export function sharedIds(): Set<number> {
  const ids = new Set<number>();
  w.collectionStore.sharedLibrariesCollections?.forEach((c: any) => c.allApps.forEach((a: any) => ids.add(a.appid)));
  return ids;
}
