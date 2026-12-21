import { PanelSectionRow, ToggleField } from "@decky/ui";
import { BNET } from "./bnetGames";
import { Entry } from "./types";

type Props = { items: Entry[]; onChange: (e: Entry[]) => void };

/** Tick the Battle.net games you own; each becomes a shortcut that opens Battle.net to install or play it. */
export function BnetPicker({ items, onChange }: Props) {
  const on = new Set(items.map((e) => e.id));
  const flip = (title: string, id: string, v: boolean) =>
    onChange(v ? [...items, { title, id }] : items.filter((e) => e.id !== id));
  return (<>
    <PanelSectionRow>Battle.net games you own</PanelSectionRow>
    {BNET.map(([title, id]) => (
      <PanelSectionRow key={id}>
        <ToggleField label={title} checked={on.has(id)} onChange={(v) => flip(title, id, v)} />
      </PanelSectionRow>
    ))}
  </>);
}
