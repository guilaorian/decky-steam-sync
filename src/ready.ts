const w = window as any;

/** Never read Steam's userCollections computed here: a cached error rethrows inside mobx tracking and crashes the Steam UI. */
const collectionsReady = (): boolean => !!w.collectionStore?.collectionsFromStorage;

/** Steam's library stores throw until loaded (e.g. at the account picker after a reboot). */
export function libraryReady(): boolean {
  try {
    return !!w.App?.m_CurrentUser && collectionsReady() && w.appStore?.allApps?.length > 0;
  } catch {
    return false;
  }
}
