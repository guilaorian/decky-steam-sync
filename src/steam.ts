import { getArt } from "./api";
import { Game } from "./types";

const w = window as any;

export const loggedIn = () => !!w.App?.m_CurrentUser;
export const exists = (id: number) => !!w.appStore.GetAppOverviewByAppID(id);
export const titleOf = (id: number): string | undefined => w.appStore.GetAppOverviewByAppID(id)?.display_name;
export const hasTitle = (t: string) =>
  w.appStore.allApps.some((a: any) => a.app_type === 1073741824 && a.display_name === t);

async function art(id: number, url: string | null) {
  const b64 = url && (await getArt(url));
  if (b64) w.SteamClient.Apps.SetCustomArtworkForApp(id, b64, "jpg", 0);
}

export async function addShortcut(g: Game): Promise<number> {
  const id = await w.SteamClient.Apps.AddShortcut(g.title, g.exe, "/usr/bin", g.opts);
  w.SteamClient.Apps.SetShortcutName(id, g.title);
  w.SteamClient.Apps.SetAppLaunchOptions(id, g.opts);
  await art(id, g.art);
  return id;
}

export const updateShortcut = (id: number, g: Game) => {
  w.SteamClient.Apps.SetShortcutName(id, g.title);
  w.SteamClient.Apps.SetAppLaunchOptions(id, g.opts);
};

export const removeShortcut = (id: number) => w.SteamClient.Apps.RemoveShortcut(id);
