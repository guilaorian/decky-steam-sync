import { ButtonItem, PanelSectionRow, TextField } from "@decky/ui";
import { useState } from "react";
import { Entry } from "./types";

type Props = { label: string; idLabel: string; items: Entry[]; onChange: (e: Entry[]) => void };

export function ListEditor({ label, idLabel, items, onChange }: Props) {
  const [title, setTitle] = useState("");
  const [id, setId] = useState("");
  const add = () => {
    if (!title || !id) return;
    onChange([...items, { title, id }]);
    setTitle("");
    setId("");
  };
  return (
    <>
      {items.map((e, i) => (
        <PanelSectionRow key={e.id}>
          <ButtonItem layout="below" onClick={() => onChange(items.filter((_, j) => j !== i))}>
            {`Remove ${e.title}`}
          </ButtonItem>
        </PanelSectionRow>
      ))}
      <PanelSectionRow><TextField label={`${label} title`} value={title} onChange={(e) => setTitle(e.target.value)} /></PanelSectionRow>
      <PanelSectionRow><TextField label={idLabel} value={id} onChange={(e) => setId(e.target.value)} /></PanelSectionRow>
      <PanelSectionRow><ButtonItem layout="below" onClick={add}>{`Add ${label} game`}</ButtonItem></PanelSectionRow>
    </>
  );
}
