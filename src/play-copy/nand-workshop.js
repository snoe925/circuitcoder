/** Playability overlays for this chapter. */
export const COPY_NAND_WS = {
  "xnor-nand": {
    briefing:
      "Make Y an XNOR of A and B — high when the inputs match — using only NAND gates (budget 5). A tied-input NAND is a NOT, so you can invert anything you build. Start by assembling the classic 4-NAND XOR of A and B; the fifth NAND inverts that XOR into XNOR.",
    hints: [
      {
        title: "XNOR is inverted XOR",
        body: "XNOR is just NOT(XOR). With NANDs only, remember: tie both inputs of a NAND together to get NOT, and you can rebuild AND/OR from NAND pairs via De Morgan when you need them.",
        formula: "Y = ¬(A ⊕ B)",
      },
      {
        title: "Build XOR first",
        body: "Spend four NANDs on A⊕B: one NAND of A and B feeds two “arm” NANDs (each mixes one input with that mid signal), then a final NAND merges the arms. That block is the familiar 4-NAND XOR.",
      },
      {
        title: "Invert the XOR",
        body: "Feed the XOR result into both pins of a fifth NAND. That tied NAND is a NOT, so Y becomes XNOR. Wire Y to the output.",
      },
    ],
  },

  "mux-nand": {
    briefing:
      "Build a 2:1 multiplexer: Y equals A when S is 0 and B when S is 1, using only NAND gates (budget 8). Think of the usual NOT–AND–OR mux, then replace each gate with NAND equivalents — a tied NAND is NOT, and NAND+NAND can make AND or OR via De Morgan. First invent ¬S with a tied NAND on S.",
    hints: [
      {
        title: "Mux shape in English",
        body: "You want Y = (¬S ∧ A) ∨ (S ∧ B). Every NOT, AND, and OR here must be built from NANDs: tie both inputs for NOT; NAND then invert for AND; invert both inputs then NAND for OR (De Morgan).",
        formula: "Y = (¬S ∧ A) ∨ (S ∧ B)",
      },
      {
        title: "Budget the pieces",
        body: "Plan the gate count before wiring: ¬S costs 1 NAND, each AND costs 2, and the final OR costs 3 — eight NANDs total. Build ¬S first, then the two select arms (¬S∧A) and (S∧B).",
      },
      {
        title: "OR the arms with NANDs",
        body: "Invert each arm with a tied NAND, NAND those two inverted signals together, and that last NAND is the OR of the arms. Connect it to Y.",
      },
    ],
  },

  "demux-nand": {
    briefing:
      "Build a 1:2 demultiplexer: steer data D to Y0 or Y1 according to select S, using only NAND gates (budget 5). Y0 should carry D when S=0; Y1 when S=1. A tied-input NAND is NOT, and NAND+NAND makes AND via De Morgan. Start by making ¬S with a tied NAND.",
    hints: [
      {
        title: "Two steered ANDs",
        body: "A demux is two AND gates sharing D: Y0 = ¬S ∧ D and Y1 = S ∧ D. With NANDs only, invert by tying both inputs of a NAND, and build each AND as NAND followed by a tied-NAND invert.",
        formula: "Y0 = ¬S ∧ D,  Y1 = S ∧ D",
      },
      {
        title: "Share one NOT",
        body: "Make ¬S once (one tied NAND on S). Then build ¬S∧D for Y0 and S∧D for Y1 — each AND is two NANDs — for five NANDs in all.",
      },
      {
        title: "Wire the outputs",
        body: "NAND ¬S with D, then invert that mid-signal to get Y0. NAND S with D, invert for Y1. Connect those inverted results to the two outputs.",
      },
    ],
  },

  "ha-nand": {
    briefing:
      "Build a half adder with only NAND gates (budget 6): sum S is A⊕B and carry C is A∧B. Tied-input NAND is NOT, and two NANDs make AND. Start with the 4-NAND XOR for S; the remaining two NANDs build the carry AND.",
    hints: [
      {
        title: "Two jobs, one part type",
        body: "Half adders need XOR for sum and AND for carry. Both are possible from NAND alone: the classic 4-NAND XOR for S, and NAND-then-invert (De Morgan / double negation) for C.",
        formula: "S = A ⊕ B,  C = A ∧ B",
      },
      {
        title: "Spend four on XOR",
        body: "Assemble A⊕B with four NANDs the same way as elsewhere in this chapter, and drive output S from that block. That leaves two NANDs for carry.",
      },
      {
        title: "Carry is NAND + NOT",
        body: "NAND A with B, then feed that result into both pins of a second NAND. The tied second gate inverts the NAND into AND — that is carry C.",
      },
    ],
  },

  "and3-nand": {
    briefing:
      "Build a 3-input AND so Y is high only when A, B, and C are all high, using only NAND gates (budget 4). Recall that a tied-input NAND is NOT, so NAND followed by that invert is a 2-input AND. First NAND A with B, invert to get A∧B, then fold in C the same way.",
    hints: [
      {
        title: "Chain two ANDs",
        body: "Y = (A ∧ B) ∧ C. Each 2-input AND is two NANDs: one NAND of the pair, then a tied-input NAND that inverts it back to AND. De Morgan is why NAND+NAND recovers AND.",
        formula: "Y = (A ∧ B) ∧ C",
      },
      {
        title: "First pair",
        body: "NAND A and B together, then tie both inputs of a second NAND to that mid-wire. You now have A∧B on two NANDs.",
      },
      {
        title: "Fold in C",
        body: "NAND (A∧B) with C, then invert with a fourth tied NAND. Wire that final invert to Y — four NANDs total.",
      },
    ],
  },
};
