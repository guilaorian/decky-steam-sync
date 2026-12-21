import { ButtonItem, PanelSection, PanelSectionRow, ToggleField } from "@decky/ui";
import { useEffect, useState } from "react";
import { getSettings, setSettings } from "./api";
import { refreshBadges } from "./badgeData";
import { Extras } from "./Extras";
import { ListEditor } from "./ListEditor";
import { PrefixPicker } from "./PrefixPicker";
import { StoreToggles } from "./StoreToggles";
import { previewSync } from "./preview";
import { syncNow } from "./sync";
import { Settings } from "./types";

export function Panel() {
  const [cfg, setCfg] = useState<Settings>();
  const [status, setStatus] = useState("");
  useEffect(() => { getSettings().then(setCfg); }, []);
  if (!cfg) return null;
  const save = (p: Partial<Settings>) => setSettings(p).then((c) => setCfg({ ...cfg, ...c }));
  const run = () => syncNow((d, t) => setStatus(`${d}/${t}`))
    .then((c) => { setCfg({ ...cfg, ...c }); setStatus("Done"); refreshBadges(); })
    .catch((e) => setStatus(String(e.message ?? e)));
  const dry = () => previewSync()
    .then((r) => setStatus(`Dry run: add ${r.create.join(", ") || "nothing"}; remove ${r.remove.join(", ") || "nothing"}`))
    .catch((e) => setStatus(String(e.message ?? e)));
  const last = cfg.last_sync ? new Date(cfg.last_sync).toLocaleString() : "never";
  return (
    <>
      <PanelSection title="Steam Sync">
        <PanelSectionRow><ButtonItem layout="below" onClick={run}>Sync now</ButtonItem></PanelSectionRow>
        <PanelSectionRow><ButtonItem layout="below" onClick={dry}>Dry run (no changes)</ButtonItem></PanelSectionRow>
        <PanelSectionRow>{status && status !== "Done" ? status : `Last sync: ${last}`}</PanelSectionRow>
        <PanelSectionRow>
          <ToggleField label="Store badges on covers" checked={cfg.badges !== false}
            onChange={(badges) => save({ badges }).then(refreshBadges)} />
        </PanelSectionRow>
        <StoreToggles cfg={cfg} onChange={(enabled) => save({ enabled })} />
      </PanelSection>
      <Extras cfg={cfg} save={save} />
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
