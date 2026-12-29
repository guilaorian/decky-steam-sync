import assert from "node:assert";
import test from "node:test";
import { statusLine } from "../src/statusLine.ts";

const cfg = { last_sync: 0, last_error: "Sync is off\nstack", last_error_at: 0 } as any;

test("a switched-on account shows why its last sync failed", () => {
  assert.equal(statusLine(cfg, "", true), "Last sync failed (unknown time): Sync is off");
});

test("a switched-off account shows no old failure", () => {
  assert.equal(statusLine(cfg, "", false), "Last sync: never");
});

test("a live status wins", () => {
  assert.equal(statusLine(cfg, "3/9", false), "3/9");
});
