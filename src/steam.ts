import { getArt } from "./api";
import { cover } from "./cover";

const w = window as any;

export const loggedIn = () => !!w.App?.m_CurrentUser;
export const accountId = () => Number(BigInt(w.App.m_CurrentUser.strSteamID) - 76561197960265728n);
export const exists = (id: number) => !!w.appStore.GetAppOverviewByAppID(id);
export const titleOf = (id: number): string | undefined => w.appStore.GetAppOverviewByAppID(id)?.display_name;
export const hasTitle = (t: string) =>
  w.appStore.allApps.some((a: any) => a.app_type === 1073741824 && a.display_name === t);

/** Set the cover (any shape, fitted to 600x900); keep the old one if the download fails. */
export async function art(id: number, url: string | null) {
  const b64 = url && (await getArt(url).catch(() => null));
  if (!b64) return false;
  w.SteamClient.Apps.SetCustomArtworkForApp(id, await cover(b64), "jpg", 0);
  return true;
}
