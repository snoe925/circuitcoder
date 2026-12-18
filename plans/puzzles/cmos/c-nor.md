# 07 · CMOS NOR

> **CMOS Lab** · *Classic* · **Par 4** · **NMOS ×2 · PMOS ×2**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 7 of 15 |
| **ID** | `c-nor` |
| **Chapter** | CMOS Lab |
| **Tag** | Classic |
| **Par** | 4 parts |
| **Budget** | NMOS ×2 · PMOS ×2 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

CMOS NOR (dual of NAND): two PMOS in series pull Y up to VDD (both must conduct); two NMOS in parallel pull Y down to GND (either can dump Y). Tie gates G so A and B each drive one PMOS and one NMOS. Series pull-up + parallel pull-down — avoid SHORT/FLOAT.

## What it teaches

CMOS NOR is the dual of NAND: series PMOS pull-up, parallel NMOS pull-down. Either high input pulls the output low; only both low inputs pull it high.

## Hint ladder

### 1. Identify the part

The budget is **NMOS ×2 · PMOS ×2** and par is **4**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Two PMOS in series from VDD to Y; two NMOS in parallel from Y to GND.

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

Series PMOS(VDD,Y) gated by A,B; parallel NMOS(Y,GND) gated by A,B.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Reusing the NAND arrangement.
- Expecting Y=1 when either input is high.

## In-game hint draft

> Two PMOS in series from VDD to Y; two NMOS in parallel from Y to GND.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [CMOS NAND](c-nand.md) · [AND from NAND+INV](c-and.md) →
