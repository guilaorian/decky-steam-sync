#!/bin/sh
# Steam runs this for every Heroic shortcut: heroic-open.sh flatpak|native "heroic://launch?..." [XDG_CONFIG_HOME of a second Heroic]
# Installed games launch straight away; for others it opens Heroic's install dialog for that game.
cd "$(dirname "$0")/.." && exec python3 -m steamsync.heroic_open "$@"
