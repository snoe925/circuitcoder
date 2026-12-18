# 06 · CMOS NAND

> **CMOS Lab** · *Classic* · **Par 4** · **NMOS ×2 · PMOS ×2**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 6 of 16 |
| **ID** | `c-nand` |
| **Chapter** | CMOS Lab |
| **Tag** | Classic |
| **Par** | 4 parts |
| **Budget** | NMOS ×2 · PMOS ×2 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

CMOS NAND: two PMOS in parallel pull Y up to VDD (either can raise Y); two NMOS in series pull Y down to GND (both must conduct). Gates G: one PMOS and one NMOS per input A and B. Parallel pull-up + series pull-down — never both networks hard-on (SHORT) or neither (FLOAT).

## What it teaches

CMOS NAND uses a parallel PMOS pull-up network and a series NMOS pull-down network. Either low input turns on a PMOS; only both high inputs turn on the NMOS path.

## Hint ladder

### 1. Identify the part

The budget is **NMOS ×2 · PMOS ×2** and par is **4**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Two PMOS in parallel from VDD to Y; two NMOS in series from Y to GND. A and B drive one of each.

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
| 2 | 0 | 1 | 1 |
| 3 | 1 | 0 | 1 |
| 4 | 1 | 1 | 0 |

## Reference circuit (prose)

Parallel PMOS(VDD,Y) gated by A,B; series NMOS(Y,GND) gated by A,B.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Putting the PMOS in series and the NMOS in parallel (that is NOR).
- Forgetting that the NMOS path needs both devices on.

## In-game hint draft

> Two PMOS in parallel from VDD to Y; two NMOS in series from Y to GND. A and B drive one of each.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [CMOS Inverter](c-inv.md) · [CMOS NOR](c-nor.md) →
