import assert from "node:assert/strict";
import { test } from "node:test";
import { isMoonlightStream } from "../src/moonlight.ts";

// The two real rows from Rian's shortcuts.vdf (launch targets as shortcutKinds/otherArt see them)
const STREAM = '/usr/bin/flatpak run com.moonlight_stream.Moonlight stream Rian-PC "GTA VI"';
const LAUNCHER = "/usr/bin/flatpak run com.moonlight_stream.Moonlight";

test("a Moonlight stream is a game, not an app", () => {
  assert.equal(isMoonlightStream(STREAM), true);
});

test("the plain Moonlight launcher is not a stream", () => {
  assert.equal(isMoonlightStream(LAUNCHER), false);
});
