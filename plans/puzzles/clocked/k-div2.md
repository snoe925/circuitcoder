# 04 · Divide by 2

> **Clocked** · *Divider* · **Par 1** · **TFF ×1**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 4 of 12 |
| **ID** | `k-div2` |
| **Chapter** | Clocked |
| **Tag** | Divider |
| **Par** | 1 part |
| **Budget** | TFF ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Divide CLK by two with a TFF: it toggles when T=1 on each rising edge. HI is a logic-high terminal — click it and toggle to 1, wire HI→T and CLK→clock, probe Q, then press Run for 0,1,1,0,0,1,1,0…

## What it teaches

A T flip-flop with T tied high toggles on every rising edge, producing a clock at half the input frequency. This is the fundamental divider.

## Hint ladder

### 1. Identify the part

The budget is **TFF ×1** and par is **1**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Tie T to HI, wire CLK to the TFF clock, and Q to the probe. The pattern is 0,1,1,0,0,1,1,0…

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `HI` |
| Clocks | `CLK` |
| Probes | `Q` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | HI (in) | Q (out) |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | 1 |
| 2 | 1 | 1 |
| 3 | 1 | 0 |
| 4 | 1 | 0 |
| 5 | 1 | 1 |
| 6 | 1 | 1 |
| 7 | 1 | 0 |

## Reference circuit (prose)

`HI → TFF.T`, `CLK → TFF.CLK`, `TFF.Q → Q`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Leaving T unconnected (reads 0, so Q never toggles).
- Expecting the output to be high for the first two ticks.

## In-game hint draft

> Tie T to HI, wire CLK to the TFF clock, and Q to the probe. The pattern is 0,1,1,0,0,1,1,0…

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [D Capture](k-dcap.md) · [Divide by 4](k-div4.md) →
