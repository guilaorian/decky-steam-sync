import { getArt } from "./api";
import { cover } from "./cover";
import { Game } from "./types";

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

export async function addShortcut(g: Game): Promise<number> {
  const id = await w.SteamClient.Apps.AddShortcut(g.title, g.exe, "/usr/bin", g.opts);
  w.SteamClient.Apps.SetShortcutName(id, g.title);
  w.SteamClient.Apps.SetAppLaunchOptions(id, g.opts);
  return id;
}

export const updateShortcut = (id: number, g: Game) => {
  w.SteamClient.Apps.SetShortcutName(id, g.title);
  w.SteamClient.Apps.SetAppLaunchOptions(id, g.opts);
};

/** Take over a Heroic shortcut someone made before: fix its launch line (the cover is redone by the art pass). */
export const adoptShortcut = (id: number, g: Game) => updateShortcut(id, g);

export const removeShortcut = (id: number) => w.SteamClient.Apps.RemoveShortcut(id);
