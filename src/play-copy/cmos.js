/** Playability overlays for this chapter. */
export const COPY_CMOS = {
  "c-power": {
    briefing:
      "Learn the rails before any transistors. Wire rail VDD to probe P1 (reads 1) and rail GND to probe P2 (reads 0). Never join VDD straight to GND — that is a SHORT. An unconnected probe floats amber (FLOAT).",
    hints: [
      {
        title: "Rails and probes",
        body: "VDD is logic 1; GND is logic 0. Each probe needs exactly one strong drive. First move: drag a wire from VDD to P1.",
      },
      {
        title: "Finish the pair",
        body: "Wire GND to P2 next. Leave both probes tied to rails only — do not bridge VDD into GND (SHORT) or leave a probe open (amber FLOAT).",
        formula: "P1←VDD, P2←GND",
      },
    ],
  },

  "c-nmos": {
    briefing:
      "An NMOS conducts between channel ends A and B only when gate G is 1. Pass VDD through the NMOS to probe Y, and put a RESISTOR from Y to GND so Y stays 0 when the switch is open (else amber FLOAT). Watch for SHORT if VDD meets GND with no resistance.",
    hints: [
      {
        title: "Drop the switch",
        body: "Place one NMOS. First wire: input A → NMOS pin G. Channel ends A/B are either orientation — they just need to sit between VDD and Y.",
      },
      {
        title: "Path plus pull-down",
        body: "Wire VDD → NMOS A (or B), the other channel end → Y. Then RESISTOR A/B between Y and GND so Y cannot FLOAT when G=0. Never short VDD straight to GND.",
        formula: "Y = A (pass VDD)",
      },
      {
        title: "Check vectors",
        body: "A=0 → NMOS off → resistor holds Y=0. A=1 → channel connects → Y=1. Amber FLOAT means the resistor never reached Y.",
      },
    ],
  },

  "c-pmos": {
    briefing:
      "A PMOS conducts between channel ends A and B only when gate G is 0. Pass VDD through the PMOS to Y, with a RESISTOR from Y down to GND so open-switch Y is 0 (else FLOAT). Y should be 1 exactly when A=0. Avoid SHORT: VDD must not meet GND hard.",
    hints: [
      {
        title: "Gate polarity",
        body: "Place one PMOS. First wire: input A → PMOS pin G. Remember: G=0 turns the channel on; G=1 opens it.",
      },
      {
        title: "Pull-down saves Y",
        body: "Wire VDD through the PMOS channel (A↔B either way) to Y. RESISTOR between Y and GND defines 0 when the PMOS is off — without it Y floats amber.",
        formula: "Y = ¬A",
      },
      {
        title: "Sanity check",
        body: "A=0 → PMOS on → Y=1. A=1 → PMOS off → resistor → Y=0. A hard VDD–GND bridge is a SHORT.",
      },
    ],
  },

  "c-rtl": {
    briefing:
      "RTL inverter: RESISTOR from VDD to Y (pull-up), NMOS channel from Y to GND with input A on gate G. When G=1 the NMOS wins and Y=0; when G=0 the resistor holds Y=1. Leave the resistor off VDD and Y goes amber FLOAT. Do not wire VDD straight through the channel to GND with no resistor — SHORT.",
    hints: [
      {
        title: "Anchor the pull-up",
        body: "First move: place the RESISTOR and wire one end to VDD, the other to probe Y. That stops FLOAT when the transistor is off.",
      },
      {
        title: "Add the pull-down",
        body: "Place the NMOS. Wire Y → NMOS A (or B), the other channel end → GND, and input A → pin G. Series resistor + channel is intentional; a bare VDD–GND path is SHORT.",
        formula: "Y = ¬A",
      },
      {
        title: "Expect inversion",
        body: "A=0 → NMOS off → pull-up → Y=1. A=1 → channel on → Y=0. Dangling resistor top = FLOAT.",
      },
    ],
  },

  "c-inv": {
    briefing:
      "CMOS inverter — no resistor. PMOS pulls Y up to VDD when A=0; NMOS pulls Y down to GND when A=1. Both gates G tie to input A. Channel ends A/B: PMOS between VDD and Y, NMOS between Y and GND. Complementary drive prevents FLOAT; both on at once would SHORT.",
    hints: [
      {
        title: "Who pulls which way",
        body: "PMOS is the pull-up network; NMOS is the pull-down. First move: place the PMOS and wire one channel end to VDD, the other to Y.",
      },
      {
        title: "Complementary pair",
        body: "Place the NMOS with channel ends on Y and GND. Wire input A to both transistors' pin G. Never leave Y with neither side driving (FLOAT) or both hard-on forever (SHORT).",
        formula: "Y = ¬A",
      },
      {
        title: "Verify",
        body: "A=0 → PMOS on, NMOS off → Y=1. A=1 → PMOS off, NMOS on → Y=0. No resistor needed — one side always drives.",
      },
    ],
  },

  "c-nand": {
    briefing:
      "CMOS NAND: two PMOS in parallel pull Y up to VDD (either can raise Y); two NMOS in series pull Y down to GND (both must conduct). Gates G: one PMOS and one NMOS per input A and B. Parallel pull-up + series pull-down — never both networks hard-on (SHORT) or neither (FLOAT).",
    hints: [
      {
        title: "Topology first",
        body: "Pull-up = parallel PMOS; pull-down = series NMOS. First move: place two PMOS, wire both channel tops to VDD and both bottoms to Y (A/B either orientation on each device).",
      },
      {
        title: "Series stack",
        body: "Stack two NMOS from Y down to GND (Y→mid→GND). Drive one PMOS G and one NMOS G from A; the other pair from B. Only A=B=1 should pull Y hard to GND.",
        formula: "Y = ¬(A ∧ B)",
      },
      {
        title: "Watch the banners",
        body: "Any low input turns a PMOS on → Y=1. Both high → series path → Y=0. Amber FLOAT means a missing series link; SHORT means VDD met GND with both nets on wrongly.",
      },
    ],
  },

  "c-nor": {
    briefing:
      "CMOS NOR (dual of NAND): two PMOS in series pull Y up to VDD (both must conduct); two NMOS in parallel pull Y down to GND (either can dump Y). Tie gates G so A and B each drive one PMOS and one NMOS. Series pull-up + parallel pull-down — avoid SHORT/FLOAT.",
    hints: [
      {
        title: "Flip the networks",
        body: "Opposite of NAND: series PMOS to VDD, parallel NMOS to GND. First move: place two PMOS in series between VDD and Y (VDD→mid→Y).",
      },
      {
        title: "Parallel pull-downs",
        body: "Wire both NMOS channels from Y to GND. Input A → one PMOS G and one NMOS G; B → the other pair. Either high input should yank Y low.",
        formula: "Y = ¬(A ∨ B)",
      },
      {
        title: "Truth check",
        body: "A=B=0 → both PMOS on → Y=1. Any 1 → an NMOS on → Y=0. Broken series pull-up → FLOAT; VDD hard to GND → SHORT.",
      },
    ],
  },

  "c-and": {
    briefing:
      "Build AND as CMOS NAND (4T) then a CMOS inverter (2T). NAND: parallel PMOS pull-up to VDD, series NMOS pull-down to GND. Inverter: one PMOS to VDD and one NMOS to GND on an intermediate node N, feeding probe Y. No resistors — missing a network floats amber; fighting rails SHORT.",
    hints: [
      {
        title: "NAND first",
        body: "First move: build the 4-transistor NAND onto an internal node N (not Y yet) — parallel PMOS N←VDD, series NMOS N→GND, gates from A and B.",
      },
      {
        title: "Invert to AND",
        body: "Add the inverter: PMOS between VDD and Y, NMOS between Y and GND, both gates G tied to N. That restores polarity so Y = A ∧ B.",
        formula: "Y = A ∧ B",
      },
      {
        title: "Budget check",
        body: "Six transistors total (3 NMOS + 3 PMOS). If Y looks like NAND, you forgot the second stage. FLOAT on N or Y means a channel end never reached a rail.",
      },
    ],
  },

  "c-diode": {
    briefing:
      "Diode AND with zero transistors: two diodes, cathodes K on inputs A and B, anodes A joined at Y; RESISTOR from VDD to Y so highs are defined. Any low input conducts and drags Y down. Skip the resistor and Y floats amber when both inputs are high. Never short VDD to GND.",
    hints: [
      {
        title: "Join the anodes",
        body: "Place two diodes. First move: wire both anode pins A together and to probe Y; wire cathode K of one diode to input A, the other K to input B.",
      },
      {
        title: "Add the pull-up",
        body: "RESISTOR between VDD and Y. When A and B are both 1, diodes block and the resistor holds Y=1 — without it Y is FLOAT.",
        formula: "Y = A ∧ B",
      },
      {
        title: "Polarity check",
        body: "Reversed diodes (K at Y) behave wrong. Any input 0 should pull Y to 0 through its diode.",
      },
    ],
  },

  "c-dtl": {
    briefing:
      "DTL NAND: diode AND into an NPN inverter. Diodes: K on A/B, anodes at mid M with RESISTOR M←VDD. NPN: pin G (base) from M, collector A at Y with second RESISTOR Y←VDD, emitter B to GND. Resistors prevent FLOAT; a collector–emitter short to VDD/GND with no resistor is SHORT.",
    hints: [
      {
        title: "Diode AND node",
        body: "First move: build the diode AND onto mid M — two diodes (K→A, K→B, anodes at M) plus RESISTOR from VDD to M so M cannot FLOAT.",
      },
      {
        title: "NPN inverter",
        body: "Wire M → NPN pin G (base). Emitter pin B → GND. Collector pin A → Y, with the second RESISTOR from VDD to Y. High M turns the NPN on and pulls Y low.",
        formula: "Y = ¬(A ∧ B)",
      },
      {
        title: "Two pull-ups",
        body: "Missing either resistor leaves M or Y amber FLOAT. Emitter must be GND — tying it to VDD fights the collector resistor (SHORT risk).",
      },
    ],
  },

  "c-tgate": {
    briefing:
      "Transmission gate: NMOS + PMOS channels in parallel between input A and probe Y. Drive NMOS gate G with S; PMOS gate G needs ¬S — spend the spare NMOS+PMOS as a CMOS inverter on S. Tests only check S=1; if the pass path never closes, Y floats amber. Avoid SHORT by not tying VDD to GND in the inverter.",
    hints: [
      {
        title: "Build ¬S",
        body: "First move: CMOS-invert S — PMOS channel VDD→node Sb, NMOS Sb→GND, both gates G from S. Sb is ¬S for the PMOS of the pass gate.",
      },
      {
        title: "Parallel pass path",
        body: "Place the remaining NMOS and PMOS with both channels between A and Y (A/B either way). Wire S → NMOS G and Sb → PMOS G so both conduct when S=1.",
        formula: "Y = A when S=1",
      },
      {
        title: "ON-state only",
        body: "Vectors keep S=1. If Y is FLOAT, a channel end never reached A or Y, or the PMOS still sees S instead of ¬S.",
      },
    ],
  },

  "c-sr": {
    briefing:
      "SR latch: two cross-coupled CMOS NORs (8T). Each NOR has series PMOS pull-up to VDD and parallel NMOS pull-down to GND. Q = ¬(R ∨ Qb), Qb = ¬(S ∨ Q). Cross-wire the outputs into the other gate's inputs. Missing feedback floats or fails hold; fighting rails is SHORT. Vectors run in order and keep state.",
    hints: [
      {
        title: "Two NOR skeletons",
        body: "First move: lay out two CMOS NORs — for each, series PMOS from VDD to its output, parallel NMOS from that output to GND. Leave gates free for now.",
      },
      {
        title: "Cross-couple",
        body: "NOR for Q takes R and Qb on its gates G; NOR for Qb takes S and Q. Wire Q and Qb probes to those feedback pins. Hold needs both outputs driven every cycle.",
        formula: "Q=¬(R∨Qb), Qb=¬(S∨Q)",
      },
      {
        title: "Stateful check",
        body: "Set (S=1,R=0) then hold (0,0); reset (0,1) then hold. Do not assert S and R together. FLOAT on Q/Qb means a NOR network never reached a rail.",
      },
    ],
  },

  "c-tube-meet": {
    briefing:
      "Meet the tube as a hollow-state switch (Usagi Electric +24V style). TUBE conducts plate↔cathode when grid G is 1 — same digital role as NMOS/NPN. Pass VDD through the tube channel to probe Y, and put a RESISTOR from Y to GND so Y stays 0 when the grid is low (else amber FLOAT). Open the “Inside the tube” panel for internals + the conduction chart before you wire.",
    hints: [
      {
        title: "Read the diagram",
        body: "Open Inside the tube in the brief: plate is pin A (top), grid is G (left), cathode is B (bottom). Grid high lets electrons reach the plate — that is the switch closing.",
      },
      {
        title: "Drop the switch",
        body: "Place one TUBE. First wire: input A → pin G. Plate/cathode ends (A/B) sit between VDD and Y — either orientation of the channel path is fine as long as one end is VDD and the other is Y.",
      },
      {
        title: "Path plus pull-down",
        body: "Wire VDD → TUBE plate A (or via cathode if you swapped), the other end → Y. Then RESISTOR between Y and GND so Y cannot FLOAT when G=0. Never short VDD straight to GND.",
        formula: "Y = A (pass VDD)",
      },
      {
        title: "Check vectors",
        body: "A=0 → tube cutoff → resistor holds Y=0. A=1 → plate–cathode on → Y=1. Amber FLOAT means the resistor never reached Y.",
      },
    ],
  },

  "c-diode-or": {
    briefing:
      "Diode OR (Usagi NOR front-end): two diodes with anodes A on inputs A and B, cathodes K joined at Y; RESISTOR from Y to GND so lows are defined. Any high input conducts and lifts Y. Skip the resistor and Y floats amber when both inputs are low. Never short VDD to GND.",
    hints: [
      {
        title: "Join the cathodes",
        body: "Place two diodes. First move: wire both cathode pins K together and to probe Y; wire anode A of one diode to input A, the other anode to input B.",
      },
      {
        title: "Add the pull-down",
        body: "RESISTOR between Y and GND. When A and B are both 0, diodes block and the resistor holds Y=0 — without it Y is FLOAT.",
        formula: "Y = A ∨ B",
      },
      {
        title: "Polarity check",
        body: "This is the mirror of diode AND (which joins anodes and pulls up). Reversed diodes behave wrong. Any input 1 should raise Y through its diode.",
      },
    ],
  },

  "c-tube": {
    briefing:
      "Tube inverter — flip the Meet the Tube pass switch into Usagi's +24V building block. RESISTOR from VDD to Y (plate), cathode B to GND, input A on grid G. Grid high → plate dumps to GND → Y=0; grid low → pull-up holds Y=1. Missing the resistor floats amber; bare VDD–GND through the tube is SHORT.",
    hints: [
      {
        title: "Anchor the plate resistor",
        body: "First move: place the RESISTOR and wire one end to VDD, the other to probe Y. That stops FLOAT when the tube is cut off — opposite of the pull-down you used in Meet the Tube.",
      },
      {
        title: "Drop the tube",
        body: "Place the TUBE. Wire Y → pin A (plate), pin B (cathode) → GND, and input A → pin G (grid). Series resistor + tube is intentional; a bare VDD–GND path is SHORT.",
        formula: "Y = ¬A",
      },
      {
        title: "Expect inversion",
        body: "A=0 → tube off → pull-up → Y=1. A=1 → plate–cathode on → Y=0. The conduction chart in Inside the tube is the same curve — now the resistor sits above the plate instead of below.",
      },
    ],
  },

  "c-tube-nor": {
    briefing:
      "Tube NOR (Usagi Electric): diode OR into a tube inverter. Diodes: anodes on A/B, cathodes at mid M with RESISTOR M→GND. TUBE: pin G (grid) from M, plate A at Y with second RESISTOR Y←VDD, cathode B to GND. Resistors prevent FLOAT; a plate–cathode short to VDD/GND with no resistor is SHORT.",
    hints: [
      {
        title: "Diode OR node",
        body: "First move: build the diode OR onto mid M — two diodes (A→input A, A→input B, cathodes at M) plus RESISTOR from M to GND so M cannot FLOAT when both inputs are low.",
      },
      {
        title: "Tube inverter",
        body: "Wire M → TUBE pin G (grid). Cathode pin B → GND. Plate pin A → Y, with the second RESISTOR from VDD to Y. High M turns the tube on and pulls Y low.",
        formula: "Y = ¬(A ∨ B)",
      },
      {
        title: "Compare to DTL",
        body: "DTL NAND was diode AND + NPN; this is diode OR + TUBE. Missing either resistor leaves M or Y amber FLOAT. Cathode must be GND — tying it to VDD fights the plate resistor (SHORT risk).",
      },
    ],
  },
};
