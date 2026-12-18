# 02 · Delay Line

> **Clocked** · *Shift* · **Par 2** · **DELAY ×2**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 2 of 12 |
| **ID** | `k-delay` |
| **Chapter** | Clocked |
| **Tag** | Shift |
| **Par** | 2 parts |
| **Budget** | DELAY ×2 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Shift a pulse two ticks: click D and program the per-tick waveform 1,0,0,0,0,0,0,0 (not a held scalar). Chain two DELAY parts so Y[t] = D[t−2], then press Run and look for the 1 at tick 2.

## What it teaches

DELAY is a one-tick shift register. Two in series delay the input by exactly two ticks, which is the simplest way to see state in a waveform.

## Hint ladder

### 1. Identify the part

The budget is **DELAY ×2** and par is **2**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Chain two DELAY parts: D → DELAY → DELAY → Y. Program the pulse 1,0,0,0,… and watch Y at tick 2.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `D` |
| Clocks | `CLK` |
| Probes | `Y` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | D (in) | Y (out) |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 2 | 0 | 1 |
| 3 | 0 | 0 |
| 4 | 0 | 0 |
| 5 | 0 | 0 |
| 6 | 0 | 0 |
| 7 | 0 | 0 |

## Reference circuit (prose)

`D → DELAY → DELAY → Y`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Using one DELAY and expecting a two-tick shift.
- Reading the pulse at tick 0 instead of tick 2.

## In-game hint draft

> Chain two DELAY parts: D → DELAY → DELAY → Y. Program the pulse 1,0,0,0,… and watch Y at tick 2.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Blink](k-blink.md) · [D Capture](k-dcap.md) →
