import { PanelSection, PanelSectionRow } from "@decky/ui";
import { Settings } from "./types";

const when = (t?: number) => (t ? new Date(t * 1000).toLocaleString() : "never");

/** Which version the backend last installed, and when it last checked GitHub for one. */
export function UpdateNote({ cfg }: { cfg: Settings }) {
  return (
    <PanelSection title="Updates">
      {cfg.updated_to && <PanelSectionRow>{`Updated to ${cfg.updated_to}${cfg.updated_to === `v${cfg.version}` ? "" : ". Restart your Steam Deck to finish."}`}</PanelSectionRow>}
      <PanelSectionRow>{`Last update check: ${when(cfg.last_update_check)}`}</PanelSectionRow>
    </PanelSection>
  );
}
