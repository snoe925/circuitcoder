# 09 · Divide by 3

> **Clocked** · *Reset* · **Par 3** · **TFF ×2 · AND ×1**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 9 of 12 |
| **ID** | `k-div3` |
| **Chapter** | Clocked |
| **Tag** | Reset |
| **Par** | 3 parts |
| **Budget** | TFF ×2 · AND ×1 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Synchronous ÷3: two TFFs on shared CLK (T0=HI, T1=Q0) plus an AND of Q1∧Q0 that async-resets both when the count hits 11. Toggle HI to 1, build the counter, add the reset term, then press Run for 00,01,01,10,10,00…

## What it teaches

Modulo division uses a reset term: count 00,01,10, and reset on 11. The AND of the two flop outputs drives the async reset, giving a self-starting ÷3.

## Hint ladder

### 1. Identify the part

The budget is **TFF ×2 · AND ×1** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Two TFFs: T0=HI, T1=Q0. AND Q1 and Q0, and feed that to both resets.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `HI` |
| Clocks | `CLK` |
| Probes | `Q1`, `Q0` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | HI (in) | Q1 (out) | Q0 (out) |
|---|---|---|---|
| 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 |
| 2 | 1 | 0 | 1 |
| 3 | 1 | 1 | 0 |
| 4 | 1 | 1 | 0 |
| 5 | 1 | 0 | 0 |
| 6 | 1 | 0 | 0 |
| 7 | 1 | 0 | 1 |

## Reference circuit (prose)

`T0.T=HI`, `T1.T=Q0`, `AND(Q1,Q0) → reset`, shared `CLK`, probe `Q1,Q0`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Resetting on 10 instead of 11.
- Using an OR instead of an AND for the terminal count.

## In-game hint draft

> Two TFFs: T0=HI, T1=Q0. AND Q1 and Q0, and feed that to both resets.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Gated Latch](k-latch.md) · [Divide by 5](k-div5.md) →
