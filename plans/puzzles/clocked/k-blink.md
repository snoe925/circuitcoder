# 01 · Blink

> **Clocked** · *Time base* · **Par 0** · **free wiring (no parts)**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 1 of 12 |
| **ID** | `k-blink` |
| **Chapter** | Clocked |
| **Tag** | Time base |
| **Par** | 0 parts |
| **Budget** | free wiring (no parts) |
| **Stars** | ★★★ ≤ 0 · ★★ ≤ 2 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Learn the clocked bench: period-2 CLK starts low and rises on odd ticks (1, 3, 5…). Connect CLK straight to the Y probe, then press Run (or scrub the transport) and watch the Y lane copy 0,1,0,1…

## What it teaches

A clock is the time base: it starts low and toggles every tick, so the probe lane is a square wave. This level teaches the trace viewer before any logic.

## Hint ladder

### 1. Identify the part

The budget is **free wiring (no parts)** and par is **0**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Wire the CLK terminal straight to the Y probe, then press Run. Y should copy the clock: 0,1,0,1,…

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | — |
| Clocks | `CLK` |
| Probes | `Y` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | Y (out) |
|---|---|
| 0 | 0 |
| 1 | 1 |
| 2 | 0 |
| 3 | 1 |
| 4 | 0 |
| 5 | 1 |
| 6 | 0 |
| 7 | 1 |

## Reference circuit (prose)

`CLK → Y` (one wire, no parts).

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Expecting Y to start at 1; the clock starts low.
- Pressing Check without running the scenario first.

## In-game hint draft

> Wire the CLK terminal straight to the Y probe, then press Run. Y should copy the clock: 0,1,0,1,…

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

[Delay Line](k-delay.md) →
