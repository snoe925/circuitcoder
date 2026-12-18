# 05 · CMOS Inverter

> **CMOS Lab** · *Classic* · **Par 2** · **NMOS ×1 · PMOS ×1**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 5 of 15 |
| **ID** | `c-inv` |
| **Chapter** | CMOS Lab |
| **Tag** | Classic |
| **Par** | 2 parts |
| **Budget** | NMOS ×1 · PMOS ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

CMOS inverter — no resistor. PMOS pulls Y up to VDD when A=0; NMOS pulls Y down to GND when A=1. Both gates G tie to input A. Channel ends A/B: PMOS between VDD and Y, NMOS between Y and GND. Complementary drive prevents FLOAT; both on at once would SHORT.

## What it teaches

The CMOS inverter uses a PMOS pull-up and an NMOS pull-down with both gates driven by A. One transistor is always on, so the output is never floating.

## Hint ladder

### 1. Identify the part

The budget is **NMOS ×1 · PMOS ×1** and par is **2**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

PMOS from VDD to Y, NMOS from Y to GND, both gates to A.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | `A` |
| Probes | `Y` |

## Truth table

All 2 test vectors; probes must read the expected 0/1. A floating node (X) fails.

| # | A | Y |
|---|---|---|
| 1 | 0 | 1 |
| 2 | 1 | 0 |

## Reference circuit (prose)

`PMOS(VDD,Y)`, `NMOS(Y,GND)`, both gates `A`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Swapping the PMOS and NMOS positions.
- Driving the two gates from different signals.

## In-game hint draft

> PMOS from VDD to Y, NMOS from Y to GND, both gates to A.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [Resistor Inverter](c-rtl.md) · [CMOS NAND](c-nand.md) →
