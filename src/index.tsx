import { staticClasses } from "@decky/ui";
import { definePlugin } from "@decky/api";
import { FaSyncAlt } from "react-icons/fa";
import { autoSync } from "./autoSync";
import { refreshBadges } from "./badgeData";
import { stopBadges } from "./badges";
import { Panel } from "./Panel";

export default definePlugin(() => {
  refreshBadges().catch(() => {});
  autoSync().catch(() => {}).finally(() => refreshBadges().catch(() => {}));
  return {
    name: "Steam Sync",
    titleView: <div className={staticClasses.Title}>Steam Sync</div>,
    content: <Panel />,
    icon: <FaSyncAlt />,
    onDismount: stopBadges,
  };
});
