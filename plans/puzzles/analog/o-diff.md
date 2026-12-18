# 07 · Difference Amp

> **Op-Amp Lab** · *Subtract* · **Par 5** · **OPAMP ×1 · RES ×4**

| | |
|---|---|
| **Mode** | Op-Amp Lab |
| **Level** | 7 of 8 |
| **ID** | `o-diff` |
| **Chapter** | Op-Amp Lab |
| **Tag** | Subtract |
| **Par** | 5 parts |
| **Budget** | OPAMP ×1 · RES ×4 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/analog-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Difference amp: Out = Vb − Va with four matched 10k. Va path is inverting (R into −, Rf OUT→−); Vb path is non-inverting (R into +, R from + to GND). Click resistors to 10k. First move: place the OPAMP and wire Va through a 10k into −. Both sources are ground-referenced; probe OUT.

## What it teaches

A difference amplifier uses four matched resistors around the op-amp to subtract two inputs while rejecting the common mode. Matching is what makes the subtraction accurate.

## Hint ladder

### 1. Identify the part

The budget is **OPAMP ×1 · RES ×4** and par is **5**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Four 10k resistors: Va and Vb each see a divider, with the feedback network around −. Out = Vb−Va.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | `Va`, `Vb` |
| Probes | `Out` |
| Tolerance | ±0.3 V |

## Transfer table

Expected values are ideal DC voltages; the checker accepts ±0.3 V. The output saturates at the ±12 V rails.

| # | Va (V) | Vb (V) | Out (V) |
|---|---|---|---|
| 1 | 0 | 0 | 0 |
| 2 | 1 | 0 | -1 |
| 3 | 0 | 1 | 1 |
| 4 | 2 | 1 | -1 |
| 5 | 1 | 2 | 1 |

## Reference circuit (prose)

`RES(10k,Va,−)`, `RES(10k,Out,−)`, `RES(10k,Vb,+)`, `RES(10k,+,GND)`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Using unmatched resistor values.
- Swapping the Va and Vb sides, which flips the sign.

## In-game hint draft

> Four 10k resistors: Va and Vb each see a divider, with the feedback network around −. Out = Vb−Va.

## Authoring notes

- Verify with the transfer plot: slope is the gain, flat regions are rail saturation.
- Tolerance is per level; the expected values are ideal, not measurement noise.
- Source of truth: `src/analog-levels.js`.
- Full design rationale: `plans/cmosplan.md` (Phase 2).

## Related

← [Schmitt Trigger](o-schmitt.md) · [Clipping Lab](o-clip.md) →
