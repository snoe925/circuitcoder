# 06 · 3-bit Counter

> **Clocked** · *Synchronous* · **Par 4** · **TFF ×3 · AND ×1**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 6 of 12 |
| **ID** | `k-count3` |
| **Chapter** | Clocked |
| **Tag** | Synchronous |
| **Par** | 4 parts |
| **Budget** | TFF ×3 · AND ×1 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Synchronous 3-bit counter: all TFFs share CLK (rising edges on odd ticks). Toggle HI to 1; enable T0=HI, T1=Q0, T2=Q0∧Q1 (one AND). Press Run and read the Q2 Q1 Q0 staircase — each count holds for two ticks.

## What it teaches

A synchronous binary counter shares one clock and enables each stage from the lower bits: T0=1, T1=Q0, T2=Q0∧Q1. It counts 000→111 and wraps.

## Hint ladder

### 1. Identify the part

The budget is **TFF ×3 · AND ×1** and par is **4**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Three TFFs share CLK. T0=HI, T1=Q0, T2=Q0∧Q1 (one AND). Probe Q2,Q1,Q0.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `HI` |
| Clocks | `CLK` |
| Probes | `Q2`, `Q1`, `Q0` |
| Ticks | 16 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | HI (in) | Q2 (out) | Q1 (out) | Q0 (out) |
|---|---|---|---|---|
| 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 |
| 2 | 1 | 0 | 0 | 1 |
| 3 | 1 | 0 | 1 | 0 |
| 4 | 1 | 0 | 1 | 0 |
| 5 | 1 | 0 | 1 | 1 |
| 6 | 1 | 0 | 1 | 1 |
| 7 | 1 | 1 | 0 | 0 |
| 8 | 1 | 1 | 0 | 0 |
| 9 | 1 | 1 | 0 | 1 |
| 10 | 1 | 1 | 0 | 1 |
| 11 | 1 | 1 | 1 | 0 |
| 12 | 1 | 1 | 1 | 0 |
| 13 | 1 | 1 | 1 | 1 |
| 14 | 1 | 1 | 1 | 1 |
| 15 | 1 | 0 | 0 | 0 |

## Reference circuit (prose)

`T0.T=HI`, `T1.T=Q0`, `T2.T=Q0∧Q1`, all `CLK`, probe `Q2,Q1,Q0`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Ripple-clocking the stages instead of sharing CLK.
- Feeding T2 from Q1 alone instead of Q0∧Q1.

## In-game hint draft

> Three TFFs share CLK. T0=HI, T1=Q0, T2=Q0∧Q1 (one AND). Probe Q2,Q1,Q0.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Divide by 4](k-div4.md) · [Shift Register](k-shift.md) →
