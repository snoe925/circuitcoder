import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { solveDC, simulateAnalog, sweepTransfer, buildAnalogSpec, analogPins } from "../src/analog.js";

const close = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} ≈ ${b}`);

function divider() {
  return {
    nets: ["in", "mid", "gnd"], ground: ["gnd"],
    resistors: [{ a: "in", b: "mid", r: 1000 }, { a: "mid", b: "gnd", r: 1000 }],
    vsrcs: [{ id: "v", p: "in", m: "gnd", v: 10 }],
    opamps: [],
  };
}

describe("solveDC", () => {
  it("voltage divider halves", () => {
    const r = solveDC(divider());
    assert.equal(r.ok, true);
    close(r.voltages.get("mid"), 5);
    close(r.voltages.get("in"), 10);
  });

  it("voltage follower copies", () => {
    const r = solveDC({
      nets: ["in", "out", "gnd"], ground: ["gnd"],
      resistors: [], vsrcs: [{ id: "v", p: "in", m: "gnd", v: 3.3 }],
      opamps: [{ out: "out", vp: "in", vm: "out" }],
    });
    assert.equal(r.ok, true);
    close(r.voltages.get("out"), 3.3);
  });

  it("non-inverting amp gain 11", () => {
    const r = solveDC({
      nets: ["in", "out", "m", "gnd"], ground: ["gnd"],
      resistors: [{ a: "m", b: "gnd", r: 1000 }, { a: "out", b: "m", r: 10000 }],
      vsrcs: [{ id: "v", p: "in", m: "gnd", v: 1 }],
      opamps: [{ out: "out", vp: "in", vm: "m" }],
    });
    close(r.voltages.get("out"), 11);
  });

  it("inverting amp gain -10", () => {
    const r = solveDC({
      nets: ["in", "out", "m", "gnd"], ground: ["gnd"],
      resistors: [{ a: "in", b: "m", r: 1000 }, { a: "out", b: "m", r: 10000 }],
      vsrcs: [{ id: "v", p: "in", m: "gnd", v: 1 }],
      opamps: [{ out: "out", vp: "gnd", vm: "m" }],
    });
    close(r.voltages.get("out"), -10);
  });

  it("returns ok:false on singular systems", () => {
    const r = solveDC({ nets: ["a"], ground: [], resistors: [], vsrcs: [], opamps: [] });
    assert.equal(r.ok, false);
  });
});

describe("simulateAnalog saturation", () => {
  function openLoop() {
    return {
      nets: ["in", "out", "gnd"], ground: ["gnd"],
      resistors: [], vsrcs: [{ id: "v", p: "in", m: "gnd", v: 5 }],
      opamps: [{ out: "out", vp: "in", vm: "gnd" }],
    };
  }
  it("comparator rails at ±Vsat", () => {
    const hi = simulateAnalog(openLoop(), 11);
    assert.equal(hi.ok, true);
    close(hi.voltages.get("out"), 11);
    assert.deepEqual(hi.saturated, ["out"]);
    const lo = simulateAnalog({
      ...openLoop(),
      vsrcs: [{ id: "v", p: "in", m: "gnd", v: -5 }],
    }, 11);
    close(lo.voltages.get("out"), -11);
  });

  it("linear amp does not saturate", () => {
    const r = simulateAnalog({
      nets: ["in", "out", "gnd"], ground: ["gnd"],
      resistors: [], vsrcs: [{ id: "v", p: "in", m: "gnd", v: 2 }],
      opamps: [{ out: "out", vp: "in", vm: "out" }],
    }, 11);
    close(r.voltages.get("out"), 2);
    assert.deepEqual(r.saturated, []);
  });
});

describe("sweepTransfer", () => {
  it("follower sweep is a straight line", () => {
    const spec = {
      nets: ["in", "out", "gnd"], ground: ["gnd"],
      resistors: [], vsrcs: [{ id: "v", p: "in", m: "gnd", v: 0 }],
      opamps: [{ out: "out", vp: "in", vm: "out" }],
    };
    const pts = sweepTransfer(spec, "v", "out", 5, 11, -10, 10);
    assert.equal(pts.length, 5);
    for (const p of pts) close(p.vout, p.vin, 1e-4);
  });

  it("non-inverting Schmitt plots hysteresis (different trip points each way)", () => {
    // V+ node: vin via R1, out via Rf (positive feedback); V− grounded.
    // Trips: ascending −1.1, descending +1.1.
    const spec = {
      nets: ["in", "out", "p", "gnd"], ground: ["gnd"],
      resistors: [{ a: "in", b: "p", r: 1000 }, { a: "out", b: "p", r: 10000 }],
      vsrcs: [{ id: "v", p: "in", m: "gnd", v: 0 }],
      opamps: [{ out: "out", vp: "p", vm: "gnd" }],
    };
    const pts = sweepTransfer(spec, "v", "out", 41, 11, -5, 5);
    const at = (arr, vin) => arr.reduce((best, p) => (Math.abs(p.vin - vin) < Math.abs(best.vin - vin) ? p : best)).vout;
    close(at(pts, -5), -11, 0.5);  // driven negative: saturated low
    close(at(pts, 5), 11, 0.5);    // driven positive: saturated high
    close(at(pts, -3), -11, 0.5);  // still low before the +1.1 trip…
    close(at(pts, 0), -11, 0.5);   // …and at mid-ascending
    // …while a descending sweep through the same band still holds HIGH
    const down = sweepTransfer(spec, "v", "out", 41, 11, 5, -5);
    close(at(down, 3), 11, 0.5);
    close(at(down, 0), 11, 0.5);
    close(at(down, -3), -11, 0.5);
  });
});

describe("conventional ground and sources", () => {
  it("a voltage source exposes only its positive pin", () => {
    assert.deepEqual(analogPins("VSRC"), ["P"]);
  });

  it("solves a divider with no wire on the source negative", () => {
    const devices = {
      v: { id: "v", kind: "VSRC" },
      r1: { id: "r1", kind: "RES", r: 1000 },
      r2: { id: "r2", kind: "RES", r: 1000 },
      g: { id: "g", kind: "GND" },
      p: { id: "p", kind: "PROBE" },
    };
    const segs = {
      s1: { id: "s1", from: { dev: "v", pin: "P" }, to: { dev: "r1", pin: "A" } },
      s2: { id: "s2", from: { dev: "r1", pin: "B" }, to: { dev: "r2", pin: "A" } },
      s3: { id: "s3", from: { dev: "r2", pin: "B" }, to: { dev: "g", pin: "S" } },
      s4: { id: "s4", from: { dev: "r1", pin: "B" }, to: { dev: "p", pin: "S" } },
    };
    const { spec, endpointNet } = buildAnalogSpec(devices, segs, { v: 10 });
    assert.equal(spec.vsrcs[0].m, endpointNet["g:S"]);
    assert.deepEqual(spec.ground, [endpointNet["g:S"]]);
    const sim = simulateAnalog(spec);
    assert.equal(sim.ok, true);
    close(sim.voltages.get(endpointNet["p:S"]), 5);
    close(sim.voltages.get(endpointNet["v:P"]), 10);
  });

  it("treats separate GND symbols as one node", () => {
    const devices = {
      v: { id: "v", kind: "VSRC" },
      r: { id: "r", kind: "RES", r: 1000 },
      g1: { id: "g1", kind: "GND" },
      g2: { id: "g2", kind: "GND" },
      p: { id: "p", kind: "PROBE" },
    };
    const segs = {
      s1: { id: "s1", from: { dev: "v", pin: "P" }, to: { dev: "r", pin: "A" } },
      s2: { id: "s2", from: { dev: "r", pin: "B" }, to: { dev: "g2", pin: "S" } },
      s3: { id: "s3", from: { dev: "p", pin: "S" }, to: { dev: "g1", pin: "S" } },
    };
    const { spec, endpointNet } = buildAnalogSpec(devices, segs, { v: 10 });
    assert.equal(endpointNet["g1:S"], endpointNet["g2:S"]);
    assert.equal(spec.ground.length, 1);
    const sim = simulateAnalog(spec);
    assert.equal(sim.ok, true);
    close(sim.voltages.get(endpointNet["p:S"]), 0);
    close(sim.voltages.get(endpointNet["r:A"]), 10);
  });

  it("ignores a legacy wire on the source negative", () => {
    const devices = {
      v: { id: "v", kind: "VSRC" },
      r: { id: "r", kind: "RES", r: 1000 },
      g: { id: "g", kind: "GND" },
      p: { id: "p", kind: "PROBE" },
    };
    const segs = {
      s1: { id: "s1", from: { dev: "v", pin: "P" }, to: { dev: "r", pin: "A" } },
      s2: { id: "s2", from: { dev: "r", pin: "B" }, to: { dev: "g", pin: "S" } },
      s3: { id: "s3", from: { dev: "r", pin: "B" }, to: { dev: "p", pin: "S" } },
      legacy: { id: "legacy", from: { dev: "v", pin: "M" }, to: { dev: "g", pin: "S" } },
    };
    const { spec, endpointNet } = buildAnalogSpec(devices, segs, { v: 4 });
    assert.equal(spec.vsrcs[0].m, endpointNet["g:S"]);
    const sim = simulateAnalog(spec);
    assert.equal(sim.ok, true);
    close(sim.voltages.get(endpointNet["p:S"]), 0);
    close(sim.voltages.get(endpointNet["v:P"]), 4);
  });

  it("still references a source to ground when no GND symbol is placed", () => {
    const devices = {
      v: { id: "v", kind: "VSRC" },
      o: { id: "o", kind: "OPAMP" },
      p: { id: "p", kind: "PROBE" },
    };
    const segs = {
      s1: { id: "s1", from: { dev: "v", pin: "P" }, to: { dev: "o", pin: "+" } },
      s2: { id: "s2", from: { dev: "o", pin: "OUT" }, to: { dev: "o", pin: "-" } },
      s3: { id: "s3", from: { dev: "o", pin: "OUT" }, to: { dev: "p", pin: "S" } },
    };
    const { spec, endpointNet } = buildAnalogSpec(devices, segs, { v: 3.3 });
    assert.deepEqual(spec.ground, ["gnd"]);
    assert.equal(spec.vsrcs[0].m, "gnd");
    const sim = simulateAnalog(spec);
    assert.equal(sim.ok, true);
    close(sim.voltages.get(endpointNet["p:S"]), 3.3);
  });
});
