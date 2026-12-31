import { callable } from "@decky/api";
import { Game, Settings } from "./types";
import { who } from "./who";

// Settings and games are per Steam account (each has its own shortcuts and may have its own Heroic).
const rawGet = callable<[account: number | null], Settings>("get_settings");
const rawSet = callable<[patch: Partial<Settings>, account: number | null], Settings>("set_settings");
const rawGames = callable<[account: number | null], Game[]>("get_games");
export const getSettings = () => rawGet(who());
export const setSettings = (patch: Partial<Settings>) => rawSet(patch, who());
export const getGames = () => rawGames(who());
export const setBusy = callable<[on: boolean], void>("set_busy");
export const getArt = callable<[url: string], string | null>("get_art");
export const heroicShortcuts = callable<[account: number], [number, string, string][]>("heroic_shortcuts");
export const managedShortcuts = callable<[account: number], [number, string, string][]>("managed_shortcuts");
export const controllerSupport = callable<[titles: string[]], Record<string, string | null>>("controller_support");
export const sgdbArt = callable<[title: string], Partial<Record<"grid" | "wide" | "hero" | "logo", string | null>>>("sgdb_art");
export const steamArt = callable<[title: string], Partial<Record<"grid" | "wide" | "hero" | "logo" | "icon", string | null>> | null>("steam_art");
export const otherShortcuts = callable<[account: number], [number, string, string, string[]][]>("other_shortcuts");
