/** Playability overlays for this chapter. */
export const COPY_DEMORGAN = {
  "or-aoi": {
    briefing:
      "Make Y behave like OR — high when A or B (or both) is high — without using an OR gate. De Morgan's trick: flip the combine (AND instead of OR), negate both inputs, then negate the result. First move: place two NOTs and invert A and B.",
    hints: [
      {
        title: "Flip, negate, negate",
        body: "In words: 'A or B' is the same as 'not (not-A and not-B)'. Negating the whole statement flips AND ↔ OR and puts a NOT on each input — then you need one more NOT on the output to undo the outer negation.",
        formula: "A ∨ B = ¬(¬A ∧ ¬B)",
      },
      {
        title: "Sandwich an AND",
        body: "You have AND ×1 and NOT ×3. Invert A and B first, feed both inverted signals into the AND, then invert the AND's output into Y. Don't skip an input invert — both sides need a NOT.",
      },
      {
        title: "Wire order",
        body: "NOT(A) and NOT(B) → AND → NOT → Y. That uses all four gates at par.",
      },
    ],
  },

  "and-oai": {
    briefing:
      "Make Y behave like AND — high only when both A and B are high — without using an AND gate. De Morgan's dual: flip the combine (OR instead of AND), negate both inputs, then negate the result. First move: invert A and B with two NOTs.",
    hints: [
      {
        title: "Flip, negate, negate",
        body: "In words: 'A and B' is the same as 'not (not-A or not-B)'. Negating the whole statement flips AND ↔ OR and puts a NOT on each input — then one more NOT on the output restores the original meaning.",
        formula: "A ∧ B = ¬(¬A ∨ ¬B)",
      },
      {
        title: "Sandwich an OR",
        body: "Budget is OR ×1 and NOT ×3. Invert both inputs, OR the inverted signals together, then invert that OR into Y. Inverting only one input breaks the dual.",
      },
      {
        title: "Wire order",
        body: "NOT(A) and NOT(B) → OR → NOT → Y. Four gates at par.",
      },
    ],
  },

  "xnor-x": {
    briefing:
      "Y should be 1 when A and B match (both 0 or both 1) — that's XNOR, also called equivalence. You already know XOR is 1 when they differ; flip that result with a NOT. First move: XOR A with B.",
    hints: [
      {
        title: "Equal means not-different",
        body: "XNOR is the opposite of XOR. If A⊕B tells you 'they differ', then ¬(A⊕B) tells you 'they match'.",
        formula: "Y = ¬(A ⊕ B)",
      },
      {
        title: "Two-gate remix",
        body: "Place one XOR, wire A and B into it, then feed the XOR into a NOT and that NOT into Y. Budget is XOR ×1 and NOT ×1 — that's the whole circuit.",
      },
    ],
  },

  xor3: {
    briefing:
      "P should be 1 when an odd number of A, B, C are 1 — three-bit odd parity. XOR is associative, so you chain them: fold two inputs, then fold in the third. First move: XOR A with B.",
    hints: [
      {
        title: "Chain, don't expand",
        body: "A multi-input XOR is just pairwise XORs in a row. You do not need a big sum-of-products — two XOR gates are enough for three bits.",
        formula: "P = A ⊕ B ⊕ C",
      },
      {
        title: "Fold then fold",
        body: "XOR A and B into a running parity. Feed that result and C into a second XOR; wire that to P. Order of inputs does not matter because XOR associates.",
      },
    ],
  },

  xnor3: {
    briefing:
      "Y should be 1 when an even number of A, B, C are 1 — even parity, the flip of three-way XOR. Build the odd-parity chain first, then invert. First move: XOR A with B, same as the previous level.",
    hints: [
      {
        title: "Even = not odd",
        body: "Odd parity of three bits is A⊕B⊕C. Evenness is just that result inverted: Y is high when zero or two of the inputs are high.",
        formula: "Y = ¬(A ⊕ B ⊕ C)",
      },
      {
        title: "Chain, then NOT",
        body: "Use two XORs to fold A, B, C into odd parity, then put a NOT on that signal into Y. Budget is XOR ×2 and NOT ×1.",
      },
      {
        title: "Don't invert early",
        body: "Keep the chain as pure XOR until the end — one NOT on the final parity is enough. Inverting a middle hop flips even/odd for the rest of the chain.",
      },
    ],
  },

  parity4: {
    briefing:
      "P is odd parity over a nibble: 1 when an odd count of A–D is high. Keep chaining XORs — each new bit folds into the running parity. First move: XOR A with B to start the fold.",
    hints: [
      {
        title: "Same chain, one more bit",
        body: "Four-bit parity is three pairwise XORs. Each XOR mixes one more input into the running odd/even tally. You never need AND/OR trees for this.",
        formula: "P = A ⊕ B ⊕ C ⊕ D",
      },
      {
        title: "Fold left to right",
        body: "XOR A⊕B, then fold C, then fold D — three XORs total. Wire the last XOR to P. Any pairing order works; a straight chain is simplest.",
      },
    ],
  },

  parity5: {
    briefing:
      "Odd parity over five bits A–E: P is 1 when an odd number of them are high (32 test rows). Extend the XOR chain one more hop. First move: start folding with XOR(A, B).",
    hints: [
      {
        title: "Width n needs n−1 XORs",
        body: "Five inputs → four XORs in a chain. Parity stays associative at any width: keep a running XOR and fold each new bit in turn.",
        formula: "P = A ⊕ B ⊕ C ⊕ D ⊕ E",
      },
      {
        title: "Keep folding",
        body: "Build A⊕B, fold C, fold D, fold E. The final XOR goes to P. Resist expanding into product terms — the chain is the par path.",
      },
    ],
  },

  nand5: {
    briefing:
      "Y is a five-input NAND: 0 only when A–E are all 1, otherwise 1. Build the big AND as a tree (or chain) of two-input ANDs, then invert once at the end. First move: AND A with B.",
    hints: [
      {
        title: "AND tree, then NOT",
        body: "A wide NAND is ¬(A∧B∧C∧D∧E). You have AND ×4 and NOT ×1 — use the ANDs to combine all five inputs, then one NOT on the combined signal into Y.",
        formula: "Y = ¬(A ∧ B ∧ C ∧ D ∧ E)",
      },
      {
        title: "Fold with ANDs",
        body: "Chain or tree the four ANDs so every input participates (e.g. (((A∧B)∧C)∧D)∧E). Invert only the final AND — early NOTs would change the function.",
      },
      {
        title: "Output invert",
        body: "When the five-way AND is ready, NOT it into Y. Y should stay 1 unless every input is 1.",
      },
    ],
  },
};
