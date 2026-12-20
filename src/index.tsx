import { staticClasses } from "@decky/ui";
import { definePlugin } from "@decky/api";
import { FaSyncAlt } from "react-icons/fa";
import { autoSync } from "./autoSync";
import { Panel } from "./Panel";

export default definePlugin(() => {
  autoSync().catch(() => {});
  return {
    name: "Steam Sync",
    titleView: <div className={staticClasses.Title}>Steam Sync</div>,
    content: <Panel />,
    icon: <FaSyncAlt />,
  };
});
