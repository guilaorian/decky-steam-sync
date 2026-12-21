import { ButtonItem, PanelSectionRow, TextField } from "@decky/ui";
import { useState } from "react";
import { Settings } from "./types";

type Props = { cfg: Settings; save: (p: Partial<Settings>) => Promise<unknown> | void };

/** SteamGridDB API key box with a Save button that confirms. */
export function KeyField({ cfg, save }: Props) {
  const [key, setKey] = useState(cfg.sgdb_key ?? "");
  const [note, setNote] = useState(cfg.sgdb_key ? "Key saved" : "");
  const store = async () => { await save({ sgdb_key: key.trim() }); setNote(key.trim() ? "Key saved: art updates on the next sync" : "Key removed"); };
  return (<>
    <PanelSectionRow>
      <TextField label="SteamGridDB API key" description="Free at steamgriddb.com > Preferences > API."
        bIsPassword value={key} onChange={(e) => { setKey(e.target.value); setNote(""); }} />
    </PanelSectionRow>
    <PanelSectionRow><ButtonItem layout="below" onClick={store}>Save key</ButtonItem></PanelSectionRow>
    {note && <PanelSectionRow>{note}</PanelSectionRow>}
  </>);
}
