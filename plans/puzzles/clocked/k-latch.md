# 08 · Gated Latch

> **Clocked** · *Level* · **Par 1** · **DLATCH ×1**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 8 of 12 |
| **ID** | `k-latch` |
| **Chapter** | Clocked |
| **Tag** | Level |
| **Par** | 1 part |
| **Budget** | DLATCH ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

A DLATCH is level-sensitive: transparent while EN=1, frozen while EN=0 (unlike a DFF, which only samples rising edges). Click D and EN and program per-tick waveforms D=0,1,0,0,0 and EN=1,1,0,0,1, wire them to the latch, then press Run — Y must hold 1 while EN is closed.

## What it teaches

A D latch is transparent while EN=1 and holds while EN=0. Unlike a flip-flop, it is level-sensitive, so the hold window is the whole point.

## Hint ladder

### 1. Identify the part

The budget is **DLATCH ×1** and par is **1**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Wire D to DLATCH.D, EN to DLATCH.EN, and Y to the probe. Watch Y hold while EN drops.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `D`, `EN` |
| Clocks | `CLK` |
| Probes | `Y` |
| Ticks | 5 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | D (in) | EN (in) | Y (out) |
|---|---|---|---|
| 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 |
| 2 | 0 | 0 | 1 |
| 3 | 0 | 0 | 1 |
| 4 | 0 | 1 | 0 |

## Reference circuit (prose)

`D → DLATCH.D`, `EN → DLATCH.EN`, `DLATCH.Y → Y`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Using a DFF, which samples only on edges.
- Expecting the output to update while EN=0.

## In-game hint draft

> Wire D to DLATCH.D, EN to DLATCH.EN, and Y to the probe. Watch Y hold while EN drops.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Shift Register](k-shift.md) · [Divide by 3](k-div3.md) →
