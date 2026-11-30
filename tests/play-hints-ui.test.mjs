import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getPlayHints } from "../src/play-hints-ui.js";

describe("getPlayHints", () => {
  it("returns empty for missing data", () => {
    assert.deepEqual(getPlayHints(null), []);
    assert.deepEqual(getPlayHints({}), []);
    assert.deepEqual(getPlayHints({ hints: [] }), []);
  });

  it("normalizes titles and formulas", () => {
    const h = getPlayHints({
      hints: [
        { body: "only body" },
        { title: "T", body: "B", formula: "Y = A" },
      ],
    });
    assert.equal(h.length, 2);
    assert.equal(h[0].title, "Hint");
    assert.equal(h[0].body, "only body");
    assert.equal(h[0].formula, null);
    assert.equal(h[1].title, "T");
    assert.equal(h[1].formula, "Y = A");
  });
});
