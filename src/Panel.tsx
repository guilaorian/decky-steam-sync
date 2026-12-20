import { ButtonItem, PanelSection, PanelSectionRow } from "@decky/ui";
import { useEffect, useState } from "react";
import { getSettings, setSettings } from "./api";
import { ListEditor } from "./ListEditor";
import { PrefixPicker } from "./PrefixPicker";
import { StoreToggles } from "./StoreToggles";
import { syncNow } from "./sync";
import { Settings } from "./types";

export function Panel() {
  const [cfg, setCfg] = useState<Settings>();
  const [status, setStatus] = useState("");
  useEffect(() => { getSettings().then(setCfg); }, []);
  if (!cfg) return null;
  const save = (p: Partial<Settings>) => setSettings(p).then((c) => setCfg({ ...cfg, ...c }));
  const run = () => syncNow((d, t) => setStatus(`${d}/${t}`))
    .then((c) => { setCfg({ ...cfg, ...c }); setStatus("Done"); })
    .catch((e) => setStatus(String(e.message ?? e)));
  const last = cfg.last_sync ? new Date(cfg.last_sync).toLocaleString() : "never";
  return (
    <>
      <PanelSection title="Steam Sync">
        <PanelSectionRow><ButtonItem layout="below" onClick={run}>{status && status !== "Done" ? status : "Sync now"}</ButtonItem></PanelSectionRow>
        <PanelSectionRow>{`Last sync: ${last}`}</PanelSectionRow>
        <StoreToggles cfg={cfg} onChange={(enabled) => save({ enabled })} />
      </PanelSection>
      <PanelSection title="Wine games">
        <PrefixPicker cfg={cfg} onChange={(prefix) => save({ prefix })} />
        {!cfg.umu && <PanelSectionRow>umu-run not found: install umu-launcher</PanelSectionRow>}
        <ListEditor label="Ubisoft" idLabel="Ubisoft game id" items={cfg.ubisoft} onChange={(ubisoft) => save({ ubisoft })} />
        <ListEditor label="EA" idLabel="EA offerId" items={cfg.ea} onChange={(ea) => save({ ea })} />
        <ListEditor label="Battle.net" idLabel="Battle.net productCode" items={cfg.bnet} onChange={(bnet) => save({ bnet })} />
      </PanelSection>
    </>
  );
}
