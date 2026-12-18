# 01 · Voltage Follower

> **Op-Amp Lab** · *Buffer* · **Par 1** · **OPAMP ×1**

| | |
|---|---|
| **Mode** | Op-Amp Lab |
| **Level** | 1 of 8 |
| **ID** | `o-follow` |
| **Chapter** | Op-Amp Lab |
| **Tag** | Buffer |
| **Par** | 1 part |
| **Budget** | OPAMP ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/analog-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Voltage follower: Out tracks Vin. Op-amp pins are +, −, OUT; rails saturate near ±11 V. Golden rule: V+ ≈ V− until the rails. Drop the OPAMP, wire Vin (P) to +, then short OUT back to −, and wire the Out probe to OUT. Vin is ground-referenced — its negative is already 0 V.

## What it teaches

A voltage follower wires the output back to the inverting input. Negative feedback forces V−=V+, so Vout=Vin and the op-amp buffers the source.

## Hint ladder

### 1. Identify the part

The budget is **OPAMP ×1** and par is **1**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Wire Out back to − and Vin to +. No resistors needed.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | `Vin` |
| Probes | `Out` |
| Tolerance | ±0.2 V |

## Transfer table

Expected values are ideal DC voltages; the checker accepts ±0.2 V. The output saturates at the ±12 V rails.

| # | Vin (V) | Out (V) |
|---|---|---|
| 1 | -5 | -5 |
| 2 | 0 | 0 |
| 3 | 3.3 | 3.3 |

## Reference circuit (prose)

`Out → −`, `Vin → +`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Wiring feedback to + (positive feedback, not a follower).
- Leaving the inverting input floating.

## In-game hint draft

> Wire Out back to − and Vin to +. No resistors needed.

## Authoring notes

- Verify with the transfer plot: slope is the gain, flat regions are rail saturation.
- Tolerance is per level; the expected values are ideal, not measurement noise.
- Source of truth: `src/analog-levels.js`.
- Full design rationale: `plans/cmosplan.md` (Phase 2).

## Related

[Comparator](o-comp.md) →
