# 05 · Summing Amp

> **Op-Amp Lab** · *Mix* · **Par 4** · **OPAMP ×1 · RES ×3**

| | |
|---|---|
| **Mode** | Op-Amp Lab |
| **Level** | 5 of 8 |
| **ID** | `o-sum` |
| **Chapter** | Op-Amp Lab |
| **Tag** | Mix |
| **Par** | 4 parts |
| **Budget** | OPAMP ×1 · RES ×3 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/analog-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Inverting summer: Out = −(Va+Vb). Three matched 10k resistors — one from Va to −, one from Vb to −, one from OUT to − — and + tied to GND. Click resistors to step 1k→10k→100k (leave all at 10k). First move: place the OPAMP and ground +. Both sources are already ground-referenced; probe OUT.

## What it teaches

A summing amplifier uses the op-amp's virtual ground: each input resistor injects a current proportional to its voltage, and the feedback resistor converts the sum back to a voltage.

## Hint ladder

### 1. Identify the part

The budget is **OPAMP ×1 · RES ×3** and par is **4**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Two 10k resistors from Va and Vb to −; 10k feedback from Out to −; + grounded. Out = −(Va+Vb).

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
| 3 | 0 | 1 | -1 |
| 4 | 1 | 1 | -2 |
| 5 | 2 | -1 | -1 |

## Reference circuit (prose)

`RES(10k,Va,−)`, `RES(10k,Vb,−)`, `RES(10k,Out,−)`, `+ → GND`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Using unequal input resistors, which weights the sum.
- Forgetting the virtual ground at −.

## In-game hint draft

> Two 10k resistors from Va and Vb to −; 10k feedback from Out to −; + grounded. Out = −(Va+Vb).

## Authoring notes

- Verify with the transfer plot: slope is the gain, flat regions are rail saturation.
- Tolerance is per level; the expected values are ideal, not measurement noise.
- Source of truth: `src/analog-levels.js`.
- Full design rationale: `plans/cmosplan.md` (Phase 2).

## Related

← [Inverting Amp](o-inv.md) · [Schmitt Trigger](o-schmitt.md) →
