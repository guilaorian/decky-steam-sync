import { PanelSectionRow, ToggleField } from "@decky/ui";
import { setHere, syncsHere } from "./accounts";
import { refreshBadges } from "./badgeData";
import { Settings } from "./types";

/** Per-account sync switch and the badges switch. */
export function Toggles({ cfg, save, set }: { cfg: Settings; save: (p: Partial<Settings>) => Promise<unknown>; set: (c: Settings) => void }) {
  return (<>
    <PanelSectionRow><ToggleField label="Sync this Steam account" description="Off for other people on a shared device"
      checked={syncsHere(cfg)} onChange={(on) => setHere(cfg, on).then((c) => set({ ...cfg, ...c }))} /></PanelSectionRow>
    <PanelSectionRow><ToggleField label="Store badges on covers" checked={cfg.badges !== false}
      onChange={(badges) => save({ badges }).then(refreshBadges)} /></PanelSectionRow>
  </>);
}
