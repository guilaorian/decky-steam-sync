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

/** Set the cover (any shape, fitted to 600x900); with `clear`, drop old custom art when there is none. */
async function art(id: number, url: string | null, clear = false) {
  const b64 = url && (await getArt(url));
  if (b64) w.SteamClient.Apps.SetCustomArtworkForApp(id, await cover(b64), "jpg", 0);
  else if (clear) w.SteamClient.Apps.ClearCustomArtworkForApp(id, 0);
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

/** Take over a Heroic shortcut someone made before: fix its launch line and give it a clean cover. */
export async function adoptShortcut(id: number, g: Game) {
  updateShortcut(id, g);
  await art(id, g.art, true);
}

export const removeShortcut = (id: number) => w.SteamClient.Apps.RemoveShortcut(id);
