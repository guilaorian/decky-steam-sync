import { ButtonItem, PanelSection, PanelSectionRow } from "@decky/ui";
import { useEffect, useState } from "react";
import { syncsHere } from "./accounts";
import { getSettings, setSettings } from "./api";
import { Extras } from "./Extras";
import { statusLine } from "./statusLine";
import { StoreToggles } from "./StoreToggles";
import { Toggles } from "./Toggles";
import { Settings } from "./types";
import { useActions } from "./useActions";
import { WineSection } from "./WineSection";

export function Panel() {
  const [cfg, setCfg] = useState<Settings>();
  const { status, run, dry, clear } = useActions(cfg, setCfg);
  useEffect(() => { getSettings().then(setCfg); }, []);
  if (!cfg) return null;
  const save = (p: Partial<Settings>) => setSettings(p).then((c) => setCfg({ ...cfg, ...c }));
  return (<>
    <PanelSection title="Steam Sync">
      <PanelSectionRow><ButtonItem layout="below" onClick={run}>Sync now</ButtonItem></PanelSectionRow>
      <PanelSectionRow><ButtonItem layout="below" onClick={dry}>Dry run (no changes)</ButtonItem></PanelSectionRow>
      <PanelSectionRow>{statusLine(cfg, status, syncsHere(cfg))}</PanelSectionRow>
      <Toggles cfg={cfg} save={save} set={(c) => { clear(); setCfg(c); }} />
      <StoreToggles cfg={cfg} onChange={(enabled) => save({ enabled })} />
    </PanelSection>
    <Extras cfg={cfg} save={save} />
    <WineSection cfg={cfg} save={save} />
  </>);
}
