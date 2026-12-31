# Steam Sync

Decky plugin that puts every game you own but haven't installed into Steam, so picking one opens the right launcher on that game's install.

**Install:** Decky > Settings > Developer mode > Install plugin from URL, then paste
`https://github.com/guilaorian/decky-steam-sync/releases/latest/download/Steam-Sync.zip`

## Setup
1. Log into Heroic (Epic, GOG, Amazon); native and Flatpak are found on their own.
2. Open Steam Sync, tick the Battle.net games you own and add EA games (needs `umu-run`). Each store's prefix is found by itself, even when each launcher has its own (as Faugus does); the prefix picker is only a fallback.
3. Press Sync now; it also runs once a day when the plugin loads.

Shortcuts land in per-store collections (Epic, GOG, Amazon, Ubisoft, EA, Battle.net) plus "Heroic" and "Heroic Installed"; a collection is only made once there is something to put in it. Pressing Play on a Heroic game you haven't installed opens Heroic on that game's install dialog (Heroic runs with a local-only devtools port while it's open). Only shortcuts the plugin made are ever changed or removed. Each one gets a cover, hero, logo, wide cover and icon from the Steam store page of the game with the same name (no account or key needed), or the store's own cover when Steam doesn't sell it. Ubisoft games are read from the client's cache when possible; add any missing one by hand.

Build: `pnpm install && pnpm build`. Test: `pnpm test`. Bumping `version` in package.json on main publishes a release automatically. The plugin checks for a newer release on load and every 6 hours, and installs it unless a sync is running or the new version won't import. If Decky's loader can't be restarted, the update loads at the next reboot. The panel's Updates section shows the running version and the last check's result.

## What it skips (v0.2)

- Games you already own on Steam (matched by title, ignoring edition words like GOTY or Definitive). Games you only have through Steam Family sharing are still added.
- Soundtracks, art books, wallpapers, demos and content packs.
- Duplicates: one shortcut per game, even if two stores sell it.

Heroic shortcuts you made before (by hand or with another tool) are taken over instead of duplicated.

## Store badges

Covers in your library get a small corner badge: Steam, Epic, GOG or Amazon, a family icon for games lent to you through Steam Family, and a gamepad for full controller support or Steam Deck Verified (faded for partial support or Deck Playable). Steam Sync also keeps a **Family Shared** collection of those lent games. For Epic, GOG and Amazon games the gamepad comes from the Steam store page of the game with the same name. Your own non-Steam shortcuts get a badge too: EA, Battle.net, Ubisoft, GOG or Epic when the game lives in that launcher's folder (Faugus Launcher games included), else a Linux penguin. Launchers and apps among them (Faugus, EA app, Kodi, Heroic, Lutris, RetroArch...) go in an **Apps** collection, Moonlight game streams go in a **PC Stream** collection instead, your own EA, Battle.net and Ubisoft shortcuts join that store's collection, and your own non-Steam games get any cover, hero, logo, wide cover or icon they are missing (art you set is never replaced). Turn badges off with "Store badges on covers".

## Best with these plugins

Install both from the Decky store:

- **SteamGridDB**: swap any cover by hand. To use SteamGridDB's art over Steam's on every synced game, paste your own free SteamGridDB API key (steamgriddb.com > Preferences > API) into Steam Sync's "SteamGridDB API key" field.
- **TabMaster**: make library tabs from Steam Sync's collections:
  - **Heroic**: filter *Collection* = `Heroic`.
  - **Installed** (real installs only): *Installed* = yes AND *Collection* `Not Installed` inverted AND *Collection* `Apps` inverted. Steam marks every shortcut as installed; `Not Installed` is how the tab tells real installs apart.
  - **Family Shared**: *Family Sharing* = yes. Add *Family Sharing* inverted to other tabs to keep shared games out of them.
  - One tab per store: *Collection* = `Epic`, `GOG`, `Amazon`, etc.
