import { PanelSection, PanelSectionRow } from "@decky/ui";
import { Help } from "./Help";
import { KeyField } from "./KeyField";
import { UpdateNote } from "./UpdateNote";
import { Settings } from "./types";

/** The guide, SteamGridDB key and tips for the plugins that make the most of Steam Sync. */
export function Extras({ cfg, save }: { cfg: Settings; save: (p: Partial<Settings>) => Promise<unknown> | void }) {
  return (
    <>
      <UpdateNote cfg={cfg} />
      <PanelSection title="Help and artwork">
        <Help cfg={cfg} save={save} />
        <KeyField cfg={cfg} save={save} />
        {!cfg.art_plugin && <PanelSectionRow>Tip: install the SteamGridDB plugin to swap any cover by hand.</PanelSectionRow>}
        {!cfg.tabmaster && <PanelSectionRow>Tip: install TabMaster for Heroic and Family Shared tabs (see README).</PanelSectionRow>}
      </PanelSection>
    </>
  );
}
