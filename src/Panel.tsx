import { ButtonItem, PanelSection, PanelSectionRow, ToggleField } from "@decky/ui";
import { useEffect, useState } from "react";
import { getSettings, setSettings } from "./api";
import { refreshBadges } from "./badgeData";
import { Extras } from "./Extras";
import { StoreToggles } from "./StoreToggles";
import { Settings } from "./types";
import { useActions } from "./useActions";
import { WineSection } from "./WineSection";

export function Panel() {
  const [cfg, setCfg] = useState<Settings>();
  const { status, run, dry } = useActions(cfg, setCfg);
  useEffect(() => { getSettings().then(setCfg); }, []);
  if (!cfg) return null;
  const save = (p: Partial<Settings>) => setSettings(p).then((c) => setCfg({ ...cfg, ...c }));
  const last = cfg.last_sync ? new Date(cfg.last_sync).toLocaleString() : "never";
  return (<>
    <PanelSection title="Steam Sync">
      <PanelSectionRow><ButtonItem layout="below" onClick={run}>Sync now</ButtonItem></PanelSectionRow>
      <PanelSectionRow><ButtonItem layout="below" onClick={dry}>Dry run (no changes)</ButtonItem></PanelSectionRow>
      <PanelSectionRow>{status && status !== "Done" ? status : cfg.last_error ? `Last sync failed (${cfg.last_error_at ? new Date(cfg.last_error_at).toLocaleString() : "unknown time"}): ${cfg.last_error.split("\n")[0]}` : `Last sync: ${last}`}</PanelSectionRow>
      <PanelSectionRow><ToggleField label="Store badges on covers" checked={cfg.badges !== false}
        onChange={(badges) => save({ badges }).then(refreshBadges)} /></PanelSectionRow>
      <StoreToggles cfg={cfg} onChange={(enabled) => save({ enabled })} />
    </PanelSection>
    <Extras cfg={cfg} save={save} />
    <WineSection cfg={cfg} save={save} />
  </>);
}
