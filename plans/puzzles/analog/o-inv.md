# 04 · Inverting Amp

> **Op-Amp Lab** · *Gain −10* · **Par 3** · **OPAMP ×1 · RES ×2**

| | |
|---|---|
| **Mode** | Op-Amp Lab |
| **Level** | 4 of 8 |
| **ID** | `o-inv` |
| **Chapter** | Op-Amp Lab |
| **Tag** | Gain −10 |
| **Par** | 3 parts |
| **Budget** | OPAMP ×1 · RES ×2 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/analog-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Inverting amp, gain −10. Vin feeds − through a 1k; a 10k goes from OUT back to −; + is grounded. Click resistors to step 1k→10k→100k. First move: place the OPAMP and tie + straight to a GND symbol. Sources are already ground-referenced. Probe OUT — rails are ±11 V.

## What it teaches

The inverting amplifier puts the input resistor at − and the feedback resistor from output to −. Gain is −Rf/Rin, and + is grounded.

## Hint ladder

### 1. Identify the part

The budget is **OPAMP ×1 · RES ×2** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

1k from Vin to −, 10k from Out to −, + grounded. Gain = −10.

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
| 1 | 1 | -10 |
| 2 | -0.5 | 5 |
| 3 | 0 | 0 |

## Reference circuit (prose)

`RES(1k,Vin,−)`, `RES(10k,Out,−)`, `+ → GND`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Grounding − instead of +.
- Swapping the input and feedback resistors, which changes the gain.

## In-game hint draft

> 1k from Vin to −, 10k from Out to −, + grounded. Gain = −10.

## Authoring notes

- Verify with the transfer plot: slope is the gain, flat regions are rail saturation.
- Tolerance is per level; the expected values are ideal, not measurement noise.
- Source of truth: `src/analog-levels.js`.
- Full design rationale: `plans/cmosplan.md` (Phase 2).

## Related

← [Non-inverting Amp](o-noninv.md) · [Summing Amp](o-sum.md) →
