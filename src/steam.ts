import { getArt } from "./api";
import { fitCover } from "./fitCover";
import { Game } from "./types";

const w = window as any;

export const loggedIn = () => !!w.App?.m_CurrentUser;
export const exists = (id: number) => !!w.appStore.GetAppOverviewByAppID(id);
export const titleOf = (id: number): string | undefined => w.appStore.GetAppOverviewByAppID(id)?.display_name;
export const hasTitle = (t: string) =>
  w.appStore.allApps.some((a: any) => a.app_type === 1073741824 && a.display_name === t);

/** Set a cover from a store URL; `force` even when decky-steamgriddb handles art. */
export async function setArt(id: number, url: string | null, force = false) {
  const b64 = url && (await getArt(url, force));
  if (b64) await w.SteamClient.Apps.SetCustomArtworkForApp(id, await fitCover(b64), "jpg", 0);
}

export async function addShortcut(g: Game): Promise<number> {
  const id = await w.SteamClient.Apps.AddShortcut(g.title, g.exe, "/usr/bin", g.opts);
  w.SteamClient.Apps.SetShortcutName(id, g.title);
  w.SteamClient.Apps.SetAppLaunchOptions(id, g.opts);
  await setArt(id, g.art);
  return id;
}

export const updateShortcut = (id: number, g: Game) => {
  w.SteamClient.Apps.SetShortcutName(id, g.title);
  w.SteamClient.Apps.SetAppLaunchOptions(id, g.opts);
};

export const removeShortcut = (id: number) => w.SteamClient.Apps.RemoveShortcut(id);
