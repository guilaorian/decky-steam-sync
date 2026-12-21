import { PanelSection, PanelSectionRow, TextField } from "@decky/ui";
import { useState } from "react";
import { Settings } from "./types";

/** SteamGridDB key field plus tips for the plugins that make the most of Steam Sync. */
export function Extras({ cfg, save }: { cfg: Settings; save: (p: Partial<Settings>) => void }) {
  const [key, setKey] = useState(cfg.sgdb_key ?? "");
  return (
    <PanelSection title="Artwork and tabs">
      <PanelSectionRow>
        <TextField label="SteamGridDB API key" description="Free at steamgriddb.com > Preferences > API. Adds covers, heroes and logos."
          bIsPassword value={key} onChange={(e) => setKey(e.target.value)} onBlur={() => save({ sgdb_key: key.trim() })} />
      </PanelSectionRow>
      {!cfg.art_plugin && <PanelSectionRow>Tip: install the SteamGridDB plugin to swap any cover by hand.</PanelSectionRow>}
      {!cfg.tabmaster && <PanelSectionRow>Tip: install TabMaster for Heroic and Family Shared tabs (see README).</PanelSectionRow>}
    </PanelSection>
  );
}
