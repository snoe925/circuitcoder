/** Playability overlays for this chapter. */
export const COPY_CLOCKED = {
  "k-blink": {
    briefing:
      "Learn the clocked bench: period-2 CLK starts low and rises on odd ticks (1, 3, 5…). Connect CLK straight to the Y probe, then press Run (or scrub the transport) and watch the Y lane copy 0,1,0,1…",
    hints: [
      {
        title: "One wire, no parts",
        body: "You need no gates — just a single wire from the CLK terminal to the Y probe. Rising edges land on odd ticks.",
      },
      {
        title: "Run and read the trace",
        body: "Press Run or step the transport. Y should match CLK: 0 at t=0, then 1,0,1,0… through eight ticks.",
        formula: "Y = CLK",
      },
    ],
  },

  "k-delay": {
    briefing:
      "Shift a pulse two ticks: click D and program the per-tick waveform 1,0,0,0,0,0,0,0 (not a held scalar). Chain two DELAY parts so Y[t] = D[t−2], then press Run and look for the 1 at tick 2.",
    hints: [
      {
        title: "Program the pulse",
        body: "Click input D and enter a per-tick sequence: high only at t=0, then zeros. Held D=1 would stay high forever — you want one pulse.",
      },
      {
        title: "Two one-tick delays",
        body: "Each DELAY shifts by one tick. Place two and series-connect them so the pulse travels D → DELAY → DELAY → Y.",
        formula: "Y[t] = D[t−2]",
      },
      {
        title: "Confirm on the trace",
        body: "Press Run. Y stays 0 at t=0 and t=1, then shows 1 at t=2 — the pulse delayed by two.",
      },
    ],
  },

  "k-dcap": {
    briefing:
      "A DFF samples D onto Q on each rising edge (odd ticks on period-2 CLK). Click D and set it to the held value 1, wire D→DFF.D and CLK→DFF.CLK, probe Q, then press Run — Q stays 0 at t=0 and rises on the first edge.",
    hints: [
      {
        title: "Hold D high",
        body: "Click D and set a held scalar 1 (not a waveform). The flop will sample that constant on every rising edge.",
      },
      {
        title: "Wire the DFF",
        body: "Place one DFF: D to the data pin, CLK to the clock pin, Q to the Q probe. Leave Qb unused.",
        formula: "Q ← D @ rising CLK",
      },
      {
        title: "Expect one-tick lag",
        body: "Press Run. Q is 0 before the first odd-tick edge, then 1 for the rest — the sample lands after the edge.",
      },
    ],
  },

  "k-div2": {
    briefing:
      "Divide CLK by two with a TFF: it toggles when T=1 on each rising edge. HI is a logic-high terminal — click it and toggle to 1, wire HI→T and CLK→clock, probe Q, then press Run for 0,1,1,0,0,1,1,0…",
    hints: [
      {
        title: "Toggle HI to 1",
        body: "Click the HI input and set it to 1. Leave it held — that is your constant logic-high for T.",
      },
      {
        title: "TFF as divider",
        body: "Place one TFF, tie T to HI, clock it from CLK, and probe Q. With T held 1 it flips on every rising edge.",
        formula: "Q[n+1] = ¬Q[n] when T=1",
      },
      {
        title: "Read the half-rate wave",
        body: "Press Run. Q should be 0,1,1,0,0,1,1,0 — each level lasts two ticks (one full CLK period).",
      },
    ],
  },

  "k-div4": {
    briefing:
      "Ripple ÷4: first TFF divides CLK; clock the second from Q0's falling edge. Qb is inverted Q — when Q0 falls, Q0b rises, so wire Q0b into the second clock. Toggle HI to 1 for both T pins, then press Run.",
    hints: [
      {
        title: "Stage 0 on CLK",
        body: "Toggle HI to 1. First TFF: T=HI, clock=CLK — same ÷2 as before. Probe its Q as Q0.",
      },
      {
        title: "Falling-edge via Qb",
        body: "Qb is ¬Q. Clock the second TFF from Q0b (not Q0) with T=HI so it toggles when Q0 falls. Probe that Q as Q1.",
        formula: "CLK1 = Q0b",
      },
      {
        title: "Check both lanes",
        body: "Press Run. Q0 should be the ÷2 wave; Q1 the ÷4 wave that flips when Q0 returns to 0.",
      },
    ],
  },

  "k-count3": {
    briefing:
      "Synchronous 3-bit counter: all TFFs share CLK (rising edges on odd ticks). Toggle HI to 1; enable T0=HI, T1=Q0, T2=Q0∧Q1 (one AND). Press Run and read the Q2 Q1 Q0 staircase — each count holds for two ticks.",
    hints: [
      {
        title: "Share one clock",
        body: "Toggle HI to 1. Place three TFFs all clocked from CLK — no ripple clocks. That keeps the count synchronous.",
      },
      {
        title: "Toggle enables",
        body: "Wire T0 to HI (always toggle), T1 to Q0, and T2 to AND(Q0,Q1). Probe Q2, Q1, Q0 MSB→LSB.",
        formula: "T0=1, T1=Q0, T2=Q0∧Q1",
      },
      {
        title: "Staircase on the trace",
        body: "Press Run over 16 ticks. Binary count advances on odd edges and holds on even ticks: 000→001→010→…→111→000.",
      },
    ],
  },

  "k-shift": {
    briefing:
      "Three DFFs in a chain share CLK; each samples on rising edges (odd ticks). Click D and program the per-tick waveform 0,1,0,1,0,0,0,0, wire D→Q0→Q1→Q2, then press Run and watch the bits walk down the probes.",
    hints: [
      {
        title: "Program the serial pattern",
        body: "Click D and enter a per-tick sequence starting 0,1,0,1… — not a held scalar. Edges sample whatever D holds on that odd tick.",
      },
      {
        title: "Chain the DFFs",
        body: "Place three DFFs on one CLK. Feed D into the first D pin; wire each Q into the next stage's D. Probe Q0, Q1, Q2.",
        formula: "Qi ← Q(i−1) @ rising CLK",
      },
      {
        title: "Watch the walk",
        body: "Press Run. Bits appear first on Q0, then Q1, then Q2 — each stage lags the previous by one edge.",
      },
    ],
  },

  "k-latch": {
    briefing:
      "A DLATCH is level-sensitive: transparent while EN=1, frozen while EN=0 (unlike a DFF, which only samples rising edges). Click D and EN and program per-tick waveforms D=0,1,0,0,0 and EN=1,1,0,0,1, wire them to the latch, then press Run — Y must hold 1 while EN is closed.",
    hints: [
      {
        title: "Program D and EN",
        body: "Click each input and set per-tick sequences: D = 0,1,0,0,0 and EN = 1,1,0,0,1. Held scalars will not match the test.",
      },
      {
        title: "Wire the latch",
        body: "Place one DLATCH: D→D, EN→EN, output→Y. No clock pin on the latch — EN is the gate.",
        formula: "Y = D when EN=1, else hold",
      },
      {
        title: "Hold through the closed window",
        body: "Press Run. Y follows D while EN is high, stays 1 at t=2–3 with EN=0, then tracks D again at t=4.",
      },
    ],
  },

  "k-div3": {
    briefing:
      "Synchronous ÷3: two TFFs on shared CLK (T0=HI, T1=Q0) plus an AND of Q1∧Q0 that async-resets both when the count hits 11. Toggle HI to 1, build the counter, add the reset term, then press Run for 00,01,01,10,10,00…",
    hints: [
      {
        title: "Two-bit sync counter first",
        body: "Toggle HI to 1. Two TFFs share CLK: T0=HI, T1=Q0. Without reset this would ÷4 — you will clip it.",
      },
      {
        title: "Reset on 11",
        body: "AND Q1 with Q0 and feed that into both flops' reset pins. When both Qs are 1, the state clears immediately.",
        formula: "reset = Q1 ∧ Q0",
      },
      {
        title: "Three states, then home",
        body: "Press Run. Expect Q1Q0 cycling 00 → 01 → 10 (each held two ticks), never dwelling on 11.",
      },
    ],
  },

  "k-div5": {
    briefing:
      "Synchronous ÷5: the 3-bit counter (T0=HI, T1=Q0, T2=Q0∧Q1) plus a second AND that resets on 101 (Q2∧Q0). Toggle HI to 1, share CLK on all TFFs, then press Run — five states, then home.",
    hints: [
      {
        title: "Build the 3-bit core",
        body: "Toggle HI to 1. Three TFFs on one CLK with T0=HI, T1=Q0, T2=AND(Q0,Q1) — same enable pattern as the free-running counter.",
      },
      {
        title: "Decode 101 for reset",
        body: "Second AND: Q2 ∧ Q0 (state 101). Wire that to every flop's reset. Do not wait for 111.",
        formula: "reset = Q2 ∧ Q0",
      },
      {
        title: "Five counts then wrap",
        body: "Press Run. Sequence is 000→001→010→011→100, then reset — a decade-style ÷5 on the trace.",
      },
    ],
  },

  "k-johnson": {
    briefing:
      "Johnson (twisted-ring) counter: three DFFs share CLK and sample on rising edges. Feed D0=¬Q2 (one NOT), D1=Q0, D2=Q1 — six clean phases per lap. No data inputs; press Run and read Q2 Q1 Q0.",
    hints: [
      {
        title: "Three DFFs, one clock",
        body: "Place three DFFs all clocked from CLK. There is no external D pad — feedback is the data.",
      },
      {
        title: "Twist the ring",
        body: "Wire Q0→D1 and Q1→D2 as a normal shift, but feed D0 from NOT(Q2) — that invert is the Johnson twist. (Qb of the last stage also works as ¬Q2.)",
        formula: "D0=¬Q2, D1=Q0, D2=Q1",
      },
      {
        title: "Six states per lap",
        body: "Press Run. Q lanes step through six phases before repeating — a ÷6 with one-hot-ish duty on each bit.",
      },
    ],
  },

  "k-pwm": {
    briefing:
      "Capstone PWM: a sync 2-bit counter (toggle HI to 1; T0=HI, T1=Q0) plus compare logic so OUT=1 while count < duty. Click D1/D0 and hold them at 1,0 (duty 2 = 50%). Press Run and check the mark/space on the OUT lane.",
    hints: [
      {
        title: "Counter + duty pads",
        body: "Toggle HI to 1; hold D1=1 and D0=0 (duty 2). Build the two-TFF sync counter first — OUT will compare against that count.",
      },
      {
        title: "Compare count < duty",
        body: "Use the NOT/AND/OR/XNOR budget to assert OUT when the 2-bit count is strictly less than D1D0. High at counts 0 and 1 for duty 2.",
        formula: "OUT = 1 ⟺ {Q1,Q0} < {D1,D0}",
      },
      {
        title: "50% on the trace",
        body: "Press Run. With duty 2, OUT should be high for the first half of each 4-count cycle and low for the rest.",
      },
    ],
  },
};
