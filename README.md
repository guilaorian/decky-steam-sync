# Steam Sync

Decky plugin that puts every game you own but haven't installed into Steam, so picking one opens the right launcher on that game's install.

**Install:** Decky > Settings > Developer mode > Install plugin from URL, then paste
`https://github.com/guilaorian/decky-steam-sync/releases/latest/download/Steam-Sync.zip`

## Setup
1. Log into Heroic (Epic, GOG, Amazon); native and Flatpak are found on their own.
2. Open Steam Sync, pick your Wine prefix for Ubisoft, EA and Battle.net (needs `umu-run`), and add EA/Battle.net games by title and id.
3. Press Sync now; it also runs once a day when the plugin loads.

Shortcuts land in per-store collections (Epic, GOG, Amazon, Ubisoft, EA, Battle.net) plus "Heroic" and "Heroic Installed". Only shortcuts the plugin made are ever changed or removed; art is left to decky-steamgriddb when present. Ubisoft games are read from the client's cache when possible; add any missing one by hand.

Games you own on Steam (family-shared ones still get added), soundtracks, demos, content packs, EA/Ubisoft-managed games and titles in `~/.cache/ssync/skip.json` are skipped, and an existing shortcut with the same title is reused. "Heroic Installed" is refreshed every 5 minutes for TabMaster. Library covers get a small corner badge (Steam, Epic, GOG or Amazon, plus a gamepad when controller support is full), which the panel can hide. On a device that ran the old heroic2steam scripts, the first load swaps their badge-baked covers for clean ones and switches their user timers off.

Build: `pnpm install && pnpm build`. Test: `pnpm test`. Tag `vX.Y.Z` to publish a release.
