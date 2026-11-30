/** Playability overlays for this chapter. */
export const COPY_ARITH = {
  gt1: {
    briefing:
      "Light Y when bit A is strictly greater than bit B. For single bits that means A=1 and B=0 — invert B, then AND with A. Start by placing the NOT on B.",
    hints: [
      {
        title: "What greater means",
        body: "Among {0,1}, A > B only when A is 1 and B is 0. Any other pair (00, 01, 11) should leave Y dark.",
      },
      {
        title: "Gate shape",
        body: "You need ¬B so the AND can demand “A high and B low.” Place NOT first, then AND.",
        formula: "Y = A ∧ ¬B",
      },
      {
        title: "Wire it",
        body: "NOT←B → AND with A → Y. Two gates, par 2.",
      },
    ],
  },

  lt1: {
    briefing:
      "Light Y when bit A is strictly less than bit B. That is the mirror of greater-than: A=0 and B=1. Invert A, then AND with B.",
    hints: [
      {
        title: "What less means",
        body: "A < B only for the pair A=0, B=1. Invert A so the AND can require “A low and B high.”",
      },
      {
        title: "Gate shape",
        body: "Place NOT on A, feed ¬A and B into AND, drive Y.",
        formula: "Y = ¬A ∧ B",
      },
      {
        title: "Wire it",
        body: "NOT←A → AND with B → Y. Two gates, par 2.",
      },
    ],
  },

  eq1b: {
    briefing:
      "Light Y when bits A and B are equal — both 1 or both 0. No XNOR chip: build equality from ANDs, ORs, and NOTs. First move: invert both inputs.",
    hints: [
      {
        title: "Two equal cases",
        body: "Equality is (both high) OR (both low). You will detect those two patterns and OR them together.",
      },
      {
        title: "Build the patterns",
        body: "AND of A and B catches 11. AND of ¬A and ¬B catches 00. OR those two results into Y.",
        formula: "Y = (A ∧ B) ∨ (¬A ∧ ¬B)",
      },
      {
        title: "Gate budget",
        body: "Two NOTs, two ANDs, one OR — five gates total. Place both NOTs first so the “both low” AND has inputs ready.",
      },
    ],
  },

  comp1: {
    briefing:
      "One-bit comparator with three outputs: GT (A>B), EQ (A=B), and LT (A<B). Exactly one should be high for every input. Drop the XNOR first for EQ, then build GT and LT around the inverted inputs.",
    hints: [
      {
        title: "Three mutually exclusive flags",
        body: "GT means A is 1 and B is 0. LT means A is 0 and B is 1. EQ means the bits match. Wire each flag to its own output pin.",
      },
      {
        title: "EQ first",
        body: "XNOR of A and B is EQ — place that chip and connect it straight to EQ. Invert A and B once each for the inequality arms.",
        formula: "EQ = A ⊙ B · GT = A ∧ ¬B · LT = ¬A ∧ B",
      },
      {
        title: "Finish GT and LT",
        body: "AND A with ¬B → GT. AND ¬A with B → LT. Five gates: one XNOR, two NOTs, two ANDs.",
      },
    ],
  },

  "ha-noxor": {
    briefing:
      "Half adder: add bits A and B. Output S is the 1-bit sum (parity / XOR) and C is the carry (both high). No XOR chip — build the classic 5-gate XOR for S, then AND A∧B for C. Start with the two NOTs.",
    hints: [
      {
        title: "Sum and carry",
        body: "S is 1 when exactly one of A,B is 1. C is 1 only when both are 1. You need both outputs wired.",
      },
      {
        title: "Carry is easy",
        body: "C is a single AND of A and B. Build that while you assemble the XOR for S from AND/OR/NOT.",
        formula: "C = A ∧ B · S = (A ∧ ¬B) ∨ (¬A ∧ B)",
      },
      {
        title: "Five-gate XOR for S",
        body: "¬A and ¬B, then (A∧¬B) and (¬A∧B), OR those into S. Reuse nothing from C’s AND — that is a third AND. Six gates total.",
      },
    ],
  },

  halfsub: {
    briefing:
      "Half subtractor: compute A − B. Difference D is A⊕B (same as half-adder sum). Borrow Bout goes high when you must borrow — A is 0 and B is 1. Place the XOR for D first, then NOT+AND for Bout.",
    hints: [
      {
        title: "Difference vs borrow",
        body: "D flips whenever A and B differ. Bout is the “can’t subtract without borrowing” flag: only the pattern A=0, B=1.",
      },
      {
        title: "Difference first",
        body: "XOR A and B straight into D. Separately invert A for the borrow path.",
        formula: "D = A ⊕ B · Bout = ¬A ∧ B",
      },
      {
        title: "Borrow gate",
        body: "AND ¬A with B → Bout. Three gates: XOR, NOT, AND.",
      },
    ],
  },

  fullsub: {
    briefing:
      "Full subtractor: A − B − Bin. Output S is the difference bit (A⊕B⊕Bin). Bout is the outgoing borrow to the next higher bit. First move: compute T = A⊕B with one XOR — that intermediate feeds both S and the borrow logic.",
    hints: [
      {
        title: "Inputs and outputs",
        body: "A and B are the bits being subtracted; Bin is borrow-in from a lower bit. S is the result bit; Bout asks the next stage for a borrow.",
      },
      {
        title: "Difference chain",
        body: "XOR A with B to get T, then XOR T with Bin for S. Two XORs handle the difference.",
        formula: "S = A ⊕ B ⊕ Bin",
      },
      {
        title: "Borrow out",
        body: "Bout = (¬A ∧ B) ∨ (¬T ∧ Bin), where T = A⊕B. Invert A and T, AND each with the borrow source (B or Bin), OR the two terms. Seven gates total.",
        formula: "Bout = (¬A ∧ B) ∨ (¬(A ⊕ B) ∧ Bin)",
      },
    ],
  },

  gt2: {
    briefing:
      "Compare two 2-bit unsigned numbers. Inputs a1,a0 and b1,b0: a1/b1 are MSBs (value 2), a0/b0 are LSBs (value 1). Light GT when A > B. High bits decide first; only when MSBs match do the LSBs break the tie. Start by comparing a1 vs b1.",
    hints: [
      {
        title: "MSB then LSB",
        body: "If a1 > b1, A is greater regardless of the low bits. If a1 < b1, A cannot be greater. Only when a1 = b1 do you look at a0 vs b0.",
      },
      {
        title: "Two winning cases",
        body: "Case 1: a1 high and b1 low. Case 2: MSBs equal (NOT of a1⊕b1) AND a0 high and b0 low. OR those cases into GT.",
        formula: "GT = (a1 ∧ ¬b1) ∨ (¬(a1 ⊕ b1) ∧ a0 ∧ ¬b0)",
      },
      {
        title: "Build order",
        body: "Invert b1 and b0. XOR a1 with b1, invert that for “MSB equal.” AND the MSB-wins term; AND the tie-break term (needs a 3-input AND from two 2-ANDs); OR them → GT.",
      },
    ],
  },

  lt2: {
    briefing:
      "Mirror of 2-bit greater-than. Inputs a1,a0 / b1,b0 — a1 and b1 are MSBs. Light LT when the unsigned value of A is strictly less than B. Compare MSBs first; LSBs only matter when the high bits match.",
    hints: [
      {
        title: "MSB then LSB",
        body: "If a1 < b1, A is less. If a1 > b1, A is not less. When MSBs match, compare a0 against b0 the same way.",
      },
      {
        title: "Two winning cases",
        body: "Case 1: ¬a1 ∧ b1. Case 2: MSBs equal and ¬a0 ∧ b0. OR into LT.",
        formula: "LT = (¬a1 ∧ b1) ∨ (¬(a1 ⊕ b1) ∧ ¬a0 ∧ b0)",
      },
      {
        title: "Build order",
        body: "Invert a1 and a0. XOR a1⊕b1 and invert for equality. AND each case, combine the three-input tie-break with two ANDs, OR → LT.",
      },
    ],
  },

  eq3: {
    briefing:
      "Light EQ when two 3-bit numbers match bit-for-bit. Inputs a2,a1,a0 and b2,b1,b0 — a2/b2 are MSBs, a0/b0 are LSBs. Equality ignores magnitude order: every corresponding pair must match. First move: XOR each pair aᵢ⊕bᵢ.",
    hints: [
      {
        title: "Per-bit match",
        body: "Three independent equalities: a2=b2, a1=b1, a0=b0. EQ is high only when all three hold.",
      },
      {
        title: "XNOR from XOR+NOT",
        body: "No XNOR chip — XOR each bit pair, then invert. That gives three match signals.",
        formula: "EQ = ¬(a2 ⊕ b2) ∧ ¬(a1 ⊕ b1) ∧ ¬(a0 ⊕ b0)",
      },
      {
        title: "Fold the ANDs",
        body: "Only two AND gates: AND two match signals, then AND that result with the third. Eight gates: 3 XOR + 3 NOT + 2 AND.",
      },
    ],
  },

  neg2: {
    briefing:
      "Two’s-complement negate of a 2-bit value: outputs n1,n0 = −B. Here n1 is the MSB and n0 the LSB. For two bits, n0 is just a wire from b0, and n1 = b1⊕b0. Place one XOR — that is the whole circuit.",
    hints: [
      {
        title: "Negate = invert + one",
        body: "Two’s complement flips every bit then adds 1. On two bits that collapses: the LSB of −B equals b0, and the MSB is b1 XOR b0.",
      },
      {
        title: "Wire the LSB",
        body: "Connect b0 straight to n0 — no gate. That frees your only XOR for the high bit.",
        formula: "n0 = b0 · n1 = b1 ⊕ b0",
      },
      {
        title: "One XOR",
        body: "XOR b1 with b0 → n1. Done. Par 1.",
      },
    ],
  },

  cla1: {
    briefing:
      "One stage of carry lookahead: compute carry-out C1 from bits A, B and carry-in C0. Generate G = A∧B forces a carry; propagate P = A⊕B passes C0 through. OR those paths into C1 — no need to wait on a ripple chain. Start with the XOR for P.",
    hints: [
      {
        title: "Generate vs propagate",
        body: "If both A and B are 1, you generate a carry regardless of C0. If exactly one is 1, you propagate whatever C0 was.",
      },
      {
        title: "Two AND terms",
        body: "G = A∧B. Propagate term = P∧C0 with P = A⊕B. OR them for C1.",
        formula: "C1 = (A ∧ B) ∨ ((A ⊕ B) ∧ C0)",
      },
      {
        title: "Four gates",
        body: "XOR → P, AND for G, AND for P∧C0, OR into C1.",
      },
    ],
  },

  inc4: {
    briefing:
      "Add one to a 4-bit nibble. Inputs b3..b0 and outputs s3..s0 are MSB→LSB (b3/s3 worth 8, b0/s0 worth 1). The +1 enters at the LSB: s0 = ¬b0, then each higher bit is XOR with the carry rippling up. Start at bit 0 with a NOT.",
    hints: [
      {
        title: "Increment from the LSB",
        body: "Adding 1 flips b0 and may produce a carry into bit 1. That carry keeps flipping bits until it hits a 0.",
      },
      {
        title: "Bit 0 and carries",
        body: "s0 = ¬b0. Carry into bit 1 is just b0 (the old LSB). Then s1 = b1⊕c1, c2 = b1∧c1, and so on up to s3.",
        formula: "s0 = ¬b0 · sₖ = bₖ ⊕ cₖ · cₖ₊₁ = bₖ ∧ cₖ",
      },
      {
        title: "Budget",
        body: "One NOT, three XORs (bits 1–3), two ANDs for the middle carries — six gates. Bit 3’s outgoing carry is unused (nibble wraps in the tests).",
      },
    ],
  },

  addsub2: {
    briefing:
      "Subtract two 2-bit unsigned numbers: A − B. Outputs D1,D0 are the difference (D1 MSB, D0 LSB); Bout is 1 when A < B (final borrow). Chain a half-subtractor on the LSB (a0−b0), then a full-subtractor on the MSB using that borrow. Start with a0⊕b0 for D0.",
    hints: [
      {
        title: "LSB then MSB",
        body: "D0 and the first borrow come from a0 − b0 (half subtract). D1 and Bout come from a1 − b1 − that borrow (full subtract).",
      },
      {
        title: "Half-sub bit 0",
        body: "D0 = a0⊕b0. Borrow0 = ¬a0 ∧ b0. Feed Borrow0 into the bit-1 stage as Bin.",
        formula: "D0 = a0 ⊕ b0 · B0 = ¬a0 ∧ b0",
      },
      {
        title: "Full-sub bit 1",
        body: "D1 = a1⊕b1⊕B0. Bout = (¬a1∧b1) ∨ (¬(a1⊕b1)∧B0). Ten gates across both stages.",
      },
    ],
  },

  mul2: {
    briefing:
      "Multiply two 2-bit unsigned numbers. Inputs a1,a0 and b1,b0 (a1/b1 MSB). Product m3..m0 is a 4-bit result, m3 MSB and m0 LSB. Form four partial products with ANDs (each ai∧bj), then combine overlaps with half-adder-style XOR/AND. First move: m0 = a0∧b0 — wire that AND straight to the LSB.",
    hints: [
      {
        title: "Partial products",
        body: "Think of pencil-and-paper multiply: a0b0 lands on m0; a1b0 and a0b1 land on the m1 column; a1b1 lands on m2 and can carry into m3.",
      },
      {
        title: "LSB and mid bits",
        body: "m0 = a0∧b0. For m1, XOR the two mid partials (a1∧b0) and (a0∧b1); their AND is a carry into the next column.",
        formula: "m0 = a0 ∧ b0 · p10 = a1 ∧ b0 · p01 = a0 ∧ b1 · p11 = a1 ∧ b1",
      },
      {
        title: "Upper bits",
        body: "Add p11 to the carry from the m1 column: XOR → m2, AND → m3. Eight gates: six ANDs (four partials + two carries) and two XORs.",
      },
    ],
  },

  add3s: {
    briefing:
      "Ripple-carry add two 3-bit numbers. Inputs a2,a1,a0 / b2,b1,b0 — index 2 is MSB. Outputs s2,s1,s0 are the sum bits (same significance) and cout is carry out of the MSB. Build a half adder on bit 0, then full adders on bits 1 and 2, chaining carry. Start with a0⊕b0 for s0.",
    hints: [
      {
        title: "Ripple structure",
        body: "Each bit stage makes a sum bit and a carry into the next higher bit. Bit 0 has no carry-in (half adder); bits 1 and 2 take the previous carry (full adders).",
      },
      {
        title: "Half adder LSB",
        body: "s0 = a0⊕b0, c1 = a0∧b0. That c1 feeds the bit-1 full adder.",
        formula: "s0 = a0 ⊕ b0 · c1 = a0 ∧ b0",
      },
      {
        title: "Full adders up",
        body: "For bit k: sₖ = aₖ⊕bₖ⊕cₖ, cₖ₊₁ = majority(aₖ,bₖ,cₖ) via two ANDs and an OR (or AND of pairs). Final c3 is cout. Twelve gates for HA+FA+FA.",
      },
    ],
  },
};
