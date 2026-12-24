import { userCollections } from "./userCols";

const w = window as any;

/** Steam's library stores throw until loaded (e.g. at the account picker after a reboot). */
export function libraryReady(): boolean {
  try {
    return !!w.App?.m_CurrentUser && userCollections().length > 0 && w.appStore?.allApps?.length > 0;
  } catch {
    return false;
  }
}
