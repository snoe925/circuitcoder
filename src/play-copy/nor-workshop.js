/** Playability overlays for this chapter. */
export const COPY_NOR_WS = {
  "xnor-nor": {
    briefing:
      "Make Y an XNOR of A and B using only NOR gates (par 7). XNOR is “equal”: Y is 1 when A and B match. Reminder: a tied-input NOR is NOT, and NOR+NOR rebuilds OR and AND via the De Morgan dual. First move: build the six-NOR XOR of A and B, then invert that result with one more tied NOR.",
    hints: [
      {
        title: "XNOR is inverted XOR",
        body: "Equality is the opposite of difference. If you already know a NOR-only XOR, one extra invert turns it into XNOR. Tie both inputs of a NOR to invert a signal.",
        formula: "Y = ¬(A ⊕ B)",
      },
      {
        title: "NOR toolbox",
        body: "NOT(x) = NOR(x,x). OR is NOR followed by that tied NOT. AND inverts both inputs, then NORs them (¬(¬A ∨ ¬B) = A ∧ B). Budget seven NORs: six for XOR, one to invert the XOR output onto Y.",
        formula: "NOT = x⊽x · AND = (¬A)⊽(¬B) · OR = ¬(A⊽B)",
      },
      {
        title: "Build order",
        body: "Start with tied NORs on A and on B to get ¬A and ¬B. Form the two AND-like arms of XOR, NOR those arms together, then tie-NOR once more for the XOR bit. A final tied NOR on that bit drives Y as XNOR.",
      },
    ],
  },

  "mux-nor": {
    briefing:
      "Build a 2:1 mux: Y selects A when S=0 and B when S=1, using only NOR (par 9). Think of the classic form (A ∧ ¬S) ∨ (B ∧ S), then replace every NOT/AND/OR with NOR duals. Tied-input NOR is NOT; AND needs inverted inputs then a NOR; OR is NOR plus a tied NOT. First move: invert S with a tied NOR so you have both S and ¬S for the two select arms.",
    hints: [
      {
        title: "Select with two AND arms",
        body: "When S is low, pass A; when S is high, pass B. That is an AND of A with ¬S, an AND of B with S, then OR the two terms into Y. You only have NOR, so each of those blocks becomes a short NOR chain.",
        formula: "Y = (A ∧ ¬S) ∨ (B ∧ S)",
      },
      {
        title: "Gate costs in NOR",
        body: "NOT → 1 tied NOR. Each AND → 3 (invert both inputs, then NOR). OR → 2 (NOR, then tied NOT). Sharing the select invert keeps you near par 9. Place NOR(S,S) first so both data arms can use S / ¬S.",
        formula: "NOT→1 · AND→3 · OR→2",
      },
      {
        title: "Assemble the arms",
        body: "Build A∧¬S and B∧S with the AND-from-NOR pattern, then OR-from-NOR those two results into Y. Fan-out is free: one ¬S can feed more than one gate if you share it.",
      },
    ],
  },

  "demux-nor": {
    briefing:
      "Steer data D onto Y0 or Y1 with select S, using only NOR (par 7). Y0 gets D when S=0; Y1 gets D when S=1 — two steered ANDs, no OR. Tied-input NOR is your NOT; AND is De Morgan’s dual: invert both inputs, then NOR. First move: make ¬S with NOR(S,S), then build D∧¬S for Y0 and D∧S for Y1.",
    hints: [
      {
        title: "Two steered copies of D",
        body: "A 1:2 demux does not merge paths — it gates D onto exactly one output. Y0 is D enabled by ¬S; Y1 is D enabled by S. Both enables are AND-shaped.",
        formula: "Y0 = D ∧ ¬S · Y1 = D ∧ S",
      },
      {
        title: "AND from NOR",
        body: "AND(x,y) = NOR(¬x, ¬y). Each AND therefore costs three NORs if you build fresh inverters. Budget one NOT for S plus two ANDs (about seven NORs). Start with the tied NOR on S.",
        formula: "AND(x,y) = (¬x) ⊽ (¬y)",
      },
      {
        title: "Wire the outputs",
        body: "After ¬S exists, finish D∧¬S into Y0 and D∧S into Y1. Reuse ¬D / ¬S with fan-out where both arms need the same invert so you stay inside the NOR×7 budget.",
      },
    ],
  },

  "ha-nor": {
    briefing:
      "Half-add A and B with NOR only: sum S is XOR, carry C is AND (par 9). Reminder: tied-input NOR = NOT; OR is NOR then that NOT; AND inverts both inputs and NORs them. First move: grow the six-NOR XOR for S, then spend three more NORs on AND(A,B) for C — share the input inverters if you can.",
    hints: [
      {
        title: "Sum and carry roles",
        body: "S flips when exactly one input is 1 (XOR). C rises only when both are 1 (AND). Build those two functions side by side from NOR duals; they share A and B as inputs.",
        formula: "S = A ⊕ B · C = A ∧ B",
      },
      {
        title: "NOR costs",
        body: "The familiar six-NOR XOR covers S. AND-from-NOR is three gates: ¬A, ¬B, then NOR(¬A,¬B). That is nine NORs if the inverters are not shared across sum and carry — still within par.",
        formula: "XOR→6 · AND→3",
      },
      {
        title: "First layer",
        body: "Place tied NORs on A and on B to get ¬A and ¬B. Use those (or fresh copies) in the XOR arms for S, and NOR ¬A with ¬B for carry C. Connect S and C to the output terminals and check.",
      },
    ],
  },
};
