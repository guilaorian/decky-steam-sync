const w = window as any;

/** Steam's userCollections getter can throw for good (cached error); the storage map still lists every collection. */
export function userCollections(): any[] {
  try {
    return w.collectionStore.userCollections;
  } catch {
    return Array.from(w.collectionStore.collectionsFromStorage.values());
  }
}

export const findUserCollection = (name: string) => userCollections().find((c: any) => c.displayName === name);
