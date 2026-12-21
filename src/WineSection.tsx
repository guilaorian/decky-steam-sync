import { PanelSection, PanelSectionRow } from "@decky/ui";
import { ListEditor } from "./ListEditor";
import { PrefixPicker } from "./PrefixPicker";
import { Settings } from "./types";

type Props = { cfg: Settings; save: (p: Partial<Settings>) => Promise<unknown> };

/** Settings for games run from a Wine prefix (Ubisoft, EA, Battle.net). */
export function WineSection({ cfg, save }: Props) {
  return (
    <PanelSection title="Wine games">
      <PrefixPicker cfg={cfg} onChange={(prefix) => save({ prefix })} />
      {!cfg.umu && <PanelSectionRow>umu-run not found: install umu-launcher</PanelSectionRow>}
      <ListEditor label="Ubisoft" idLabel="Ubisoft game id" items={cfg.ubisoft} onChange={(ubisoft) => save({ ubisoft })} />
      <ListEditor label="EA" idLabel="EA offerId" items={cfg.ea} onChange={(ea) => save({ ea })} />
      <ListEditor label="Battle.net" idLabel="Battle.net productCode" items={cfg.bnet} onChange={(bnet) => save({ bnet })} />
    </PanelSection>
  );
}
