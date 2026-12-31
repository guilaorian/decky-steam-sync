import { PanelSection, PanelSectionRow } from "@decky/ui";
import { Settings } from "./types";

const when = (t?: number) => (t ? new Date(t * 1000).toLocaleString() : "never");

/** The running version, what was last installed, and how the last GitHub check went. */
export function UpdateNote({ cfg }: { cfg: Settings }) {
  return (
    <PanelSection title="Updates">
      <PanelSectionRow>{`Version ${cfg.version}`}</PanelSectionRow>
      {cfg.updated_to && <PanelSectionRow>{`Updated to ${cfg.updated_to}${cfg.updated_to === `v${cfg.version}` ? "" : ". Restart your Steam Deck to finish."}`}</PanelSectionRow>}
      <PanelSectionRow>{`Last update check: ${when(cfg.last_update_check)}${cfg.update_result ? `. ${cfg.update_result}` : ""}`}</PanelSectionRow>
    </PanelSection>
  );
}
