/** Playability overlays for Core (First Gates → Building Blocks). */
export const COPY_CORE = {
  not: {
    briefing:
      "Flip input A into output Y: when A is 0, Y should be 1, and when A is 1, Y should be 0. Grab one NOT from the Parts bar, wire A's right-side output into NOT's left input, then wire NOT's output into Y. Click A to toggle and hit Check solution when the truth table lights green.",
    hints: [
      {
        title: "What NOT does",
        body: "A NOT gate is an inverter — one input, one output, and the output is always the opposite of the input.",
        formula: "Y = ¬A",
      },
      {
        title: "Parts and pins",
        body: "You only need the single NOT allowed on this level. Signal flows left → right: input pins are on the left of a gate, outputs on the right.",
      },
      {
        title: "Wire it up",
        body: "Place NOT, drag a wire from A to NOT's input, then from NOT's output to Y. Toggle A a few times — Y should always disagree with A.",
      },
    ],
  },

  and: {
    briefing:
      "Make Y light only when both switches are on: Y is 1 only if A and B are both 1. Place one AND gate, wire A into one left pin and B into the other, then connect the AND's output to Y.",
    hints: [
      {
        title: "Both must agree",
        body: "Think of a safe that needs two keys turned at once. If either A or B is 0, Y stays 0.",
        formula: "Y = A ∧ B",
      },
      {
        title: "Two inputs, one output",
        body: "AND has two left-side inputs and one right-side output. Order of A vs B on the pins does not matter.",
      },
      {
        title: "First move",
        body: "Drop one AND, wire A and B into its two inputs, wire the output to Y, then click A/B to walk the truth table.",
      },
    ],
  },

  or: {
    briefing:
      "Light Y whenever at least one switch is on: Y is 1 if A is 1, or B is 1, or both. Place one OR gate, wire A and B into its inputs, and connect its output to Y. Watch the truth-table row highlight as you click the inputs.",
    hints: [
      {
        title: "Either (or both)",
        body: "OR is the opposite of picky: only the 00 row should leave Y dark. Any 1 on A or B turns Y on.",
        formula: "Y = A ∨ B",
      },
      {
        title: "One gate does it",
        body: "A single OR with two inputs is enough. Wire A and B to the left pins; the right pin feeds Y.",
      },
      {
        title: "Check with clicks",
        body: "Toggle A alone, B alone, then both. Three of the four rows should show Y = 1; only 00 stays 0.",
      },
    ],
  },

  xor1: {
    briefing:
      "Build 'one or the other, but not both': Y is 1 when A and B differ, and 0 when they match. Place one XOR gate, wire A and B in, and wire the output to Y. Compare with OR — XOR goes dark on the 11 row.",
    hints: [
      {
        title: "Exclusive means different",
        body: "XOR lights when exactly one input is 1. Matching pairs (00 and 11) leave Y at 0 — like a hallway light with two switches.",
        formula: "Y = A ⊕ B",
      },
      {
        title: "Meet the XOR part",
        body: "You are allowed one XOR. It has two inputs and one output, same pin layout as AND/OR.",
      },
      {
        title: "Spot the difference from OR",
        body: "Wire A and B into XOR → Y. Click both inputs on: OR would stay 1, but XOR should drop to 0.",
      },
    ],
  },

  xor: {
    briefing:
      "Rebuild XOR without an XOR part — only AND, OR, and NOT. Y should be 1 when A and B differ. Start by making ¬A and ¬B with NOTs, then think about the two cases 'A on and B off' and 'A off and B on' before combining them.",
    hints: [
      {
        title: "When is XOR true?",
        body: "Y is 1 in exactly two situations: A is 1 while B is 0, or A is 0 while B is 1. Matching inputs keep Y at 0.",
        formula: "Y = (A ∧ ¬B) ∨ (¬A ∧ B)",
      },
      {
        title: "Two branches, then OR",
        body: "Build each 'different' case with an AND that mixes a raw input with the inverted other input. OR those two AND results into Y.",
      },
      {
        title: "Build order",
        body: "Place two NOTs first (¬A, ¬B), then two ANDs for the branches, then one OR into Y. Par is 5 gates.",
      },
    ],
  },

  nand1: {
    briefing:
      "Meet NAND — 'NOT-AND' with the little inversion bubble on its tip. Y is 1 in every case except when A and B are both 1. Place one NAND, wire A and B in, connect to Y, and explore the truth table.",
    hints: [
      {
        title: "Almost always on",
        body: "NAND is the inverse of AND: wherever AND would output 1, NAND outputs 0, and vice versa. Only the 11 row is 0.",
        formula: "Y = ¬(A ∧ B)",
      },
      {
        title: "Why it matters",
        body: "NAND is universal — every other gate can be built from NANDs alone. This level just asks you to place one and wire it.",
      },
      {
        title: "Wire and poke",
        body: "One NAND: A and B on the left, Y on the right. Toggle until you see Y drop only when both inputs are 1.",
      },
    ],
  },

  "nand-build": {
    briefing:
      "See inside NAND by building it from AND + NOT. Wire A and B into an AND, then send that AND's output through a NOT into Y. You should match the NAND truth table: Y is 0 only on the 11 row.",
    hints: [
      {
        title: "NAND = NOT of AND",
        body: "First compute the AND of A and B, then invert that single bit. The inversion is what puts the bubble on a real NAND symbol.",
        formula: "Y = ¬(A ∧ B)",
      },
      {
        title: "Two parts only",
        body: "You have one AND and one NOT. AND takes both inputs; NOT takes only the AND's output — not A or B directly.",
      },
      {
        title: "Build order",
        body: "Place AND, wire A and B in. Place NOT after it, wire AND → NOT → Y. Check that 11 is the only row with Y = 0.",
      },
    ],
  },

  "not-nand": {
    briefing:
      "Turn one NAND into a NOT by tying both of its inputs to the same signal A. Wire A into both left pins of the NAND, then wire the output to Y. When A=0 you get 1; when A=1 you get 0.",
    hints: [
      {
        title: "Same signal twice",
        body: "NAND needs two inputs. If both see A, you are computing A NAND A — which is exactly ¬A.",
        formula: "Y = A ⊼ A = ¬A",
      },
      {
        title: "Fan-out from A",
        body: "Drag two wires from A's output: one to each NAND input pin. Do not leave an input floating.",
      },
      {
        title: "Finish the path",
        body: "After both pins share A, connect the NAND's output to Y and toggle A — Y should always invert it.",
      },
    ],
  },

  "and-nand": {
    briefing:
      "Recover AND from NAND: NAND is already ¬(A∧B), so invert that result once more. Wire A and B into a first NAND, then invert its output with a second NAND whose inputs are tied together (the NOT-from-NAND trick).",
    hints: [
      {
        title: "Double negation",
        body: "AND is NAND with the bubble cancelled. Invert a NAND's output and you get AND back.",
        formula: "Y = ¬(A ⊼ B) = A ∧ B",
      },
      {
        title: "Two NANDs, two jobs",
        body: "NAND #1 mixes A and B. NAND #2 is a tied-input inverter hanging off NAND #1's output.",
      },
      {
        title: "Build order",
        body: "Place the mixing NAND (A, B → D). Place the inverter NAND with both inputs from D, output to Y. Par is 2.",
      },
    ],
  },

  "or-nand": {
    briefing:
      "Build OR from three NANDs using De Morgan: invert A, invert B, then NAND those two inverted signals. Place a tied NAND on A, a tied NAND on B, and feed both results into a third NAND into Y.",
    hints: [
      {
        title: "De Morgan intuition",
        body: "OR is 0 only when both inputs are 0 — that is, when ¬A and ¬B are both 1. NAND of those two inverted bits gives OR.",
        formula: "A ∨ B = (¬A) ⊼ (¬B)",
      },
      {
        title: "Three NANDs",
        body: "Two gates act as NOTs (tie both inputs to A, and both to B). The third NAND combines those two inverted lines.",
      },
      {
        title: "Build order",
        body: "Build ¬A and ¬B first with tied NANDs, then NAND(¬A, ¬B) → Y. Par is 3.",
      },
    ],
  },

  nand: {
    briefing:
      "Capstone: XOR from only four NAND gates. First compute D = A NAND B. Then make E = A NAND D and F = B NAND D. Finally Y = E NAND F. Wire those four stages and verify Y is 1 only when A and B differ.",
    hints: [
      {
        title: "Reuse the shared NAND",
        body: "Start with one NAND of A and B — call it D. That single bit is the seed for both XOR branches.",
        formula: "D = A ⊼ B",
      },
      {
        title: "Cross with D",
        body: "NAND A with D, and NAND B with D. Those two results are 1 on opposite 'one-hot' cases of A/B.",
      },
      {
        title: "Combine into Y",
        body: "NAND those two intermediate outputs together into Y. Four NANDs total — that is par.",
        formula: "Y = (A ⊼ D) ⊼ (B ⊼ D)",
      },
    ],
  },

  nor1: {
    briefing:
      "Meet NOR — 'NOT-OR'. Y is 1 only when both A and B are 0; any high input forces Y to 0. Place one NOR, wire A and B in, connect to Y, and walk the truth table. NOR is universal, just like NAND.",
    hints: [
      {
        title: "Only 00 is alive",
        body: "NOR is the inverse of OR. Wherever OR would be 1, NOR is 0. The single 1 in the table sits on the 00 row.",
        formula: "Y = ¬(A ∨ B)",
      },
      {
        title: "One part",
        body: "Drop a single NOR from Parts. Two left inputs for A and B, one right output to Y.",
      },
      {
        title: "Compare with NAND",
        body: "NAND stays high until both inputs are 1. NOR stays low until both inputs are 0. Toggle to feel the difference.",
      },
    ],
  },

  "not-nor": {
    briefing:
      "Make a NOT from one NOR by tying both inputs to A — the same trick as with NAND. Wire A into both NOR pins and send the output to Y so Y = ¬A.",
    hints: [
      {
        title: "Tied inputs invert",
        body: "A NOR A is the same as NOT A: when A is 0 both inputs are 0 so NOR outputs 1; when A is 1, NOR outputs 0.",
        formula: "Y = A ⊽ A = ¬A",
      },
      {
        title: "Fan-out",
        body: "Two wires from A into the two NOR inputs. Leave none disconnected.",
      },
      {
        title: "Close the loop",
        body: "NOR output → Y. Toggle A; Y should flip every time.",
      },
    ],
  },

  "or-nor": {
    briefing:
      "Recover OR from NOR in two gates: NOR is already ¬(A∨B), so invert that output once. Wire A and B into a first NOR, then invert with a second tied-input NOR into Y.",
    hints: [
      {
        title: "Cancel the bubble",
        body: "OR is NOR with an extra inversion on the result. Double negation brings OR back.",
        formula: "Y = ¬(A ⊽ B) = A ∨ B",
      },
      {
        title: "Mixer then inverter",
        body: "NOR #1 takes A and B. NOR #2 ties both inputs to that first output (your NOT-from-NOR).",
      },
      {
        title: "Build order",
        body: "Place mixer NOR (A, B → D), then tied NOR (D, D → Y). Par is 2.",
      },
    ],
  },

  "and-nor": {
    briefing:
      "Build AND from three NORs with De Morgan: invert A, invert B, then NOR the inverted pair. Two tied NORs make ¬A and ¬B; a third NOR combines them into Y = A ∧ B.",
    hints: [
      {
        title: "De Morgan for AND",
        body: "AND is true when both inputs are 1 — equivalently, when ¬A and ¬B are both 0. NOR of those inverted bits is AND.",
        formula: "A ∧ B = (¬A) ⊽ (¬B)",
      },
      {
        title: "Three NORs",
        body: "Two tied NORs invert A and B. The third NOR takes those two inverted signals as its inputs.",
      },
      {
        title: "Build order",
        body: "¬A and ¬B first, then NOR(¬A, ¬B) → Y. Par is 3.",
      },
    ],
  },

  nor: {
    briefing:
      "Build XOR from NOR gates only (par 6). Invert A and B with tied NORs, form the two 'different' cases with NORs against the opposite raw inputs, NOR those cases together, then invert once more into Y.",
    hints: [
      {
        title: "XOR still means differ",
        body: "You want Y = 1 when exactly one of A or B is 1. With only NOR, plan inversions first, then the two exclusive branches.",
        formula: "Y = (A ∧ ¬B) ∨ (¬A ∧ B)",
      },
      {
        title: "Skeleton with NORs",
        body: "Make ¬A and ¬B (tied NORs). Then T1 = ¬A ⊽ B and T2 = A ⊽ ¬B capture the exclusive cases in NOR form.",
      },
      {
        title: "Combine and invert",
        body: "NOR T1 with T2, then invert that result with one more tied NOR into Y. Six NORs is the par path (a 5-NOR layout also exists).",
      },
    ],
  },

  xnor1: {
    briefing:
      "Meet XNOR — equality in one bit. Y is 1 when A and B match (00 or 11) and 0 when they differ. Place one XNOR, wire A and B in, and connect to Y.",
    hints: [
      {
        title: "Opposite of XOR",
        body: "Wherever XOR is 1, XNOR is 0. Matching inputs light Y; mismatched inputs darken it — a 1-bit equality check.",
        formula: "Y = ¬(A ⊕ B)",
      },
      {
        title: "One gate",
        body: "A single XNOR part is enough. Same two-input layout as XOR.",
      },
      {
        title: "Quick check",
        body: "Wire A, B → XNOR → Y. Both off or both on should show Y = 1; mixed inputs show Y = 0.",
      },
    ],
  },

  xnor: {
    briefing:
      "Build XNOR (equality) from AND, OR, and NOT. Y should be 1 when A equals B. Make the 'both 1' case with AND, the 'both 0' case with AND of the inverted inputs, then OR those cases into Y.",
    hints: [
      {
        title: "Equal means two cases",
        body: "A and B match when both are 1, or both are 0. Those are the only rows where Y should light.",
        formula: "Y = (A ∧ B) ∨ (¬A ∧ ¬B)",
      },
      {
        title: "Mirror of the XOR build",
        body: "Same parts as XOR-from-scratch, but the AND branches use (A, B) and (¬A, ¬B) instead of the mixed pairs.",
      },
      {
        title: "Build order",
        body: "NOTs for ¬A and ¬B, two ANDs for the match cases, one OR into Y. Par is 5.",
      },
    ],
  },

  halfadder: {
    briefing:
      "Add two 1-bit numbers A + B. Output S is the sum bit (A XOR B) and C is the carry (A AND B) — because 1+1 is 10 in binary. Place one XOR into S and one AND into C; you may use XOR directly now.",
    hints: [
      {
        title: "Two results from one add",
        body: "A half adder has no carry-in. S is the low bit of the sum; C is the high bit that fires only on 1+1.",
        formula: "S = A ⊕ B,  C = A ∧ B",
      },
      {
        title: "Two independent gates",
        body: "XOR handles S; AND handles C. They share inputs A and B but do not feed each other.",
      },
      {
        title: "Wire both outputs",
        body: "Fan A and B into both gates. XOR → S, AND → C. Par is 2 — check all four input rows.",
      },
    ],
  },

  fulladder: {
    briefing:
      "Add three bits: A, B, and carry-in Cin. S is the sum bit A ⊕ B ⊕ Cin; Cout is 1 when at least two of the three inputs are 1. Compute T = A ⊕ B first, reuse T for S = T ⊕ Cin, and build Cout from the partial carries.",
    hints: [
      {
        title: "Reuse T = A ⊕ B",
        body: "Let T = A ⊕ B. Then S = T ⊕ Cin. Carry pieces are (A ∧ B) and (T ∧ Cin); OR them for Cout.",
        formula: "S = A ⊕ B ⊕ Cin",
      },
      {
        title: "Two half-adder stages in spirit",
        body: "Conceptually this is two half adders plus an OR — but build it from XOR/AND/OR here. You will drop HA and FA chips together on the next puzzle.",
      },
      {
        title: "Build order",
        body: "XOR for T, XOR for S, two ANDs for the carry pieces, one OR into Cout. Par is 5.",
      },
    ],
  },

  add2: {
    briefing:
      "Add two 2-bit unsigned numbers a1a0 + b1b0. Outputs s1 s0 are the sum (s1 MSB) and cout is carry out of the high bit. Use your unlocked chips: Half Adder on the low bits, Full Adder on the high bits with that carry. Inputs order: a1, a0, b1, b0.",
    hints: [
      {
        title: "Ripple carry",
        body: "Each bit stage makes a sum bit and a carry into the next higher bit. Bit 0 has no carry-in (half adder); bit 1 takes the previous carry (full adder).",
        formula: "HA on LSB → FA on MSB",
      },
      {
        title: "Half adder LSB",
        body: "Drop HA on a0 and b0. Wire HA.S to s0 and HA.C into the FA carry-in.",
        formula: "s0 = a0 ⊕ b0,  c1 = a0 ∧ b0",
      },
      {
        title: "Full adder MSB",
        body: "Drop FA on a1, b1, and c1. Wire FA.S to s1 and FA.Cout to cout. Par is 2 chips.",
      },
    ],
  },

  mux: {
    briefing:
      "Build a 2:1 multiplexer: when selector S is 0, Y copies A; when S is 1, Y copies B. Gate A with ¬S, gate B with S, then OR the two branches into Y. Inputs on the bench are ordered A, B, S.",
    hints: [
      {
        title: "Selector picks a lane",
        body: "Think of a railway switch. S chooses which data input reaches Y — never both at once in a clean design.",
        formula: "Y = (A ∧ ¬S) ∨ (B ∧ S)",
      },
      {
        title: "Two gated paths",
        body: "AND A with ¬S (pass-A when S=0). AND B with S (pass-B when S=1). OR those AND outputs into Y.",
      },
      {
        title: "Build order",
        body: "One NOT on S, two ANDs for the lanes, one OR into Y. Par is 4. Verify both S=0 and S=1 rows.",
      },
    ],
  },

  majority: {
    briefing:
      "Y should be 1 when at least two of A, B, and C are 1 — a 2-of-3 vote. AND each pair (A∧B, A∧C, B∧C), then OR those three pair-results together into Y (chain two 2-input ORs).",
    hints: [
      {
        title: "Pairs cover 'at least two'",
        body: "If any pair is both 1, you already have a majority. Checking all three pairs catches every winning combination.",
        formula: "Y = (A∧B) ∨ (A∧C) ∨ (B∧C)",
      },
      {
        title: "Three ANDs, then ORs",
        body: "You need an AND per pair. Combine the three AND outputs with OR gates (two 2-input ORs chained is fine).",
      },
      {
        title: "Build order",
        body: "Place the three pair ANDs first, OR two of them, OR that result with the third into Y. Par is 5.",
      },
    ],
  },

  compare: {
    briefing:
      "Say when two 2-bit numbers match: EQ is 1 only if a1a0 equals b1b0. Compare the high bits (a1 with b1) and low bits (a0 with b0) for equality, then AND those bit-equalities. Inputs order: a1, a0, b1, b0.",
    hints: [
      {
        title: "Match both bit positions",
        body: "The whole numbers are equal only when the high bits match and the low bits match. One mismatch anywhere forces EQ to 0.",
        formula: "EQ = (a1 ≡ b1) ∧ (a0 ≡ b0)",
      },
      {
        title: "Equality per bit",
        body: "XNOR (or ¬XOR) of a bit-pair is 1 when that pair matches. Build equality for (a1,b1) and for (a0,b0).",
      },
      {
        title: "AND the bit checks",
        body: "AND the two bit-equality results into EQ. With XOR available, ¬(a⊕b) per pair plus a final AND is a clean par-5 path.",
      },
    ],
  },
};
