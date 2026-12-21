import { staticClasses } from "@decky/ui";
import { definePlugin, routerHook } from "@decky/api";
import { FaSyncAlt } from "react-icons/fa";
import { autoSync } from "./autoSync";
import { BadgeLayer } from "./badges/BadgeLayer";
import { Panel } from "./Panel";
import { refreshCollections } from "./refresh";

const LAYER = "SteamSyncBadges";

export default definePlugin(() => {
  autoSync().catch(() => {});
  routerHook.addGlobalComponent(LAYER, BadgeLayer);
  const timer = setInterval(() => refreshCollections().catch(() => {}), 5 * 60 * 1000);
  return {
    name: "Steam Sync",
    titleView: <div className={staticClasses.Title}>Steam Sync</div>,
    content: <Panel />,
    icon: <FaSyncAlt />,
    onDismount: () => { clearInterval(timer); routerHook.removeGlobalComponent(LAYER); },
  };
});
