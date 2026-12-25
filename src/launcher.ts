import { isMoonlightStream } from "./moonlight";

/** Tell where a non-Steam shortcut comes from, and whether it is an app or launcher rather than a game. */
const STORES: [string, RegExp][] = [
  ["ea", /EA Games|Electronic Arts|Origin Games|EA Desktop/i], ["battlenet", /Battle\.net|Blizzard/i],
  ["ubisoft", /Ubisoft|Uplay/i], ["gog", /GOG Galaxy|GOG Games/i], ["legendary", /Epic Games/i],
];
const APPS = /faugus-launcher$|EALauncher|Battle\.net Launcher|Battle\.net\.exe|UbisoftConnect|upc\.exe|EpicGamesLauncher|GalaxyClient|kodi|heroic|lutris|bottles|moonlight|retroarch|discord|chrome|firefox|spotify|emulationstation|steam-rom-manager|protonup|xbox-cloud|geforce ?now/i;

export const storeOf = (target: string) => STORES.find(([, re]) => re.test(target))?.[0] ?? "linux";
export const isApp = (name: string, target: string) => !isMoonlightStream(target) && (APPS.test(target) || APPS.test(name));
