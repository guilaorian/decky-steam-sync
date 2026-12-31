export type Game = {
  key: string; store: string; title: string; exe: string; opts: string;
  installed: boolean; art: string | null;
};
export type Entry = { title: string; id: string };
export type Settings = {
  enabled: Record<string, boolean>; prefix: string; ea: Entry[]; bnet: Entry[];
  ubisoft: Entry[]; created: Record<string, number>; last_sync: number; version: string; synced_version: string; onboarded?: boolean; last_error?: string; last_error_at?: number; busy_since?: number; last_update_check?: number; updated_to?: string; update_result?: string;
  counts?: Record<string, number>; prefixes: string[]; umu: boolean; art_plugin: boolean;
  skip: string[]; badges: boolean; arted?: string[]; sgdb_key?: string; tabmaster?: boolean;
  accounts?: number[]; heroic_config?: Record<string, string>;
};
