import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  GATE_DEFS,
  CHIP_UNLOCK_LEVEL,
  createCircuit,
  addNode,
  removeNode,
  addWire,
  setInputWire,
  removeWire,
  validateWire,
  computeGate,
  computeGateOutputs,
  simulate,
  countGates,
  serializeCircuit,
  deserializeCircuit,
} from "../src/engine.js";

function wire2(c, from, to, toPin = 0) {
  const r = addWire(c, from, to, toPin, 0);
  assert.equal(r.ok, true, JSON.stringify(r));
  return r.wire;
}

describe("computeGate truth tables", () => {
  it("AND/OR/NOT", () => {
    assert.equal(computeGate("AND", [1, 1]), 1);
    assert.equal(computeGate("AND", [1, 0]), 0);
    assert.equal(computeGate("OR", [0, 0]), 0);
    assert.equal(computeGate("OR", [0, 1]), 1);
    assert.equal(computeGate("NOT", [0]), 1);
    assert.equal(computeGate("NOT", [1]), 0);
  });
  it("NAND/NOR/XOR/XNOR exhaustive", () => {
    const cases = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ];
    const nand = [1, 1, 1, 0];
    const nor = [1, 0, 0, 0];
    const xor = [0, 1, 1, 0];
    const xnor = [1, 0, 0, 1];
    cases.forEach((c, i) => {
      assert.equal(computeGate("NAND", c), nand[i]);
      assert.equal(computeGate("NOR", c), nor[i]);
      assert.equal(computeGate("XOR", c), xor[i]);
      assert.equal(computeGate("XNOR", c), xnor[i]);
    });
  });
});

describe("simulate basics", () => {
  it("single NOT inverts", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0, { name: "A" });
    const g = addNode(c, "NOT", 0, 0);
    const y = addNode(c, "OUTPUT", 0, 0, { name: "Y" });
    wire2(c, a.id, g.id, 0);
    wire2(c, g.id, y.id, 0);
    assert.equal(simulate(c, { [a.id]: 0 }).nodeOutputs[y.id], 1);
    assert.equal(simulate(c, { [a.id]: 1 }).nodeOutputs[y.id], 0);
  });

  it("unconnected inputs read as 0", () => {
    const c = createCircuit();
    const g = addNode(c, "AND", 0, 0);
    const y = addNode(c, "OUTPUT", 0, 0);
    wire2(c, g.id, y.id, 0);
    const s = simulate(c, {});
    assert.equal(s.nodeOutputs[y.id], 0);
    assert.equal(s.status, "STABLE");
  });

  it("supports fanout from one output to two inputs", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0);
    const g1 = addNode(c, "NOT", 0, 0);
    const g2 = addNode(c, "NOT", 0, 0);
    const y1 = addNode(c, "OUTPUT", 0, 0);
    const y2 = addNode(c, "OUTPUT", 0, 0);
    wire2(c, a.id, g1.id, 0);
    wire2(c, a.id, g2.id, 0);
    wire2(c, g1.id, y1.id, 0);
    wire2(c, g2.id, y2.id, 0);
    const s = simulate(c, { [a.id]: 1 });
    assert.equal(s.nodeOutputs[y1.id], 0);
    assert.equal(s.nodeOutputs[y2.id], 0);
  });

  it("100-gate NOT chain evaluates (perf sanity)", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0);
    let prev = a.id;
    for (let i = 0; i < 100; i++) {
      const g = addNode(c, "NOT", 0, 0);
      wire2(c, prev, g.id, 0);
      prev = g.id;
    }
    const y = addNode(c, "OUTPUT", 0, 0);
    wire2(c, prev, y.id, 0);
    const s = simulate(c, { [a.id]: 0 });
    assert.equal(s.status, "STABLE");
    assert.equal(s.nodeOutputs[y.id], 0); // even count inverts back
  });

  it("feedback loop is UNSTABLE, not hang", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0);
    const g1 = addNode(c, "NOT", 0, 0);
    const g2 = addNode(c, "NOT", 0, 0);
    wire2(c, a.id, g1.id, 0);
    wire2(c, g1.id, g2.id, 0);
    // g2 feeds back into g1's occupied pin via replace
    const r = setInputWire(c, g2.id, g1.id, 0, 0);
    assert.equal(r.ok, true);
    const s = simulate(c, { [a.id]: 1 });
    assert.equal(s.status, "UNSTABLE");
  });
});

describe("circuit editing", () => {
  it("rejects bad wires", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0);
    const y = addNode(c, "OUTPUT", 0, 0);
    assert.equal(validateWire(c, y.id, a.id).ok, false); // OUTPUT has no out
    assert.equal(validateWire(c, a.id, a.id).ok, false); // self
    wire2(c, a.id, y.id, 0);
    assert.equal(validateWire(c, a.id, y.id, 0).ok, false); // occupied
  });

  it("removeNode cleans wires; removeWire works; countGates excludes terminals", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0);
    const g = addNode(c, "AND", 0, 0);
    const y = addNode(c, "OUTPUT", 0, 0);
    assert.equal(countGates(c), 1);
    wire2(c, a.id, g.id, 0);
    assert.equal(removeNode(c, g.id), true);
    assert.equal(Object.keys(c.wires).length, 0);
    const g2 = addNode(c, "OR", 0, 0);
    const w = wire2(c, a.id, g2.id, 1);
    assert.equal(removeWire(c, w.id), true);
  });

  it("serialize round-trips", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 5, 6, { name: "A" });
    const g = addNode(c, "NOT", 7, 8);
    wire2(c, a.id, g.id, 0);
    const d = deserializeCircuit(serializeCircuit(c));
    assert.equal(Object.keys(d.nodes).length, 2);
    assert.equal(Object.keys(d.wires).length, 1);
    assert.equal(d.nodes[a.id].x, 5);
  });

  it("unknown gate type throws", () => {
    const c = createCircuit();
    assert.throws(() => addNode(c, "FLIPFLOP", 0, 0));
  });
});

describe("HA / FA adder chips", () => {
  it("defines HA and FA with unlock levels", () => {
    assert.equal(GATE_DEFS.HA.inputs, 2);
    assert.equal(GATE_DEFS.HA.outputs, 2);
    assert.equal(CHIP_UNLOCK_LEVEL.HA, "halfadder");
    assert.equal(GATE_DEFS.FA.inputs, 3);
    assert.equal(GATE_DEFS.FA.outputs, 2);
    assert.equal(CHIP_UNLOCK_LEVEL.FA, "fulladder");
  });

  it("computeGateOutputs matches HA and FA truth tables", () => {
    const haCases = [
      [[0, 0], [0, 0]],
      [[0, 1], [1, 0]],
      [[1, 0], [1, 0]],
      [[1, 1], [0, 1]],
    ];
    for (const [ins, outs] of haCases) {
      assert.deepEqual(computeGateOutputs("HA", ins), outs);
    }
    for (let a = 0; a < 2; a++) {
      for (let b = 0; b < 2; b++) {
        for (let cin = 0; cin < 2; cin++) {
          const sum = a + b + cin;
          assert.deepEqual(computeGateOutputs("FA", [a, b, cin]), [sum & 1, (sum >> 1) & 1]);
        }
      }
    }
  });

  it("simulate drives HA S/C and FA S/Cout independently", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0, { name: "A" });
    const b = addNode(c, "INPUT", 0, 0, { name: "B" });
    const ha = addNode(c, "HA", 0, 0);
    const s = addNode(c, "OUTPUT", 0, 0, { name: "S" });
    const carry = addNode(c, "OUTPUT", 0, 0, { name: "C" });
    assert.equal(addWire(c, a.id, ha.id, 0, 0).ok, true);
    assert.equal(addWire(c, b.id, ha.id, 1, 0).ok, true);
    assert.equal(addWire(c, ha.id, s.id, 0, 0).ok, true);
    assert.equal(addWire(c, ha.id, carry.id, 0, 1).ok, true);
    for (const [ins, outs] of [
      [[0, 0], [0, 0]],
      [[0, 1], [1, 0]],
      [[1, 0], [1, 0]],
      [[1, 1], [0, 1]],
    ]) {
      const sim = simulate(c, { [a.id]: ins[0], [b.id]: ins[1] });
      assert.equal(sim.nodeOutputs[s.id], outs[0]);
      assert.equal(sim.nodeOutputs[carry.id], outs[1]);
    }

    const c2 = createCircuit();
    const A = addNode(c2, "INPUT", 0, 0);
    const B = addNode(c2, "INPUT", 0, 0);
    const Cin = addNode(c2, "INPUT", 0, 0);
    const fa = addNode(c2, "FA", 0, 0);
    const S = addNode(c2, "OUTPUT", 0, 0);
    const Cout = addNode(c2, "OUTPUT", 0, 0);
    assert.equal(addWire(c2, A.id, fa.id, 0, 0).ok, true);
    assert.equal(addWire(c2, B.id, fa.id, 1, 0).ok, true);
    assert.equal(addWire(c2, Cin.id, fa.id, 2, 0).ok, true);
    assert.equal(addWire(c2, fa.id, S.id, 0, 0).ok, true);
    assert.equal(addWire(c2, fa.id, Cout.id, 0, 1).ok, true);
    const sim = simulate(c2, { [A.id]: 1, [B.id]: 1, [Cin.id]: 1 });
    assert.equal(sim.nodeOutputs[S.id], 1);
    assert.equal(sim.nodeOutputs[Cout.id], 1);
  });
});

describe("PROBE (passive observer)", () => {
  it("follows its input without driving anything", () => {
    const c = createCircuit();
    const a = addNode(c, "INPUT", 0, 0);
    const g = addNode(c, "AND", 0, 0);
    const y = addNode(c, "OUTPUT", 0, 0);
    const p = addNode(c, "PROBE", 0, 0);
    wire2(c, a.id, g.id, 0);
    wire2(c, a.id, g.id, 1);
    wire2(c, g.id, y.id, 0);
    wire2(c, g.id, p.id, 0); // fan-out tap alongside the real output
    for (const bit of [0, 1]) {
      const s = simulate(c, { [a.id]: bit });
      assert.equal(s.nodeOutputs[p.id], bit);
      assert.equal(s.nodeOutputs[y.id], bit); // untouched by the probe
    }
  });

  it("is free: excluded from gate counts, budgets and sources", () => {
    const c = createCircuit();
    const g = addNode(c, "AND", 0, 0);
    addNode(c, "PROBE", 0, 0);
    addNode(c, "PROBE", 0, 0);
    assert.equal(countGates(c), 1);
    const p = addNode(c, "PROBE", 0, 0);
    const y = addNode(c, "OUTPUT", 0, 0);
    assert.equal(validateWire(c, p.id, y.id, 0).ok, false); // no output pin
    assert.equal(GATE_DEFS.PROBE.outputs, 0);
  });
});
