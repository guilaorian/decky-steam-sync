import { controllerSupport } from "./api";

const ROOT = /(?:EA Games|Origin Games|steamapps\/common|GOG Games|Epic Games|Ubisoft Game Launcher\/games)\/([^/]+)/i;

/** The game's install folder, often its full store name ("Mass Effect Legendary Edition"). */
export const folderOf = (target: string) => ROOT.exec(target)?.[1];

/** Controller support by title, trying the install folder when the shortcut's own name finds nothing. */
export async function padsFor(titles: string[], folders: Record<string, string>) {
  const res = await controllerSupport([...titles, ...Object.values(folders)]);
  for (const [t, f] of Object.entries(folders)) res[t] = res[t] ?? res[f] ?? null;
  return res;
}
