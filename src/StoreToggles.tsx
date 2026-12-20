import { PanelSectionRow, ToggleField } from "@decky/ui";
import { Settings } from "./types";

export function StoreToggles({ cfg, onChange }: { cfg: Settings; onChange: (e: Record<string, boolean>) => void }) {
  return (
    <>
      {Object.keys(cfg.enabled).map((s) => (
        <PanelSectionRow key={s}>
          <ToggleField
            label={`${s} (${cfg.counts?.[s] ?? 0})`}
            checked={cfg.enabled[s]}
            onChange={(v) => onChange({ ...cfg.enabled, [s]: v })}
          />
        </PanelSectionRow>
      ))}
    </>
  );
}
