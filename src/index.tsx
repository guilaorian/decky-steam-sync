import { staticClasses } from "@decky/ui";
import { definePlugin } from "@decky/api";
import { FaSyncAlt } from "react-icons/fa";
import { autoSync } from "./autoSync";
import { Panel } from "./Panel";
import { refreshCollections } from "./refresh";

export default definePlugin(() => {
  autoSync().catch(() => {});
  const timer = setInterval(() => refreshCollections().catch(() => {}), 5 * 60 * 1000);
  return {
    name: "Steam Sync",
    titleView: <div className={staticClasses.Title}>Steam Sync</div>,
    content: <Panel />,
    icon: <FaSyncAlt />,
    onDismount: () => clearInterval(timer),
  };
});
