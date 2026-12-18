# 03 · Non-inverting Amp

> **Op-Amp Lab** · *Gain ×11* · **Par 3** · **OPAMP ×1 · RES ×2**

| | |
|---|---|
| **Mode** | Op-Amp Lab |
| **Level** | 3 of 8 |
| **ID** | `o-noninv` |
| **Chapter** | Op-Amp Lab |
| **Tag** | Gain ×11 |
| **Par** | 3 parts |
| **Budget** | OPAMP ×1 · RES ×2 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/analog-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Non-inverting amp, gain ×11. Vin goes to +; a 1k from − to GND and a 10k from OUT to − set the gain (click resistors to step 1k→10k→100k). Golden rule V+ ≈ V− holds until the ±11 V rails. First move: place the OPAMP and wire Vin (P) to +. Drop a GND for the 1k — or use the bench ground, same node — and probe OUT. The source is already ground-referenced.

## What it teaches

The non-inverting amplifier sets gain with a feedback divider: G=1+Rf/R1. The input drives +, and the divider sets the fraction of the output fed back to −.

## Hint ladder

### 1. Identify the part

The budget is **OPAMP ×1 · RES ×2** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Vin → +; 1k from − to GND; 10k from Out to −. Gain = 1 + 10k/1k = 11.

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
| 1 | 0 | 0 |
| 2 | 0.5 | 5.5 |
| 3 | 1 | 11 |

## Reference circuit (prose)

`Vin → +`, `RES(1k,−,GND)`, `RES(10k,Out,−)`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Using the inverting topology, which flips the sign.
- Swapping the 1k and 10k resistors.

## In-game hint draft

> Vin → +; 1k from − to GND; 10k from Out to −. Gain = 1 + 10k/1k = 11.

## Authoring notes

- Verify with the transfer plot: slope is the gain, flat regions are rail saturation.
- Tolerance is per level; the expected values are ideal, not measurement noise.
- Source of truth: `src/analog-levels.js`.
- Full design rationale: `plans/cmosplan.md` (Phase 2).

## Related

← [Comparator](o-comp.md) · [Inverting Amp](o-inv.md) →
