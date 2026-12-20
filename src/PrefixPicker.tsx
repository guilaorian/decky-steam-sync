import { DropdownItem, PanelSectionRow } from "@decky/ui";
import { Settings } from "./types";

export function PrefixPicker({ cfg, onChange }: { cfg: Settings; onChange: (p: string) => void }) {
  const opts = cfg.prefixes.map((p) => ({ data: p, label: p.replace(/^.*\/(Faugus|Prefixes|prefixes|compatdata)\//, "$1/") }));
  return (
    <PanelSectionRow>
      <DropdownItem
        label="Wine prefix for Ubisoft / EA / Battle.net"
        rgOptions={opts}
        selectedOption={cfg.prefix}
        onChange={(o) => onChange(o.data)}
      />
    </PanelSectionRow>
  );
}
