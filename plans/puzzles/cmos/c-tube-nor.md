# 16 · Tube NOR

> **CMOS Lab** · *Tubes* · **Par 5** · **DIODE ×2 · TUBE ×1 · RESISTOR ×2**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 16 of 16 |
| **ID** | `c-tube-nor` |
| **Chapter** | CMOS Lab |
| **Tag** | Tubes |
| **Par** | 5 parts |
| **Budget** | DIODE ×2 · TUBE ×1 · RESISTOR ×2 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Tube NOR (Usagi Electric): diode OR into a tube inverter. Diodes: anodes on A/B, cathodes at mid M with RESISTOR M→GND. TUBE: pin G (grid) from M, plate A at Y with second RESISTOR Y←VDD, cathode B to GND. Resistors prevent FLOAT; a plate–cathode short to VDD/GND with no resistor is SHORT.

## What it teaches

Usagi Electric's universal gate is diode OR into a tube inverter — the NOR twin of DTL NAND. Silicon diodes plus a low-voltage pentode were historically honest for late-1950s machines.

## Hint ladder

### 1. Identify the part

The budget is **DIODE ×2 · TUBE ×1 · RESISTOR ×2** and par is **5**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Diode OR (two diodes + pull-down) drives the tube grid; add a plate resistor to VDD and a cathode to GND.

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
| 1 | 0 | 0 | 1 |
| 2 | 0 | 1 | 0 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 1 | 0 |

## Reference circuit (prose)

`DIODE(A→M)`, `DIODE(B→M)`, pull-down `RESISTOR(M,GND)`; `M → TUBE.grid`, cathode `GND`, plate `Y` with `RESISTOR(VDD,Y)`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Building diode AND instead of diode OR.
- Forgetting the plate resistor, so the output cannot pull high.

## In-game hint draft

> Diode OR (two diodes + pull-down) drives the tube grid; add a plate resistor to VDD and a cathode to GND.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [Tube Inverter](c-tube.md)
