/**
 * Single source of truth for par-optimal reference solutions across all
 * Gates campaign levels (used both by unit tests and post-solve UI previews).
 * Pure module (zero DOM).
 */
import { createCircuit, addNode, addWire, GATE_DEFS } from "./engine.js";
import { buildSOP } from "./synth.js";
import { getLevel } from "./levels.js";

const STAGE_W = 960;
const STAGE_H = 540;
const NODE_W = 92;

/** Vertical y positions for k locked terminals so 1–6 terminals fit inside 540px. */
export function terminalYs(count) {
  if (count <= 0) return [];
  if (count <= 4) return Array.from({ length: count }, (_, i) => 50 + i * 100);
  const top = 26;
  const bottom = STAGE_H - 78;
  const step = Math.floor((bottom - top) / (count - 1));
  return Array.from({ length: count }, (_, i) => top + i * step);
}

function nodeH(type) {
  if (type === "INPUT" || type === "OUTPUT") return 52;
  if (type === "FA") return 84;
  if (type === "HA") return 68;
  return GATE_DEFS[type].inputs >= 2 ? 68 : 52;
}

/**
 * Lay out a combinational circuit left-to-right on the 960x540 stage.
 * Inputs stay on the left, outputs on the right, gates arranged by
 * topological depth with barycenter ordering to minimize wire crossings.
 */
export function layoutCircuit(circuit, inputIds, outputIds) {
  const inYs = terminalYs(inputIds.length);
  inputIds.forEach((id, i) => {
    const n = circuit.nodes[id];
    if (n) { n.x = 30; n.y = inYs[i]; }
  });
  const outYs = terminalYs(outputIds.length);
  outputIds.forEach((id, i) => {
    const n = circuit.nodes[id];
    if (n) { n.x = STAGE_W - NODE_W - 30; n.y = outYs[i]; }
  });

  // Build predecessor list per node
  const preds = {};
  for (const id of Object.keys(circuit.nodes)) preds[id] = [];
  for (const w of Object.values(circuit.wires)) {
    preds[w.to]?.push(w.from);
  }

  const gateIds = Object.values(circuit.nodes)
    .filter((n) => n.type !== "INPUT" && n.type !== "OUTPUT")
    .map((n) => n.id);
  if (gateIds.length === 0) return circuit;

  // Compute topological column depth (inputs = 0, gates >= 1)
  const depth = {};
  for (const id of inputIds) depth[id] = 0;
  const getDepth = (id, seen = new Set()) => {
    if (depth[id] !== undefined) return depth[id];
    if (seen.has(id)) return 1;
    seen.add(id);
    const ps = preds[id] ?? [];
    const d = ps.length === 0 ? 1 : 1 + Math.max(...ps.map((p) => getDepth(p, seen)));
    seen.delete(id);
    depth[id] = d;
    return d;
  };
  let maxCol = 1;
  for (const id of gateIds) {
    maxCol = Math.max(maxCol, getDepth(id));
  }

  // Group gates by column
  const cols = Array.from({ length: maxCol + 1 }, () => []);
  for (const id of gateIds) cols[depth[id]].push(id);

  // Assign X per column evenly between left/right terminals
  const xMin = 178;
  const xMax = STAGE_W - NODE_W - 178;
  for (let col = 1; col <= maxCol; col++) {
    const list = cols[col];
    if (list.length === 0) continue;
    const x = maxCol === 1
      ? Math.round((xMin + xMax) / 2)
      : Math.round(xMin + ((col - 1) / (maxCol - 1)) * (xMax - xMin));

    // Sort by average predecessor Y (barycenter) to minimize crossings
    list.sort((a, b) => {
      const avgY = (id) => {
        const ps = preds[id] ?? [];
        if (ps.length === 0) return STAGE_H / 2;
        return ps.reduce((s, p) => s + (circuit.nodes[p]?.y ?? STAGE_H / 2), 0) / ps.length;
      };
      return avgY(a) - avgY(b);
    });

    const n = list.length;
    const top = 28;
    const maxH = Math.max(...list.map((id) => nodeH(circuit.nodes[id].type)));
    const span = STAGE_H - top - maxH - 22;
    list.forEach((id, i) => {
      const node = circuit.nodes[id];
      const h = nodeH(node.type);
      const y = n === 1
        ? Math.round((STAGE_H - h) / 2)
        : Math.round(top + (i / (n - 1)) * span);
      node.x = Math.max(0, Math.min(STAGE_W - NODE_W, x));
      node.y = Math.max(0, Math.min(STAGE_H - h, y));
    });
  }
  return circuit;
}

// ---------- Compact builder helpers ----------

function W(c, from, to, toPin = 0, fromPin = 0) {
  const r = addWire(c, from, to, toPin, fromPin);
  if (!r.ok) throw new Error(`solution wire ${from}->${to}:${toPin} (fromPin ${fromPin}) failed: ${r.error}`);
}

function G(c, type) {
  return addNode(c, type, 0, 0).id;
}

function makeTerminals(c, level) {
  const ins = level.inputs.map((name) => addNode(c, "INPUT", 0, 0, { locked: true, name }).id);
  const outs = level.outputs.map((name) => addNode(c, "OUTPUT", 0, 0, { locked: true, name }).id);
  return { ins, outs };
}

function notNand(c, x) { const g = G(c, "NAND"); W(c, x, g, 0); W(c, x, g, 1); return g; }
function andNand(c, x, y) { const t = G(c, "NAND"); W(c, x, t, 0); W(c, y, t, 1); return notNand(c, t); }
function orNand(c, x, y) { const nx = notNand(c, x), ny = notNand(c, y); const t = G(c, "NAND"); W(c, nx, t, 0); W(c, ny, t, 1); return t; }
function notNor(c, x) { const g = G(c, "NOR"); W(c, x, g, 0); W(c, x, g, 1); return g; }
function orNor(c, x, y) { const t = G(c, "NOR"); W(c, x, t, 0); W(c, y, t, 1); return notNor(c, t); }
function andNor(c, x, y) { const nx = notNor(c, x), ny = notNor(c, y); const t = G(c, "NOR"); W(c, nx, t, 0); W(c, ny, t, 1); return t; }

function xorNand(c, A, B) {
  const d = G(c, "NAND"), e = G(c, "NAND"), f = G(c, "NAND"), y = G(c, "NAND");
  W(c, A, d, 0); W(c, B, d, 1);
  W(c, A, e, 0); W(c, d, e, 1);
  W(c, B, f, 0); W(c, d, f, 1);
  W(c, e, y, 0); W(c, f, y, 1);
  return y;
}

function xorNor(c, A, B) {
  const nA = notNor(c, A), nB = notNor(c, B);
  const t1 = G(c, "NOR"), t2 = G(c, "NOR"), p = G(c, "NOR"), y = G(c, "NOR");
  W(c, nA, t1, 0); W(c, B, t1, 1);
  W(c, A, t2, 0); W(c, nB, t2, 1);
  W(c, t1, p, 0); W(c, t2, p, 1);
  W(c, p, y, 0); W(c, p, y, 1);
  return y;
}

function xorClassic(c, A, B) {
  const nA = G(c, "NOT"), nB = G(c, "NOT");
  const t1 = G(c, "AND"), t2 = G(c, "AND"), o = G(c, "OR");
  W(c, A, nA, 0); W(c, B, nB, 0);
  W(c, A, t1, 0); W(c, nB, t1, 1);
  W(c, nA, t2, 0); W(c, B, t2, 1);
  W(c, t1, o, 0); W(c, t2, o, 1);
  return o;
}

function faBlock(c, A, B, Cin) {
  const t = G(c, "XOR"), s = G(c, "XOR"), c1 = G(c, "AND"), c2 = G(c, "AND"), co = G(c, "OR");
  W(c, A, t, 0); W(c, B, t, 1); W(c, t, s, 0); W(c, Cin, s, 1);
  W(c, A, c1, 0); W(c, B, c1, 1); W(c, t, c2, 0); W(c, Cin, c2, 1);
  W(c, c1, co, 0); W(c, c2, co, 1);
  return { s, co };
}

/** Full adder from two HA chips + OR (player unlock path after Half Adder). */
export function faFromHalfAdders(c, A, B, Cin) {
  const ha1 = G(c, "HA"), ha2 = G(c, "HA"), co = G(c, "OR");
  W(c, A, ha1, 0); W(c, B, ha1, 1);
  W(c, ha1, ha2, 0, 0); // S1 → HA2.A
  W(c, Cin, ha2, 1);
  W(c, ha1, co, 0, 1); // C1 → OR
  W(c, ha2, co, 1, 1); // C2 → OR
  return { s: ha2, co }; // S is HA2 pin 0 (wire with fromPin 0)
}

function chainGate(type) {
  return (c, ins, outs) => {
    let cur = ins[0];
    for (let i = 1; i < ins.length; i++) {
      const g = G(c, type);
      W(c, cur, g, 0); W(c, ins[i], g, 1);
      cur = g;
    }
    W(c, cur, outs[0], 0);
  };
}

function single2(type) {
  return (c, ins, outs) => {
    const g = G(c, type);
    W(c, ins[0], g, 0); W(c, ins[1], g, 1); W(c, g, outs[0], 0);
  };
}

function gt2build(mirror) {
  return (c, ins, outs) => {
    const [a1, a0, b1, b0] = ins;
    const x = G(c, "XOR");
    W(c, a1, x, 0); W(c, b1, x, 1);
    const hiT = mirror ? b1 : a1, hiF = mirror ? a1 : b1;
    const loT = mirror ? b0 : a0, loF = mirror ? a0 : b0;
    const nHi = G(c, "NOT"), g1 = G(c, "AND"), eq = G(c, "NOT");
    const nLo = G(c, "NOT"), t = G(c, "AND"), g0 = G(c, "AND"), y = G(c, "OR");
    W(c, hiF, nHi, 0); W(c, hiT, g1, 0); W(c, nHi, g1, 1);
    W(c, x, eq, 0); W(c, loF, nLo, 0);
    W(c, eq, t, 0); W(c, loT, t, 1); W(c, t, g0, 0); W(c, nLo, g0, 1);
    W(c, g1, y, 0); W(c, g0, y, 1); W(c, y, outs[0], 0);
  };
}

const BUILDERS = {
  // ---- 1 · First Gates ----
  not: (c, ins, outs) => { const g = G(c, "NOT"); W(c, ins[0], g, 0); W(c, g, outs[0], 0); },
  and: single2("AND"),
  or: single2("OR"),
  xor1: single2("XOR"),
  xor: (c, ins, outs) => { W(c, xorClassic(c, ins[0], ins[1]), outs[0], 0); },

  // ---- 2 · Universal NAND ----
  nand1: single2("NAND"),
  "nand-build": (c, ins, outs) => {
    const a = G(c, "AND"), n = G(c, "NOT");
    W(c, ins[0], a, 0); W(c, ins[1], a, 1); W(c, a, n, 0); W(c, n, outs[0], 0);
  },
  "not-nand": (c, ins, outs) => { W(c, notNand(c, ins[0]), outs[0], 0); },
  "and-nand": (c, ins, outs) => { W(c, andNand(c, ins[0], ins[1]), outs[0], 0); },
  "or-nand": (c, ins, outs) => { W(c, orNand(c, ins[0], ins[1]), outs[0], 0); },
  nand: (c, ins, outs) => { W(c, xorNand(c, ins[0], ins[1]), outs[0], 0); },

  // ---- 3 · Universal NOR ----
  nor1: single2("NOR"),
  "not-nor": (c, ins, outs) => { W(c, notNor(c, ins[0]), outs[0], 0); },
  "or-nor": (c, ins, outs) => { W(c, orNor(c, ins[0], ins[1]), outs[0], 0); },
  "and-nor": (c, ins, outs) => { W(c, andNor(c, ins[0], ins[1]), outs[0], 0); },
  nor: (c, ins, outs) => { W(c, xorNor(c, ins[0], ins[1]), outs[0], 0); },

  // ---- 4 · Building Blocks ----
  xnor1: single2("XNOR"),
  xnor: (c, ins, outs) => {
    const [A, B] = ins;
    const nA = G(c, "NOT"), nB = G(c, "NOT");
    const t1 = G(c, "AND"), t2 = G(c, "AND"), o = G(c, "OR");
    W(c, A, nA, 0); W(c, B, nB, 0);
    W(c, A, t1, 0); W(c, B, t1, 1);
    W(c, nA, t2, 0); W(c, nB, t2, 1);
    W(c, t1, o, 0); W(c, t2, o, 1); W(c, o, outs[0], 0);
  },
  halfadder: (c, ins, outs) => {
    const s = G(c, "XOR"), carry = G(c, "AND");
    W(c, ins[0], s, 0); W(c, ins[1], s, 1);
    W(c, ins[0], carry, 0); W(c, ins[1], carry, 1);
    W(c, s, outs[0], 0); W(c, carry, outs[1], 0);
  },
  fulladder: (c, ins, outs) => {
    const r = faBlock(c, ins[0], ins[1], ins[2]);
    W(c, r.s, outs[0], 0); W(c, r.co, outs[1], 0);
  },
  add2: (c, [a1, a0, b1, b0], outs) => {
    const ha = G(c, "HA"), fa = G(c, "FA");
    W(c, a0, ha, 0); W(c, b0, ha, 1);
    W(c, ha, outs[1], 0, 0); // s0 ← HA.S
    W(c, a1, fa, 0); W(c, b1, fa, 1); W(c, ha, fa, 2, 1); // Cin ← HA.C
    W(c, fa, outs[0], 0, 0); // s1 ← FA.S
    W(c, fa, outs[2], 0, 1); // cout ← FA.Cout
  },
  mux: (c, ins, outs) => {
    const [A, B, S] = ins;
    const nS = G(c, "NOT"), t1 = G(c, "AND"), t2 = G(c, "AND"), o = G(c, "OR");
    W(c, S, nS, 0);
    W(c, nS, t1, 0); W(c, A, t1, 1);
    W(c, S, t2, 0); W(c, B, t2, 1);
    W(c, t1, o, 0); W(c, t2, o, 1); W(c, o, outs[0], 0);
  },
  majority: (c, ins, outs) => {
    const [A, B, C] = ins;
    const t1 = G(c, "AND"), t2 = G(c, "AND"), t3 = G(c, "AND");
    const o1 = G(c, "OR"), o2 = G(c, "OR");
    W(c, A, t1, 0); W(c, B, t1, 1);
    W(c, A, t2, 0); W(c, C, t2, 1);
    W(c, B, t3, 0); W(c, C, t3, 1);
    W(c, t1, o1, 0); W(c, t2, o1, 1);
    W(c, o1, o2, 0); W(c, t3, o2, 1);
    W(c, o2, outs[0], 0);
  },
  compare: (c, ins, outs) => {
    const [a1, a0, b1, b0] = ins;
    const x1 = G(c, "XOR"), x0 = G(c, "XOR");
    const n1 = G(c, "NOT"), n0 = G(c, "NOT"), eq = G(c, "AND");
    W(c, a1, x1, 0); W(c, b1, x1, 1);
    W(c, a0, x0, 0); W(c, b0, x0, 1);
    W(c, x1, n1, 0); W(c, x0, n0, 0);
    W(c, n1, eq, 0); W(c, n0, eq, 1);
    W(c, eq, outs[0], 0);
  },

  // ---- Pack 2 · Fluency ----
  and3: chainGate("AND"),
  or3: chainGate("OR"),
  and4: chainGate("AND"),
  or4: chainGate("OR"),
  and5: chainGate("AND"),
  or5: chainGate("OR"),
  imply: (c, ins, outs) => {
    const n = G(c, "NOT"), o = G(c, "OR");
    W(c, ins[0], n, 0); W(c, n, o, 0); W(c, ins[1], o, 1); W(c, o, outs[0], 0);
  },
  nimply: (c, ins, outs) => {
    const n = G(c, "NOT"), a = G(c, "AND");
    W(c, ins[1], n, 0); W(c, ins[0], a, 0); W(c, n, a, 1); W(c, a, outs[0], 0);
  },

  // ---- Pack 2 · NAND workshop ----
  "xnor-nand": (c, ins, outs) => { W(c, notNand(c, xorNand(c, ins[0], ins[1])), outs[0], 0); },
  "mux-nand": (c, ins, outs) => {
    const [A, B, S] = ins;
    const nS = notNand(c, S);
    const t1 = andNand(c, nS, A), t2 = andNand(c, S, B);
    W(c, orNand(c, t1, t2), outs[0], 0);
  },
  "demux-nand": (c, ins, outs) => {
    const [D, S] = ins;
    const nS = notNand(c, S);
    W(c, andNand(c, nS, D), outs[0], 0); W(c, andNand(c, S, D), outs[1], 0);
  },
  "ha-nand": (c, ins, outs) => {
    W(c, xorNand(c, ins[0], ins[1]), outs[0], 0);
    W(c, andNand(c, ins[0], ins[1]), outs[1], 0);
  },
  "and3-nand": (c, ins, outs) => {
    const t = G(c, "NAND"); W(c, ins[0], t, 0); W(c, ins[1], t, 1);
    const ab = notNand(c, t);
    const u = G(c, "NAND"); W(c, ab, u, 0); W(c, ins[2], u, 1);
    W(c, notNand(c, u), outs[0], 0);
  },

  // ---- Pack 2 · NOR workshop ----
  "xnor-nor": (c, ins, outs) => { W(c, notNor(c, xorNor(c, ins[0], ins[1])), outs[0], 0); },
  "mux-nor": (c, ins, outs) => {
    const [A, B, S] = ins;
    const nS = notNor(c, S);
    const t1 = andNor(c, nS, A), t2 = andNor(c, S, B);
    W(c, orNor(c, t1, t2), outs[0], 0);
  },
  "demux-nor": (c, ins, outs) => {
    const [D, S] = ins;
    const nS = notNor(c, S);
    W(c, andNor(c, nS, D), outs[0], 0); W(c, andNor(c, S, D), outs[1], 0);
  },
  "ha-nor": (c, ins, outs) => {
    W(c, xorNor(c, ins[0], ins[1]), outs[0], 0);
    W(c, andNor(c, ins[0], ins[1]), outs[1], 0);
  },

  // ---- Pack 2 · De Morgan & parity ----
  "or-aoi": (c, ins, outs) => {
    const nA = G(c, "NOT"), nB = G(c, "NOT"), t = G(c, "AND"), y = G(c, "NOT");
    W(c, ins[0], nA, 0); W(c, ins[1], nB, 0); W(c, nA, t, 0); W(c, nB, t, 1); W(c, t, y, 0); W(c, y, outs[0], 0);
  },
  "and-oai": (c, ins, outs) => {
    const nA = G(c, "NOT"), nB = G(c, "NOT"), t = G(c, "OR"), y = G(c, "NOT");
    W(c, ins[0], nA, 0); W(c, ins[1], nB, 0); W(c, nA, t, 0); W(c, nB, t, 1); W(c, t, y, 0); W(c, y, outs[0], 0);
  },
  "xnor-x": (c, ins, outs) => {
    const x = G(c, "XOR"), n = G(c, "NOT");
    W(c, ins[0], x, 0); W(c, ins[1], x, 1); W(c, x, n, 0); W(c, n, outs[0], 0);
  },
  xor3: chainGate("XOR"),
  xnor3: (c, ins, outs) => {
    const x1 = G(c, "XOR"), x2 = G(c, "XOR"), n = G(c, "NOT");
    W(c, ins[0], x1, 0); W(c, ins[1], x1, 1); W(c, x1, x2, 0); W(c, ins[2], x2, 1);
    W(c, x2, n, 0); W(c, n, outs[0], 0);
  },
  parity4: chainGate("XOR"),
  parity5: chainGate("XOR"),
  nand5: (c, ins, outs) => {
    let cur = ins[0];
    for (let i = 1; i < 5; i++) { const g = G(c, "AND"); W(c, cur, g, 0); W(c, ins[i], g, 1); cur = g; }
    const n = G(c, "NOT"); W(c, cur, n, 0); W(c, n, outs[0], 0);
  },

  // ---- Pack 2 · Everyday logic ----
  twokey: single2("AND"),
  porch: (c, [m, l], outs) => { const n = G(c, "NOT"), g = G(c, "AND"); W(c, l, n, 0); W(c, m, g, 0); W(c, n, g, 1); W(c, g, outs[0], 0); },
  greenhouse: (c, [h, occ, m], outs) => { const a = G(c, "AND"), o = G(c, "OR"); W(c, h, a, 0); W(c, occ, a, 1); W(c, a, o, 0); W(c, m, o, 1); W(c, o, outs[0], 0); },
  crosswalk: (c, [b, t], outs) => { const n = G(c, "NOT"), g = G(c, "AND"); W(c, t, n, 0); W(c, b, g, 0); W(c, n, g, 1); W(c, g, outs[0], 0); },
  alarm: (c, [m, d, w], outs) => { const o = G(c, "OR"), a = G(c, "AND"); W(c, d, o, 0); W(c, w, o, 1); W(c, m, a, 0); W(c, o, a, 1); W(c, a, outs[0], 0); },
  sprinkler: (c, [h, d, o], outs) => { const a = G(c, "AND"), r = G(c, "OR"); W(c, h, a, 0); W(c, d, a, 1); W(c, a, r, 0); W(c, o, r, 1); W(c, r, outs[0], 0); },
  elevator: (c, [f, d, a], outs) => { const g = G(c, "AND"), o = G(c, "OR"); W(c, f, g, 0); W(c, d, g, 1); W(c, g, o, 0); W(c, a, o, 1); W(c, o, outs[0], 0); },
  museum: (c, [m, g, o, p], outs) => {
    const o1 = G(c, "OR"), o2 = G(c, "OR"), a = G(c, "AND");
    W(c, g, o1, 0); W(c, o, o1, 1); W(c, o1, o2, 0); W(c, p, o2, 1); W(c, m, a, 0); W(c, o2, a, 1); W(c, a, outs[0], 0);
  },
  sump: (c, [h, m, t], outs) => {
    const n = G(c, "NOT"), a = G(c, "AND"), o = G(c, "OR");
    W(c, m, n, 0); W(c, h, a, 0); W(c, n, a, 1); W(c, a, o, 0); W(c, t, o, 1); W(c, o, outs[0], 0);
  },
  coop: (c, [d, r, m], outs) => {
    const n = G(c, "NOT"), o = G(c, "OR"), a = G(c, "AND");
    W(c, r, n, 0); W(c, n, o, 0); W(c, m, o, 1); W(c, d, a, 0); W(c, o, a, 1); W(c, a, outs[0], 0);
  },
  fridge: (c, [d, n2, t], outs) => {
    const o = G(c, "OR"), a = G(c, "AND");
    W(c, n2, o, 0); W(c, t, o, 1); W(c, d, a, 0); W(c, o, a, 1); W(c, a, outs[0], 0);
  },
  fire: (c, [s, h, t], outs) => {
    const n = G(c, "NOT"), a = G(c, "AND"), o = G(c, "OR");
    W(c, t, n, 0); W(c, h, a, 0); W(c, n, a, 1); W(c, a, o, 0); W(c, s, o, 1); W(c, o, outs[0], 0);
  },
  safe: (c, [a, b, q], outs) => {
    const n = G(c, "NOT"), t1 = G(c, "AND"), t2 = G(c, "AND"), o = G(c, "OR");
    W(c, b, n, 0); W(c, a, t1, 0); W(c, b, t1, 1); W(c, q, t2, 0); W(c, n, t2, 1);
    W(c, t1, o, 0); W(c, t2, o, 1); W(c, o, outs[0], 0);
  },
  buzz: (c, [a, b, q, l], outs) => {
    const o1 = G(c, "OR"), o2 = G(c, "OR"), n = G(c, "NOT"), g = G(c, "AND");
    W(c, a, o1, 0); W(c, b, o1, 1); W(c, o1, o2, 0); W(c, q, o2, 1);
    W(c, l, n, 0); W(c, o2, g, 0); W(c, n, g, 1); W(c, g, outs[0], 0);
  },
  veto: (c, [A, B, C, V], outs) => {
    const t1 = G(c, "AND"), t2 = G(c, "AND"), t3 = G(c, "AND");
    const o1 = G(c, "OR"), o2 = G(c, "OR"), n = G(c, "NOT"), y = G(c, "AND");
    W(c, A, t1, 0); W(c, B, t1, 1); W(c, A, t2, 0); W(c, C, t2, 1); W(c, B, t3, 0); W(c, C, t3, 1);
    W(c, t1, o1, 0); W(c, t2, o1, 1); W(c, o1, o2, 0); W(c, t3, o2, 1);
    W(c, V, n, 0); W(c, o2, y, 0); W(c, n, y, 1); W(c, y, outs[0], 0);
  },

  // ---- Pack 2 · Routing ----
  demux12: (c, [D, S], outs) => {
    const n = G(c, "NOT"), t0 = G(c, "AND"), t1 = G(c, "AND");
    W(c, S, n, 0); W(c, n, t0, 0); W(c, D, t0, 1); W(c, S, t1, 0); W(c, D, t1, 1);
    W(c, t0, outs[0], 0); W(c, t1, outs[1], 0);
  },
  enc42: (c, ins, outs) => {
    const o1 = G(c, "OR"), o0 = G(c, "OR");
    W(c, ins[0], o1, 0); W(c, ins[1], o1, 1); W(c, ins[0], o0, 0); W(c, ins[2], o0, 1);
    W(c, o1, outs[0], 0); W(c, o0, outs[1], 0);
  },
  prienc: (c, [I3, I2, I1], outs) => {
    const o1 = G(c, "OR"), n = G(c, "NOT"), t = G(c, "AND"), o0 = G(c, "OR");
    W(c, I3, o1, 0); W(c, I2, o1, 1); W(c, I2, n, 0); W(c, n, t, 0); W(c, I1, t, 1);
    W(c, I3, o0, 0); W(c, t, o0, 1); W(c, o1, outs[0], 0); W(c, o0, outs[1], 0);
  },
  dec24: (c, [A, B], outs) => {
    const nA = G(c, "NOT"), nB = G(c, "NOT");
    W(c, A, nA, 0); W(c, B, nB, 0);
    [[nA, nB], [nA, B], [A, nB], [A, B]].forEach(([x, y], i) => {
      const g = G(c, "AND"); W(c, x, g, 0); W(c, y, g, 1); W(c, g, outs[i], 0);
    });
  },
  mux41: (c, [A, B, C, D, S1, S0], outs) => {
    const n1 = G(c, "NOT"), n0 = G(c, "NOT"); W(c, S1, n1, 0); W(c, S0, n0, 0);
    const term = (x, y, d) => {
      const p = G(c, "AND"), g = G(c, "AND");
      W(c, x, p, 0); W(c, y, p, 1); W(c, p, g, 0); W(c, d, g, 1); return g;
    };
    const tA = term(n1, n0, A), tB = term(n1, S0, B), tC = term(S1, n0, C), tD = term(S1, S0, D);
    const o1 = G(c, "OR"), o2 = G(c, "OR"), y = G(c, "OR");
    W(c, tA, o1, 0); W(c, tB, o1, 1); W(c, tC, o2, 0); W(c, tD, o2, 1);
    W(c, o1, y, 0); W(c, o2, y, 1); W(c, y, outs[0], 0);
  },
  crossbar: (c, [A, B, S], outs) => {
    const n = G(c, "NOT"); W(c, S, n, 0);
    const t0 = G(c, "AND"), t1 = G(c, "AND"), y0 = G(c, "OR");
    W(c, n, t0, 0); W(c, A, t0, 1); W(c, S, t1, 0); W(c, B, t1, 1);
    W(c, t0, y0, 0); W(c, t1, y0, 1);
    const u0 = G(c, "AND"), u1 = G(c, "AND"), y1 = G(c, "OR");
    W(c, n, u0, 0); W(c, B, u0, 1); W(c, S, u1, 0); W(c, A, u1, 1);
    W(c, u0, y1, 0); W(c, u1, y1, 1);
    W(c, y0, outs[0], 0); W(c, y1, outs[1], 0);
  },
  aoi: (c, ins, outs) => {
    const a = G(c, "AND"), o = G(c, "OR"), n = G(c, "NOT");
    W(c, ins[0], a, 0); W(c, ins[1], a, 1); W(c, a, o, 0); W(c, ins[2], o, 1);
    W(c, o, n, 0); W(c, n, outs[0], 0);
  },
  oai: (c, ins, outs) => {
    const o = G(c, "OR"), a = G(c, "AND"), n = G(c, "NOT");
    W(c, ins[0], o, 0); W(c, ins[1], o, 1); W(c, o, a, 0); W(c, ins[2], a, 1);
    W(c, a, n, 0); W(c, n, outs[0], 0);
  },
  dec24en: (c, [A, B, E], outs) => {
    const nA = G(c, "NOT"), nB = G(c, "NOT");
    W(c, A, nA, 0); W(c, B, nB, 0);
    [[nA, nB], [nA, B], [A, nB], [A, B]].forEach(([x, y], i) => {
      const m = G(c, "AND"), g = G(c, "AND");
      W(c, x, m, 0); W(c, y, m, 1); W(c, E, g, 0); W(c, m, g, 1); W(c, g, outs[i], 0);
    });
  },

  // ---- Pack 2 · Arithmetic ----
  gt1: (c, ins, outs) => { const n = G(c, "NOT"), g = G(c, "AND"); W(c, ins[1], n, 0); W(c, ins[0], g, 0); W(c, n, g, 1); W(c, g, outs[0], 0); },
  lt1: (c, ins, outs) => { const n = G(c, "NOT"), g = G(c, "AND"); W(c, ins[0], n, 0); W(c, n, g, 0); W(c, ins[1], g, 1); W(c, g, outs[0], 0); },
  eq1b: (c, ins, outs) => {
    const nA = G(c, "NOT"), nB = G(c, "NOT"), t1 = G(c, "AND"), t2 = G(c, "AND"), o = G(c, "OR");
    W(c, ins[0], nA, 0); W(c, ins[1], nB, 0);
    W(c, ins[0], t1, 0); W(c, ins[1], t1, 1); W(c, nA, t2, 0); W(c, nB, t2, 1);
    W(c, t1, o, 0); W(c, t2, o, 1); W(c, o, outs[0], 0);
  },
  comp1: (c, [A, B], outs) => {
    const nA = G(c, "NOT"), nB = G(c, "NOT");
    W(c, A, nA, 0); W(c, B, nB, 0);
    const gt = G(c, "AND"), lt = G(c, "AND"), eq = G(c, "XNOR");
    W(c, A, gt, 0); W(c, nB, gt, 1); W(c, nA, lt, 0); W(c, B, lt, 1);
    W(c, A, eq, 0); W(c, B, eq, 1);
    W(c, gt, outs[0], 0); W(c, eq, outs[1], 0); W(c, lt, outs[2], 0);
  },
  "ha-noxor": (c, ins, outs) => {
    W(c, xorClassic(c, ins[0], ins[1]), outs[0], 0);
    const a = G(c, "AND"); W(c, ins[0], a, 0); W(c, ins[1], a, 1); W(c, a, outs[1], 0);
  },
  halfsub: (c, [A, B], outs) => {
    const x = G(c, "XOR"), n = G(c, "NOT"), a = G(c, "AND");
    W(c, A, x, 0); W(c, B, x, 1); W(c, A, n, 0); W(c, n, a, 0); W(c, B, a, 1);
    W(c, x, outs[0], 0); W(c, a, outs[1], 0);
  },
  fullsub: (c, [A, B, Bin], outs) => {
    const t = G(c, "XOR"), s = G(c, "XOR");
    const nA = G(c, "NOT"), b1 = G(c, "AND"), nt = G(c, "NOT"), b2 = G(c, "AND"), bo = G(c, "OR");
    W(c, A, t, 0); W(c, B, t, 1); W(c, t, s, 0); W(c, Bin, s, 1);
    W(c, A, nA, 0); W(c, nA, b1, 0); W(c, B, b1, 1);
    W(c, t, nt, 0); W(c, nt, b2, 0); W(c, Bin, b2, 1);
    W(c, b1, bo, 0); W(c, b2, bo, 1);
    W(c, s, outs[0], 0); W(c, bo, outs[1], 0);
  },
  gt2: gt2build(false),
  lt2: gt2build(true),
  eq3: (c, ins, outs) => {
    const xs = [0, 1, 2].map((i) => { const g = G(c, "XOR"); W(c, ins[i], g, 0); W(c, ins[i + 3], g, 1); return g; });
    const ns = xs.map((x) => { const g = G(c, "NOT"); W(c, x, g, 0); return g; });
    const t = G(c, "AND"), y = G(c, "AND");
    W(c, ns[0], t, 0); W(c, ns[1], t, 1); W(c, t, y, 0); W(c, ns[2], y, 1);
    W(c, y, outs[0], 0);
  },
  neg2: (c, ins, outs) => {
    const x = G(c, "XOR"); W(c, ins[0], x, 0); W(c, ins[1], x, 1);
    W(c, x, outs[0], 0); W(c, ins[1], outs[1], 0);
  },
  cla1: (c, [A, B, C0], outs) => {
    const p = G(c, "XOR"), g = G(c, "AND"), t = G(c, "AND"), y = G(c, "OR");
    W(c, A, p, 0); W(c, B, p, 1); W(c, A, g, 0); W(c, B, g, 1);
    W(c, p, t, 0); W(c, C0, t, 1); W(c, g, y, 0); W(c, t, y, 1); W(c, y, outs[0], 0);
  },
  inc4: (c, [b3, b2, b1, b0], outs) => {
    const n0 = G(c, "NOT"), s1 = G(c, "XOR"), t1 = G(c, "AND");
    const s2 = G(c, "XOR"), t2 = G(c, "AND"), s3 = G(c, "XOR");
    W(c, b0, n0, 0);
    W(c, b1, s1, 0); W(c, b0, s1, 1); W(c, b1, t1, 0); W(c, b0, t1, 1);
    W(c, b2, s2, 0); W(c, t1, s2, 1); W(c, t1, t2, 0); W(c, b2, t2, 1);
    W(c, b3, s3, 0); W(c, t2, s3, 1);
    W(c, s3, outs[0], 0); W(c, s2, outs[1], 0); W(c, s1, outs[2], 0); W(c, n0, outs[3], 0);
  },
  addsub2: (c, [a1, a0, b1, b0], outs) => {
    const d0 = G(c, "XOR"), na0 = G(c, "NOT"), bo0 = G(c, "AND");
    W(c, a0, d0, 0); W(c, b0, d0, 1); W(c, a0, na0, 0); W(c, na0, bo0, 0); W(c, b0, bo0, 1);
    const T = G(c, "XOR"), d1 = G(c, "XOR");
    const na1 = G(c, "NOT"), q1 = G(c, "AND"), nT = G(c, "NOT"), q2 = G(c, "AND"), bo1 = G(c, "OR");
    W(c, a1, T, 0); W(c, b1, T, 1); W(c, T, d1, 0); W(c, bo0, d1, 1);
    W(c, a1, na1, 0); W(c, na1, q1, 0); W(c, b1, q1, 1);
    W(c, T, nT, 0); W(c, nT, q2, 0); W(c, bo0, q2, 1);
    W(c, q1, bo1, 0); W(c, q2, bo1, 1);
    W(c, d1, outs[0], 0); W(c, d0, outs[1], 0); W(c, bo1, outs[2], 0);
  },
  mul2: (c, [a1, a0, b1, b0], outs) => {
    const p0 = G(c, "AND"), p1 = G(c, "AND"), p2 = G(c, "AND"), p3 = G(c, "AND");
    W(c, a0, p0, 0); W(c, b0, p0, 1); W(c, a1, p1, 0); W(c, b0, p1, 1);
    W(c, a0, p2, 0); W(c, b1, p2, 1); W(c, a1, p3, 0); W(c, b1, p3, 1);
    const m1 = G(c, "XOR"), c1 = G(c, "AND"), m2 = G(c, "XOR"), m3 = G(c, "AND");
    W(c, p1, m1, 0); W(c, p2, m1, 1); W(c, p1, c1, 0); W(c, p2, c1, 1);
    W(c, p3, m2, 0); W(c, c1, m2, 1); W(c, p3, m3, 0); W(c, c1, m3, 1);
    W(c, m3, outs[0], 0); W(c, m2, outs[1], 0); W(c, m1, outs[2], 0); W(c, p0, outs[3], 0);
  },
  add3s: (c, [a2, a1, a0, b2, b1, b0], outs) => {
    const s0 = G(c, "XOR"), c0 = G(c, "AND");
    W(c, a0, s0, 0); W(c, b0, s0, 1); W(c, a0, c0, 0); W(c, b0, c0, 1);
    const r1 = faBlock(c, a1, b1, c0), r2 = faBlock(c, a2, b2, r1.co);
    W(c, r2.s, outs[0], 0); W(c, r1.s, outs[1], 0); W(c, s0, outs[2], 0); W(c, r2.co, outs[3], 0);
  },

  // ---- Pack 2 · Codes & Detectors ----
  gray2: (c, ins, outs) => {
    const x = G(c, "XOR"); W(c, ins[0], x, 0); W(c, ins[1], x, 1);
    W(c, ins[0], outs[0], 0); W(c, x, outs[1], 0);
  },
  gray3: (c, ins, outs) => {
    const x1 = G(c, "XOR"), x0 = G(c, "XOR");
    W(c, ins[0], x1, 0); W(c, ins[1], x1, 1); W(c, ins[1], x0, 0); W(c, ins[2], x0, 1);
    W(c, ins[0], outs[0], 0); W(c, x1, outs[1], 0); W(c, x0, outs[2], 0);
  },
  even3: (c, ins, outs) => {
    const x1 = G(c, "XOR"), x2 = G(c, "XOR"), n = G(c, "NOT");
    W(c, ins[0], x1, 0); W(c, ins[1], x1, 1); W(c, x1, x2, 0); W(c, ins[2], x2, 1);
    W(c, x2, n, 0); W(c, n, outs[0], 0);
  },
  xnor4chain: chainGate("XNOR"),
  busparity: chainGate("XOR"),
  onehot3: (c, [A, B, C], outs) => {
    const x1 = G(c, "XOR"), p = G(c, "XOR");
    W(c, A, x1, 0); W(c, B, x1, 1); W(c, x1, p, 0); W(c, C, p, 1);
    const t1 = G(c, "AND"), t2 = G(c, "AND"), t3 = G(c, "AND");
    W(c, A, t1, 0); W(c, B, t1, 1); W(c, A, t2, 0); W(c, C, t2, 1); W(c, B, t3, 0); W(c, C, t3, 1);
    const o1 = G(c, "OR"), o2 = G(c, "OR"), n = G(c, "NOT"), y = G(c, "AND");
    W(c, t1, o1, 0); W(c, t2, o1, 1); W(c, o1, o2, 0); W(c, t3, o2, 1);
    W(c, o2, n, 0); W(c, p, y, 0); W(c, n, y, 1); W(c, y, outs[0], 0);
  },
  zero4: (c, ins, outs) => {
    const o1 = G(c, "OR"), o2 = G(c, "OR"), o3 = G(c, "OR"), n = G(c, "NOT");
    W(c, ins[0], o1, 0); W(c, ins[1], o1, 1); W(c, ins[2], o2, 0); W(c, ins[3], o2, 1);
    W(c, o1, o3, 0); W(c, o2, o3, 1); W(c, o3, n, 0); W(c, n, outs[0], 0);
  },
  allone4: chainGate("AND"),

  // ---- Pack 2 · Debug Ward (the fixed par circuit) ----
  "dbg-not": (c, ins, outs) => { const g = G(c, "NOT"); W(c, ins[0], g, 0); W(c, g, outs[0], 0); },
  "dbg-swap": single2("OR"),
  "dbg-notmiss": (c, ins, outs) => { W(c, xorClassic(c, ins[0], ins[1]), outs[0], 0); },
  "dbg-tied": single2("AND"),
  "dbg-carry": (c, ins, outs) => {
    const x = G(c, "XOR"), a = G(c, "AND");
    W(c, ins[0], x, 0); W(c, ins[1], x, 1); W(c, ins[0], a, 0); W(c, ins[1], a, 1);
    W(c, x, outs[0], 0); W(c, a, outs[1], 0);
  },
  "dbg-nandx": (c, ins, outs) => { W(c, xorNand(c, ins[0], ins[1]), outs[0], 0); },
  "dbg-maj": (c, [A, B, C], outs) => {
    const t1 = G(c, "AND"), t2 = G(c, "AND"), t3 = G(c, "AND");
    const o1 = G(c, "OR"), o2 = G(c, "OR");
    W(c, A, t1, 0); W(c, B, t1, 1); W(c, A, t2, 0); W(c, C, t2, 1); W(c, B, t3, 0); W(c, C, t3, 1);
    W(c, t1, o1, 0); W(c, t2, o1, 1); W(c, o1, o2, 0); W(c, t3, o2, 1); W(c, o2, outs[0], 0);
  },
  "dbg-muxsel": (c, [A, B, S], outs) => {
    const n = G(c, "NOT"), t1 = G(c, "AND"), t2 = G(c, "AND"), o = G(c, "OR");
    W(c, S, n, 0); W(c, n, t1, 0); W(c, A, t1, 1); W(c, S, t2, 0); W(c, B, t2, 1);
    W(c, t1, o, 0); W(c, t2, o, 1); W(c, o, outs[0], 0);
  },
  "dbg-dec": (c, [A, B], outs) => {
    const nA = G(c, "NOT"), nB = G(c, "NOT");
    W(c, A, nA, 0); W(c, B, nB, 0);
    [[nA, nB], [nA, B], [A, nB], [A, B]].forEach(([x, y], i) => {
      const g = G(c, "AND"); W(c, x, g, 0); W(c, y, g, 1); W(c, g, outs[i], 0);
    });
  },
  "dbg-par": chainGate("XOR"),
};

/**
 * Build a cleanly laid-out par-optimal circuit for any Gates campaign level.
 * Accepts either a level object or a level id string.
 */
export function buildParSolution(levelOrId) {
  const level = typeof levelOrId === "string" ? getLevel(levelOrId) : levelOrId;
  if (!level) throw new Error(`Unknown level: ${levelOrId}`);
  const c = createCircuit();
  const { ins, outs } = makeTerminals(c, level);
  const fn = BUILDERS[level.id];
  if (fn) {
    fn(c, ins, outs);
  } else if (level.cover) {
    const insByVar = Object.fromEntries(level.inputs.map((v, i) => [v, ins[i]]));
    buildSOP(c, insByVar, level.cover, outs[0]);
  } else {
    throw new Error(`No par solution defined for level: ${level.id}`);
  }
  layoutCircuit(c, ins, outs);
  return { circuit: c, inputIds: ins, outputIds: outs };
}

/** Count gate types in a circuit (e.g. { NAND: 4 }). */
export function gateBreakdown(circuit) {
  const counts = {};
  for (const n of Object.values(circuit.nodes)) {
    if (n.type === "INPUT" || n.type === "OUTPUT" || n.type === "PROBE" || n.type === "CLOCK") continue;
    counts[n.type] = (counts[n.type] ?? 0) + 1;
  }
  return counts;
}
