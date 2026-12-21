import { callable } from "@decky/api";
import { Game, Settings } from "./types";

export const getSettings = callable<[], Settings>("get_settings");
export const setSettings = callable<[patch: Partial<Settings>], Settings>("set_settings");
export const getGames = callable<[], Game[]>("get_games");
export const getArt = callable<[url: string, force?: boolean], string | null>("get_art");
export const getController = callable<[], string[]>("get_controller");
export const refreshController = callable<[titles: string[]], string[]>("refresh_controller");
export const disableLegacy = callable<[], boolean>("disable_legacy");
