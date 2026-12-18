# 06 · Schmitt Trigger

> **Op-Amp Lab** · *Hysteresis* · **Par 3** · **OPAMP ×1 · RES ×2**

| | |
|---|---|
| **Mode** | Op-Amp Lab |
| **Level** | 6 of 8 |
| **ID** | `o-schmitt` |
| **Chapter** | Op-Amp Lab |
| **Tag** | Hysteresis |
| **Par** | 3 parts |
| **Budget** | OPAMP ×1 · RES ×2 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/analog-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Schmitt trigger (positive feedback / hysteresis). − is grounded; Vin feeds + through 1k; 10k feedback goes from OUT to + (not −). Click resistors to step 1k→10k→100k. First move: place the OPAMP and wire − to a GND symbol. Vin is already ground-referenced. Probe OUT — extremes slam to ±11 V.

## What it teaches

Positive feedback creates hysteresis: the output reinforces the input, so the trip point depends on the current state. The transfer plot shows a loop rather than a single line.

## Hint ladder

### 1. Identify the part

The budget is **OPAMP ×1 · RES ×2** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Vin → 1k → +; 10k from Out to +; − grounded. The input resistor and feedback set the two thresholds.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | `Vin` |
| Probes | `Out` |
| Tolerance | ±0.5 V |

## Transfer table

Expected values are ideal DC voltages; the checker accepts ±0.5 V. The output saturates at the ±12 V rails.

| # | Vin (V) | Out (V) |
|---|---|---|
| 1 | 5 | 11 |
| 2 | -5 | -11 |

## Reference circuit (prose)

`RES(1k,Vin,+)`, `RES(10k,Out,+)`, `− → GND`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Using negative feedback, which removes the hysteresis.
- Omitting the input or feedback resistor that sets the two thresholds.

## In-game hint draft

> Vin → 1k → +; 10k from Out to +; − grounded. The input resistor and feedback set the two thresholds.

## Authoring notes

- Verify with the transfer plot: slope is the gain, flat regions are rail saturation.
- Tolerance is per level; the expected values are ideal, not measurement noise.
- Source of truth: `src/analog-levels.js`.
- Full design rationale: `plans/cmosplan.md` (Phase 2).

## Related

← [Summing Amp](o-sum.md) · [Difference Amp](o-diff.md) →
