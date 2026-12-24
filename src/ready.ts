import { userCollections } from "./userCols";

const w = window as any;

/** Collections are readable when the getter works, even if the user has none yet; a broken getter gets marked stale. */
function collectionsReady(): boolean {
  try {
    return Array.isArray(w.collectionStore.userCollections);
  } catch {
    userCollections();
    return false;
  }
}

/** Steam's library stores throw until loaded (e.g. at the account picker after a reboot). */
export function libraryReady(): boolean {
  try {
    return !!w.App?.m_CurrentUser && collectionsReady() && w.appStore?.allApps?.length > 0;
  } catch {
    return false;
  }
}
