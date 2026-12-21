import { ButtonItem, PanelSectionRow } from "@decky/ui";
import { useEffect } from "react";
import { showGuide } from "./Guide";
import { Settings } from "./types";

type Props = { cfg: Settings; save: (p: Partial<Settings>) => Promise<unknown> | void };

/** Opens the guide by itself the first time the panel opens, and on request after that. */
export function Help({ cfg, save }: Props) {
  useEffect(() => { if (!cfg.onboarded) showGuide(() => save({ onboarded: true })); }, []);
  return <PanelSectionRow><ButtonItem layout="below" onClick={() => showGuide()}>How it works</ButtonItem></PanelSectionRow>;
}
