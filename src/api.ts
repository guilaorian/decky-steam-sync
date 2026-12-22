import { callable } from "@decky/api";
import { Game, Settings } from "./types";

export const getSettings = callable<[], Settings>("get_settings");
export const setSettings = callable<[patch: Partial<Settings>], Settings>("set_settings");
export const getGames = callable<[], Game[]>("get_games");
export const getArt = callable<[url: string], string | null>("get_art");
export const heroicShortcuts = callable<[account: number], [number, string, string][]>("heroic_shortcuts");
export const managedShortcuts = callable<[account: number], [number, string, string][]>("managed_shortcuts");
export const controllerSupport = callable<[titles: string[]], Record<string, string | null>>("controller_support");
export const sgdbArt = callable<[title: string], Partial<Record<"grid" | "wide" | "hero" | "logo", string | null>>>("sgdb_art");
export const steamArt = callable<[title: string], Partial<Record<"grid" | "wide" | "hero" | "logo" | "icon", string | null>> | null>("steam_art");
export const otherShortcuts = callable<[account: number], [number, string, string, string[]][]>("other_shortcuts");
