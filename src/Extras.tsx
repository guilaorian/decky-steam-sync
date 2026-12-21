import { PanelSection, PanelSectionRow } from "@decky/ui";
import { KeyField } from "./KeyField";
import { Settings } from "./types";

/** SteamGridDB key plus tips for the plugins that make the most of Steam Sync. */
export function Extras({ cfg, save }: { cfg: Settings; save: (p: Partial<Settings>) => Promise<unknown> | void }) {
  return (
    <PanelSection title="Artwork and tabs">
      <KeyField cfg={cfg} save={save} />
      {!cfg.art_plugin && <PanelSectionRow>Tip: install the SteamGridDB plugin to swap any cover by hand.</PanelSectionRow>}
      {!cfg.tabmaster && <PanelSectionRow>Tip: install TabMaster for Heroic and Family Shared tabs (see README).</PanelSectionRow>}
    </PanelSection>
  );
}
