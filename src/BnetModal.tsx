import { ConfirmModal, ToggleField } from "@decky/ui";
import { useState } from "react";
import { BNET } from "./bnetGames";
import { Entry } from "./types";

type Props = { items: Entry[]; onSave: (e: Entry[]) => void; closeModal?: () => void };

/** Pop-up checklist of Battle.net games; saved when you press Save. */
export function BnetModal({ items, onSave, closeModal }: Props) {
  const [picked, setPicked] = useState(new Set(items.map((e) => e.id)));
  const flip = (id: string, v: boolean) => setPicked(new Set([...picked].filter((x) => x !== id).concat(v ? [id] : [])));
  const save = () => onSave(BNET.filter(([, id]) => picked.has(id)).map(([title, id]) => ({ title, id })));
  return (
    <ConfirmModal strTitle="Battle.net games you own" strOKButtonText="Save" onOK={save} closeModal={closeModal}>
      {BNET.map(([title, id]) => (
        <ToggleField key={id} label={title} checked={picked.has(id)} onChange={(v) => flip(id, v)} />
      ))}
    </ConfirmModal>
  );
}
