const w = window as any;
const STALE = 2;

/** Steam's userCollections computed can cache a startup error forever; mark it stale so mobx recomputes. */
function markStale(): void {
  const cs = w.collectionStore;
  const sym = Object.getOwnPropertySymbols(cs).find((s) => cs[s]?.values_);
  cs[sym!].values_.get("userCollections").dependenciesState_ = STALE;
}

const fromStorage = (): any[] => Array.from(w.collectionStore.collectionsFromStorage.values());

export function userCollections(): any[] {
  try {
    return w.collectionStore.userCollections;
  } catch {
    try {
      markStale();
      return w.collectionStore.userCollections;
    } catch {
      return fromStorage();
    }
  }
}

export const findUserCollection = (name: string) => userCollections().find((c: any) => c.displayName === name);
