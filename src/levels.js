/**
 * Level catalogue. Truth tables are generated programmatically so they
 * cannot drift from the spec functions.
 */
import { allCombos, buildTests } from "./engine.js";
import { LEVELS_PACK2 } from "./pack2.js";
import { applyPlayCopy } from "./play-copy.js";

export { allCombos, buildTests };

const xor2 = ([a, b]) => [a ^ b];
const specNot = ([a]) => [a ? 0 : 1];
const specAnd = ([a, b]) => [a & b];
const specOr = ([a, b]) => [a | b];
const specNand = ([a, b]) => [(a & b) ? 0 : 1];
const specNor = ([a, b]) => [(a | b) ? 0 : 1];
const specXnor = ([a, b]) => [(a ^ b) ? 0 : 1];
const specHalf = ([a, b]) => [a ^ b, a & b];
const specFull = ([a, b, c]) => {
  const s = a ^ b ^ c;
  const cout = (a & b) | (c & (a ^ b));
  return [s, cout];
};
const specMux = ([a, b, s]) => [(s ? b : a)];
const specMaj = ([a, b, c]) => [(a + b + c >= 2 ? 1 : 0)];
const specEq2 = ([a1, a0, b1, b0]) => [
  a1 === b1 && a0 === b0 ? 1 : 0,
];
/** Two 2-bit unsigned numbers → 2-bit sum + carry out (ripple HA then FA). */
const specAdd2 = ([a1, a0, b1, b0]) => {
  const sum = ((a1 << 1) | a0) + ((b1 << 1) | b0);
  return [(sum >> 1) & 1, sum & 1, (sum >> 2) & 1]; // s1, s0, cout
};

const CORE_CH = {
  first: "1 · First Gates",
  nand: "2 · Universal NAND",
  nor: "3 · Universal NOR",
  blocks: "4 · Building Blocks",
};

export const DE_MORGAN_HINT = {
  title: "Hint: De Morgan's Laws",
  body:
    "Negating a combined statement flips AND ↔ OR and negates each input. In words: 'not (both A and B)' means 'not A, or not B'; 'not (either A or B)' means 'not A, and not B'.",
  formulas: [
    "¬(A ∧ B) = ¬A ∨ ¬B   ⇒   A ∨ B = ¬(¬A ∧ ¬B) = NAND(¬A, ¬B)",
    "¬(A ∨ B) = ¬A ∧ ¬B   ⇒   A ∧ B = ¬(¬A ∨ ¬B) = NOR(¬A, ¬B)",
  ],
};

export const LEVELS_CORE = [
  // ================= 1 · First Gates =================
  {
    id: "not",
    chapter: CORE_CH.first,
    name: "NOT Trader",
    tag: "Invert it",
    briefing:
      "A NOT gate flips its input: 0 becomes 1, and 1 becomes 0. Drag or click NOT from the Parts bar, connect A's right-side output dot to NOT's left-side input dot, then connect NOT's output to Y. Click A to test, then hit Check solution!",
    allowed: { NOT: 1 },
    par: 1,
    inputs: ["A"],
    outputs: ["Y"],
    tests: buildTests(1, specNot),
  },
  {
    id: "and",
    chapter: CORE_CH.first,
    name: "AND Gate",
    tag: "Both on",
    briefing:
      "An AND gate outputs 1 only when BOTH A and B are 1 — like a safe that needs two keys turned together. Place an AND gate, wire A and B into its two left pins, and wire its output to Y.",
    allowed: { AND: 1 },
    par: 1,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specAnd),
  },
  {
    id: "or",
    chapter: CORE_CH.first,
    name: "OR Gate",
    tag: "Either on",
    briefing:
      "An OR gate outputs 1 whenever at least one input is 1 — A, B, or both. Place an OR gate, wire A and B to its inputs, and connect its output to Y. Notice how clicking A and B highlights the matching row in the truth table.",
    allowed: { OR: 1 },
    par: 1,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specOr),
  },
  {
    id: "xor1",
    chapter: CORE_CH.first,
    name: "Meet XOR",
    tag: "One or the other",
    briefing:
      "XOR means 'exclusive OR': Y is 1 when A and B are DIFFERENT (one is 1, the other is 0), and 0 when they match (00 or 11). Think of a hallway light controlled by two switches — flipping either switch flips the light. Place one XOR gate and click A and B to see how it differs from OR.",
    allowed: { XOR: 1 },
    par: 1,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, xor2),
  },
  {
    id: "xor",
    chapter: CORE_CH.first,
    name: "XOR From Scratch",
    tag: "Build it yourself",
    briefing:
      "Now build XOR yourself using only AND, OR, and NOT! Ask: when is XOR equal to 1? Either (A is 1 AND B is NOT 1) OR (A is NOT 1 AND B is 1). That's two NOTs, two ANDs, and one OR to combine them.",
    allowed: { AND: 4, OR: 2, NOT: 4 },
    par: 5,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, xor2),
    steps: [
      {
        title: "Read the 1 rows of the truth table",
        body: "XOR is 1 in exactly two cases: (A=1, B=0) and (A=0, B=1). That translates straight into (A ∧ ¬B) ∨ (¬A ∧ B).",
        formula: "Y = (A ∧ ¬B) ∨ (¬A ∧ B)",
      },
      {
        title: "Share inverters — one NOT per input",
        body: "Invert A once and invert B once (2 NOTs). Combine A with ¬B (1 AND) and ¬A with B (1 AND), then join both with 1 OR.",
        formula: "2 NOT + 2 AND + 1 OR = 5 gates (par)",
      },
      {
        title: "Alternative 4-gate trick (when NAND isn't required)",
        body: "With AND/OR/NOT, you can also notice XOR is '(A OR B) AND NOT(A AND B)': 1 OR, 2 AND, 1 NOT = 4 gates (under par!).",
        formula: "Y = (A ∨ B) ∧ ¬(A ∧ B)  →  4 gates",
      },
    ],
  },

  // ================= 2 · Universal NAND =================
  {
    id: "nand1",
    chapter: CORE_CH.nand,
    name: "Meet NAND",
    tag: "Not-AND",
    briefing:
      "NAND stands for 'NOT-AND' — notice the small inversion circle on its tip. It outputs 1 in every case EXCEPT when both A and B are 1. Surprisingly, NAND is 'universal': you can build every other gate in a computer out of NANDs alone! Place one NAND gate and explore its truth table.",
    allowed: { NAND: 1 },
    par: 1,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specNand),
  },
  {
    id: "nand-build",
    chapter: CORE_CH.nand,
    name: "Build a NAND Gate",
    tag: "See inside NAND",
    briefing:
      "Before building everything out of NAND, build NAND itself from AND + NOT so you can see exactly what it does: wire A and B into an AND gate, then flip its result with a NOT gate.",
    allowed: { AND: 1, NOT: 1 },
    par: 2,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specNand),
    steps: [
      {
        title: "NAND is literally AND followed by NOT",
        body: "First compute A ∧ B with an AND gate, then invert that signal with a NOT gate.",
        formula: "Y = ¬(A ∧ B)  →  1 AND + 1 NOT = 2 gates",
      },
    ],
  },
  {
    id: "not-nand",
    chapter: CORE_CH.nand,
    name: "NOT from NAND",
    tag: "Tie the inputs",
    briefing:
      "Here is the trick that makes NAND universal: wire the SAME signal A into BOTH inputs of one NAND gate! When A=0, 0 NAND 0 = 1. When A=1, 1 NAND 1 = 0. One NAND gate just replaced NOT.",
    allowed: { NAND: 1 },
    par: 1,
    inputs: ["A"],
    outputs: ["Y"],
    tests: buildTests(1, specNot),
    steps: [
      {
        title: "Tie both inputs to A",
        body: "Since A ∧ A = A, feeding A into both pins of a NAND computes ¬(A ∧ A) = ¬A in a single gate.",
        formula: "Y = A ⊼ A = ¬A  →  1 NAND",
      },
    ],
  },
  {
    id: "and-nand",
    chapter: CORE_CH.nand,
    name: "AND from NAND",
    tag: "Double flip",
    briefing:
      "Since NAND is NOT-AND, flipping a NAND's output gives you AND back! Wire A and B into a first NAND, then invert its output using a second tied-input NAND (your NOT-from-NAND trick).",
    allowed: { NAND: 2 },
    par: 2,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specAnd),
    steps: [
      {
        title: "Cancel the bubble with a second NAND",
        body: "First gate computes ¬(A ∧ B). Feeding that output into both inputs of a second NAND inverts it back to A ∧ B.",
        formula: "Y = (A ⊼ B) ⊼ (A ⊼ B) = A ∧ B  →  2 NANDs",
      },
    ],
  },
  {
    id: "or-nand",
    chapter: CORE_CH.nand,
    name: "OR from NAND",
    tag: "De Morgan's trick",
    briefing:
      "An OR gate is 0 only when BOTH A and B are 0 — i.e. when both ¬A and ¬B are 1. Invert A with a tied NAND, invert B with a tied NAND, then feed both into a third NAND! (See the De Morgan's Laws hint below.)",
    hint: DE_MORGAN_HINT,
    allowed: { NAND: 3 },
    par: 3,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specOr),
    steps: [
      {
        title: "Rewrite OR with De Morgan's Law",
        body: "Saying 'A or B is 1' is the exact same as saying 'it is NOT true that both A and B are 0'.",
        formula: "A ∨ B = ¬(¬A ∧ ¬B) = (¬A) ⊼ (¬B)",
      },
      {
        title: "Replace each NOT with a tied NAND",
        body: "Use 1 tied NAND for ¬A, 1 tied NAND for ¬B, and 1 final NAND to combine them.",
        formula: "Y = (A ⊼ A) ⊼ (B ⊼ B)  →  3 NANDs",
      },
    ],
  },
  {
    id: "nand",
    chapter: CORE_CH.nand,
    name: "XOR from NAND",
    tag: "Universal capstone",
    briefing:
      "You've built NOT, AND, and OR from NAND — now build XOR using only 4 NAND gates! Start by computing D = A ⊼ B (that's 0 only when both inputs are 1). Then combine D with A (E = A ⊼ D) and with B (F = B ⊼ D), and finally Y = E ⊼ F.",
    hint: DE_MORGAN_HINT,
    allowed: { NAND: 4 },
    par: 4,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, xor2),
    steps: [
      {
        title: "Naive substitution takes too many gates",
        body: "Swapping NOT/AND/OR in (A∧¬B)∨(¬A∧B) directly with NAND equivalents would cost 9+ gates because of back-to-back inverters.",
        formula: "Naive: 2 NOT + 2 AND + 1 OR → 9 NANDs",
      },
      {
        title: "Share a single D = A ⊼ B gate",
        body: "Notice A ∧ ¬B = A ∧ ¬(A ∧ B) = A ∧ D! Because D is 0 only when both A and B are 1, combining A with D filters out the 11 case without inverting B separately.",
        formula: "D = A ⊼ B,  E = A ⊼ D,  F = B ⊼ D",
      },
      {
        title: "Final NAND cancels the double inversions",
        body: "By De Morgan's Law, E ⊼ F = ¬E ∨ ¬F = (A ∧ D) ∨ (B ∧ D) = A ⊕ B in just 4 NAND gates!",
        formula: "Y = E ⊼ F  →  4 NANDs (minimum possible)",
      },
    ],
  },

  // ================= 3 · Universal NOR =================
  {
    id: "nor1",
    chapter: CORE_CH.nor,
    name: "Meet NOR",
    tag: "Not-OR",
    briefing:
      "NOR is 'NOT-OR': it outputs 1 ONLY when both A and B are 0. Just like NAND, NOR is universal — the Apollo Guidance Computer was built entirely from NOR gates! Place one NOR gate and test its truth table.",
    allowed: { NOR: 1 },
    par: 1,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specNor),
  },
  {
    id: "not-nor",
    chapter: CORE_CH.nor,
    name: "NOT from NOR",
    tag: "Tie the inputs",
    briefing:
      "Just like NAND, tying both inputs of a NOR gate to A turns it into an inverter: Y = A ⊽ A = ¬A.",
    allowed: { NOR: 1 },
    par: 1,
    inputs: ["A"],
    outputs: ["Y"],
    tests: buildTests(1, specNot),
    steps: [
      {
        title: "Tie both inputs to A",
        body: "Since A ∨ A = A, feeding A into both inputs of a NOR gives ¬(A ∨ A) = ¬A.",
        formula: "Y = A ⊽ A = ¬A  →  1 NOR",
      },
    ],
  },
  {
    id: "or-nor",
    chapter: CORE_CH.nor,
    name: "OR from NOR",
    tag: "Double flip",
    briefing:
      "NOR is NOT-OR, so inverting a NOR with a tied-input NOR gives OR back in 2 gates.",
    allowed: { NOR: 2 },
    par: 2,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specOr),
    steps: [
      {
        title: "NOR followed by NOT-from-NOR",
        body: "Compute A ⊽ B, then feed that output into both inputs of a second NOR gate.",
        formula: "Y = (A ⊽ B) ⊽ (A ⊽ B) = A ∨ B  →  2 NORs",
      },
    ],
  },
  {
    id: "and-nor",
    chapter: CORE_CH.nor,
    name: "AND from NOR",
    tag: "De Morgan II",
    briefing:
      "By De Morgan's Law, A ∧ B = ¬(¬A ∨ ¬B) = (¬A) ⊽ (¬B). Invert both inputs with tied NORs, then NOR those two results.",
    hint: DE_MORGAN_HINT,
    allowed: { NOR: 3 },
    par: 3,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specAnd),
    steps: [
      {
        title: "Apply De Morgan's Law",
        body: "Both A and B are 1 precisely when neither ¬A nor ¬B is 1.",
        formula: "A ∧ B = (A ⊽ A) ⊽ (B ⊽ B)  →  3 NORs",
      },
    ],
  },
  {
    id: "nor",
    chapter: CORE_CH.nor,
    name: "XOR from NOR",
    tag: "Universal II",
    briefing:
      "Build XOR from NOR gates only (par 6). Hint: invert A and B with tied NORs, compute T1 = (¬A) ⊽ B and T2 = A ⊽ (¬B), NOR them together, and invert once more. (Bonus: there's even a clever 5-NOR version!)",
    allowed: { NOR: 6 },
    par: 6,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, xor2),
    steps: [
      {
        title: "Build the two minterms with NOR",
        body: "Using ¬A = A ⊽ A and ¬B = B ⊽ B, compute T1 = (¬A) ⊽ B = A ∧ ¬B and T2 = A ⊽ (¬B) = ¬A ∧ B (4 NORs so far).",
        formula: "T1 = (¬A) ⊽ B,  T2 = A ⊽ (¬B)",
      },
      {
        title: "Combine with OR-from-NOR",
        body: "NOR T1 and T2, then invert the result with a tied NOR to get T1 ∨ T2 = A ⊕ B.",
        formula: "Y = NOT(T1 ⊽ T2)  →  6 NORs (par)",
      },
      {
        title: "Bonus 5-NOR minimization",
        body: "Mirror the 4-NAND trick: D = A ⊽ B, E = A ⊽ D, F = B ⊽ D, XNOR = E ⊽ F, then invert XNOR with 1 tied NOR → 5 NORs!",
        formula: "5 NORs (beats par!)",
      },
    ],
  },

  // ================= 4 · Building Blocks =================
  {
    id: "xnor1",
    chapter: CORE_CH.blocks,
    name: "Meet XNOR",
    tag: "Are they equal?",
    briefing:
      "XNOR is the opposite of XOR: it outputs 1 when A and B are EQUAL (00 or 11), and 0 when they differ. Think of it as a 1-bit equality checker. Place one XNOR gate to see it in action.",
    allowed: { XNOR: 1 },
    par: 1,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specXnor),
  },
  {
    id: "xnor",
    chapter: CORE_CH.blocks,
    name: "Equivalence",
    tag: "Both equal",
    briefing:
      "Build XNOR (Y = 1 when A equals B) from AND / OR / NOT: either both are 1 (A ∧ B) OR both are 0 (¬A ∧ ¬B).",
    allowed: { AND: 4, OR: 2, NOT: 4 },
    par: 5,
    inputs: ["A", "B"],
    outputs: ["Y"],
    tests: buildTests(2, specXnor),
    steps: [
      {
        title: "Match the two equal rows (00 and 11)",
        body: "Output 1 when (A=1 and B=1) OR (A=0 and B=0).",
        formula: "Y = (A ∧ B) ∨ (¬A ∧ ¬B)  →  2 NOT + 2 AND + 1 OR = 5 gates",
      },
    ],
  },
  {
    id: "halfadder",
    chapter: CORE_CH.blocks,
    name: "Half Adder",
    tag: "Add 1-bit",
    briefing:
      "Binary addition! Adding two 1-bit numbers A + B produces a 2-bit sum: the low bit S = A ⊕ B (sum) and the high bit C = A ∧ B (carry — 1+1 = 10 in binary). You can use XOR directly now.",
    allowed: { AND: 2, OR: 2, NOT: 2, XOR: 2 },
    par: 2,
    inputs: ["A", "B"],
    outputs: ["S", "C"],
    tests: buildTests(2, specHalf),
    steps: [
      {
        title: "Split sum and carry",
        body: "0+0=00, 0+1=01, 1+0=01, 1+1=10. Notice S matches XOR and C matches AND.",
        formula: "S = A ⊕ B,  C = A ∧ B  →  2 gates",
      },
    ],
  },
  {
    id: "fulladder",
    chapter: CORE_CH.blocks,
    name: "Full Adder",
    tag: "Add with carry",
    briefing:
      "Add three bits: A + B + Cin. S is the sum bit (A ⊕ B ⊕ Cin), and Cout is 1 when at least two of the three inputs are 1. Hint: compute T = A ⊕ B first and reuse it for both S and Cout!",
    allowed: { AND: 4, OR: 2, NOT: 2, XOR: 3 },
    par: 5,
    inputs: ["A", "B", "Cin"],
    outputs: ["S", "Cout"],
    tests: buildTests(3, specFull),
    steps: [
      {
        title: "Reuse T = A ⊕ B instead of computing Carry from scratch",
        body: "Building Cout as (A∧B)∨(A∧Cin)∨(B∧Cin) takes 5 gates on its own. Instead, reuse T = A ⊕ B from the sum path!",
        formula: "T = A ⊕ B,  S = T ⊕ Cin",
      },
      {
        title: "Two half-adders share one OR for Cout",
        body: "A carry happens if A and B are both 1, OR if exactly one of them is 1 (T=1) and Cin is 1. (You will reuse this block as a chip on the next level.)",
        formula: "Cout = (A ∧ B) ∨ (T ∧ Cin)  →  2 XOR + 2 AND + 1 OR = 5 gates",
      },
    ],
  },
  {
    id: "add2",
    chapter: CORE_CH.blocks,
    name: "2-bit Adder",
    tag: "Ripple carry",
    briefing:
      "Add two 2-bit unsigned numbers a1a0 + b1b0. Outputs s1 s0 are the sum bits (s1 MSB) and cout is carry out of the high bit. Ripple: drop your Half Adder chip on the low bits (no carry-in), then your Full Adder chip on the high bits with that carry. Inputs order: a1, a0, b1, b0.",
    allowed: { HA: 1, FA: 1 },
    par: 2,
    inputs: ["a1", "a0", "b1", "b0"],
    outputs: ["s1", "s0", "cout"],
    tests: buildTests(4, specAdd2),
    steps: [
      {
        title: "LSB is a half adder",
        body: "Bit 0 has no carry-in. Place HA on a0 and b0: S → s0, C → the carry into bit 1.",
        formula: "s0 = a0 ⊕ b0,  c1 = a0 ∧ b0",
      },
      {
        title: "MSB is a full adder",
        body: "Place FA on a1, b1, and c1 from the half adder. Wire FA.S → s1 and FA.Cout → cout.",
        formula: "s1 / cout = FA(a1, b1, c1)",
      },
    ],
  },
  {
    id: "mux",
    chapter: CORE_CH.blocks,
    name: "2:1 MUX",
    tag: "Choose",
    briefing:
      "A multiplexer is a digital railway switch: when selector S=0, Y copies A; when S=1, Y copies B. Gate A with ¬S, gate B with S, and OR the two branches together. Inputs order: A, B, S.",
    allowed: { AND: 4, OR: 2, NOT: 2 },
    par: 4,
    inputs: ["A", "B", "S"],
    outputs: ["Y"],
    tests: buildTests(3, specMux),
    steps: [
      {
        title: "Enable one branch, mute the other",
        body: "Use 1 NOT to get ¬S. AND A with ¬S (passes when S=0), AND B with S (passes when S=1), then OR them.",
        formula: "Y = (¬S ∧ A) ∨ (S ∧ B)  →  1 NOT + 2 AND + 1 OR = 4 gates",
      },
    ],
  },
  {
    id: "majority",
    chapter: CORE_CH.blocks,
    name: "Majority Vote",
    tag: "2 of 3",
    briefing:
      "Y = 1 when at least two of A, B, C are 1. Check all three pairs — (A∧B), (A∧C), (B∧C) — and chain two 2-input ORs to combine them.",
    allowed: { AND: 4, OR: 3, NOT: 2 },
    par: 5,
    inputs: ["A", "B", "C"],
    outputs: ["Y"],
    tests: buildTests(3, specMaj),
    steps: [
      {
        title: "Three pairwise ANDs",
        body: "At least two bits are 1 iff at least one pair is both 1: (A∧B), (A∧C), or (B∧C).",
        formula: "Y = (A ∧ B) ∨ (A ∧ C) ∨ (B ∧ C)  →  3 AND + 2 OR = 5 gates",
      },
      {
        title: "Factored form (4 gates!)",
        body: "Factor C out of two terms: (A∧B) ∨ (C ∧ (A∨B)) saves 1 AND gate!",
        formula: "Y = (A ∧ B) ∨ (C ∧ (A ∨ B))  →  2 AND + 2 OR = 4 gates",
      },
    ],
  },
  {
    id: "compare",
    chapter: CORE_CH.blocks,
    name: "2-bit Equality",
    tag: "Comparator",
    briefing:
      "EQ = 1 when two 2-bit numbers match (a1a0 == b1b0). Compare the high bits (a1 with b1) and low bits (a0 with b0) for equality, then AND both results. Inputs order: a1, a0, b1, b0.",
    allowed: { AND: 3, OR: 3, NOT: 4, XOR: 3 },
    par: 5,
    inputs: ["a1", "a0", "b1", "b0"],
    outputs: ["EQ"],
    tests: buildTests(4, specEq2),
    steps: [
      {
        title: "Compare bit-by-bit with XOR + NOT",
        body: "a1 == b1 is ¬(a1 ⊕ b1) and a0 == b0 is ¬(a0 ⊕ b0). AND both equalities together (2 XOR + 2 NOT + 1 AND = 5 gates).",
        formula: "EQ = ¬(a1 ⊕ b1) ∧ ¬(a0 ⊕ b0)  →  5 gates (par)",
      },
      {
        title: "De Morgan trick (4 gates!)",
        body: "Instead of two NOTs and an AND, notice ¬X ∧ ¬Y = ¬(X ∨ Y): OR the two XORs, then invert once!",
        formula: "EQ = ¬((a1 ⊕ b1) ∨ (a0 ⊕ b0))  →  2 XOR + 1 OR + 1 NOT = 4 gates",
      },
    ],
  },
];

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id);
}

/** Stars: 3 at/under par, 2 within par+2, else 1 (all require passing). */
export function starsFor(level, gatesUsed) {
  if (gatesUsed <= level.par) return 3;
  if (gatesUsed <= level.par + 2) return 2;
  return 1;
}

/**
 * Flat progression unlock watermark after solving level at `levelIndex` (0-based).
 * Levels 1–3 (NOT, AND, OR) unlock one at a time; from Level 3 onward,
 * solving a level opens up to 3 levels ahead so one puzzle never blocks you.
 */
export function unlockedAfterSolve(levelIndex, currentUnlocked, totalLevels = LEVELS.length) {
  const step = levelIndex >= 2 ? 4 : 2;
  return Math.max(currentUnlocked, Math.min(totalLevels, levelIndex + step));
}

/** Full campaign: Core (24) + Pack 2 (90) = 114 levels. */
export const LEVELS = [...LEVELS_CORE, ...LEVELS_PACK2];
applyPlayCopy(LEVELS);
for (const id of ["or-aoi", "and-oai"]) {
  const lv = getLevel(id);
  if (lv && !lv.hint) lv.hint = DE_MORGAN_HINT;
}
