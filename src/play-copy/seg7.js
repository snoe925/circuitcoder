/** Playability overlays for this chapter. */
export const COPY_SEG7 = {
  "seg-a": {
    briefing:
      "Drive segment a — the top bar of the seven-segment digit. Inputs wxyz are BCD digits 0–9 (codes 10–15 are don't-cares). Open Hint: Karnaugh map under the truth table, read the minimized SOP, then place shared ¬x and ¬z first.",
    hints: [
      {
        title: "Segment a & BCD don't-cares",
        body: "Output A lights the top bar. Only digits 0–9 are tested; treat minterms 10–15 as don't-cares so the K-map cover can shrink. Hint: Karnaugh map shows the grouping.",
      },
      {
        title: "Share the NOTs, then AND/OR",
        body: "The intended build is SOP from that cover. Invert x and z once each (budget: 2 NOTs) and reuse those wires in every product that needs them — don't drop a fresh NOT per term.",
        formula: "A = (¬x ∧ ¬z) ∨ y ∨ (x ∧ z) ∨ w",
      },
      {
        title: "First layer on the bench",
        body: "Place NOT(x) and NOT(z), AND those for ¬x∧¬z, AND(x,z) for x∧z, then OR the four summands (¬x∧¬z, y, x∧z, w) into A. Fan-out is free.",
      },
    ],
  },

  "seg-b": {
    briefing:
      "Drive segment b — the upper-right bar. Inputs wxyz encode BCD 0–9; 10–15 are don't-cares. Use Hint: Karnaugh map for the SOP cover, then share ¬x, ¬y, and ¬z before wiring the AND/OR tree.",
    hints: [
      {
        title: "Segment b & BCD don't-cares",
        body: "Output B is the upper-right stroke. Tests cover digits 0–9 only — leave invalid BCD rows as don't-cares. Open Hint: Karnaugh map to see the groups.",
      },
      {
        title: "Three shared inverters",
        body: "K-map → SOP is the plan. Place NOT(x), NOT(y), and NOT(z) once (budget: 3 NOTs) and fan them into the product terms; avoid duplicating inverters.",
        formula: "B = ¬x ∨ (¬y ∧ ¬z) ∨ (y ∧ z)",
      },
      {
        title: "First layer on the bench",
        body: "After the three NOTs, AND(¬y, ¬z) and AND(y, z). OR ¬x with those two products into B. w never appears in the cover.",
      },
    ],
  },

  "seg-c": {
    briefing:
      "Drive segment c — the lower-right bar (off only for digit 2). wxyz are BCD 0–9 with don't-cares 10–15. Hint: Karnaugh map gives a tiny SOP — invert y once, then OR with z and x.",
    hints: [
      {
        title: "Segment c & BCD don't-cares",
        body: "Output C is the lower-right stroke, on for every valid digit except 2. Codes 10–15 stay don't-cares. Check Hint: Karnaugh map for the cover.",
      },
      {
        title: "One NOT, then OR",
        body: "SOP is almost a single OR of literals. Share that lone inverter: place NOT(y) first, then fold z and x in with ORs — no ANDs needed.",
        formula: "C = ¬y ∨ z ∨ x",
      },
      {
        title: "First layer on the bench",
        body: "Wire NOT(y), OR(¬y, z), then OR that with x into C. Three gates total matches par.",
      },
    ],
  },

  "seg-d": {
    briefing:
      "Drive segment d — the bottom bar, the densest cover in this chapter (five product terms). Inputs wxyz are BCD 0–9; 10–15 are don't-cares. Open Hint: Karnaugh map, then share ¬x, ¬y, and ¬z before building the AND/OR tree.",
    hints: [
      {
        title: "Segment d & BCD don't-cares",
        body: "Output D lights the bottom bar. Only digits 0–9 matter; treat 10–15 as don't-cares so Quine–McCluskey / the K-map can pack five terms. Use Hint: Karnaugh map.",
      },
      {
        title: "Share all three NOTs",
        body: "Intended approach is K-map → SOP. Invert x, y, and z once each (budget: 3 NOTs) and reuse them across the five products — this is what keeps the build near par 12.",
        formula: "D = (¬x ∧ ¬z) ∨ (¬x ∧ y) ∨ (x ∧ ¬y ∧ z) ∨ (y ∧ ¬z) ∨ w",
      },
      {
        title: "First layer on the bench",
        body: "Place the three NOTs first. Then form the products (¬x∧¬z, ¬x∧y, x∧¬y∧z, y∧¬z) with ANDs and OR them with w into D. Fan-out each inverted wire freely.",
      },
    ],
  },

  "seg-e": {
    briefing:
      "Drive segment e — the lower-left bar (on for 0, 2, 6, 8). wxyz are BCD 0–9; codes 10–15 are don't-cares. Hint: Karnaugh map yields two products that both need ¬z — share ¬x and ¬z first.",
    hints: [
      {
        title: "Segment e & BCD don't-cares",
        body: "Output E is the lower-left stroke. Tests only digits 0–9; leave 10–15 as don't-cares. Open Hint: Karnaugh map to read the two-term cover.",
      },
      {
        title: "Share ¬x and ¬z",
        body: "SOP from the K-map is the target. Place NOT(x) and NOT(z) once (budget: 2 NOTs); both products reuse ¬z, so one inverter feeds both ANDs.",
        formula: "E = (¬x ∧ ¬z) ∨ (y ∧ ¬z)",
      },
      {
        title: "First layer on the bench",
        body: "After the NOTs, AND(¬x, ¬z) and AND(y, ¬z), then OR those two results into E. Five gates matches par.",
      },
    ],
  },

  "seg-f": {
    briefing:
      "Drive segment f — the upper-left bar. Inputs wxyz are BCD 0–9 with don't-cares 10–15. Use Hint: Karnaugh map for the SOP cover, then share ¬y and ¬z before building the three AND terms and OR tree.",
    hints: [
      {
        title: "Segment f & BCD don't-cares",
        body: "Output F lights the upper-left stroke. Valid digits only (0–9); treat 10–15 as don't-cares. Hint: Karnaugh map shows the minimized groups.",
      },
      {
        title: "Share ¬y and ¬z",
        body: "K-map → SOP is the intended path. Invert y and z once each (budget: 2 NOTs) and fan those wires into (¬y∧¬z), (x∧¬y), and (x∧¬z).",
        formula: "F = (¬y ∧ ¬z) ∨ (x ∧ ¬y) ∨ (x ∧ ¬z) ∨ w",
      },
      {
        title: "First layer on the bench",
        body: "Place NOT(y) and NOT(z), form the three AND products, then OR them with w into F. Reuse each inverted signal — don't rebuild NOTs per term.",
      },
    ],
  },

  "seg-g": {
    briefing:
      "Drive segment g — the middle bar of the digit. wxyz are BCD 0–9; 10–15 are don't-cares. Open Hint: Karnaugh map for the SOP cover, then share ¬x, ¬y, and ¬z before wiring the three ANDs and OR tree.",
    hints: [
      {
        title: "Segment g & BCD don't-cares",
        body: "Output G is the center stroke. Tests cover digits 0–9 only — invalid BCD rows are don't-cares. Use Hint: Karnaugh map to see the grouping.",
      },
      {
        title: "Share all three NOTs",
        body: "Build from the K-map SOP. Place NOT(x), NOT(y), and NOT(z) once (budget: 3 NOTs) and reuse them in (¬x∧y), (x∧¬y), and (y∧¬z).",
        formula: "G = (¬x ∧ y) ∨ (x ∧ ¬y) ∨ w ∨ (y ∧ ¬z)",
      },
      {
        title: "First layer on the bench",
        body: "After the three NOTs, AND the three products, then OR them with w into G. Fan-out keeps you inside the NOT budget.",
      },
    ],
  },
};
