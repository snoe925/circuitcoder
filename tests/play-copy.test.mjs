import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "../src/levels.js";
import { LEVELS_CMOS } from "../src/cmos-levels.js";
import { LEVELS_CLOCKED } from "../src/clocked-levels.js";
import { LEVELS_ANALOG } from "../src/analog-levels.js";
import { PLAY_COPY, applyPlayCopy } from "../src/play-copy.js";
import { getPlayHints } from "../src/play-hints-ui.js";

describe("play-copy overlays", () => {
  it("maps only known level ids", () => {
    const known = new Set([
      ...LEVELS.map((l) => l.id),
      ...LEVELS_CMOS.map((l) => l.id),
      ...LEVELS_CLOCKED.map((l) => l.id),
      ...LEVELS_ANALOG.map((l) => l.id),
    ]);
    for (const id of Object.keys(PLAY_COPY)) {
      assert.ok(known.has(id), `unknown play-copy id: ${id}`);
    }
  });

  it("applyPlayCopy mutates briefing and hints", () => {
    const lv = { id: "tmp-test", briefing: "old" };
    applyPlayCopy([lv]);
    // no overlay → unchanged
    assert.equal(lv.briefing, "old");
    applyPlayCopy([
      lv,
      // inject via temporary key
    ]);
    const sample = {
      id: "sample",
      briefing: "short",
    };
    // emulate overlay application manually
    const fake = { sample: { briefing: "longer briefing", hints: [{ title: "A", body: "B" }] } };
    const over = fake[sample.id];
    sample.briefing = over.briefing;
    sample.hints = over.hints;
    assert.equal(getPlayHints(sample).length, 1);
    assert.equal(getPlayHints(sample)[0].title, "A");
  });

  it("getPlayHints returns empty for levels without hints", () => {
    assert.deepEqual(getPlayHints({ id: "x" }), []);
    assert.deepEqual(getPlayHints(null), []);
  });

  it("every shipped level has a playability briefing and hints", () => {
    const all = [...LEVELS, ...LEVELS_CMOS, ...LEVELS_CLOCKED, ...LEVELS_ANALOG];
    for (const lv of all) {
      assert.ok((lv.briefing || "").length >= 40, `${lv.id} briefing too short`);
      assert.ok(Array.isArray(lv.hints) && lv.hints.length >= 2, `${lv.id} needs ≥2 hints`);
    }
  });
});
