/**
 * Post-solve circuit reduction walkthrough generator.
 * Analyzes a player's solved combinational circuit for structural
 * redundancies, combines with algebraic minimization (Quine–McCluskey)
 * and curated level steps, and points to the par-optimal solution.
 * Pure module (zero DOM).
 */
import { countGates, GATE_DEFS } from "./engine.js";
import { outputExprs } from "./synth.js";
import { minimize, coverString } from "./minimize.js";
import { buildParSolution, gateBreakdown } from "./solutions.js";

const COMMUTATIVE = new Set(["AND", "OR", "NAND", "NOR", "XOR", "XNOR"]);

function incomingMap(circuit) {
  const m = new Map(); // `${nodeId}:${pin}` -> wire
  for (const w of Object.values(circuit.wires)) {
    m.set(`${w.to}:${w.toPin}`, w);
  }
  return m;
}

function isGate(node) {
  return (
    node &&
    node.type !== "INPUT" &&
    node.type !== "OUTPUT" &&
    node.type !== "PROBE" &&
    node.type !== "CLOCK"
  );
}

/** Find structural simplification opportunities in a combinational circuit. */
export function analyzeCircuit(circuit, outputIds) {
  const inc = incomingMap(circuit);
  const gates = Object.values(circuit.nodes).filter(isGate);

  // 1. Dead / unused gates (not on any path to an OUTPUT)
  const live = new Set();
  const stack = [...outputIds];
  while (stack.length > 0) {
    const id = stack.pop();
    if (live.has(id)) continue;
    live.add(id);
    const n = circuit.nodes[id];
    if (!n) continue;
    const k = GATE_DEFS[n.type]?.inputs ?? 0;
    for (let p = 0; p < k; p++) {
      const w = inc.get(`${id}:${p}`);
      if (w && !live.has(w.from)) stack.push(w.from);
    }
  }
  const deadGates = gates.filter((g) => !live.has(g.id)).map((g) => g.id);

  // 2. Double inversions: NOT fed by NOT, or tied-NAND fed by tied-NAND, etc.
  const isInverter = (g) => {
    if (g.type === "NOT") {
      const w = inc.get(`${g.id}:0`);
      return w ? w.from : null;
    }
    if (g.type === "NAND" || g.type === "NOR") {
      const w0 = inc.get(`${g.id}:0`);
      const w1 = inc.get(`${g.id}:1`);
      if (w0 && w1 && w0.from === w1.from) return w0.from;
    }
    return null;
  };
  const doubleInverts = [];
  for (const g of gates) {
    if (!live.has(g.id)) continue;
    const srcId = isInverter(g);
    if (!srcId) continue;
    const src = circuit.nodes[srcId];
    if (src && isGate(src) && isInverter(src)) {
      doubleInverts.push([src.id, g.id]);
    }
  }

  // 3. Duplicate identical live gates (same type + same input sources)
  const bySig = new Map();
  const duplicateGroups = [];
  for (const g of gates) {
    if (!live.has(g.id)) continue;
    const k = GATE_DEFS[g.type]?.inputs ?? 0;
    const srcs = [];
    for (let p = 0; p < k; p++) {
      const w = inc.get(`${g.id}:${p}`);
      srcs.push(w ? `${w.from}:${w.fromPin ?? 0}` : "0");
    }
    if (COMMUTATIVE.has(g.type)) srcs.sort();
    const sig = `${g.type}|${srcs.join(",")}`;
    if (!bySig.has(sig)) bySig.set(sig, []);
    bySig.get(sig).push(g.id);
  }
  for (const ids of bySig.values()) {
    if (ids.length > 1) duplicateGroups.push(ids);
  }

  // 4. Trivial same-input gates (AND(X,X)=X, OR(X,X)=X, XOR(X,X)=0)
  const trivialGates = [];
  for (const g of gates) {
    if (!live.has(g.id)) continue;
    if (g.type !== "AND" && g.type !== "OR" && g.type !== "XOR") continue;
    const w0 = inc.get(`${g.id}:0`);
    const w1 = inc.get(`${g.id}:1`);
    if (w0 && w1 && w0.from === w1.from) {
      trivialGates.push({ id: g.id, type: g.type });
    }
  }

  return { deadGates, doubleInverts, duplicateGroups, trivialGates };
}

function fmtBreakdown(counts) {
  const parts = Object.entries(counts).map(([t, n]) => `${n}× ${t}`);
  return parts.length ? parts.join(" + ") : "wires only";
}

/**
 * Build an ordered list of post-solve reduction steps for the UI.
 * Each step: { title, body, formula?, highlightNodeIds?, isFinalPar? }
 */
export function buildReductionSteps(level, circuit, inputIds, outputIds) {
  const steps = [];
  const used = countGates(circuit);
  const names = {};
  inputIds.forEach((id, i) => { names[id] = level.inputs[i]; });
  outputIds.forEach((id, i) => { names[id] = level.outputs[i]; });
  const exprs = outputExprs(circuit, outputIds, names);
  const exprLine = Object.entries(exprs)
    .map(([k, v]) => `${k} = ${v}`)
    .join(" · ");

  // Step 1: Current solution overview
  if (used <= level.par) {
    steps.push({
      title: `Your circuit hit par! (${used} / ${level.par} gates)`,
      body: used < level.par
        ? `Even smaller than par (${level.par})! Here is the boolean formula your wiring computes — step forward to compare with the canonical par build.`
        : `You matched the target gate count (${level.par}). Step forward to see the algebraic reasoning or compare with the canonical par build.`,
      formula: exprLine,
    });
  } else {
    const extra = used - level.par;
    steps.push({
      title: `Your circuit: ${used} gates (${extra} over par ${level.par})`,
      body: `Your solution works on every test case! Let's look at how to trim ${extra} gate${extra === 1 ? "" : "s"} down to par ${level.par}.`,
      formula: exprLine,
    });
  }

  // Step 2+: Personalized structural hints on the player's actual circuit
  const info = analyzeCircuit(circuit, outputIds);
  if (info.deadGates.length > 0) {
    steps.push({
      title: `Remove ${info.deadGates.length} unused gate${info.deadGates.length === 1 ? "" : "s"}`,
      body: `These gate${info.deadGates.length === 1 ? " doesn't" : "s don't"} connect to any output terminal, so deleting ${info.deadGates.length === 1 ? "it" : "them"} immediately cuts your gate count.`,
      highlightNodeIds: info.deadGates,
    });
  }
  if (info.doubleInverts.length > 0) {
    const ids = info.doubleInverts.flat();
    steps.push({
      title: "Cancel back-to-back inverters (¬¬X = X)",
      body: `You have ${info.doubleInverts.length} double-inversion pair${info.doubleInverts.length === 1 ? "" : "s"}. Flipping a signal twice returns the original signal — wire straight past both gates.`,
      formula: "¬(¬X) = X",
      highlightNodeIds: ids,
    });
  }
  if (info.duplicateGroups.length > 0) {
    const ids = info.duplicateGroups.flat();
    const extraDups = info.duplicateGroups.reduce((s, g) => s + g.length - 1, 0);
    steps.push({
      title: `Share ${extraDups} duplicate gate${extraDups === 1 ? "" : "s"} via fan-out`,
      body: `One gate's output can wire to as many inputs as you want! You built identical copies of the same sub-expression — keep one and fan its output out to save ${extraDups} gate${extraDups === 1 ? "" : "s"}.`,
      highlightNodeIds: ids,
    });
  }
  if (info.trivialGates.length > 0) {
    steps.push({
      title: "Simplify tied-input gates",
      body: "Wiring the same signal into both inputs of AND or OR just passes that signal through unchanged (X ∧ X = X, X ∨ X = X), and X ⊕ X is always 0.",
      highlightNodeIds: info.trivialGates.map((g) => g.id),
    });
  }

  // Curated steps for key puzzles
  if (Array.isArray(level.steps) && level.steps.length > 0) {
    for (const s of level.steps) {
      steps.push({ title: s.title, body: s.body, formula: s.formula });
    }
  } else if (level.cover) {
    // 7-seg / cover-backed levels: show minimized SOP directly
    steps.push({
      title: "Minimized Sum-of-Products (with don't-cares)",
      body: "Grouping the Karnaugh map with invalid BCD rows (10–15) as don't-cares yields this compact formula — share each NOT gate across terms.",
      formula: `${level.outputs[0]} = ${coverString(level.cover)}`,
    });
  } else if (
    level.par > 1 &&
    level.inputs.length >= 2 &&
    level.inputs.length <= 4 &&
    level.tests.length === 2 ** level.inputs.length
  ) {
    // Automatic Quine-McCluskey minimization for general combinational levels
    const forms = level.outputs.map((oname, j) => {
      const on = level.tests
        .filter((t) => t.out[j] === 1)
        .map((t) => parseInt(t.in.join(""), 2));
      const { cover } = minimize({ on, dc: [], vars: level.inputs });
      return `${oname} = ${coverString(cover)}`;
    });
    steps.push({
      title: "Minimized boolean form (Quine–McCluskey)",
      body: "Grouping adjacent 1s in the truth table / K-map removes redundant variables. Share any repeated inverters (¬) or sub-terms across outputs.",
      formula: forms.join(" · "),
    });
  }

  // Final step: canonical par solution summary
  const parSol = buildParSolution(level);
  const parCount = countGates(parSol.circuit);
  const breakdown = fmtBreakdown(gateBreakdown(parSol.circuit));
  steps.push({
    title: `Par solution: ${parCount} gate${parCount === 1 ? "" : "s"} (${breakdown})`,
    body: "Click 'Preview par solution' below to load this minimal circuit onto the bench. You can click A/B inputs to test it live, then hit 'Back to my circuit' anytime.",
    formula: breakdown,
    isFinalPar: true,
  });

  return steps;
}
