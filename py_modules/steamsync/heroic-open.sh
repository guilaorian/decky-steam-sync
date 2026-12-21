#!/bin/sh
# Open a Heroic game link. If Heroic isn't running, start it and let its library load first:
# a link sent while it is still loading answers "install it?" but never opens the installer.
# Usage: heroic-open.sh flatpak|native "heroic://launch?appName=...&runner=..."
mode=$1 url=$2
heroic() {
  if [ "$mode" = flatpak ]; then flatpak run com.heroicgameslauncher.hgl "$@"; else /usr/bin/heroic "$@"; fi
}
if pgrep -if "heroic/heroic" >/dev/null; then exec heroic --no-gui --no-sandbox "$url"; fi
heroic --no-gui --no-sandbox &
pid=$!
sleep 12
heroic --no-gui --no-sandbox "$url"
wait "$pid"  # keep Steam's "running" state until Heroic closes
