import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { evaluateLevel, countGates } from "../src/engine.js";
import { LEVELS_PACK2 } from "../src/pack2.js";
import { starsFor } from "../src/levels.js";
import { buildParSolution, gateBreakdown } from "../src/solutions.js";

describe("pack2 catalogue", () => {
  it("has 90 pack2 levels with sane tables and budgets", () => {
    assert.equal(LEVELS_PACK2.length, 90);
    const ids = new Set();
    for (const l of LEVELS_PACK2) {
      assert.ok(l.id && l.name && l.briefing && l.chapter, l.id);
      assert.ok(!ids.has(l.id), `duplicate ${l.id}`);
      ids.add(l.id);
      assert.ok(l.tests.length >= 2, `${l.id} needs tests`);
      for (const t of l.tests) {
        assert.equal(t.in.length, l.inputs.length, `${l.id} test input width`);
        assert.equal(t.out.length, l.outputs.length, `${l.id} test output width`);
      }
      for (const [type, n] of Object.entries(l.allowed)) assert.ok(n > 0, `${l.id} budget ${type}`);
      assert.ok(l.par >= 1 && l.par <= 14, `${l.id} par range`);
      if (l.prefill) {
        for (const n of l.prefill.nodes) assert.ok(n.key && n.type, `${l.id} prefill node`);
      }
    }
  });

  it("every pack2 level par solution passes within budget at par and fits on stage", () => {
    for (const level of LEVELS_PACK2) {
      const { circuit, inputIds, outputIds } = buildParSolution(level);
      const used = gateBreakdown(circuit);
      for (const [type, n] of Object.entries(used)) {
        assert.ok(
          (level.allowed[type] ?? 0) >= n,
          `${level.id}: uses ${n}x ${type}, budget ${level.allowed[type] ?? 0}`
        );
      }
      const { passed, results } = evaluateLevel(circuit, level, inputIds, outputIds);
      assert.equal(passed, true, `${level.id} failed: ${JSON.stringify(results.filter((r) => !r.ok))}`);
      const gates = countGates(circuit);
      assert.ok(gates <= level.par, `${level.id}: gates ${gates} > par ${level.par}`);
      assert.equal(starsFor(level, gates), 3, `${level.id} should earn 3 stars`);
      for (const n of Object.values(circuit.nodes)) {
        assert.ok(n.x >= 0 && n.x <= 960 - 92, `${level.id}: node ${n.id} x=${n.x} out of stage`);
        assert.ok(n.y >= 0 && n.y <= 540 - 52, `${level.id}: node ${n.id} y=${n.y} out of stage`);
      }
    }
  });
});
