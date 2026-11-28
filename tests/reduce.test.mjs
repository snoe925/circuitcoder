import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createCircuit, addNode, addWire } from "../src/engine.js";
import { getLevel } from "../src/levels.js";
import { analyzeCircuit, buildReductionSteps } from "../src/reduce.js";
import { buildParSolution } from "../src/solutions.js";

function W(c, from, to, toPin = 0) {
  const r = addWire(c, from, to, toPin, 0);
  assert.equal(r.ok, true, r.error);
}

describe("analyzeCircuit & buildReductionSteps", () => {
  it("flags dead gates, double inversions, duplicate gates, and tied-input AND", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0, { name: "A" }).id;
    const y = addNode(c, "OUTPUT", 0, 0, { name: "Y" }).id;
    const n1 = addNode(c, "NOT", 0, 0).id;
    const n2 = addNode(c, "NOT", 0, 0).id;
    const dead = addNode(c, "AND", 0, 0).id;
    const dup1 = addNode(c, "NOT", 0, 0).id;
    const dup2 = addNode(c, "NOT", 0, 0).id;
    const tied = addNode(c, "AND", 0, 0).id;
    // A -> n1 -> n2 -> dup1 & dup2 -> tied -> Y; dead unconnected
    W(c, a, n1, 0);
    W(c, n1, n2, 0);
    W(c, n2, dup1, 0);
    W(c, n2, dup2, 0);
    W(c, dup1, tied, 0);
    W(c, dup1, tied, 1);
    W(c, tied, y, 0);
    // keep dup2 live too via an extra output
    const y2 = addNode(c, "OUTPUT", 0, 0, { name: "Y2" }).id;
    W(c, dup2, y2, 0);

    const info = analyzeCircuit(c, [y, y2]);
    assert.deepEqual(info.deadGates, [dead]);
    assert.ok(info.doubleInverts.some(([x, z]) => x === n1 && z === n2));
    assert.ok(info.duplicateGroups.some((g) => g.includes(dup1) && g.includes(dup2)));
    assert.ok(info.trivialGates.some((g) => g.id === tied));
  });

  it("builds walkthrough steps for an over-par XOR solution and ends with par preview", () => {
    const level = getLevel("xor");
    // Build a 6-gate XOR (extra unused gate)
    const { circuit, inputIds, outputIds } = buildParSolution(level);
    const spare = addNode(circuit, "NOT", 300, 300).id;
    const steps = buildReductionSteps(level, circuit, inputIds, outputIds);
    assert.ok(steps.length >= 3);
    assert.match(steps[0].title, /6 gates/);
    assert.ok(steps.some((s) => s.highlightNodeIds?.includes(spare)));
    assert.equal(steps[steps.length - 1].isFinalPar, true);
  });

  it("builds clean steps for a par solution on NAND XOR", () => {
    const level = getLevel("nand");
    const { circuit, inputIds, outputIds } = buildParSolution(level);
    const steps = buildReductionSteps(level, circuit, inputIds, outputIds);
    assert.match(steps[0].title, /hit par/i);
    assert.ok(steps.some((s) => s.title.includes("Share a single")));
    assert.equal(steps[steps.length - 1].isFinalPar, true);
  });
});
