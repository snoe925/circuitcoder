# 07 · Shift Register

> **Clocked** · *Serial* · **Par 3** · **DFF ×3**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 7 of 12 |
| **ID** | `k-shift` |
| **Chapter** | Clocked |
| **Tag** | Serial |
| **Par** | 3 parts |
| **Budget** | DFF ×3 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Three DFFs in a chain share CLK; each samples on rising edges (odd ticks). Click D and program the per-tick waveform 0,1,0,1,0,0,0,0, wire D→Q0→Q1→Q2, then press Run and watch the bits walk down the probes.

## What it teaches

A shift register is a chain of D flip-flops sharing a clock. Each stage hands its bit to the next on every edge, so a serial pattern walks down the line.

## Hint ladder

### 1. Identify the part

The budget is **DFF ×3** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Wire D → DFF0.D → DFF1.D → DFF2.D and share CLK. Program 0,1,0,1,… into D.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `D` |
| Clocks | `CLK` |
| Probes | `Q0`, `Q1`, `Q2` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | D (in) | Q0 (out) | Q1 (out) | Q2 (out) |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 |
| 2 | 0 | 1 | 0 | 0 |
| 3 | 1 | 1 | 1 | 0 |
| 4 | 0 | 1 | 1 | 0 |
| 5 | 0 | 0 | 1 | 1 |
| 6 | 0 | 0 | 1 | 1 |
| 7 | 0 | 0 | 0 | 1 |

## Reference circuit (prose)

`D → Q0.D`, `Q0.Q → Q1.D`, `Q1.Q → Q2.D`, shared `CLK`, probe `Q0,Q1,Q2`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Crossing the data wires between stages.
- Using Qb as the next stage's data input.

## In-game hint draft

> Wire D → DFF0.D → DFF1.D → DFF2.D and share CLK. Program 0,1,0,1,… into D.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [3-bit Counter](k-count3.md) · [Gated Latch](k-latch.md) →
