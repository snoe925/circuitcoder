/** Playability overlays for this chapter. */
export const COPY_CODES = {
  gray2: {
    briefing:
      "Convert 2-bit binary (b1 b0) into Gray code (g1 g0). Adjacent Gray values flip only one bit. Wire g1 straight from b1, then drop one XOR for g0 = b1 ⊕ b0.",
    hints: [
      {
        title: "What Gray code needs",
        body: "Binary→Gray keeps the MSB unchanged and replaces every lower bit with the XOR of that bit and the one above it. Here that means g1 is just b1, and g0 mixes b1 with b0.",
        formula: "g1 = b1,  g0 = b1 ⊕ b0",
      },
      {
        title: "Budget check",
        body: "You get exactly one XOR. Spend it on the bit that actually changes (g0). The other output is a free wire — no gate.",
      },
      {
        title: "First move",
        body: "Place the XOR with inputs b1 and b0, route its output to g0, and drag a wire from b1 to g1.",
      },
    ],
  },

  gray3: {
    briefing:
      "Same idea as 2-bit Gray, now for b2 b1 b0 → g2 g1 g0. The top bit is a wire; each lower Gray bit is the XOR of that binary bit and its neighbor above. Two XORs total.",
    hints: [
      {
        title: "Neighbor XORs",
        body: "Gray keeps the MSB: g2 = b2. Then g1 = b2 ⊕ b1 and g0 = b1 ⊕ b0 — each bit XORed with the one to its left.",
        formula: "g2 = b2,  g1 = b2 ⊕ b1,  g0 = b1 ⊕ b0",
      },
      {
        title: "Two independent XORs",
        body: "The two XORs do not feed each other. One mixes b2 with b1; the other mixes b1 with b0. Fan-out lets b1 feed both.",
      },
      {
        title: "First move",
        body: "Wire b2 → g2. Place XOR(b2, b1) → g1 and XOR(b1, b0) → g0.",
      },
    ],
  },

  even3: {
    briefing:
      "Y should be 1 when A, B, C have an even number of 1s (0 or 2). That is even parity — the same truth as a 3-input XNOR, but you may only use XOR and NOT. XOR-chain the three inputs, then invert.",
    hints: [
      {
        title: "Even vs odd",
        body: "XOR of all three bits is 1 for an odd count of 1s. Evenness is the opposite: flip that parity bit with a NOT.",
        formula: "Y = ¬(A ⊕ B ⊕ C)",
      },
      {
        title: "XOR + NOT box",
        body: "You have two XORs and one NOT. Build the 3-bit XOR as a chain of two 2-input XORs, then put NOT on the chain output.",
      },
      {
        title: "First move",
        body: "XOR A with B. XOR that result with C. Feed the second XOR into NOT → Y.",
      },
    ],
  },

  xnor4chain: {
    briefing:
      "Y is the cascade ((A ⊙ B) ⊙ C) ⊙ D — equal-pairs folded left-to-right. Each XNOR is 1 when its two inputs match. Chain three XNORs; do not try to build a balanced tree.",
    hints: [
      {
        title: "What the chain means",
        body: "Start with A and B: XNOR says “same.” Feed that into the next XNOR with C, then again with D. The final Y is 1 when the whole fold agrees.",
        formula: "Y = ((A ⊙ B) ⊙ C) ⊙ D",
      },
      {
        title: "Strict cascade",
        body: "Budget is three XNORs. Wire them in series — output of one into an input of the next — not as parallel pairwise compares.",
      },
      {
        title: "First move",
        body: "XNOR(A, B), then XNOR(that, C), then XNOR(that, D) → Y.",
      },
    ],
  },

  busparity: {
    briefing:
      "Odd parity over a 5-wire bus A…E: P is 1 when an odd number of those wires are 1. XOR is exactly that counter mod 2. Chain four XORs left-to-right.",
    hints: [
      {
        title: "What odd parity watches",
        body: "P flips each time another input is 1. All zeros → P=0; a single 1 anywhere → P=1; two 1s → P=0 again.",
        formula: "P = A ⊕ B ⊕ C ⊕ D ⊕ E",
      },
      {
        title: "Four-XOR chain",
        body: "Five inputs need four 2-input XORs. Fold them: (((A⊕B)⊕C)⊕D)⊕E. Order of pairing does not change the result.",
      },
      {
        title: "First move",
        body: "XOR A with B, then keep XOR-ing the running result with C, then D, then E → P.",
      },
    ],
  },

  onehot3: {
    briefing:
      "Y lights only when exactly one of A, B, C is 1 (one-hot). Zero, two, or three highs must keep Y low. Think “odd parity, but reject any pair that is both high,” then AND those two checks.",
    hints: [
      {
        title: "What exactly-one means",
        body: "Valid patterns are 100, 010, and 001 only. All-zero fails; any two-or-three 1s fail. You need both “odd number of 1s” and “no two inputs share a 1.”",
        formula: "Y = (A ⊕ B ⊕ C) ∧ ¬((A∧B) ∨ (A∧C) ∨ (B∧C))",
      },
      {
        title: "Two parallel checks",
        body: "Build a 3-bit XOR parity chain (2 XORs). Separately AND each pair (AB, AC, BC), OR those pair hits together, and NOT the result. AND parity with that “no-pair” flag for Y.",
      },
      {
        title: "First move",
        body: "Place XOR(A, B) and the three pair ANDs. Leave the second XOR, the OR tree, the NOT, and the final AND for the next layer — do not wire the whole netlist at once.",
      },
    ],
  },

  zero4: {
    briefing:
      "All-zero detector: Y is 1 only when A, B, C, and D are all 0. Any high input kills Y. OR the four wires into one “anything high?” flag, then invert it — a 4-input NOR built from OR + NOT.",
    hints: [
      {
        title: "What it looks for",
        body: "You want the single pattern 0000. Equivalently: Y is the NOT of “at least one input is 1.”",
        formula: "Y = ¬(A ∨ B ∨ C ∨ D)",
      },
      {
        title: "OR tree then NOT",
        body: "Budget is three ORs and one NOT. Pair the inputs with two ORs, OR those results together, then NOT the combined OR into Y.",
      },
      {
        title: "First move",
        body: "OR(A, B) and OR(C, D). OR those two outputs, feed into NOT → Y.",
      },
    ],
  },

  allone4: {
    briefing:
      "All-one detector: Y is 1 only when A, B, C, and D are all 1. Any zero input kills Y. AND is the natural gate — fold four inputs with a three-AND tree.",
    hints: [
      {
        title: "What it looks for",
        body: "Only the pattern 1111 should light Y. That is exactly the AND of every input.",
        formula: "Y = A ∧ B ∧ C ∧ D",
      },
      {
        title: "Three-AND tree",
        body: "Two-input ANDs only: pair A with B and C with D, then AND those two results. Three ANDs total — that is par.",
      },
      {
        title: "First move",
        body: "AND(A, B) and AND(C, D), then AND those outputs → Y.",
      },
    ],
  },
};
