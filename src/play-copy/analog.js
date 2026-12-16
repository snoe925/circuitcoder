/** Playability overlays for this chapter. */
export const COPY_ANALOG = {
  "o-follow": {
    briefing:
      "Voltage follower: Out tracks Vin. Op-amp pins are +, −, OUT; rails saturate near ±11 V. Golden rule: V+ ≈ V− until the rails. Drop the OPAMP, wire Vin (P) to +, then short OUT back to −, and wire the Out probe to OUT. Vin is ground-referenced — its negative is already 0 V.",
    hints: [
      {
        title: "Buffer idea",
        body: "Negative feedback forces the output to chase the + input. With OUT wired to −, Vout must equal Vin — a unity-gain buffer. No resistors on this level.",
      },
      {
        title: "First wires",
        body: "Place the OPAMP. Connect Vin’s P pin to +. Connect OUT to − (the feedback). The source negative is already ground, so there is no return wire.",
        formula: "Vout = Vin",
      },
      {
        title: "Finish the meter",
        body: "Wire the Out probe to the op-amp OUT pin, then Check.",
      },
    ],
  },

  "o-comp": {
    briefing:
      "Open-loop comparator: slam Out to ±11 V depending on whether Vin is above or below 6 V. Build a 1:1 divider from +12 V to a GND symbol with two 10k resistors (click a resistor to step 1k→10k→100k), feed the mid-point to −, and put Vin on +. No feedback — leave OUT open. Vin is already referenced to ground. Every GND symbol is the same 0 V node, so drop one on the bottom of the divider or use the bench ground. Probe OUT.",
    hints: [
      {
        title: "Open-loop bang-bang",
        body: "Without feedback the golden rule breaks on purpose: the output rails hard. Compare Vin against a fixed 6 V reference on the other input.",
        formula: "Out ≈ +11 if Vin > Vref, else −11",
      },
      {
        title: "Make 6 V",
        body: "Two equal 10k resistors from +12 V to GND form a mid-point at 6 V. Click each resistor until it reads 10k. Tie that mid-node to the op-amp − pin; wire Vin (P) to +.",
      },
      {
        title: "No feedback",
        body: "Do not wire OUT back to either input. Probe OUT, and stay off exactly 6 V in the test vectors.",
      },
    ],
  },

  "o-noninv": {
    briefing:
      "Non-inverting amp, gain ×11. Vin goes to +; a 1k from − to GND and a 10k from OUT to − set the gain (click resistors to step 1k→10k→100k). Golden rule V+ ≈ V− holds until the ±11 V rails. First move: place the OPAMP and wire Vin (P) to +. Drop a GND for the 1k — or use the bench ground, same node — and probe OUT. The source is already ground-referenced.",
    hints: [
      {
        title: "Topology",
        body: "Signal into +; resistive divider from OUT down to GND with the tap at −. That is classic non-inverting feedback.",
        formula: "Gain = 1 + Rf/R1 = 1 + 10k/1k = 11",
      },
      {
        title: "Resistor roles",
        body: "Click one resistor to 1k and put it between − and GND (R1). Click the other to 10k and put it between OUT and − (Rf). Wire Vin (P) to +.",
      },
      {
        title: "Close the loop",
        body: "Wire the Out probe to OUT. At 1 V in you should see ~11 V out — right at the rail edge. You do not ground the source; it already returns to 0 V.",
      },
    ],
  },

  "o-inv": {
    briefing:
      "Inverting amp, gain −10. Vin feeds − through a 1k; a 10k goes from OUT back to −; + is grounded. Click resistors to step 1k→10k→100k. First move: place the OPAMP and tie + straight to a GND symbol. Sources are already ground-referenced. Probe OUT — rails are ±11 V.",
    hints: [
      {
        title: "Inverting path",
        body: "Signal enters through Rin into −; feedback Rf returns from OUT to −; + sits at 0 V. Negative feedback keeps V+ ≈ V− until saturation.",
        formula: "Gain = −Rf/Rin = −10k/1k = −10",
      },
      {
        title: "Wire the − node",
        body: "1k from Vin (P) to −, 10k from OUT to −, and a wire from + to GND. Click each resistor until the values match.",
      },
      {
        title: "Returns and meter",
        body: "Probe OUT, then Check. +1 V in should read about −10 V. Any GND symbol is the same 0 V node, so + can use the bench ground or one you place beside it.",
      },
    ],
  },

  "o-sum": {
    briefing:
      "Inverting summer: Out = −(Va+Vb). Three matched 10k resistors — one from Va to −, one from Vb to −, one from OUT to − — and + tied to GND. Click resistors to step 1k→10k→100k (leave all at 10k). First move: place the OPAMP and ground +. Both sources are already ground-referenced; probe OUT.",
    hints: [
      {
        title: "Mix at −",
        body: "An inverting summer is just an inverting amp with two input resistors into the same − node. Equal Rin and Rf give unity weight on each input.",
        formula: "Out = −(Va + Vb) when all R = 10k",
      },
      {
        title: "Three 10k",
        body: "Click each resistor to 10k. Wire Va→R→−, Vb→R→−, and OUT→R→−. Tie + to GND so the virtual ground can form.",
      },
      {
        title: "Both returns",
        body: "Probe OUT. Check with (1,1) — you want about −2 V. You do not wire the source negatives; they are already ground.",
      },
    ],
  },

  "o-schmitt": {
    briefing:
      "Schmitt trigger (positive feedback / hysteresis). − is grounded; Vin feeds + through 1k; 10k feedback goes from OUT to + (not −). Click resistors to step 1k→10k→100k. First move: place the OPAMP and wire − to a GND symbol. Vin is already ground-referenced. Probe OUT — extremes slam to ±11 V.",
    hints: [
      {
        title: "Positive feedback",
        body: "Feedback into + splits the trip points. Static tests only check the extremes (±5 V in → rails); open the transfer plot to see the hysteresis loop.",
        formula: "Trip ≈ ±(Rin/Rf)·Vsat ≈ ±1.1 V",
      },
      {
        title: "Pin roles",
        body: "Ground −. 1k from Vin (P) into +. 10k from OUT back to +. That is the opposite of the usual negative-feedback amp.",
      },
      {
        title: "Returns",
        body: "Probe OUT, then Check. Expect +11 at Vin=+5 and −11 at Vin=−5.",
      },
    ],
  },

  "o-diff": {
    briefing:
      "Difference amp: Out = Vb − Va with four matched 10k. Va path is inverting (R into −, Rf OUT→−); Vb path is non-inverting (R into +, R from + to GND). Click resistors to 10k. First move: place the OPAMP and wire Va through a 10k into −. Both sources are ground-referenced; probe OUT.",
    hints: [
      {
        title: "Subtract topology",
        body: "Four equal resistors make a classic differential stage: common-mode cancels, the difference appears at Out with gain 1.",
        formula: "Out = Vb − Va (all R = 10k)",
      },
      {
        title: "Two legs",
        body: "Inverting leg: Va → 10k → −, and 10k from OUT → −. Non-inverting leg: Vb → 10k → +, and 10k from + → GND. Click every resistor to 10k.",
      },
      {
        title: "Both returns",
        body: "Probe OUT. (0,1) should read ~+1 V; (1,0) ~−1 V. The 10k from + goes to any GND symbol — they are all the same node.",
      },
    ],
  },

  "o-clip": {
    briefing:
      "Clipping lab — same non-inverting ×11 as before (1k −→GND, 10k OUT→−, Vin on +), but 2 V in wants 22 V and the rails say ±11 V. Click resistors to step 1k→10k→100k. First move: place the OPAMP and wire Vin (P) to +. The source is already ground-referenced. Probe OUT and watch saturation break V+ ≈ V−.",
    hints: [
      {
        title: "Same amp, hard drive",
        body: "Build the non-inverting ×11 again. Inside the linear range (0.5 V in → 5.5 V) the golden rule holds; beyond it the output sticks at the rail.",
        formula: "Ideal 2×11=22 → clamps to ±11",
      },
      {
        title: "Resistor values",
        body: "1k from − to GND, 10k from OUT to −, Vin (P) to +. That is identical to the Non-inverting Amp level — only the test voltages change.",
      },
      {
        title: "Prove the clip",
        body: "Probe OUT, then Check. +2 V and −2 V must read ±11; 0.5 V must still show the linear ×11 result.",
      },
    ],
  },
};
