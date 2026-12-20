/**
 * Documentation generator for plans/puzzles/.
 * Extracts level data, truth tables, par netlists and curated notes
 * into per-challenge markdown files. Authoring tool only; not shipped
 * in the game and not imported by any runtime module.
 */
import fs from "node:fs";
import path from "node:path";
import { LEVELS } from "../src/levels.js";
import { LEVELS_CLOCKED } from "../src/clocked-levels.js";
import { LEVELS_CMOS } from "../src/cmos-levels.js";
import { LEVELS_ANALOG } from "../src/analog-levels.js";
import { buildParSolution, gateBreakdown } from "../src/solutions.js";
import { GATE_DEFS, createCircuit, addNode, addWire, simulate } from "../src/engine.js";
import { minimize } from "../src/minimize.js";

const OUT = path.resolve("plans/puzzles");
const OUT_CLOCKED = path.join(OUT, "clocked");
const OUT_CMOS = path.join(OUT, "cmos");
const OUT_ANALOG = path.join(OUT, "analog");
for (const dir of [OUT_CLOCKED, OUT_CMOS, OUT_ANALOG]) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const dir of [OUT_CLOCKED, OUT_CMOS, OUT_ANALOG]) fs.mkdirSync(dir, { recursive: true });

// ---------- formatting helpers ----------

const GATE_SYMBOL = {
  NOT: "¬",
  AND: "∧",
  OR: "∨",
  NAND: "⊼",
  NOR: "⊽",
  XOR: "⊕",
  XNOR: "⊙",
};

function plural(n, word) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function fmtBreakdown(counts) {
  return Object.entries(counts)
    .map(([t, n]) => `${t} ×${n}`)
    .join(" · ") || "wires only";
}

function fmtBudget(allowed) {
  return Object.entries(allowed)
    .map(([t, n]) => `${t} ×${n}`)
    .join(" · ") || "no gates (wire only)";
}

function mdEscape(s) {
  return String(s).replace(/\|/g, "\\|");
}

// Precedence-aware expression nodes keep the netlists readable:
// OR/NOR = 0, XOR/XNOR = 1, AND/NAND = 2, NOT = 3, atom = 4.
const PREC = { OR: 0, NOR: 0, XOR: 1, XNOR: 1, AND: 2, NAND: 2, NOT: 3 };
const atom = (text) => ({ text, prec: 4, neg: false });

function wrap(node, minPrec) {
  return node.prec < minPrec ? `(${node.text})` : node.text;
}

/** Negate a node, cancelling a double negation when possible. */
function negate(node, prec) {
  if (node.neg && node.inner) return node.inner;
  return { text: `¬${wrap(node, prec)}`, prec, neg: true, inner: node };
}

function computeExpr(type, a, b) {
  const prec = PREC[type];
  const A = a ?? atom("0");
  const B = b ?? atom("0");
  if (type === "NOT") return negate(A, 3);
  if (A.text === B.text && type !== "XOR" && type !== "XNOR") {
    if (type === "AND") return A;
    if (type === "OR") return A;
    if (type === "NAND") return negate(A, 3);
    if (type === "NOR") return negate(A, 3);
  }
  switch (type) {
    case "AND": return { text: `${wrap(A, 2)} ∧ ${wrap(B, 2)}`, prec, neg: false };
    case "OR": return { text: `${wrap(A, 0)} ∨ ${wrap(B, 0)}`, prec, neg: false };
    case "NAND": {
      const inner = { text: `${wrap(A, 2)} ∧ ${wrap(B, 2)}`, prec: 2, neg: false };
      return { text: `¬(${inner.text})`, prec, neg: true, inner };
    }
    case "NOR": {
      const inner = { text: `${wrap(A, 0)} ∨ ${wrap(B, 0)}`, prec: 0, neg: false };
      return { text: `¬(${inner.text})`, prec, neg: true, inner };
    }
    case "XOR": return { text: `${wrap(A, 1)} ⊕ ${wrap(B, 1)}`, prec, neg: false };
    case "XNOR": {
      const inner = { text: `${wrap(A, 1)} ⊕ ${wrap(B, 1)}`, prec: 1, neg: false };
      return { text: `¬(${inner.text})`, prec, neg: true, inner };
    }
    default: return atom(`${type}(${[A.text, B.text].filter(Boolean).join(", ")})`);
  }
}

/** Format a minimized cover with parentheses around multi-literal terms. */
function formatCover(cover) {
  if (cover.length === 0) return "0";
  return cover
    .map((term) => {
      if (term.length === 0) return "1";
      const literals = term.map(([v, pol]) => (pol ? v : `¬${v}`));
      return literals.length === 1 ? literals[0] : `(${literals.join(" ∧ ")})`;
    })
    .join(" ∨ ");
}

/** Build a readable netlist from a circuit. Labels gate outputs g1.. or a supplied map. */
function netlist(circuit, inputIds, outputIds, level, labelMap = null) {
  const inc = new Map();
  for (const w of Object.values(circuit.wires)) inc.set(`${w.to}:${w.toPin}`, w);
  const names = new Map();
  inputIds.forEach((id, i) => names.set(id, level.inputs[i]));
  outputIds.forEach((id, i) => names.set(id, level.outputs[i]));
  const expr = new Map([...names].map(([id, name]) => [id, atom(name)]));
  const label = new Map(labelMap ?? []);
  const gates = Object.values(circuit.nodes).filter(
    (n) => !["INPUT", "OUTPUT", "PROBE", "CLOCK"].includes(n.type)
  );
  const rows = [];
  const done = new Set();
  let seq = 0;
  while (done.size < gates.length) {
    let progressed = false;
    for (const g of gates) {
      if (done.has(g.id)) continue;
      const k = GATE_DEFS[g.type].inputs;
      const srcs = [];
      let ready = true;
      for (let p = 0; p < k; p++) {
        const w = inc.get(`${g.id}:${p}`);
        if (!w) { srcs.push(atom("0")); continue; }
        if (!expr.has(w.from)) { ready = false; break; }
        srcs.push(expr.get(w.from));
      }
      if (!ready) continue;
      if (!label.has(g.id)) label.set(g.id, `g${++seq}`);
      const lab = label.get(g.id);
      const e = computeExpr(g.type, srcs[0], srcs[1]);
      expr.set(g.id, e);
      rows.push({ lab, type: g.type, inputs: srcs.map((s) => s.text), expr: e.text, nodeId: g.id });
      done.add(g.id);
      progressed = true;
    }
    if (!progressed) throw new Error(`cycle in ${level.id}`);
  }
  const outputs = outputIds.map((id, i) => {
    const w = inc.get(`${id}:0`);
    if (!w) return { name: level.outputs[i], from: null, expr: "unconnected (reads 0)" };
    return {
      name: level.outputs[i],
      from: label.get(w.from) ?? names.get(w.from) ?? w.from,
      expr: expr.get(w.from)?.text ?? "?",
    };
  });
  return { rows, outputs, breakdown: gateBreakdown(circuit) };
}

function prefillCircuit(level) {
  const c = createCircuit();
  const keyToId = {};
  const inYs = level.inputs.map((_, i) => 50 + i * 100);
  const outYs = level.outputs.map((_, i) => 50 + i * 100);
  const inputIds = [];
  const outputIds = [];
  level.inputs.forEach((name, i) => {
    const n = addNode(c, "INPUT", 30, inYs[i], { locked: true, name });
    keyToId[`in${i}`] = n.id;
    inputIds.push(n.id);
  });
  level.outputs.forEach((name, i) => {
    const n = addNode(c, "OUTPUT", 838, outYs[i], { locked: true, name });
    keyToId[`out${i}`] = n.id;
    outputIds.push(n.id);
  });
  const labelMap = new Map();
  for (const n of level.prefill.nodes ?? []) {
    const node = addNode(c, n.type, n.x, n.y, {});
    keyToId[n.key] = node.id;
    labelMap.set(node.id, n.key);
  }
  for (const w of level.prefill.wires ?? []) {
    addWire(c, keyToId[w.from], keyToId[w.to], w.toPin ?? 0, 0);
  }
  return { circuit: c, inputIds, outputIds, labelMap };
}

/** Find the first test row where the pre-filled bench disagrees with the target. */
function firstFailingRow(level, pre) {
  for (const [index, t] of level.tests.entries()) {
    const values = {};
    pre.inputIds.forEach((id, i) => { values[id] = t.in[i]; });
    const { nodeOutputs } = simulate(pre.circuit, values);
    const actual = pre.outputIds.map((id) => (nodeOutputs[id] ? 1 : 0));
    if (actual.some((v, i) => v !== t.out[i])) {
      return {
        label: `row ${index + 1} of ${level.tests.length}`,
        inputs: level.inputs.map((n, i) => `\`${n}=${t.in[i]}\``).join(", "),
        actual: level.outputs.map((n, i) => `\`${n}=${actual[i]}\``).join(", "),
        expected: level.outputs.map((n, i) => `\`${n}=${t.out[i]}\``).join(", "),
      };
    }
  }
  return null;
}

// ---------- target expressions ----------

function minimizedExpressions(level) {
  const n = level.inputs.length;
  const exhaustive = level.tests.length === 2 ** n;
  if (!exhaustive || n < 1 || n > 4) return null;
  const out = [];
  for (let j = 0; j < level.outputs.length; j++) {
    const on = level.tests.filter((t) => t.out[j] === 1).map((t) => parseInt(t.in.join(""), 2));
    const { cover } = minimize({ on, dc: [], vars: level.inputs });
    if (cover.length > 4) return null; // not a useful SOP (parity / NAND-like)
    out.push({ name: level.outputs[j], expr: formatCover(cover) });
  }
  return out;
}

function targetExpressions(level) {
  if (level.cover) {
    return [{ name: level.outputs[0], expr: formatCover(level.cover) }];
  }
  const min = minimizedExpressions(level);
  if (min) return min;
  return null;
}

// ---------- truth table ----------

function extraColumns(level) {
  const id = level.id;
  if (level.segDisplay) {
    return [{ header: "Digit", value: (t) => parseInt(t.in.join(""), 2) }];
  }
  const sumAB = (t) => t.in[0] * 2 + t.in[1];
  const sumABC = (t) => t.in[0] * 4 + t.in[1] * 2 + t.in[2];
  const dec6 = (t) => ({ a: t.in[0] * 4 + t.in[1] * 2 + t.in[2], b: t.in[3] * 4 + t.in[4] * 2 + t.in[5] });
  if (id === "add3s") {
    return [
      { header: "A", value: (t) => dec6(t).a },
      { header: "B", value: (t) => dec6(t).b },
    ];
  }
  if (id === "mux41") {
    return [{ header: "Selected", value: (t) => ["A", "B", "C", "D"][(t.in[4] << 1) | t.in[5]] }];
  }
  if (id === "enc42") {
    return [{ header: "Pressed", value: (t) => ["I3", "I2", "I1", "I0"][t.in.findIndex((v) => v === 1)] ?? "none" }];
  }
  if (id === "prienc") {
    return [{ header: "Highest", value: (t) => ["I3", "I2", "I1", "I0"][t.in.findIndex((v) => v === 1)] ?? "none" }];
  }
  if (id === "gray2" || id === "gray3") {
    const n = id === "gray2" ? 2 : 3;
    const bin = (t) => t.in.reduce((s, v) => s * 2 + v, 0);
    const gray = (t) => t.out.reduce((s, v) => s * 2 + v, 0);
    return [
      { header: "Binary", value: bin },
      { header: "Gray", value: gray },
    ];
  }
  if (id === "onehot3" || id === "zero4" || id === "allone4") {
    return [{ header: "Ones", value: (t) => t.in.reduce((s, v) => s + v, 0) }];
  }
  if (id === "comp1") {
    return [{ header: "Compare", value: (t) => (t.in[0] > t.in[1] ? "A>B" : t.in[0] === t.in[1] ? "A=B" : "A<B") }];
  }
  if (["halfadder", "fulladder", "add2", "ha-nand", "ha-nor", "ha-noxor", "dbg-carry"].includes(id)) {
    return [{ header: "Sum", value: (t) => t.in.reduce((s, v) => s + v, 0) }];
  }
  if (id === "halfsub") {
    return [{ header: "Value", value: (t) => t.in[0] - t.in[1] }];
  }
  if (id === "fullsub") {
    return [{ header: "Value", value: (t) => t.in[0] - t.in[1] - t.in[2] }];
  }
  if (id === "addsub2") {
    return [{ header: "Value", value: (t) => (t.in[0] * 2 + t.in[1]) - (t.in[2] * 2 + t.in[3]) }];
  }
  if (id === "mul2") {
    return [{ header: "Product", value: (t) => sumAB(t) * (t.in[2] * 2 + t.in[3]) }];
  }
  if (id === "gt2" || id === "lt2") {
    return [{ header: "A / B", value: (t) => `${sumAB(t)} / ${t.in[2] * 2 + t.in[3]}` }];
  }
  if (id === "eq3") {
    return [{ header: "A / B", value: (t) => `${sumABC(t)} / ${t.in[3] * 4 + t.in[4] * 2 + t.in[5]}` }];
  }
  if (["dec24", "dec24en", "dbg-dec"].includes(id)) {
    return [{ header: "Code", value: (t) => t.in[0] * 2 + t.in[1] }];
  }
  if (["mux", "mux-nand", "mux-nor", "dbg-muxsel"].includes(id)) {
    return [{ header: "Selected", value: (t) => (t.in[2] ? "B" : "A") }];
  }
  if (["demux12", "demux-nand", "demux-nor"].includes(id)) {
    return [{ header: "Selected", value: (t) => (t.in[1] ? "Y1" : "Y0") }];
  }
  if (id === "crossbar") {
    return [{ header: "Mode", value: (t) => (t.in[2] ? "cross" : "straight") }];
  }
  if (id === "dbg-maj") {
    return [{ header: "Ones", value: (t) => t.in.reduce((s, v) => s + v, 0) }];
  }
  return [];
}

function truthTable(level) {
  const extras = extraColumns(level);
  const head = [
    ...(level.segDisplay ? [] : []),
    ...level.inputs,
    ...extras.map((e) => e.header),
    ...level.outputs,
  ];
  const lines = [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`];
  for (const t of level.tests) {
    const cells = [
      ...t.in,
      ...extras.map((e) => e.value(t)),
      ...t.out,
    ];
    lines.push(`| ${cells.join(" | ")} |`);
  }
  const n = level.inputs.length;
  const exhaustive = level.tests.length === 2 ** n;
  const note = exhaustive
    ? `Exhaustive: all ${level.tests.length} input combinations.`
    : `Sampled/custom: ${level.tests.length} test vectors (not a full ${2 ** n}-row table).`;
  const body = lines.join("\n");
  if (level.tests.length > 16) {
    return `${note}\n\n<details>\n<summary>Show all ${level.tests.length} rows</summary>\n\n${body}\n\n</details>`;
  }
  return `${note}\n\n${body}`;
}

// ---------- curated content ----------

const CURATED = {
  not: {
    teaches: "The NOT gate is the simplest combinational part: it takes one bit and flips it. It establishes the direction of every later circuit — outputs leave a gate on the right, inputs enter on the left.",
    mistakes: [
      "Wiring the INPUT terminal straight to Y instead of through the NOT.",
      "Leaving Y unconnected (an unconnected output reads as 0).",
    ],
    notes: [
      "Use this level to teach the pin direction and the live truth-table highlight.",
      "The first three levels deliberately unlock one at a time.",
    ],
    hint: "A NOT gate has one input on its left and one output on its right. Wire A → NOT → Y, then click A to watch Y flip.",
  },
  and: {
    teaches: "AND is true only when every input is true. The truth table has exactly one 1 row (A=1, B=1), which is the mental model for every 'both conditions' rule later.",
    mistakes: [
      "Using OR because both gates look similar in the palette.",
      "Wiring only one input and expecting the unconnected pin to count as 1 (it reads 0).",
    ],
    notes: [
      "Point out the single 1 row; contrast it with OR on the next level.",
      "Mention that unconnected inputs read as 0, so a half-wired AND is always 0.",
    ],
    hint: "AND means 'both'. Wire A and B into the two left pins and the output to Y; only the 11 row should light up.",
  },
  or: {
    teaches: "OR is inclusive: it is true when at least one input is true, including when both are true. That last row is the difference between OR and XOR.",
    mistakes: [
      "Expecting the 11 row to be 0 (that is XOR, not OR).",
      "Using AND for 'either one'.",
    ],
    notes: [
      "Contrast the three 1 rows with AND's single row.",
      "The next level introduces XOR, where 11 becomes 0.",
    ],
    hint: "OR means 'at least one'. Three rows should be 1: 01, 10, and 11.",
  },
  xor1: {
    teaches: "XOR means 'exclusive OR': the output is 1 when the inputs differ and 0 when they match. The 11 row is 0, which is what separates it from OR.",
    mistakes: [
      "Treating XOR as OR and expecting 11 → 1.",
      "Thinking XOR means 'one and only one input is connected' rather than 'the two bits differ'.",
    ],
    notes: [
      "The two-switch hallway-light analogy works well here.",
      "This is the last single-gate warmup before building XOR from scratch.",
    ],
    hint: "XOR is 1 only when A and B are different: 01 or 10. The 00 and 11 rows are 0.",
  },
  xor: {
    teaches: "XOR from AND/OR/NOT is the canonical sum-of-products build: (A ∧ ¬B) ∨ (¬A ∧ B). It teaches minterms, shared inverters, and the difference between a correct circuit and a minimal one.",
    mistakes: [
      "Inverting only one input, which produces A ∧ ¬B rather than XOR.",
      "Building the two minterms but forgetting to OR them together.",
      "Wiring the same polarity into both ANDs, which collapses to A ∧ B or 0.",
    ],
    notes: [
      "Par is 5, but a 4-gate identity exists: (A ∨ B) ∧ ¬(A ∧ B). Mention it as a bonus, not a requirement.",
      "Fan-out is free: invert A and B once and reuse both signals.",
    ],
    hint: "XOR is 1 in exactly two rows: A=1,B=0 and A=0,B=1. Build one AND for each row, then OR them.",
  },
  nand1: {
    teaches: "NAND is AND followed by NOT: it is 0 only when both inputs are 1. The output bubble is the visual cue.",
    mistakes: [
      "Reading NAND as OR because the output is 1 in three rows.",
      "Forgetting the inversion and building a plain AND.",
    ],
    notes: [
      "NAND is universal; the rest of this chapter rebuilds NOT, AND, OR, and XOR from it.",
      "The truth table is the inverse of AND, not a different shape.",
    ],
    hint: "NAND is 'not both': 0 only on the 11 row, 1 everywhere else.",
  },
  "nand-build": {
    teaches: "NAND is literally AND followed by NOT. This level makes the definition explicit before the universal-gate drills ask you to use NAND as a building block.",
    mistakes: [
      "Trying to place a NAND gate (the budget only allows AND + NOT).",
      "Stopping after the AND and forgetting the inversion.",
    ],
    notes: [
      "This is the bridge between 'meet NAND' and 'build everything from NAND'.",
      "After this, every NOT can be replaced by a tied NAND.",
    ],
    hint: "Build NAND the long way: one AND gate, then one NOT gate on its output.",
  },
  "not-nand": {
    teaches: "Tying both NAND inputs to the same signal turns NAND into NOT, because A ⊼ A = ¬(A ∧ A) = ¬A. This tied-input idiom is the foundation of every NAND build.",
    mistakes: [
      "Leaving the second input unconnected; it reads 0, so the gate computes ¬(A ∧ 0) = 1 instead of ¬A.",
      "Using a NOT gate that is not in the budget.",
    ],
    notes: [
      "Demonstrate the tied-input trick on the bench; it is reused constantly.",
      "The same trick works for NOR: A ⊽ A = ¬A.",
    ],
    hint: "Feed A into both NAND pins. Two A inputs make the gate compute ¬(A ∧ A) = ¬A.",
  },
  "and-nand": {
    teaches: "A NAND followed by a tied-NAND inverter cancels the bubble: (A ⊼ B) ⊼ (A ⊼ B) = A ∧ B. It teaches double inversion and gate reuse.",
    mistakes: [
      "Stopping after the first NAND, which gives ¬(A ∧ B).",
      "Using a NOT gate outside the budget.",
    ],
    notes: [
      "Double inversion is a recurring simplification; point it out now.",
      "The second NAND must have both inputs tied to the first NAND's output.",
    ],
    hint: "First NAND gives ¬(A ∧ B). Feed that result into both pins of a second NAND to flip it back to A ∧ B.",
  },
  "or-nand": {
    teaches: "De Morgan's Law turns OR into NAND: A ∨ B = ¬(¬A ∧ ¬B) = (¬A) ⊼ (¬B). Build each input's NOT with a tied NAND, then NAND the two inverted signals.",
    mistakes: [
      "Inverting only one input; that gives ¬A ∨ B or A ∨ ¬B, not OR.",
      "Using AND at the end instead of NAND.",
      "Forgetting that the final gate's bubble supplies the outer NOT.",
    ],
    notes: [
      "The De Morgan hint banner appears automatically on this level.",
      "This is the first level where the hint is a reusable concept, not just a wiring nudge.",
    ],
    hint: "Use De Morgan: A ∨ B = ¬(¬A ∧ ¬B). Make ¬A and ¬B with tied NANDs, then NAND those two results.",
  },
  nand: {
    teaches: "XOR from four NANDs is the classic universal-gate capstone. The shared D = A ⊼ B gate avoids separate inverters and makes the whole build fit in four gates.",
    mistakes: [
      "Substituting each AND/OR/NOT from the 5-gate XOR naively; that costs 9+ NANDs.",
      "Tying the wrong inputs on the two middle NANDs.",
      "Building D but then using B instead of D in the E/F stages.",
    ],
    notes: [
      "The key insight is D = A ⊼ B is 0 only when both inputs are 1, so it can stand in for both ¬A and ¬B in the right context.",
      "Walk the signal names: D, E = A ⊼ D, F = B ⊼ D, Y = E ⊼ F.",
    ],
    hint: "Start with D = A ⊼ B. Then E = A ⊼ D, F = B ⊼ D, and Y = E ⊼ F. That is the four-NAND XOR.",
  },
  nor1: {
    teaches: "NOR is OR followed by NOT: it is 1 only when both inputs are 0. Like NAND, it is universal.",
    mistakes: [
      "Confusing NOR with NAND (their 1 rows are opposites).",
      "Forgetting the output inversion.",
    ],
    notes: [
      "The NOR chapter mirrors the NAND chapter; use the same teaching rhythm.",
      "The 00 row is the only 1 row.",
    ],
    hint: "NOR is 'not either': 1 only when A=0 and B=0.",
  },
  "not-nor": {
    teaches: "Tying both NOR inputs to A gives ¬(A ∨ A) = ¬A. The tied-input idiom works for both universal gates.",
    mistakes: [
      "Leaving the second input unconnected (it reads 0, giving ¬A ∨ 0 = ¬A by accident, but the wiring is fragile and not the intended lesson).",
      "Using a NOT gate outside the budget.",
    ],
    notes: [
      "Point out the symmetry with NOT from NAND.",
      "Tied inputs are a deliberate idiom, not a wiring mistake.",
    ],
    hint: "Feed A into both NOR pins: A ⊽ A = ¬(A ∨ A) = ¬A.",
  },
  "or-nor": {
    teaches: "NOR followed by a tied-NOR inverter cancels the bubble: (A ⊽ B) ⊽ (A ⊽ B) = A ∨ B.",
    mistakes: [
      "Stopping after the first NOR, which gives ¬(A ∨ B).",
      "Using a NOT gate outside the budget.",
    ],
    notes: [
      "Mirror of AND from NAND: double inversion cancels.",
      "The second NOR must have both inputs tied to the first NOR's output.",
    ],
    hint: "First NOR gives ¬(A ∨ B). Invert it with a second NOR whose inputs are tied together.",
  },
  "and-nor": {
    teaches: "De Morgan's second form: A ∧ B = ¬(¬A ∨ ¬B) = (¬A) ⊽ (¬B). Invert each input with a tied NOR, then NOR the results.",
    mistakes: [
      "Inverting only one input.",
      "Using OR at the end instead of NOR.",
      "Forgetting the final bubble supplies the outer NOT.",
    ],
    notes: [
      "The De Morgan hint banner appears here too.",
      "This is the direct mirror of OR from NAND.",
    ],
    hint: "Use De Morgan: A ∧ B = ¬(¬A ∨ ¬B). Make ¬A and ¬B with tied NORs, then NOR those results.",
  },
  nor: {
    teaches: "XOR from six NORs mirrors the NAND build: build the two minterms with NOR, combine them with OR-from-NOR, then invert. A 5-NOR trick also exists.",
    mistakes: [
      "Using NAND-style wiring; NOR needs its own conversions.",
      "Forgetting the final inversion after combining the minterms.",
      "Missing the shared-inverter opportunity in the 5-NOR bonus.",
    ],
    notes: [
      "Par is 6, but the 5-NOR mirror of the 4-NAND trick beats par. Mention it as a bonus.",
      "The two minterms are T1 = (¬A) ⊽ B and T2 = A ⊽ (¬B).",
    ],
    hint: "Build T1 = A ∧ ¬B and T2 = ¬A ∧ B with NORs, OR them with NOR+inverter. A 5-NOR trick also exists.",
  },
  xnor1: {
    teaches: "XNOR is the equality gate: 1 when the inputs match (00 or 11), 0 when they differ. It is the inverse of XOR.",
    mistakes: [
      "Confusing XNOR with XOR.",
      "Expecting 01 or 10 to be 1.",
    ],
    notes: [
      "Use the 'are they equal?' framing.",
      "The next level builds XNOR from AND/OR/NOT.",
    ],
    hint: "XNOR is 1 when A and B match: 00 or 11.",
  },
  xnor: {
    teaches: "XNOR from AND/OR/NOT is the equality sum-of-products: (A ∧ B) ∨ (¬A ∧ ¬B). It is the dual of the XOR build.",
    mistakes: [
      "Building XOR instead of XNOR.",
      "Including only the 11 row and forgetting the 00 row.",
      "Using XOR directly when the budget does not allow it.",
    ],
    notes: [
      "Par is 5; if XOR were allowed, XOR + NOT would be 2 gates, but the budget is the lesson.",
      "Contrast the two 1 rows with XOR's two 1 rows.",
    ],
    hint: "XNOR is 1 when both are 1 OR both are 0: (A ∧ B) ∨ (¬A ∧ ¬B).",
  },
  halfadder: {
    teaches: "A half adder splits one-bit addition into sum and carry: S = A ⊕ B, C = A ∧ B. It introduces multi-output challenges.",
    mistakes: [
      "Swapping S and C outputs.",
      "Using OR for the sum (that would make 11 → 1 instead of 0).",
      "Forgetting to wire the second output.",
    ],
    notes: [
      "Walk the four rows: 0+0=00, 0+1=01, 1+0=01, 1+1=10.",
      "Fan-out is free: both gates read A and B directly.",
    ],
    hint: "Sum is XOR (1+1 writes 0 and carries), carry is AND (only 1+1 carries). Wire both outputs.",
  },
  fulladder: {
    teaches: "A full adder adds three bits. Reuse T = A ⊕ B for both the sum and the carry: S = T ⊕ Cin, Cout = (A ∧ B) ∨ (T ∧ Cin).",
    mistakes: [
      "Building Cout as the three-pair majority (A∧B)∨(A∧Cin)∨(B∧Cin); it works but costs more gates.",
      "Swapping S and Cout.",
      "Recomputing A ⊕ B instead of fanning out T.",
    ],
    notes: [
      "Par is 5: 2 XOR + 2 AND + 1 OR.",
      "The shared T signal is the key gate-count insight.",
      "Build from gates here; the FA chip unlocks for the next level (2-bit Adder).",
    ],
    hint: "Compute T = A ⊕ B once. S = T ⊕ Cin; Cout = (A ∧ B) ∨ (T ∧ Cin). Reuse T.",
  },
  add2: {
    teaches: "A 2-bit ripple-carry adder composes the blocks you earned: half adder on the LSB (no carry-in), full adder on the MSB with that carry. Outputs are a 2-bit sum plus cout.",
    mistakes: [
      "Putting the full adder on the low bits (bit 0 has no carry-in).",
      "Forgetting to chain HA.C into FA.Cin.",
      "Swapping s1 and s0 significance.",
    ],
    notes: [
      "Par is 2 chips: HA×1 + FA×1.",
      "Same pattern scales to wider adders (HA then a chain of FAs).",
    ],
    hint: "HA on a0,b0 → s0 and c1; FA on a1,b1,c1 → s1 and cout.",
  },
  mux: {
    teaches: "A 2:1 multiplexer selects one of two data inputs using a select bit: Y = (¬S ∧ A) ∨ (S ∧ B). It teaches select polarity and branch masking.",
    mistakes: [
      "Swapping A and B relative to S.",
      "Inverting S for both branches instead of only one.",
      "Using OR without masking the unselected branch.",
    ],
    notes: [
      "Trace S=0 and S=1 separately; each branch should be silent when not selected.",
      "The NOT gate is shared by the A branch only; the B branch uses S directly.",
    ],
    hint: "When S=0 pass A, when S=1 pass B: Y = (¬S ∧ A) ∨ (S ∧ B).",
  },
  majority: {
    teaches: "Majority is true when at least two of three inputs are 1. The pairwise form (A∧B)∨(A∧C)∨(B∧C) is the direct translation; the factored form saves a gate.",
    mistakes: [
      "Confusing majority with parity: 011 is majority 0 but odd parity 1.",
      "Missing one of the three pairs.",
      "Using XOR to combine the pairs.",
    ],
    notes: [
      "Par is 5 for the pairwise form, but (A∧B)∨(C∧(A∨B)) is 4 gates. Mention the bonus.",
      "Majority is a building block for full adders and voting circuits.",
    ],
    hint: "At least two 1s means at least one pair is 11: (A∧B) ∨ (A∧C) ∨ (B∧C).",
  },
  compare: {
    teaches: "2-bit equality compares each bit pair with XOR, inverts both differences, and ANDs the results: EQ = ¬(a1⊕b1) ∧ ¬(a0⊕b0).",
    mistakes: [
      "Comparing only one bit pair.",
      "Swapping the bit order (a1 with b0).",
      "Using XOR directly as equality (XOR is difference, not equality).",
    ],
    notes: [
      "Par is 5 for the XOR + NOT + AND form.",
      "A 4-gate De Morgan form exists: EQ = ¬((a1⊕b1) ∨ (a0⊕b0)). Mention it as a bonus.",
    ],
    hint: "Equality means both bit pairs match: ¬(a1⊕b1) ∧ ¬(a0⊕b0).",
  },
};

const CHAPTER_NOTES = {
  "1 · First Gates": {
    teaches: "The first chapter introduces one gate at a time. The goal is not gate-count optimization yet; it is learning what each gate does, how pins are oriented, and how the live truth table responds.",
    mistakes: [
      "Overbuilding: these levels are solved by a single gate.",
      "Wiring the output pin into another output instead of into a gate input.",
    ],
    notes: [
      "Keep hints concrete and visual; name the exact pins.",
      "The quick-start strip is shown on these early levels.",
    ],
  },
  "2 · Universal NAND": {
    teaches: "NAND is universal: NOT, AND, OR, and XOR can all be built from it. This chapter teaches the tied-input NOT idiom, double inversion, De Morgan's Law, and the four-NAND XOR.",
    mistakes: [
      "Leaving a tied input unconnected; unconnected inputs read 0.",
      "Forgetting that a NAND output is already inverted.",
      "Using gates outside the budget instead of the NAND equivalents.",
    ],
    notes: [
      "Reinforce the pattern toolbox: NOT = NAND(x,x), AND = NAND+NOT, OR = NAND with inverted inputs.",
      "The De Morgan hint banner is available on the OR and XOR capstones.",
    ],
  },
  "3 · Universal NOR": {
    teaches: "NOR is the dual universal gate. The same patterns appear with AND/OR roles swapped: tied-NOR NOT, double inversion, De Morgan's second form, and a six-NOR XOR (with a five-NOR bonus).",
    mistakes: [
      "Reusing NAND wiring instead of the NOR equivalents.",
      "Forgetting the final inversion when combining minterms.",
      "Mixing up which De Morgan form applies to AND versus OR.",
    ],
    notes: [
      "Mirror the NAND chapter's rhythm so learners see the symmetry.",
      "Point out the 5-NOR bonus as an optional optimization.",
    ],
  },
  "4 · Building Blocks": {
    teaches: "These are the standard combinational blocks: XNOR, half adder, full adder, 2-bit ripple adder, multiplexer, majority, and equality. They reappear in arithmetic and routing challenges.",
    mistakes: [
      "Swapping multi-output pins (sum/carry, GT/EQ/LT).",
      "Recomputing a shared intermediate instead of fanning it out.",
      "Confusing inclusive OR with XOR in the sum path.",
    ],
    notes: [
      "Emphasize fan-out: one gate output can feed many inputs for free.",
      "Several levels have under-par factored forms; mention them after the straightforward solution.",
    ],
  },
  Fluency: {
    teaches: "Gate-count fluency: chain or tree the gates to match a wide AND/OR, and learn the two 'forgotten' gates (IMPLY/NIMPLY).",
    mistakes: [
      "Building a linear chain where a balanced tree would be clearer (both can hit par; the tree reads better).",
      "Treating IMPLY as a biconditional; A→B is false only for A=1,B=0.",
    ],
    notes: [
      "These levels are about clean structure, not new concepts.",
      "Use them as quick wins between harder chapters.",
    ],
  },
  "NAND Workshop": {
    teaches: "Universal-gate workshop: rebuild adders, muxes, demuxes, and XNOR using only NAND. The pattern toolbox from the core chapter is the whole game.",
    mistakes: [
      "Forgetting that AND costs two NANDs (NAND + tied-NOT).",
      "Not cancelling back-to-back inverters, which inflates the gate count.",
      "Using a NOT gate that is not in the budget.",
    ],
    notes: [
      "Encourage learners to write the NAND equivalent of each sub-block before wiring.",
      "Fan-out is free; share inverters and intermediate terms.",
    ],
  },
  "NOR Workshop": {
    teaches: "Universal-gate workshop with NOR. The same blocks cost more gates because NOR's AND equivalent needs two input inverters plus an output inverter.",
    mistakes: [
      "Using NAND counts as a shortcut; NOR needs its own conversions.",
      "Forgetting the output inversion in AND-from-NOR.",
      "Missing shared inverters across multiple terms.",
    ],
    notes: [
      "Compare the NAND and NOR costs side by side; it makes the duality concrete.",
      "The 5-NOR XOR bonus is worth showing after the par solution.",
    ],
  },
  "De Morgan & Parity": {
    teaches: "De Morgan duality and XOR parity chains. Parity is associative, so a chain of XORs computes any width; De Morgan lets you swap AND/OR with inverted inputs and outputs.",
    mistakes: [
      "Inverting only one side of a De Morgan transformation.",
      "Confusing even and odd parity (XNOR versus XOR).",
      "Building parity as a sum-of-products instead of a chain.",
    ],
    notes: [
      "The De Morgan hint banner appears on the two 'De Morgan Way' levels.",
      "Parity chains are a good place to show that XOR is associative.",
    ],
  },
  "Everyday Logic": {
    teaches: "Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.",
    mistakes: [
      "Reading 'or' as exclusive XOR.",
      "Dropping a clause when the sentence has three conditions.",
      "Mixing up the polarity of a 'not' clause.",
    ],
    notes: [
      "Ask learners to underline the logic words in the briefing before wiring.",
      "These levels are intentionally solvable with a handful of gates; do not overcomplicate them.",
    ],
  },
  Routing: {
    teaches: "Routing challenges: use select lines to steer data (MUX/DEMUX), decode binary codes into one-hot outputs, and exploit one-hot inputs to simplify encoders.",
    mistakes: [
      "Swapping the select polarity (0 selects the second input instead of the first).",
      "Assuming a priority encoder is the same as a plain encoder.",
      "Forgetting the enable input on the enabled decoder.",
    ],
    notes: [
      "Trace one select value at a time through the circuit.",
      "For one-hot encoders, plain ORs are enough; priority encoders need the higher-index terms to mask lower ones.",
    ],
  },
  Arithmetic: {
    teaches: "Arithmetic blocks: comparators, adders, subtractors, incrementers, and multipliers. Most are built by reusing half/full adders and carry chains.",
    mistakes: [
      "Swapping sum and carry (or difference and borrow).",
      "Forgetting the carry/borrow into the next bit.",
      "Recomputing A ⊕ B instead of sharing the intermediate.",
    ],
    notes: [
      "Draw the bit slices before wiring; label the carry between slices.",
      "Reuse the half-adder/full-adder patterns from the core chapter.",
    ],
  },
  "Codes & Detectors": {
    teaches: "Codes and detectors: Gray code, parity, exactly-one, all-zero, and all-one detection. These are pattern-matching circuits built from XOR, XNOR, AND, and OR.",
    mistakes: [
      "Confusing parity (count of 1s) with one-hot (exactly one 1).",
      "Forgetting that all-zero is the NOR of all inputs.",
      "Using XOR for equality when XNOR is the match detector.",
    ],
    notes: [
      "These levels reward recognizing a known pattern rather than deriving from scratch.",
      "Gray code outputs are direct XORs of adjacent binary bits.",
    ],
  },
  "Seven Segments": {
    teaches: "BCD-to-seven-segment decoding. Each segment is a Boolean function of the four BCD bits; the K-map cover shows the minimized sum-of-products, and inverters can be shared across segments.",
    mistakes: [
      "Treating inputs 10–15 as defined rows; the game tests only digits 0–9.",
      "Building each segment independently without sharing inverters.",
      "Mixing up the segment letters and the display layout.",
    ],
    notes: [
      "The level provides a K-map cover; use it as the starting point.",
      "Share ¬x, ¬y, ¬z across terms wherever possible.",
    ],
  },
  "Debug Ward": {
    teaches: "Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.",
    mistakes: [
      "Rebuilding the whole circuit instead of making the smallest fix.",
      "Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.",
      "Forgetting to re-check after moving a wire.",
    ],
    notes: [
      "These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.",
      "The doc includes the start expression and the target expression for each bug.",
    ],
  },
};

function chapterNotes(level) {
  return CHAPTER_NOTES[level.chapter] ?? {
    teaches: "Translate the target expression into the allowed gates and verify every truth-table row.",
    mistakes: ["Leaving an output unconnected.", "Using a gate that is not in the budget."],
    notes: ["Check the truth table row by row before pressing Check solution."],
  };
}

// ---------- document generation ----------

function statusFor(level, index) {
  if (index < 23) return "✅ reviewed (core campaign)";
  return "🌱 seeded — data extracted; editorial pass pending";
}

function sourceFor(level, index) {
  return index < 23 ? "`src/levels.js`" : "`src/pack2.js`";
}

function docFileName(index, level) {
  return `${String(index + 1).padStart(3, "0")}-${level.id}.md`;
}

function relatedLine(index) {
  const prev = index > 0 ? LEVELS[index - 1] : null;
  const next = index < LEVELS.length - 1 ? LEVELS[index + 1] : null;
  const bits = [];
  if (prev) bits.push(`← [${String(index).padStart(3, "0")} · ${prev.name}](${docFileName(index - 1, prev)})`);
  if (next) bits.push(`[${String(index + 2).padStart(3, "0")} · ${next.name}](${docFileName(index + 1, next)}) →`);
  return bits.join(" · ") || "—";
}

function buildDoc(level, index) {
  const num = index + 1;
  const par = buildParSolution(level);
  const parNet = netlist(par.circuit, par.inputIds, par.outputIds, level);
  const target = targetExpressions(level);
  const curated = CURATED[level.id] ?? {};
  const chNotes = chapterNotes(level);
  const breakdown = fmtBreakdown(parNet.breakdown);
  const parCount = Object.values(parNet.breakdown).reduce((s, n) => s + n, 0);
  const testCount = level.tests.length;
  const exhaustive = testCount === 2 ** level.inputs.length;
  const star2 = level.par + 2;

  const lines = [];
  lines.push(`# ${String(num).padStart(3, "0")} · ${level.name}`);
  lines.push("");
  lines.push(`> **${level.chapter}** · *${level.tag}* · **Par ${level.par}** · **${fmtBudget(level.allowed)}**`);
  lines.push("");
  lines.push("| | |");
  lines.push("|---|---|");
  lines.push(`| **Level** | ${num} of ${LEVELS.length} |`);
  lines.push(`| **ID** | \`${level.id}\` |`);
  lines.push(`| **Chapter** | ${level.chapter} |`);
  lines.push(`| **Tag** | ${level.tag} |`);
  lines.push(`| **Inputs** | ${level.inputs.map((x) => `\`${x}\``).join(", ")} |`);
  lines.push(`| **Outputs** | ${level.outputs.map((x) => `\`${x}\``).join(", ")} |`);
  lines.push(`| **Tests** | ${testCount} (${exhaustive ? "exhaustive" : "sampled/custom"}) |`);
  lines.push(`| **Par** | ${level.par} ${level.par === 1 ? "gate" : "gates"} |`);
  lines.push(`| **Budget** | ${fmtBudget(level.allowed)} |`);
  lines.push(`| **Stars** | ★★★ ≤ ${level.par} · ★★ ≤ ${star2} · ★ otherwise |`);
  lines.push(`| **Source** | ${sourceFor(level, index)} |`);
  lines.push(`| **Doc status** | ${statusFor(level, index)} |`);
  lines.push("");
  lines.push("## The challenge");
  lines.push("");
  lines.push(level.briefing);
  lines.push("");
  lines.push("## Truth table");
  lines.push("");
  lines.push(truthTable(level));
  lines.push("");
  lines.push("## What it teaches");
  lines.push("");
  lines.push(curated.teaches ?? chNotes.teaches);
  lines.push("");

  if (curated.teaches) {
    lines.push("## Chapter context");
    lines.push("");
    lines.push(`**${level.chapter}.** ${chNotes.teaches}`);
    if (chNotes.notes.length > 0) {
      lines.push("");
      for (const n of chNotes.notes) lines.push(`- ${n}`);
    }
    lines.push("");
  }

  if (level.hint) {
    lines.push("## Concept hint");
    lines.push("");
    lines.push(`**${level.hint.title}**`);
    lines.push("");
    lines.push(level.hint.body);
    lines.push("");
    for (const f of level.hint.formulas ?? []) {
      lines.push("```");
      lines.push(f);
      lines.push("```");
    }
    lines.push("");
  }

  lines.push("## Hint ladder");
  lines.push("");
  if (Array.isArray(level.steps) && level.steps.length > 0) {
    level.steps.forEach((s, i) => {
      lines.push(`### ${i + 1}. ${s.title}`);
      lines.push("");
      lines.push(s.body);
      if (s.formula) {
        lines.push("");
        lines.push("```");
        lines.push(s.formula);
        lines.push("```");
      }
      lines.push("");
    });
  } else if (level.prefill) {
    const pre = prefillCircuit(level);
    const fail = firstFailingRow(level, pre);
    lines.push("### 1. Reproduce the fault");
    lines.push("");
    if (fail) {
      lines.push(`Set the inputs to the failing row (${fail.label}) and confirm the bench is wrong:`);
      lines.push("");
      lines.push(`- Inputs: ${fail.inputs}`);
      lines.push(`- Bench produces: ${fail.actual}`);
      lines.push(`- Target: ${fail.expected}`);
    } else {
      lines.push("Toggle the inputs and compare the live output against the truth table to find the failing row.");
    }
    lines.push("");
    lines.push("### 2. Compare the expressions");
    lines.push("");
    lines.push("Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.");
    lines.push("");
    lines.push("### 3. Make the smallest fix");
    lines.push("");
    lines.push(level.briefing);
    lines.push("");
  } else {
    lines.push("### 1. Read the target");
    lines.push("");
    if (target) {
      lines.push("The target Boolean function is:");
      lines.push("");
      for (const t of target) lines.push(`- \`${t.name} = ${t.expr}\``);
    } else {
      lines.push(`The briefing states the target: *${level.briefing}*`);
    }
    lines.push("");
    lines.push("### 2. Plan the gate count");
    lines.push("");
    lines.push(`Par is **${plural(level.par, "gate")}**; the reference build uses **${breakdown}**. The budget is **${fmtBudget(level.allowed)}**.`);
    lines.push("");
    const firstLayer = parNet.rows.filter((r) => r.inputs.every((s) => level.inputs.includes(s) || s === "0"));
    if (firstLayer.length > 0) {
      lines.push("### 3. Build the first layer");
      lines.push("");
      lines.push("Start with the gates whose inputs are all terminals:");
      lines.push("");
      for (const r of firstLayer) {
        lines.push(`- \`${r.lab} = ${r.type}(${r.inputs.join(", ")}) = ${r.expr}\``);
      }
      lines.push("");
    }
    lines.push(`### ${firstLayer.length > 0 ? 4 : 3}. Assemble and check`);
    lines.push("");
    lines.push("Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.");
    lines.push("");
  }

  if (["2 · Universal NAND", "NAND Workshop"].includes(level.chapter)) {
    lines.push("### Pattern toolbox (NAND)");
    lines.push("");
    lines.push("- `NOT(x) = x ⊼ x`");
    lines.push("- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)");
    lines.push("- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)");
    lines.push("- `XOR(x,y)` = the four-NAND build from the core chapter");
    lines.push("");
  }
  if (["3 · Universal NOR", "NOR Workshop"].includes(level.chapter)) {
    lines.push("### Pattern toolbox (NOR)");
    lines.push("");
    lines.push("- `NOT(x) = x ⊽ x`");
    lines.push("- `OR(x,y) = (x ⊽ y) ⊽ (x ⊽ y)` (NOR + tied-NOT)");
    lines.push("- `AND(x,y) = (x ⊽ x) ⊽ (y ⊽ y)` (invert inputs, then NOR)");
    lines.push("- `XOR(x,y)` = the six-NOR build from the core chapter (five-NOR bonus exists)");
    lines.push("");
  }
  if (level.chapter === "Everyday Logic") {
    lines.push("### Translate the story");
    lines.push("");
    lines.push("- 'and' / 'both' / 'needs' → **AND**");
    lines.push("- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)");
    lines.push("- 'not' / 'unless' / 'without' → **NOT** on the negated clause");
    lines.push("");
  }

  if (level.prefill) {
    const pre = prefillCircuit(level);
    const preNet = netlist(pre.circuit, pre.inputIds, pre.outputIds, level, pre.labelMap);
    lines.push("## Bench at start (debug level)");
    lines.push("");
    lines.push("The level loads with these parts already placed:");
    lines.push("");
    lines.push("| Signal | Gate | Inputs | Computes |");
    lines.push("|---|---|---|---|");
    for (const r of preNet.rows) {
      lines.push(`| \`${r.lab}\` | ${r.type} | ${r.inputs.map((x) => `\`${x}\``).join(", ")} | \`${r.expr}\` |`);
    }
    lines.push("");
    lines.push("**Start outputs:**");
    lines.push("");
    for (const o of preNet.outputs) {
      lines.push(`- \`${o.name}\` ← ${o.from ? `\`${o.from}\`` : "—"} = \`${o.expr}\``);
    }
    lines.push("");
    lines.push("### What is wrong");
    lines.push("");
    lines.push(level.briefing);
    lines.push("");
    if (target) {
      lines.push("### Target expression");
      lines.push("");
      for (const t of target) lines.push(`- \`${t.name} = ${t.expr}\``);
      lines.push("");
    }
  }

  lines.push("## Reference solution (par)");
  lines.push("");
  lines.push(`**Gate budget:** ${fmtBudget(level.allowed)}. **Reference count:** ${plural(parCount, "gate")} (${breakdown}).`);
  lines.push("");
  if (target) {
    lines.push("**Boolean result:**");
    lines.push("");
    for (const t of target) lines.push(`- \`${t.name} = ${t.expr}\``);
    lines.push("");
  }
  lines.push("> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.");
  lines.push("");
  lines.push("| Signal | Gate | Inputs | Computes |");
  lines.push("|---|---|---|---|");
  for (const r of parNet.rows) {
    lines.push(`| \`${r.lab}\` | ${r.type} | ${r.inputs.map((x) => `\`${x}\``).join(", ")} | \`${r.expr}\` |`);
  }
  lines.push("");
  lines.push("**Output wiring:**");
  lines.push("");
  for (const o of parNet.outputs) {
    lines.push(`- \`${o.name}\` ← ${o.from ? `\`${o.from}\`` : "—"} = \`${o.expr}\``);
  }
  lines.push("");
  lines.push("### Why this is par");
  lines.push("");
  const star2Verb = star2 === 1 ? "earns" : "earn";
  lines.push(`The reference uses ${plural(parCount, "gate")} (${breakdown}), matching par ${level.par}. Any solution with at most ${plural(level.par, "gate")} earns ★★★; ${plural(star2, "gate")} still ${star2Verb} ★★.`);
  const bonus = (level.steps ?? []).filter((s) => /bonus|alternative|under par|beats par|beats par|4 gates|5 NOR/i.test(`${s.title} ${s.body} ${s.formula ?? ""}`));
  if (bonus.length > 0) {
    lines.push("");
    lines.push("**Under-par / alternative forms mentioned in the level notes:**");
    lines.push("");
    for (const b of bonus) {
      lines.push(`- **${b.title}.** ${b.body}${b.formula ? ` \`${b.formula}\`` : ""}`);
    }
  }
  lines.push("");
  lines.push("## Common mistakes");
  lines.push("");
  const mistakes = curated.mistakes ?? chNotes.mistakes;
  for (const m of [...new Set(mistakes)]) lines.push(`- ${m}`);
  lines.push("");
  lines.push("## In-game hint draft");
  lines.push("");
  const hint = curated.hint ?? (level.steps?.[0] ? `${level.steps[0].title}. ${level.steps[0].body}` : null) ?? level.briefing;
  lines.push(`> ${hint}`);
  lines.push("");
  lines.push("## Authoring notes");
  lines.push("");
  const notes = curated.notes ?? chNotes.notes;
  for (const n of [...new Set(notes)]) lines.push(`- ${n}`);
  if (level.hint) lines.push("- This level already has an expandable concept hint in the game; the banner appears automatically.");
  lines.push(`- Source of truth: ${sourceFor(level, index)} (level data) and \`src/solutions.js\` (par build).`);
  lines.push("");
  lines.push("## Related");
  lines.push("");
  lines.push(relatedLine(index));
  lines.push("");
  return lines.join("\n");
}

// ---------- index ----------

function buildIndex() {
  const lines = [];
  lines.push("# Puzzle documentation");
  lines.push("");
  lines.push("One document per challenge across all four benches — Gates, Clocked, CMOS Lab, and Op-Amp Lab — generated from the level data (and, for Gates, the par-solution builders). Truth tables, waveforms, and Gates par netlists therefore cannot drift from the game; curated mode builds are checked against the reference tests.");
  lines.push("");
  lines.push("**Why this exists:** the in-game briefing is intentionally short. These docs capture the full spec, the teaching goal, a progressive hint ladder, the par solution, common mistakes, and a draft in-game hint so hints can be authored and reviewed consistently.");
  lines.push("");
  lines.push("## How to use these docs");
  lines.push("");
  lines.push("1. **Authoring a hint:** read *What it teaches* and *Hint ladder*, then adapt the *In-game hint draft*. Keep the first hint conceptual; do not reveal the reference netlist.");
  lines.push("2. **Reviewing a level:** check the truth table, par netlist, and *Common mistakes*. If the level data changes, regenerate or update the doc.");
  lines.push("3. **Debugging a level:** Debug Ward docs include the pre-filled bench, the first failing truth-table row, and the target expression, making the intended fix explicit.");
  lines.push("");
  lines.push("## Regenerating");
  lines.push("");
  lines.push("The docs are generated from the shipped level data so truth tables and par netlists stay in sync:");
  lines.push("");
  lines.push("```bash");
  lines.push("node scripts/gen-puzzle-docs.mjs");
  lines.push("```");
  lines.push("");
  lines.push("This is an authoring script only; it is not part of the game bundle. Regenerate after changing a level, its budget, or its par solution.");
  lines.push("");
  lines.push("**Status legend:** ✅ reviewed (core campaign) · 🌱 seeded (data extracted; editorial pass pending).");
  lines.push("");
  lines.push("**Scope:** all 150 challenges — 114 Gates campaign, 12 Clocked, 16 CMOS Lab, and 8 Op-Amp Lab. Gates docs include a full par netlist; the other benches document the expected waveform, truth table, or transfer table plus the intended build in prose.");
  lines.push("");
  lines.push("## Document conventions");
  lines.push("");
  lines.push("- **Par** is the 3-star target (gates, flops, or parts depending on the bench). **Budget** is the palette limit for the level.");
  lines.push("- **Hint ladder** is progressive: concept → structure → build order. The full netlist or intended build is under *Reference solution / Reference circuit* and marked as a spoiler.");
  lines.push("- **Common mistakes** are the errors worth calling out in a hint or a review.");
  lines.push("- **In-game hint draft** is a short, player-facing sentence ready to adapt.");
  lines.push("");
  lines.push("## Chapters");
  lines.push("");
  const chapters = [];
  for (const l of LEVELS) if (!chapters.includes(l.chapter)) chapters.push(l.chapter);
  for (const [ci, ch] of chapters.entries()) {
    const rows = LEVELS.map((l, i) => ({ l, i })).filter(({ l }) => l.chapter === ch);
    const heading = /^\d+\s*·/.test(ch) ? ch : `${ci + 1} · ${ch}`;
    lines.push(`### ${heading} (${rows.length})`);
    lines.push("");
    lines.push("| # | Challenge | Tag | Par | Doc |");
    lines.push("|---|---|---|---|---|");
    for (const { l, i } of rows) {
      lines.push(`| ${i + 1} | ${l.name} | ${l.tag} | ${l.par} | [${docFileName(i, l)}](${docFileName(i, l)}) |`);
    }
    lines.push("");
  }
  lines.push("## All Gates challenges (flat)");
  lines.push("");
  lines.push("| # | ID | Challenge | Chapter | Par |");
  lines.push("|---|---|---|---|---|");
  for (const [i, l] of LEVELS.entries()) {
    lines.push(`| ${i + 1} | \`${l.id}\` | [${l.name}](${docFileName(i, l)}) | ${l.chapter} | ${l.par} |`);
  }
  lines.push("");
  lines.push("## Clocked (12)");
  lines.push("");
  lines.push("Discrete-tick sequential bench: flops, clocks, delays, counters, and traces. Each doc includes the expected waveform.");
  lines.push("");
  lines.push("| # | ID | Challenge | Tag | Par | Doc |");
  lines.push("|---|---|---|---|---|---|");
  for (const [i, l] of LEVELS_CLOCKED.entries()) {
    lines.push(`| ${i + 1} | \`${l.id}\` | ${l.name} | ${l.tag} | ${l.par} | [clocked/${l.id}.md](clocked/${l.id}.md) |`);
  }
  lines.push("");
  lines.push(`## CMOS Lab (${LEVELS_CMOS.length})`);
  lines.push("");
  lines.push("Switch-level bench: NMOS/PMOS, NPN, TUBE, diodes, resistors, and rails. Each doc includes the test vectors and the FLOAT/SHORT pitfalls.");
  lines.push("");
  lines.push("| # | ID | Challenge | Tag | Par | Doc |");
  lines.push("|---|---|---|---|---|---|");
  for (const [i, l] of LEVELS_CMOS.entries()) {
    lines.push(`| ${i + 1} | \`${l.id}\` | ${l.name} | ${l.tag} | ${l.par} | [cmos/${l.id}.md](cmos/${l.id}.md) |`);
  }
  lines.push("");
  lines.push("## Op-Amp Lab (8)");
  lines.push("");
  lines.push("Ideal DC op-amp bench: feedback, gain, references, and rail saturation. Each doc includes the transfer table and tolerance.");
  lines.push("");
  lines.push("| # | ID | Challenge | Tag | Par | Doc |");
  lines.push("|---|---|---|---|---|---|");
  for (const [i, l] of LEVELS_ANALOG.entries()) {
    lines.push(`| ${i + 1} | \`${l.id}\` | ${l.name} | ${l.tag} | ${l.par} | [analog/${l.id}.md](analog/${l.id}.md) |`);
  }
  lines.push("");
  return lines.join("\n");
}

// ================= mode docs (Clocked / CMOS / Op-Amp) =================

const MODE_CHAPTER_NOTES = {
  Clocked: {
    teaches: "The Clocked bench is a discrete-tick simulator. Flops freeze during the combinational settle and capture on rising clock edges; probes record one sample per tick. The skill is thinking in time: state, edges, and waveforms rather than a single truth table.",
    mistakes: [
      "Treating a flop like a wire and expecting the output to change in the same tick as the input.",
      "Clocking a ripple stage from CLK instead of the previous stage's Qb when a falling edge is required.",
      "Forgetting that a scalar input is held for every tick, while an array input is a per-tick program.",
      "Reading tick 0 as the first edge; tick 0 is the initial state before any rising edge.",
    ],
    notes: [
      "Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.",
      "Par counts flops and gates, not probes or clocks.",
    ],
  },
  "CMOS Lab": {
    teaches: "CMOS Lab is switch-level: transistors are voltage-controlled switches, resistors are weak links, and every node resolves to 1, 0, or X (floating). Strong drivers beat weak ones; a strong 1 fighting a strong 0 is a SHORT. The lesson is that every output needs a complete path to a rail.",
    mistakes: [
      "Leaving an output node floating (X) by omitting a pull-up, pull-down, or the other transistor of a CMOS pair.",
      "Wiring VDD straight to GND through an ON transistor (SHORT).",
      "Swapping NMOS and PMOS gate polarity: NMOS conducts on 1, PMOS on 0.",
      "Using a resistor as a series signal path instead of a weak pull-up/pull-down.",
    ],
    notes: [
      "Check the SHORT and FLOAT banners before assuming the logic is wrong.",
      "Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.",
    ],
  },
  "Op-Amp Lab": {
    teaches: "Op-Amp Lab solves a DC circuit with an ideal op-amp: with negative feedback, V+ ≈ V− and the output drives whatever the resistors demand until it hits a rail. The lesson is reading a schematic as a set of node equations, not as logic gates.",
    mistakes: [
      "Using positive feedback where negative feedback is required (or the reverse for a Schmitt trigger).",
      "Swapping the resistor ratio, which inverts or rescales the gain.",
      "Forgetting that the output saturates at the ±12 V rails, so the linear formula stops applying.",
      "Leaving the non-inverting input floating instead of grounding it or tying it to a reference.",
    ],
    notes: [
      "Verify with the transfer plot: slope is the gain, flat regions are rail saturation.",
      "Tolerance is per level; the expected values are ideal, not measurement noise.",
    ],
  },
};

const MODE_CURATED = {
  // ---- Clocked ----
  "k-blink": {
    teaches: "A clock is the time base: it starts low and toggles every tick, so the probe lane is a square wave. This level teaches the trace viewer before any logic.",
    hint: "Wire the CLK terminal straight to the Y probe, then press Run. Y should copy the clock: 0,1,0,1,…",
    build: "`CLK → Y` (one wire, no parts).",
    mistakes: ["Expecting Y to start at 1; the clock starts low.", "Pressing Check without running the scenario first."],
  },
  "k-delay": {
    teaches: "DELAY is a one-tick shift register. Two in series delay the input by exactly two ticks, which is the simplest way to see state in a waveform.",
    hint: "Chain two DELAY parts: D → DELAY → DELAY → Y. Program the pulse 1,0,0,0,… and watch Y at tick 2.",
    build: "`D → DELAY → DELAY → Y`.",
    mistakes: ["Using one DELAY and expecting a two-tick shift.", "Reading the pulse at tick 0 instead of tick 2."],
  },
  "k-dcap": {
    teaches: "A D flip-flop samples D on each rising edge and holds it until the next edge. Q therefore lags the input by one tick, then tracks it.",
    hint: "Wire D to the DFF's D pin, CLK to CLK, and Q to the Q probe. Hold D=1 and run.",
    build: "`D → DFF.D`, `CLK → DFF.CLK`, `DFF.Q → Q`.",
    mistakes: ["Wiring Qb instead of Q.", "Expecting Q=1 at tick 0 before the first rising edge."],
  },
  "k-div2": {
    teaches: "A T flip-flop with T tied high toggles on every rising edge, producing a clock at half the input frequency. This is the fundamental divider.",
    hint: "Tie T to HI, wire CLK to the TFF clock, and Q to the probe. The pattern is 0,1,1,0,0,1,1,0…",
    build: "`HI → TFF.T`, `CLK → TFF.CLK`, `TFF.Q → Q`.",
    mistakes: ["Leaving T unconnected (reads 0, so Q never toggles).", "Expecting the output to be high for the first two ticks."],
  },
  "k-div4": {
    teaches: "Ripple division: the second T flip-flop is clocked by the first stage's falling edge, so it divides again. Two stages give a quarter-rate output.",
    hint: "First TFF: T=HI, clock=CLK. Second TFF: T=HI, clock=Q0b. Probe Q0 and Q1.",
    build: "`HI → T0.T`, `CLK → T0.CLK`, `HI → T1.T`, `T0.Qb → T1.CLK`, probe `T0.Q` and `T1.Q`.",
    mistakes: ["Clocking both stages from CLK, which only divides by 2.", "Using Q0 instead of Q0b for the second clock."],
  },
  "k-count3": {
    teaches: "A synchronous binary counter shares one clock and enables each stage from the lower bits: T0=1, T1=Q0, T2=Q0∧Q1. It counts 000→111 and wraps.",
    hint: "Three TFFs share CLK. T0=HI, T1=Q0, T2=Q0∧Q1 (one AND). Probe Q2,Q1,Q0.",
    build: "`T0.T=HI`, `T1.T=Q0`, `T2.T=Q0∧Q1`, all `CLK`, probe `Q2,Q1,Q0`.",
    mistakes: ["Ripple-clocking the stages instead of sharing CLK.", "Feeding T2 from Q1 alone instead of Q0∧Q1."],
  },
  "k-shift": {
    teaches: "A shift register is a chain of D flip-flops sharing a clock. Each stage hands its bit to the next on every edge, so a serial pattern walks down the line.",
    hint: "Wire D → DFF0.D → DFF1.D → DFF2.D and share CLK. Program 0,1,0,1,… into D.",
    build: "`D → Q0.D`, `Q0.Q → Q1.D`, `Q1.Q → Q2.D`, shared `CLK`, probe `Q0,Q1,Q2`.",
    mistakes: ["Crossing the data wires between stages.", "Using Qb as the next stage's data input."],
  },
  "k-latch": {
    teaches: "A D latch is transparent while EN=1 and holds while EN=0. Unlike a flip-flop, it is level-sensitive, so the hold window is the whole point.",
    hint: "Wire D to DLATCH.D, EN to DLATCH.EN, and Y to the probe. Watch Y hold while EN drops.",
    build: "`D → DLATCH.D`, `EN → DLATCH.EN`, `DLATCH.Y → Y`.",
    mistakes: ["Using a DFF, which samples only on edges.", "Expecting the output to update while EN=0."],
  },
  "k-div3": {
    teaches: "Modulo division uses a reset term: count 00,01,10, and reset on 11. The AND of the two flop outputs drives the async reset, giving a self-starting ÷3.",
    hint: "Two TFFs: T0=HI, T1=Q0. AND Q1 and Q0, and feed that to both resets.",
    build: "`T0.T=HI`, `T1.T=Q0`, `AND(Q1,Q0) → reset`, shared `CLK`, probe `Q1,Q0`.",
    mistakes: ["Resetting on 10 instead of 11.", "Using an OR instead of an AND for the terminal count."],
  },
  "k-div5": {
    teaches: "A ÷5 is a 3-bit counter with a reset at 101. It teaches terminal-count decoding and the difference between a natural wrap and a forced reset.",
    hint: "Build the 3-bit counter (T2=Q0∧Q1), then AND Q2 and Q0 and feed that to reset.",
    build: "3× TFF: `T0=HI`, `T1=Q0`, `T2=Q0∧Q1`; `AND(Q2,Q0) → reset`; probe `Q2,Q1,Q0`.",
    mistakes: ["Resetting at 111 (÷8) instead of 101.", "Forgetting the T2 enable term, so the counter never reaches 101."],
  },
  "k-johnson": {
    teaches: "A Johnson counter is a twisted ring: the inverted last stage feeds the first. Three flops produce six states, so it divides by 6 and gives clean phase outputs.",
    hint: "D0=¬Q2, D1=Q0, D2=Q1, all sharing CLK. The NOT on Q2 is the twist.",
    build: "`NOT(Q2) → D0.D`, `Q0.Q → D1.D`, `Q1.Q → D2.D`, shared `CLK`, probe `Q2,Q1,Q0`.",
    mistakes: ["Wiring a straight ring (D0=Q2), which gives a different sequence.", "Forgetting the inverter on the feedback path."],
  },
  "k-pwm": {
    teaches: "PWM compares a running counter against a duty value. The output is high while count < duty, so the duty bits set the mark/space ratio.",
    hint: "Build the 2-bit counter, then compare its count with D1D0. OUT=1 while count < duty.",
    build: "2× TFF counter + compare logic (`NOT`, `AND`, `OR`, `XNOR`) driving `OUT`; duty inputs `D1,D0`.",
    mistakes: ["Comparing count > duty instead of count < duty.", "Ignoring the duty inputs and hard-wiring 50%."],
  },

  // ---- CMOS ----
  "c-power": {
    teaches: "Rails are the reference points: VDD is a strong 1 and GND a strong 0. A probe only reads a defined value when it is connected to one of them.",
    hint: "Wire VDD to P1 and GND to P2. P1 should read 1 and P2 should read 0.",
    build: "`VDD → P1`, `GND → P2`.",
    mistakes: ["Swapping the rails.", "Leaving a probe unconnected, which reads X (floating)."],
  },
  "c-nmos": {
    teaches: "An NMOS conducts when its gate is 1. With a pull-down resistor, the output is 1 only while the switch is closed; otherwise the resistor defines 0.",
    hint: "VDD → NMOS → Y, resistor Y → GND, A → gate. Y should equal A.",
    build: "`VDD → NMOS`, `NMOS → Y`, `RESISTOR(Y,GND)`, `A → NMOS.gate`.",
    mistakes: ["Omitting the pull-down, so Y floats when the switch opens.", "Wiring the gate to GND, so the switch never closes."],
  },
  "c-pmos": {
    teaches: "A PMOS is the dual: it conducts when its gate is 0. The same pull-down arrangement therefore gives Y=¬A.",
    hint: "VDD → PMOS → Y, resistor Y → GND, A → gate. Y should be 1 exactly when A=0.",
    build: "`VDD → PMOS`, `PMOS → Y`, `RESISTOR(Y,GND)`, `A → PMOS.gate`.",
    mistakes: ["Expecting the PMOS to conduct on A=1.", "Forgetting the pull-down resistor."],
  },
  "c-rtl": {
    teaches: "Resistor-transistor logic uses a pull-up resistor and an NMOS pull-down. When the NMOS is off, the resistor pulls Y high; when it is on, the NMOS wins and Y goes low.",
    hint: "Pull-up resistor VDD → Y, NMOS Y → GND, A → gate. Y=¬A.",
    build: "`RESISTOR(VDD,Y)`, `NMOS(Y,GND)`, `A → NMOS.gate`.",
    mistakes: ["Leaving the resistor's top end dangling (Y floats).", "Putting the resistor in series with the signal instead of pulling up."],
  },
  "c-inv": {
    teaches: "The CMOS inverter uses a PMOS pull-up and an NMOS pull-down with both gates driven by A. One transistor is always on, so the output is never floating.",
    hint: "PMOS from VDD to Y, NMOS from Y to GND, both gates to A.",
    build: "`PMOS(VDD,Y)`, `NMOS(Y,GND)`, both gates `A`.",
    mistakes: ["Swapping the PMOS and NMOS positions.", "Driving the two gates from different signals."],
  },
  "c-nand": {
    teaches: "CMOS NAND uses a parallel PMOS pull-up network and a series NMOS pull-down network. Either low input turns on a PMOS; only both high inputs turn on the NMOS path.",
    hint: "Two PMOS in parallel from VDD to Y; two NMOS in series from Y to GND. A and B drive one of each.",
    build: "Parallel PMOS(VDD,Y) gated by A,B; series NMOS(Y,GND) gated by A,B.",
    mistakes: ["Putting the PMOS in series and the NMOS in parallel (that is NOR).", "Forgetting that the NMOS path needs both devices on."],
  },
  "c-nor": {
    teaches: "CMOS NOR is the dual of NAND: series PMOS pull-up, parallel NMOS pull-down. Either high input pulls the output low; only both low inputs pull it high.",
    hint: "Two PMOS in series from VDD to Y; two NMOS in parallel from Y to GND.",
    build: "Series PMOS(VDD,Y) gated by A,B; parallel NMOS(Y,GND) gated by A,B.",
    mistakes: ["Reusing the NAND arrangement.", "Expecting Y=1 when either input is high."],
  },
  "c-and": {
    teaches: "AND is NAND followed by an inverter. The 4-transistor NAND gives ¬(A∧B); the 2-transistor inverter restores the polarity, for six transistors total.",
    hint: "Build the CMOS NAND first, then feed its output into a CMOS inverter.",
    build: "CMOS NAND (4T) → CMOS inverter (2T) → Y.",
    mistakes: ["Stopping at the NAND output (that is ¬(A∧B)).", "Trying to make AND with a single 4T network."],
  },
  "c-diode": {
    teaches: "Diode logic is the pre-transistor era: diodes form a wired-AND node, and a pull-up resistor defines the high level when no diode conducts.",
    hint: "Two diodes with cathodes on A and B and anodes joined at Y; pull Y up to VDD with a resistor.",
    build: "`DIODE(A,Y)`, `DIODE(B,Y)`, `RESISTOR(VDD,Y)`.",
    mistakes: ["Reversing the diodes, which gives OR-like behavior.", "Omitting the pull-up, so Y floats when both inputs are high."],
  },
  "c-dtl": {
    teaches: "DTL combines diode AND with an NPN inverter: the diode node drives the base, and the transistor pulls the output low when the AND node is high.",
    hint: "Diode AND (two diodes + pull-up) drives the NPN base; add a collector resistor to VDD and an emitter to GND.",
    build: "`DIODE(A,M)`, `DIODE(B,M)`, pull-up `RESISTOR(VDD,M)`; `M → NPN.base`, emitter `GND`, collector `Y` with `RESISTOR(VDD,Y)`.",
    mistakes: ["Forgetting the collector resistor, so the output cannot pull high.", "Wiring the emitter to VDD instead of GND."],
  },
  "c-tgate": {
    teaches: "A transmission gate passes a signal bidirectionally using an NMOS and a PMOS in parallel. The NMOS needs S and the PMOS needs ¬S, so an inverter is part of the build.",
    hint: "Put NMOS and PMOS in parallel between A and Y. Drive the NMOS gate with S and the PMOS gate with ¬S.",
    build: "Parallel `NMOS(A,Y)` and `PMOS(A,Y)`; `S → NMOS.gate`, `NOT(S) → PMOS.gate`.",
    mistakes: ["Driving both gates with S, so one transistor is always off.", "Forgetting the inverter for the PMOS gate."],
  },
  "c-sr": {
    teaches: "An SR latch is two cross-coupled NOR gates. Each output feeds back into the other gate, so the pair has two stable states and therefore memory.",
    hint: "Build two CMOS NORs: Q=¬(R∨Qb) and Qb=¬(S∨Q). Cross-couple Q and Qb.",
    build: "Two CMOS NORs; `NOR(R,Qb) → Q`, `NOR(S,Q) → Qb`.",
    mistakes: ["Building two independent inverters instead of cross-coupling.", "Asserting S and R together, which is the invalid state."],
  },
  "c-tube-meet": {
    teaches: "A vacuum tube is a hollow-state switch: heater, cathode, grid, and plate. Grid high conducts plate↔cathode — the same digital role as an NMOS/NPN. The intro panel shows internals and a cutoff/conduction chart before the player wires a pass switch.",
    hint: "Pass VDD through the TUBE to Y when grid A is 1; pull Y down to GND with a resistor so open-grid Y is 0.",
    build: "`TUBE` between VDD and Y with grid from A; `RESISTOR(Y,GND)`.",
    mistakes: ["Forgetting the pull-down (FLOAT when the grid is low).", "Expecting inversion — this level is a pass switch, not an inverter."],
  },
  "c-diode-or": {
    teaches: "Diode OR is the mirror of diode AND: anodes on the inputs, cathodes joined, and a pull-down defines the low when no diode conducts. It is the front half of Usagi Electric's 24V tube NOR.",
    hint: "Two diodes with anodes on A and B and cathodes joined at Y; pull Y down to GND with a resistor.",
    build: "`DIODE(A→Y)`, `DIODE(B→Y)`, `RESISTOR(Y,GND)`.",
    mistakes: ["Joining anodes instead of cathodes (that is diode AND).", "Omitting the pull-down, so Y floats when both inputs are low."],
  },
  "c-tube": {
    teaches: "A vacuum tube at switch level is the hollow-state twin of an NPN: grid high conducts plate to cathode. Usagi Electric runs 6AU6 pentodes at a safe +24V plate supply; this bench abstracts the −12V grid bias into a clean digital switch.",
    hint: "Pull Y up to VDD through a resistor, wire the tube cathode to GND and the grid to A.",
    build: "`RESISTOR(VDD,Y)`; `TUBE` plate at Y, cathode `GND`, grid from A.",
    mistakes: ["Forgetting the plate resistor (FLOAT when the tube is off).", "Wiring the cathode to VDD instead of GND."],
  },
  "c-tube-nor": {
    teaches: "Usagi Electric's universal gate is diode OR into a tube inverter — the NOR twin of DTL NAND. Silicon diodes plus a low-voltage pentode were historically honest for late-1950s machines.",
    hint: "Diode OR (two diodes + pull-down) drives the tube grid; add a plate resistor to VDD and a cathode to GND.",
    build: "`DIODE(A→M)`, `DIODE(B→M)`, pull-down `RESISTOR(M,GND)`; `M → TUBE.grid`, cathode `GND`, plate `Y` with `RESISTOR(VDD,Y)`.",
    mistakes: ["Building diode AND instead of diode OR.", "Forgetting the plate resistor, so the output cannot pull high."],
  },

  // ---- Op-Amp ----
  "o-follow": {
    teaches: "A voltage follower wires the output back to the inverting input. Negative feedback forces V−=V+, so Vout=Vin and the op-amp buffers the source.",
    hint: "Wire Out back to − and Vin to +. No resistors needed.",
    build: "`Out → −`, `Vin → +`.",
    mistakes: ["Wiring feedback to + (positive feedback, not a follower).", "Leaving the inverting input floating."],
  },
  "o-comp": {
    teaches: "A comparator runs open loop: the output slams to the positive or negative rail depending on which input is higher. A resistor divider sets the reference.",
    hint: "Vin → +, a 6 V divider (two 10k from +12 V to GND) → −, and no feedback.",
    build: "`Vin → +`, `RES(10k,+12,−)` and `RES(10k,−,GND)`, output open loop.",
    mistakes: ["Adding negative feedback, which turns it into a follower.", "Using a divider ratio other than 1:1 for a 6 V threshold."],
  },
  "o-noninv": {
    teaches: "The non-inverting amplifier sets gain with a feedback divider: G=1+Rf/R1. The input drives +, and the divider sets the fraction of the output fed back to −.",
    hint: "Vin → +; 1k from − to GND; 10k from Out to −. Gain = 1 + 10k/1k = 11.",
    build: "`Vin → +`, `RES(1k,−,GND)`, `RES(10k,Out,−)`.",
    mistakes: ["Using the inverting topology, which flips the sign.", "Swapping the 1k and 10k resistors."],
  },
  "o-inv": {
    teaches: "The inverting amplifier puts the input resistor at − and the feedback resistor from output to −. Gain is −Rf/Rin, and + is grounded.",
    hint: "1k from Vin to −, 10k from Out to −, + grounded. Gain = −10.",
    build: "`RES(1k,Vin,−)`, `RES(10k,Out,−)`, `+ → GND`.",
    mistakes: ["Grounding − instead of +.", "Swapping the input and feedback resistors, which changes the gain."],
  },
  "o-sum": {
    teaches: "A summing amplifier uses the op-amp's virtual ground: each input resistor injects a current proportional to its voltage, and the feedback resistor converts the sum back to a voltage.",
    hint: "Two 10k resistors from Va and Vb to −; 10k feedback from Out to −; + grounded. Out = −(Va+Vb).",
    build: "`RES(10k,Va,−)`, `RES(10k,Vb,−)`, `RES(10k,Out,−)`, `+ → GND`.",
    mistakes: ["Using unequal input resistors, which weights the sum.", "Forgetting the virtual ground at −."],
  },
  "o-schmitt": {
    teaches: "Positive feedback creates hysteresis: the output reinforces the input, so the trip point depends on the current state. The transfer plot shows a loop rather than a single line.",
    hint: "Vin → 1k → +; 10k from Out to +; − grounded. The input resistor and feedback set the two thresholds.",
    build: "`RES(1k,Vin,+)`, `RES(10k,Out,+)`, `− → GND`.",
    mistakes: ["Using negative feedback, which removes the hysteresis.", "Omitting the input or feedback resistor that sets the two thresholds."],
  },
  "o-diff": {
    teaches: "A difference amplifier uses four matched resistors around the op-amp to subtract two inputs while rejecting the common mode. Matching is what makes the subtraction accurate.",
    hint: "Four 10k resistors: Va and Vb each see a divider, with the feedback network around −. Out = Vb−Va.",
    build: "`RES(10k,Va,−)`, `RES(10k,Out,−)`, `RES(10k,Vb,+)`, `RES(10k,+,GND)`.",
    mistakes: ["Using unmatched resistor values.", "Swapping the Va and Vb sides, which flips the sign."],
  },
  "o-clip": {
    teaches: "An amplifier is only linear inside its rails. Driving a ×11 stage with 2 V asks for 22 V, so the output clips at the ±12 V supply (about ±11 V in the model).",
    hint: "Build the ×11 non-inverting amp (1k to GND, 10k feedback) and drive it with 2 V.",
    build: "`Vin → +`, `RES(1k,−,GND)`, `RES(10k,Out,−)`.",
    mistakes: ["Expecting 22 V at the output.", "Using the inverting gain, which clips at the opposite polarity."],
  },
};

function modeChapterNotes(level) {
  return MODE_CHAPTER_NOTES[level.chapter] ?? {
    teaches: "Build the circuit described by the briefing and verify it against the expected vectors.",
    mistakes: ["Leaving a required connection open."],
    notes: ["Run the check and read the first failing vector or tick."],
  };
}

function modeBudget(level) {
  const entries = Object.entries(level.allowed ?? {});
  if (entries.length === 0) return "free wiring (no parts)";
  return entries.map(([t, n]) => `${t} ×${n}`).join(" · ");
}

function modeStars(level) {
  return `★★★ ≤ ${level.par} · ★★ ≤ ${level.par + 2} · ★ otherwise`;
}

function modeRelated(levels, index, fileFor) {
  const bits = [];
  if (index > 0) bits.push(`← [${levels[index - 1].name}](${fileFor(levels[index - 1])})`);
  if (index < levels.length - 1) bits.push(`[${levels[index + 1].name}](${fileFor(levels[index + 1])}) →`);
  return bits.join(" · ") || "—";
}

function modeDocHeader(level, index, total, modeLabel, fileFor) {
  const curated = MODE_CURATED[level.id] ?? {};
  const chNotes = modeChapterNotes(level);
  const lines = [];
  lines.push(`# ${String(index + 1).padStart(2, "0")} · ${level.name}`);
  lines.push("");
  lines.push(`> **${level.chapter}** · *${level.tag}* · **Par ${level.par}** · **${modeBudget(level)}**`);
  lines.push("");
  lines.push("| | |");
  lines.push("|---|---|");
  lines.push(`| **Mode** | ${modeLabel} |`);
  lines.push(`| **Level** | ${index + 1} of ${total} |`);
  lines.push(`| **ID** | \`${level.id}\` |`);
  lines.push(`| **Chapter** | ${level.chapter} |`);
  lines.push(`| **Tag** | ${level.tag} |`);
  lines.push(`| **Par** | ${level.par} ${level.par === 1 ? "part" : "parts"} |`);
  lines.push(`| **Budget** | ${modeBudget(level)} |`);
  lines.push(`| **Stars** | ${modeStars(level)} |`);
  lines.push(`| **Source** | \`${level.mode === "clocked" ? "src/clocked-levels.js" : level.mode === "cmos" ? "src/cmos-levels.js" : "src/analog-levels.js"}\` |`);
  lines.push(`| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |`);
  lines.push("");
  lines.push("## The challenge");
  lines.push("");
  lines.push(level.briefing);
  lines.push("");
  lines.push("## What it teaches");
  lines.push("");
  lines.push(curated.teaches ?? chNotes.teaches);
  lines.push("");
  lines.push("## Hint ladder");
  lines.push("");
  lines.push("### 1. Identify the part");
  lines.push("");
  lines.push(`The budget is **${modeBudget(level)}** and par is **${level.par}**. Choose only the parts the briefing names; extra parts count against the stars.`);
  lines.push("");
  lines.push("### 2. Wire the signal path");
  lines.push("");
  lines.push(curated.hint ?? level.briefing);
  lines.push("");
  lines.push("### 3. Run and compare");
  lines.push("");
  lines.push("Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.");
  lines.push("");
  lines.push("## Reference circuit (prose)");
  lines.push("");
  lines.push(curated.build ?? "Follow the briefing's wiring description.");
  lines.push("");
  lines.push("> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.");
  lines.push("");
  lines.push("## Common mistakes");
  lines.push("");
  for (const m of [...new Set(curated.mistakes ?? chNotes.mistakes)]) lines.push(`- ${m}`);
  lines.push("");
  lines.push("## In-game hint draft");
  lines.push("");
  lines.push(`> ${curated.hint ?? level.briefing}`);
  lines.push("");
  lines.push("## Authoring notes");
  lines.push("");
  for (const n of [...new Set(chNotes.notes)]) lines.push(`- ${n}`);
  lines.push(`- Source of truth: \`${level.mode === "clocked" ? "src/clocked-levels.js" : level.mode === "cmos" ? "src/cmos-levels.js" : "src/analog-levels.js"}\`.`);
  if (level.mode === "clocked") lines.push("- Full design rationale: `plans/clockedplan.md`.");
  if (level.mode === "cmos") lines.push("- Full design rationale: `plans/cmosplan.md`.");
  if (level.mode === "analog") lines.push("- Full design rationale: `plans/cmosplan.md` (Phase 2).");
  lines.push("");
  lines.push("## Related");
  lines.push("");
  lines.push(modeRelated(level.mode === "clocked" ? LEVELS_CLOCKED : level.mode === "cmos" ? LEVELS_CMOS : LEVELS_ANALOG, index, fileFor));
  lines.push("");
  return lines;
}

// ---- Clocked ----

function clockedFileName(level) {
  return `${level.id}.md`;
}

function clockedWaveforms(level) {
  const lines = [];
  for (const [ti, test] of level.tests.entries()) {
    if (level.tests.length > 1) {
      lines.push(`### Test ${ti + 1}`);
      lines.push("");
    }
    const head = ["t", ...level.inputs.map((n) => `${n} (in)`), ...level.probes.map((n) => `${n} (out)`)];
    lines.push(`| ${head.join(" | ")} |`);
    lines.push(`|${head.map(() => "---").join("|")}|`);
    for (let t = 0; t < level.ticks; t++) {
      const cells = [t];
      for (const n of level.inputs) {
        const v = test.in?.[n];
        cells.push(Array.isArray(v) ? (v[t] ?? "") : (v ?? 0));
      }
      for (const n of level.probes) cells.push(test.expect?.[n]?.[t] ?? "");
      lines.push(`| ${cells.join(" | ")} |`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

function buildClockedDoc(level, index) {
  const lines = [];
  lines.push(...modeDocHeader(level, index, LEVELS_CLOCKED.length, "Clocked", clockedFileName));
  const body = [];
  body.push("## Inputs, clocks, and probes");
  body.push("");
  body.push("| Kind | Names |");
  body.push("|---|---|");
  body.push(`| Inputs | ${level.inputs.length ? level.inputs.map((x) => `\`${x}\``).join(", ") : "—"} |`);
  body.push(`| Clocks | ${level.clocks.map((x) => `\`${x}\``).join(", ")} |`);
  body.push(`| Probes | ${level.probes.map((x) => `\`${x}\``).join(", ")} |`);
  body.push(`| Ticks | ${level.ticks} |`);
  body.push("");
  body.push("## Expected waveform");
  body.push("");
  body.push("Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.");
  body.push("");
  body.push(clockedWaveforms(level));
  // Insert waveform before "Reference circuit"
  const marker = "## Reference circuit (prose)";
  const idx = lines.indexOf(marker);
  lines.splice(idx, 0, ...body);
  return lines.join("\n");
}

// ---- CMOS ----

function cmosFileName(level) {
  return `${level.id}.md`;
}

function cmosTruthTable(level) {
  const stateful = !!level.stateful;
  const head = ["#", ...level.inputs, ...level.probes, ...(stateful ? ["Note"] : [])];
  const lines = [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`];
  for (const [i, t] of level.tests.entries()) {
    const cells = [i + 1, ...t.in, ...t.out];
    if (stateful) cells.push(t.fresh ? "fresh state" : "carries state");
    lines.push(`| ${cells.join(" | ")} |`);
  }
  return lines.join("\n");
}

function buildCmosDoc(level, index) {
  const lines = [];
  lines.push(...modeDocHeader(level, index, LEVELS_CMOS.length, "CMOS Lab", cmosFileName));
  const body = [];
  body.push("## Inputs and probes");
  body.push("");
  body.push("| Kind | Names |");
  body.push("|---|---|");
  body.push(`| Inputs | ${level.inputs.length ? level.inputs.map((x) => `\`${x}\``).join(", ") : "—"} |`);
  body.push(`| Probes | ${level.probes.map((x) => `\`${x}\``).join(", ")} |`);
  body.push("");
  body.push("## Truth table");
  body.push("");
  if (level.stateful) {
    body.push("This level is stateful: vectors run in order and carry node state unless marked **fresh state**.");
    body.push("");
  } else {
    body.push(`All ${level.tests.length} test vectors; probes must read the expected 0/1. A floating node (X) fails.`);
    body.push("");
  }
  body.push(cmosTruthTable(level));
  body.push("");
  const marker = "## Reference circuit (prose)";
  const idx = lines.indexOf(marker);
  lines.splice(idx, 0, ...body);
  return lines.join("\n");
}

// ---- Op-Amp ----

function analogFileName(level) {
  return `${level.id}.md`;
}

function analogTable(level) {
  const head = ["#", ...level.inputs.map((n) => `${n} (V)`), ...level.probes.map((n) => `${n} (V)`)];
  const lines = [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`];
  for (const [i, t] of level.tests.entries()) {
    lines.push(`| ${[i + 1, ...t.in, ...t.out].join(" | ")} |`);
  }
  return lines.join("\n");
}

function buildAnalogDoc(level, index) {
  const lines = [];
  lines.push(...modeDocHeader(level, index, LEVELS_ANALOG.length, "Op-Amp Lab", analogFileName));
  const body = [];
  body.push("## Inputs and probes");
  body.push("");
  body.push("| Kind | Names |");
  body.push("|---|---|");
  body.push(`| Inputs | ${level.inputs.map((x) => `\`${x}\``).join(", ")} |`);
  body.push(`| Probes | ${level.probes.map((x) => `\`${x}\``).join(", ")} |`);
  body.push(`| Tolerance | ±${level.tol} V |`);
  body.push("");
  body.push("## Transfer table");
  body.push("");
  body.push(`Expected values are ideal DC voltages; the checker accepts ±${level.tol} V. The output saturates at the ±12 V rails.`);
  body.push("");
  body.push(analogTable(level));
  body.push("");
  const marker = "## Reference circuit (prose)";
  const idx = lines.indexOf(marker);
  lines.splice(idx, 0, ...body);
  return lines.join("\n");
}

// ---------- write ----------

for (const [i, level] of LEVELS.entries()) {
  const file = path.join(OUT, docFileName(i, level));
  fs.writeFileSync(file, buildDoc(level, i), "utf8");
}
for (const [i, level] of LEVELS_CLOCKED.entries()) {
  fs.writeFileSync(path.join(OUT_CLOCKED, clockedFileName(level)), buildClockedDoc(level, i), "utf8");
}
for (const [i, level] of LEVELS_CMOS.entries()) {
  fs.writeFileSync(path.join(OUT_CMOS, cmosFileName(level)), buildCmosDoc(level, i), "utf8");
}
for (const [i, level] of LEVELS_ANALOG.entries()) {
  fs.writeFileSync(path.join(OUT_ANALOG, analogFileName(level)), buildAnalogDoc(level, i), "utf8");
}
fs.writeFileSync(path.join(OUT, "README.md"), buildIndex(), "utf8");
console.log(`Wrote ${LEVELS.length} Gates + ${LEVELS_CLOCKED.length} Clocked + ${LEVELS_CMOS.length} CMOS + ${LEVELS_ANALOG.length} Analog docs + README to ${OUT}`);
