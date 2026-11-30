/** Playability overlays for this chapter. */
export const COPY_ROUTING = {
  demux12: {
    briefing:
      "A 1:2 demultiplexer steers data D onto one of two outputs. When S=0, D appears on Y0 and Y1 stays 0; when S=1, D appears on Y1 and Y0 stays 0. First move: drop a NOT on S — you need both S and ¬S to gate the two paths.",
    hints: [
      {
        title: "Two gated copies of D",
        body: "Y0 should equal D only while S is low; Y1 should equal D only while S is high. That means AND D with ¬S for Y0, and AND D with S for Y1.",
        formula: "Y0 = ¬S ∧ D\nY1 = S ∧ D",
      },
      {
        title: "Invert S first",
        body: "Place one NOT on S. Fan that ¬S into an AND with D for Y0; use the original S with D into a second AND for Y1. Budget: NOT ×1, AND ×2.",
      },
    ],
  },

  enc42: {
    briefing:
      "A 4-to-2 encoder turns a one-hot input (exactly one of I3..I0 high) into a 2-bit binary code on Y1 Y0. I0 means code 00, I1 → 01, I2 → 10, I3 → 11. First move: ignore I0 — it contributes nothing — and OR the inputs that set each bit.",
    hints: [
      {
        title: "Which inputs set each bit?",
        body: "Y1 is the high bit: it must go high for I2 or I3. Y0 is the low bit: high for I1 or I3. I0 never drives either output.",
        formula: "Y1 = I3 ∨ I2\nY0 = I3 ∨ I1",
      },
      {
        title: "Two ORs, done",
        body: "Drop one OR for Y1 (I3, I2) and one OR for Y0 (I3, I1). Fan-out I3 into both. Budget: OR ×2.",
      },
    ],
  },

  prienc: {
    briefing:
      "A priority encoder still outputs a 2-bit code on Y1 Y0, but when several of I3..I0 are high the highest index wins (I3 > I2 > I1 > I0). First move: build Y1 the easy way — OR I3 with I2 — then tackle the gated term on Y0.",
    hints: [
      {
        title: "Highest live input wins",
        body: "Y1 is still I3∨I2 (codes 2 and 3 both need the high bit). Y0 is trickier: I3 always forces Y0 high, but I1 only counts when I2 is off so I2 does not steal priority.",
        formula: "Y1 = I3 ∨ I2\nY0 = I3 ∨ (¬I2 ∧ I1)",
      },
      {
        title: "Mask I1 with ¬I2",
        body: "Invert I2, AND that with I1, then OR the result with I3 for Y0. Y1 is a plain OR of I3 and I2. Budget: OR ×2, AND ×1, NOT ×1.",
      },
    ],
  },

  dec24: {
    briefing:
      "A 2-to-4 decoder lights exactly one output for each input code AB. Y0 for 00, Y1 for 01, Y2 for 10, Y3 for 11 — each Yi is the matching minterm. First move: invert A and B so you have all four literals before building the ANDs.",
    hints: [
      {
        title: "Four minterms, one each",
        body: "Name the outputs by code: Y0 = ¬A∧¬B, Y1 = ¬A∧B, Y2 = A∧¬B, Y3 = A∧B. Only one is high at a time.",
        formula: "Y0 = ¬A ∧ ¬B\nY1 = ¬A ∧ B\nY2 = A ∧ ¬B\nY3 = A ∧ B",
      },
      {
        title: "Invert both selects first",
        body: "Place NOT(A) and NOT(B). Then four ANDs pair the right literal combo for each Yi. Budget: NOT ×2, AND ×4.",
      },
    ],
  },

  mux41: {
    briefing:
      "A 4:1 multiplexer picks one of A, B, C, D onto Y using select lines S1 S0. Polarity: S1S0=00 → A, 01 → B, 10 → C, 11 → D. First move: invert both selects — you need ¬S1 and ¬S0 before any data AND.",
    hints: [
      {
        title: "Four select minterms",
        body: "Think of the mux as four gated paths OR'd together. Each data input is enabled by one select code: A with ¬S1∧¬S0, B with ¬S1∧S0, C with S1∧¬S0, D with S1∧S0.",
        formula:
          "Y = (¬S1∧¬S0∧A) ∨ (¬S1∧S0∧B) ∨ (S1∧¬S0∧C) ∨ (S1∧S0∧D)",
      },
      {
        title: "Build each 3-input AND from two 2-ANDs",
        body: "After the two NOTs, make four select pairs (¬S1∧¬S0, ¬S1∧S0, S1∧¬S0, S1∧S0), then AND each pair with its data (A/B/C/D). That uses eight ANDs total.",
      },
      {
        title: "OR the four terms",
        body: "You only have 2-input ORs, so combine the four product terms with three ORs (tree them any way). Budget: NOT ×2, AND ×8, OR ×3.",
      },
    ],
  },

  crossbar: {
    briefing:
      "A 2×2 crossbar routes A and B to Y0 and Y1 under select S. When S=0 (straight): Y0=A and Y1=B. When S=1 (crossed): Y0=B and Y1=A. First move: invert S once and share ¬S across both 2:1 muxes.",
    hints: [
      {
        title: "Two muxes, shared select",
        body: "Y0 is a 2:1 mux of A (S=0) vs B (S=1). Y1 is the swap: B when S=0, A when S=1. Same select polarity on both.",
        formula: "Y0 = (A ∧ ¬S) ∨ (B ∧ S)\nY1 = (B ∧ ¬S) ∨ (A ∧ S)",
      },
      {
        title: "One NOT, four ANDs, two ORs",
        body: "NOT(S) fans into the straight-path ANDs (A∧¬S, B∧¬S). Use S for the cross-path ANDs (B∧S, A∧S). OR each pair onto Y0 and Y1. Budget: NOT ×1, AND ×4, OR ×2.",
      },
    ],
  },

  aoi: {
    briefing:
      "AND-OR-Invert is the classic compound gate: AND A with B, OR that with C, then invert. So Y is low whenever (A∧B) or C is high. First move: build the AND of A and B — that is the only gate whose inputs are both terminals.",
    hints: [
      {
        title: "Read the nesting",
        body: "Innermost is A∧B, then OR with C, then a final NOT for Y. Do not flatten early — the budget is exactly those three stages.",
        formula: "Y = ¬((A ∧ B) ∨ C)",
      },
      {
        title: "AND → OR → NOT",
        body: "AND(A,B), OR that result with C, NOT the OR onto Y. Budget: AND ×1, OR ×1, NOT ×1.",
      },
    ],
  },

  oai: {
    briefing:
      "OR-AND-Invert mirrors AOI: OR A with B, AND that with C, then invert. Y goes low only when C is high and at least one of A or B is high. First move: OR A with B before touching C.",
    hints: [
      {
        title: "Read the nesting",
        body: "Innermost is A∨B, then AND with C, then a final NOT. Same three-gate shape as AOI with OR and AND swapped.",
        formula: "Y = ¬((A ∨ B) ∧ C)",
      },
      {
        title: "OR → AND → NOT",
        body: "OR(A,B), AND that result with C, NOT the AND onto Y. Budget: OR ×1, AND ×1, NOT ×1.",
      },
    ],
  },

  dec24en: {
    briefing:
      "Same 2-to-4 decoder as before, but gated by enable E. When E=0 every Yi is 0; when E=1 exactly one output follows the AB minterm (Y0 for 00, Y1 for 01, Y2 for 10, Y3 for 11). First move: invert A and B, then build the four minterms before AND-ing each with E.",
    hints: [
      {
        title: "Minterms, then enable",
        body: "Each output is E ANDed with the matching AB minterm. Without E the circuit is an ordinary decoder; E blanks every lamp.",
        formula:
          "Y0 = E ∧ ¬A ∧ ¬B\nY1 = E ∧ ¬A ∧ B\nY2 = E ∧ A ∧ ¬B\nY3 = E ∧ A ∧ B",
      },
      {
        title: "Two layers of ANDs",
        body: "After NOT(A) and NOT(B), make four 2-input minterm ANDs, then four more ANDs that fold in E for each Yi. Budget: NOT ×2, AND ×8.",
      },
    ],
  },
};
