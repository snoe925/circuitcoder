# 08 · Clipping Lab

> **Op-Amp Lab** · *Rails* · **Par 3** · **OPAMP ×1 · RES ×2**

| | |
|---|---|
| **Mode** | Op-Amp Lab |
| **Level** | 8 of 8 |
| **ID** | `o-clip` |
| **Chapter** | Op-Amp Lab |
| **Tag** | Rails |
| **Par** | 3 parts |
| **Budget** | OPAMP ×1 · RES ×2 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/analog-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Same ×11 amp as before, but drive it with 2V: the math says 22, the rails say ±11. Design on the edge — verify it clips exactly.

## What it teaches

An amplifier is only linear inside its rails. Driving a ×11 stage with 2 V asks for 22 V, so the output clips at the ±12 V supply (about ±11 V in the model).

## Hint ladder

### 1. Identify the part

The budget is **OPAMP ×1 · RES ×2** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Build the ×11 non-inverting amp (1k to GND, 10k feedback) and drive it with 2 V.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | `Vin` |
| Probes | `Out` |
| Tolerance | ±0.3 V |

## Transfer table

Expected values are ideal DC voltages; the checker accepts ±0.3 V. The output saturates at the ±12 V rails.

| # | Vin (V) | Out (V) |
|---|---|---|
| 1 | 2 | 11 |
| 2 | -2 | -11 |
| 3 | 0.5 | 5.5 |

## Reference circuit (prose)

`Vin → +`, `RES(1k,−,GND)`, `RES(10k,Out,−)`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Expecting 22 V at the output.
- Using the inverting gain, which clips at the opposite polarity.

## In-game hint draft

> Build the ×11 non-inverting amp (1k to GND, 10k feedback) and drive it with 2 V.

## Authoring notes

- Verify with the transfer plot: slope is the gain, flat regions are rail saturation.
- Tolerance is per level; the expected values are ideal, not measurement noise.
- Source of truth: `src/analog-levels.js`.
- Full design rationale: `plans/cmosplan.md` (Phase 2).

## Related

← [Difference Amp](o-diff.md)
