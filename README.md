# Steam Sync

Decky plugin that puts every game you own but haven't installed into Steam, so picking one opens the right launcher on that game's install.

**Install:** Decky > Settings > Developer mode > Install plugin from URL, then paste
`https://github.com/guilaorian/decky-steam-sync/releases/latest/download/Steam-Sync.zip`

## Setup
1. Log into Heroic (Epic, GOG, Amazon); native and Flatpak are found on their own.
2. Open Steam Sync, pick your Wine prefix for Ubisoft, EA and Battle.net (needs `umu-run`), and add EA/Battle.net games by title and id.
3. Press Sync now; it also runs once a day when the plugin loads.

Shortcuts land in per-store collections (Epic, GOG, Amazon, Ubisoft, EA, Battle.net) plus "Heroic" and "Heroic Installed". Only shortcuts the plugin made are ever changed or removed; art is left to decky-steamgriddb when present. Ubisoft games are read from the client's cache when possible; add any missing one by hand.

Build: `pnpm install && pnpm build`. Test: `pnpm test`. Tag `vX.Y.Z` to publish a release.
