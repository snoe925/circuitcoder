# 03 · D Capture

> **Clocked** · *Sample* · **Par 1** · **DFF ×1**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 3 of 12 |
| **ID** | `k-dcap` |
| **Chapter** | Clocked |
| **Tag** | Sample |
| **Par** | 1 part |
| **Budget** | DFF ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

A DFF samples D onto Q on each rising edge (odd ticks on period-2 CLK). Click D and set it to the held value 1, wire D→DFF.D and CLK→DFF.CLK, probe Q, then press Run — Q stays 0 at t=0 and rises on the first edge.

## What it teaches

A D flip-flop samples D on each rising edge and holds it until the next edge. Q therefore lags the input by one tick, then tracks it.

## Hint ladder

### 1. Identify the part

The budget is **DFF ×1** and par is **1**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Wire D to the DFF's D pin, CLK to CLK, and Q to the Q probe. Hold D=1 and run.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `D` |
| Clocks | `CLK` |
| Probes | `Q` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | D (in) | Q (out) |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | 1 |
| 2 | 1 | 1 |
| 3 | 1 | 1 |
| 4 | 1 | 1 |
| 5 | 1 | 1 |
| 6 | 1 | 1 |
| 7 | 1 | 1 |

## Reference circuit (prose)

`D → DFF.D`, `CLK → DFF.CLK`, `DFF.Q → Q`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Wiring Qb instead of Q.
- Expecting Q=1 at tick 0 before the first rising edge.

## In-game hint draft

> Wire D to the DFF's D pin, CLK to CLK, and Q to the Q probe. Hold D=1 and run.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Delay Line](k-delay.md) · [Divide by 2](k-div2.md) →
