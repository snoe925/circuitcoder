import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createCircuit,
  addNode,
  addWire,
  evaluateLevel,
  countGates,
} from "../src/engine.js";
import { LEVELS, LEVELS_CORE, starsFor, unlockedAfterSolve } from "../src/levels.js";
import { buildParSolution, gateBreakdown, faFromHalfAdders } from "../src/solutions.js";

function W(c, from, to, toPin = 0, fromPin = 0) {
  const r = addWire(c, from, to, toPin, fromPin);
  assert.equal(r.ok, true, `wire ${from}->${to}:${toPin} failed: ${r.error}`);
}

describe("levels catalogue (Core campaign)", () => {
  it("has 23 core levels in smooth pedagogical order with exhaustive tests", () => {
    assert.equal(LEVELS_CORE.length, 23);
    assert.equal(LEVELS.length, 113);
    // Early ramp: NOT -> AND -> OR -> Meet XOR -> XOR From Scratch -> Meet NAND -> Build NAND -> NOT/AND/OR from NAND -> XOR from NAND
    assert.deepEqual(
      LEVELS_CORE.slice(0, 11).map((l) => l.id),
      ["not", "and", "or", "xor1", "xor", "nand1", "nand-build", "not-nand", "and-nand", "or-nand", "nand"]
    );
    const ids = new Set();
    for (const l of LEVELS) {
      assert.ok(!ids.has(l.id), `duplicate level id: ${l.id}`);
      ids.add(l.id);
    }
    for (const l of LEVELS_CORE) {
      assert.ok(l.id && l.name && l.briefing && l.chapter, l.id);
      assert.ok(l.inputs.length >= 1 && l.outputs.length >= 1);
      assert.equal(l.tests.length, 2 ** l.inputs.length);
      for (const t of l.tests) {
        assert.equal(t.in.length, l.inputs.length);
        assert.equal(t.out.length, l.outputs.length);
      }
      for (const [type, n] of Object.entries(l.allowed)) {
        assert.ok(n > 0, `${l.id}: budget for ${type} must be > 0`);
      }
      assert.ok(l.par >= 1 && l.par <= 8, `${l.id}: par out of range`);
    }
  });

  it("every core level par solution passes within budget at par and stays inside stage", () => {
    for (const level of LEVELS_CORE) {
      const { circuit, inputIds, outputIds } = buildParSolution(level);
      const gates = countGates(circuit);
      const used = gateBreakdown(circuit);
      for (const [type, n] of Object.entries(used)) {
        assert.ok(
          (level.allowed[type] ?? 0) >= n,
          `${level.id}: reference uses ${n}x ${type}, budget ${level.allowed[type] ?? 0}`
        );
      }
      const { passed, results } = evaluateLevel(circuit, level, inputIds, outputIds);
      assert.equal(passed, true, `${level.id} reference failed: ${JSON.stringify(results.filter((r) => !r.ok))}`);
      assert.ok(gates <= level.par, `${level.id}: reference uses ${gates} gates, par ${level.par}`);
      assert.equal(starsFor(level, gates), 3);
      for (const n of Object.values(circuit.nodes)) {
        assert.ok(n.x >= 0 && n.x <= 960 - 92, `${level.id}: node ${n.id} x=${n.x} out of stage`);
        assert.ok(n.y >= 0 && n.y <= 540 - 52, `${level.id}: node ${n.id} y=${n.y} out of stage`);
      }
    }
  });

  it("flat progression unlocks 1-by-1 for basics, then +3 ahead from OR onward", () => {
    assert.equal(unlockedAfterSolve(0, 1, 113), 2); // solve NOT -> unlocks AND
    assert.equal(unlockedAfterSolve(1, 2, 113), 3); // solve AND -> unlocks OR
    assert.equal(unlockedAfterSolve(2, 3, 113), 6); // solve OR -> unlocks Meet XOR, XOR From Scratch, Meet NAND
    assert.equal(unlockedAfterSolve(3, 6, 113), 7); // solve #4 -> unlocks up to #7
    assert.equal(unlockedAfterSolve(0, 6, 113), 6); // re-solving earlier level never shrinks unlock
    assert.equal(unlockedAfterSolve(112, 110, 113), 113); // clamps to totalLevels
  });

  it("wrong circuits fail (sanity: AND level with OR gate)", () => {
    const level = LEVELS.find((l) => l.id === "and");
    const c = createCircuit();
    const ins = [addNode(c, "INPUT", 0, 0).id, addNode(c, "INPUT", 0, 0).id];
    const outs = [addNode(c, "OUTPUT", 0, 0).id];
    const g = addNode(c, "OR", 0, 0).id;
    W(c, ins[0], g, 0); W(c, ins[1], g, 1); W(c, g, outs[0], 0);
    const { passed } = evaluateLevel(c, level, ins, outs);
    assert.equal(passed, false);
  });

  it("full adder can be built from two unlocked HA chips + OR", () => {
    const level = LEVELS.find((l) => l.id === "fulladder");
    assert.ok((level.allowed.HA ?? 0) >= 2, "fulladder budgets two HA chips");
    const c = createCircuit();
    const ins = level.inputs.map((name) => addNode(c, "INPUT", 0, 0, { name }).id);
    const outs = level.outputs.map((name) => addNode(c, "OUTPUT", 0, 0, { name }).id);
    const { s, co } = faFromHalfAdders(c, ins[0], ins[1], ins[2]);
    W(c, s, outs[0], 0, 0); // HA2.S → S
    W(c, co, outs[1], 0, 0);
    const used = gateBreakdown(c);
    assert.equal(used.HA, 2);
    assert.equal(used.OR, 1);
    assert.equal(countGates(c), 3);
    const { passed, results } = evaluateLevel(c, level, ins, outs);
    assert.equal(passed, true, JSON.stringify(results.filter((r) => !r.ok)));
    assert.equal(starsFor(level, countGates(c)), 3);
  });
});
