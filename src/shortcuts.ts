import { Game } from "./types";

const w = window as any;

export async function addShortcut(g: Game): Promise<number> {
  const id = await w.SteamClient.Apps.AddShortcut(g.title, g.exe, "/usr/bin", g.opts);
  w.SteamClient.Apps.SetShortcutName(id, g.title);
  w.SteamClient.Apps.SetAppLaunchOptions(id, g.opts);
  return id;
}

export const updateShortcut = (id: number, g: Game) => {
  w.SteamClient.Apps.SetShortcutName(id, g.title);
  w.SteamClient.Apps.SetShortcutExe(id, g.exe);
  w.SteamClient.Apps.SetAppLaunchOptions(id, g.opts);
};

/** Take over a Heroic shortcut someone made before: fix its launch line (the cover is redone by the art pass). */
export const adoptShortcut = (id: number, g: Game) => updateShortcut(id, g);

export const removeShortcut = (id: number) => w.SteamClient.Apps.RemoveShortcut(id);
