# 08 · AND from NAND+INV

> **CMOS Lab** · *Compose* · **Par 6** · **NMOS ×3 · PMOS ×3**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 8 of 16 |
| **ID** | `c-and` |
| **Chapter** | CMOS Lab |
| **Tag** | Compose |
| **Par** | 6 parts |
| **Budget** | NMOS ×3 · PMOS ×3 |
| **Stars** | ★★★ ≤ 6 · ★★ ≤ 8 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Build AND as CMOS NAND (4T) then a CMOS inverter (2T). NAND: parallel PMOS pull-up to VDD, series NMOS pull-down to GND. Inverter: one PMOS to VDD and one NMOS to GND on an intermediate node N, feeding probe Y. No resistors — missing a network floats amber; fighting rails SHORT.

## What it teaches

AND is NAND followed by an inverter. The 4-transistor NAND gives ¬(A∧B); the 2-transistor inverter restores the polarity, for six transistors total.

## Hint ladder

### 1. Identify the part

The budget is **NMOS ×3 · PMOS ×3** and par is **6**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Build the CMOS NAND first, then feed its output into a CMOS inverter.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | `A`, `B` |
| Probes | `Y` |

## Truth table

All 4 test vectors; probes must read the expected 0/1. A floating node (X) fails.

| # | A | B | Y |
|---|---|---|---|
| 1 | 0 | 0 | 0 |
| 2 | 0 | 1 | 0 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 1 | 1 |

## Reference circuit (prose)

CMOS NAND (4T) → CMOS inverter (2T) → Y.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Stopping at the NAND output (that is ¬(A∧B)).
- Trying to make AND with a single 4T network.

## In-game hint draft

> Build the CMOS NAND first, then feed its output into a CMOS inverter.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [CMOS NOR](c-nor.md) · [Diode AND](c-diode.md) →
