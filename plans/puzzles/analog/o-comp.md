# 02 · Comparator

> **Op-Amp Lab** · *Bang-bang* · **Par 3** · **OPAMP ×1 · RES ×2**

| | |
|---|---|
| **Mode** | Op-Amp Lab |
| **Level** | 2 of 8 |
| **ID** | `o-comp` |
| **Chapter** | Op-Amp Lab |
| **Tag** | Bang-bang |
| **Par** | 3 parts |
| **Budget** | OPAMP ×1 · RES ×2 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/analog-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Open loop against a 6V divider (two 10k from +12 to GND): Vin above 6 slams +, below slams −. Stay clear of exactly 6.

## What it teaches

A comparator runs open loop: the output slams to the positive or negative rail depending on which input is higher. A resistor divider sets the reference.

## Hint ladder

### 1. Identify the part

The budget is **OPAMP ×1 · RES ×2** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Vin → +, a 6 V divider (two 10k from +12 V to GND) → −, and no feedback.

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
| 1 | 0 | -11 |
| 2 | 5.9 | -11 |
| 3 | 6.1 | 11 |
| 4 | 12 | 11 |

## Reference circuit (prose)

`Vin → +`, `RES(10k,+12,−)` and `RES(10k,−,GND)`, output open loop.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Adding negative feedback, which turns it into a follower.
- Using a divider ratio other than 1:1 for a 6 V threshold.

## In-game hint draft

> Vin → +, a 6 V divider (two 10k from +12 V to GND) → −, and no feedback.

## Authoring notes

- Verify with the transfer plot: slope is the gain, flat regions are rail saturation.
- Tolerance is per level; the expected values are ideal, not measurement noise.
- Source of truth: `src/analog-levels.js`.
- Full design rationale: `plans/cmosplan.md` (Phase 2).

## Related

← [Voltage Follower](o-follow.md) · [Non-inverting Amp](o-noninv.md) →
