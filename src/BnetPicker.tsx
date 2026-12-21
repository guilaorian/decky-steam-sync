import { ButtonItem, PanelSectionRow, showModal } from "@decky/ui";
import { BnetModal } from "./BnetModal";
import { Entry } from "./types";

type Props = { items: Entry[]; onChange: (e: Entry[]) => void };

/** One button that opens the Battle.net checklist and shows how many games are picked. */
export function BnetPicker({ items, onChange }: Props) {
  const open = () => showModal(<BnetModal items={items} onSave={onChange} />);
  return (
    <PanelSectionRow>
      <ButtonItem layout="below" onClick={open}>{`Battle.net games (${items.length} picked)`}</ButtonItem>
    </PanelSectionRow>
  );
}
