/** Playability overlays for this chapter. */
export const COPY_DEBUG = {
  "dbg-not": {
    briefing:
      "This bench should invert A into Y (Y = ¬A). The lamp never lights even when A is 0 — something on the existing layout is unfinished. Repair the prefilled inverter; do not clear the board and start over.",
    hints: [
      {
        title: "Probe the dark lamp",
        body: "Toggle A and watch the live pins plus the truth table. Note which nodes already flip, and whether Y itself ever changes — that tells you where the chain stops.",
      },
      {
        title: "Missing connection",
        body: "The NOT gate is already placed and its input is driven. Trace from the gate output toward Y: the bug is an open wire, not the wrong gate type.",
      },
      {
        title: "Finish the path",
        body: "Wire the NOT output into Y so the lamp follows ¬A on both rows.",
        formula: "Y = ¬A",
      },
    ],
  },

  "dbg-swap": {
    briefing:
      "Y must be the OR of A and B. The prefilled circuit is fully wired but fails rows where only one input is high. Fix the existing bench — swap or replace what is wrong instead of rebuilding from scratch.",
    hints: [
      {
        title: "Compare to OR",
        body: "Toggle A and B through all four rows. Watch live pins and the truth table: when exactly one input is 1, Y stays 0 — that is the symptom of the wrong combine.",
      },
      {
        title: "Wrong gate on the bench",
        body: "Wiring and pin order look fine. The fault is the gate type itself: an AND sits where an OR belongs.",
      },
      {
        title: "Swap the combine",
        body: "Replace the AND with OR (keep A and B feeding it, output still to Y).",
        formula: "Y = A ∨ B",
      },
    ],
  },

  "dbg-notmiss": {
    briefing:
      "Target is XOR: Y should be 1 only when A and B differ. The prefilled two-AND-plus-OR skeleton fails those rows. Repair the existing attempt — add what is missing and rewire; do not scrap the whole board unless you must.",
    hints: [
      {
        title: "Catch the equal-input rows",
        body: "Toggle A and B. When both are 1, the bench lights Y (AND-like); when they differ, it often stays dark. Use live pins and the truth table to confirm which terms fire.",
      },
      {
        title: "Classic XOR needs inversions",
        body: "Both AND legs currently see raw A and B. A proper A∧¬B / ¬A∧B build needs the inverted copies — the missing pieces are inverters, not a different outer OR.",
      },
      {
        title: "Add the NOTs and rewire",
        body: "Insert two NOTs, feed ¬A and ¬B into the opposite AND inputs, then keep the OR into Y.",
        formula: "Y = (A ∧ ¬B) ∨ (¬A ∧ B)",
      },
    ],
  },

  "dbg-tied": {
    briefing:
      "Y should be A AND B. The prefilled AND ignores B — Y only tracks A. Fix the wiring on the existing gate; do not rebuild from scratch.",
    hints: [
      {
        title: "Watch B go unused",
        body: "Hold A=1 and toggle B. If Y never changes with B, open the live pins: one AND input is not seeing B.",
      },
      {
        title: "Tied / dangling inputs",
        body: "Both AND pins are driven from the same place (A), while B hangs free. The bug is a misplaced wire, not a wrong gate.",
      },
      {
        title: "Move one feed to B",
        body: "Keep one AND input on A; move the other input wire to B so Y = A ∧ B.",
        formula: "Y = A ∧ B",
      },
    ],
  },

  "dbg-carry": {
    briefing:
      "Half-adder goal: S = A XOR B (sum), C = A AND B (carry). Gates look right but S and C disagree with the truth table — often swapped. Fix the existing output wiring; do not rebuild the adder from scratch.",
    hints: [
      {
        title: "Separate sum from carry",
        body: "Try A=B=1: sum should be 0 and carry 1. Toggle A/B and compare S vs C on the live pins and truth table — note which lamp is wrong on each row.",
      },
      {
        title: "Outputs crossed",
        body: "XOR and AND are correct; the fault is at the lamps. The two output wires are attached to the opposite terminals.",
      },
      {
        title: "Swap S and C feeds",
        body: "Route the XOR to S and the AND to C (swap the two output wires).",
        formula: "S = A ⊕ B,  C = A ∧ B",
      },
    ],
  },

  "dbg-nandx": {
    briefing:
      "Y must implement XOR using the NAND-only network already on the bench. Most rows are close, but a few fail — one gate has a bad feed. Fix that wire on the existing layout; do not rebuild unless needed.",
    hints: [
      {
        title: "Isolate the failing row",
        body: "Toggle A and B, watch each NAND’s live pins and the truth table. Find which intermediate gate stays stuck or mirrors only one input when both should matter.",
      },
      {
        title: "Duplicate pin feed",
        body: "One mid-stage NAND has both inputs tied to the same source (B,B) instead of taking its second input from the other branch. The bug is a swapped / wrong wire, not a missing gate.",
      },
      {
        title: "Move the bad wire",
        body: "On that NAND, keep one B input and move the other pin to the correct sibling net so the four-NAND XOR matches A ⊕ B.",
        formula: "Y = A ⊕ B  (NAND form)",
      },
    ],
  },

  "dbg-maj": {
    briefing:
      "Y is 3-input majority: on when at least two of A, B, C are high. The prefilled SOP is incomplete — some two-high cases stay dark. Extend the existing ANDs/ORs; do not wipe the bench and start over.",
    hints: [
      {
        title: "Find the dark pair",
        body: "Set each pair high with the third low (AB, AC, BC). Watch Y and the live AND outputs: one pair never asserts a term.",
      },
      {
        title: "Missing product term",
        body: "You already have A∧B and A∧C paths into the OR tree, but B∧C is absent. The bug is a missing term, not wrong gate types on the ones that exist.",
      },
      {
        title: "Add B∧C into the OR",
        body: "Place another AND for B and C, then OR that term with the others into Y.",
        formula: "Y = (A ∧ B) ∨ (A ∧ C) ∨ (B ∧ C)",
      },
    ],
  },

  "dbg-muxsel": {
    briefing:
      "2:1 MUX: Y should equal A when S=0 and B when S=1. The prefilled mux is inverted — it picks the other data. Fix select wiring on the existing bench; do not rebuild from scratch.",
    hints: [
      {
        title: "Check both select polarities",
        body: "Set A≠B, then toggle S. Compare Y to A vs B on the truth table and live AND enables — note which select phase enables the wrong data pin.",
      },
      {
        title: "Select legs swapped",
        body: "Gate types are fine. ¬S and S are steering the opposite data ANDs (A vs B). The bug is crossed select wires, not a missing NOT.",
      },
      {
        title: "Swap the select feeds",
        body: "Exchange the S / ¬S wires on the two data ANDs so S=0 passes A and S=1 passes B.",
        formula: "Y = (¬S ∧ A) ∨ (S ∧ B)",
      },
    ],
  },

  "dbg-dec": {
    briefing:
      "2-to-4 decoder: exactly one of Y0–Y3 should light for each AB code (Y0=00 … Y3=11). One minterm is wrong — Y2 fires on the wrong code. Fix the existing AND/NOT wiring; do not rebuild the whole decoder.",
    hints: [
      {
        title: "Spot the wrong lamp",
        body: "Step AB through 00, 01, 10, 11. Watch which Yi lights on each row in the truth table — find the code where Y2 is on when it should not be (or off when it should).",
      },
      {
        title: "Minterm typo on one AND",
        body: "Most outputs are correct. Y2’s AND uses the wrong polarity of A (an inverted A where true A belongs). The bug is one swapped pin wire, not a missing gate.",
      },
      {
        title: "Correct Y2’s A feed",
        body: "On the Y2 AND, move the A-side input from ¬A to A (keep ¬B) so Y2 lights only for AB=10.",
        formula: "Y2 = A ∧ ¬B",
      },
    ],
  },

  "dbg-par": {
    briefing:
      "P should be even/odd parity of A,B,C,D via XOR (P = A⊕B⊕C⊕D). The XOR chain is present but every answer is flipped. Fix the existing bench — remove the stray inversion; do not rebuild the chain from scratch.",
    hints: [
      {
        title: "Confirm a global flip",
        body: "Toggle one input at a time and compare P to the truth table. If every row is the opposite of the target, the XOR tree is likely fine and something after it is inverting.",
      },
      {
        title: "Extra inverter on the output",
        body: "Allowed parts are XOR only for a reason: a NOT sits on the path to P and inverts the finished parity. The bug is an extra gate, not a bad XOR wire.",
      },
      {
        title: "Delete the NOT and rewire",
        body: "Remove the NOT and connect the last XOR straight to P.",
        formula: "P = A ⊕ B ⊕ C ⊕ D",
      },
    ],
  },
};
