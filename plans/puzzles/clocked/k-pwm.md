# 12 · PWM Generator

> **Clocked** · *Capstone* · **Par 9** · **TFF ×2 · NOT ×2 · AND ×3 · OR ×1 · XNOR ×1**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 12 of 12 |
| **ID** | `k-pwm` |
| **Chapter** | Clocked |
| **Tag** | Capstone |
| **Par** | 9 parts |
| **Budget** | TFF ×2 · NOT ×2 · AND ×3 · OR ×1 · XNOR ×1 |
| **Stars** | ★★★ ≤ 9 · ★★ ≤ 11 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Capstone PWM: a sync 2-bit counter (toggle HI to 1; T0=HI, T1=Q0) plus compare logic so OUT=1 while count < duty. Click D1/D0 and hold them at 1,0 (duty 2 = 50%). Press Run and check the mark/space on the OUT lane.

## What it teaches

PWM compares a running counter against a duty value. The output is high while count < duty, so the duty bits set the mark/space ratio.

## Hint ladder

### 1. Identify the part

The budget is **TFF ×2 · NOT ×2 · AND ×3 · OR ×1 · XNOR ×1** and par is **9**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Build the 2-bit counter, then compare its count with D1D0. OUT=1 while count < duty.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `HI`, `D1`, `D0` |
| Clocks | `CLK` |
| Probes | `OUT` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | HI (in) | D1 (in) | D0 (in) | OUT (out) |
|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 |
| 2 | 1 | 1 | 0 | 1 |
| 3 | 1 | 1 | 0 | 0 |
| 4 | 1 | 1 | 0 | 0 |
| 5 | 1 | 1 | 0 | 0 |
| 6 | 1 | 1 | 0 | 0 |
| 7 | 1 | 1 | 0 | 1 |

## Reference circuit (prose)

2× TFF counter + compare logic (`NOT`, `AND`, `OR`, `XNOR`) driving `OUT`; duty inputs `D1,D0`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Comparing count > duty instead of count < duty.
- Ignoring the duty inputs and hard-wiring 50%.

## In-game hint draft

> Build the 2-bit counter, then compare its count with D1D0. OUT=1 while count < duty.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Johnson Counter](k-johnson.md)
