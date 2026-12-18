# 10 · Divide by 5

> **Clocked** · *Reset* · **Par 5** · **TFF ×3 · AND ×2**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 10 of 12 |
| **ID** | `k-div5` |
| **Chapter** | Clocked |
| **Tag** | Reset |
| **Par** | 5 parts |
| **Budget** | TFF ×3 · AND ×2 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Synchronous ÷5: the 3-bit counter (T0=HI, T1=Q0, T2=Q0∧Q1) plus a second AND that resets on 101 (Q2∧Q0). Toggle HI to 1, share CLK on all TFFs, then press Run — five states, then home.

## What it teaches

A ÷5 is a 3-bit counter with a reset at 101. It teaches terminal-count decoding and the difference between a natural wrap and a forced reset.

## Hint ladder

### 1. Identify the part

The budget is **TFF ×3 · AND ×2** and par is **5**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Build the 3-bit counter (T2=Q0∧Q1), then AND Q2 and Q0 and feed that to reset.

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
| 9 | 1 | 0 | 0 | 0 |
| 10 | 1 | 0 | 0 | 0 |
| 11 | 1 | 0 | 0 | 1 |
| 12 | 1 | 0 | 0 | 1 |
| 13 | 1 | 0 | 1 | 0 |
| 14 | 1 | 0 | 1 | 0 |
| 15 | 1 | 0 | 1 | 1 |

## Reference circuit (prose)

3× TFF: `T0=HI`, `T1=Q0`, `T2=Q0∧Q1`; `AND(Q2,Q0) → reset`; probe `Q2,Q1,Q0`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Resetting at 111 (÷8) instead of 101.
- Forgetting the T2 enable term, so the counter never reaches 101.

## In-game hint draft

> Build the 3-bit counter (T2=Q0∧Q1), then AND Q2 and Q0 and feed that to reset.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Divide by 3](k-div3.md) · [Johnson Counter](k-johnson.md) →
