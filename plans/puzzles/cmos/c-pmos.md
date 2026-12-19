# 03 · PMOS Switch

> **CMOS Lab** · *Transistor* · **Par 2** · **PMOS ×1 · RESISTOR ×1**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 3 of 16 |
| **ID** | `c-pmos` |
| **Chapter** | CMOS Lab |
| **Tag** | Transistor |
| **Par** | 2 parts |
| **Budget** | PMOS ×1 · RESISTOR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

A PMOS conducts between channel ends A and B only when gate G is 0. Pass VDD through the PMOS to Y, with a RESISTOR from Y down to GND so open-switch Y is 0 (else FLOAT). Y should be 1 exactly when A=0. Avoid SHORT: VDD must not meet GND hard.

## What it teaches

A PMOS is the dual: it conducts when its gate is 0. The same pull-down arrangement therefore gives Y=¬A.

## Hint ladder

### 1. Identify the part

The budget is **PMOS ×1 · RESISTOR ×1** and par is **2**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

VDD → PMOS → Y, resistor Y → GND, A → gate. Y should be 1 exactly when A=0.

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

`VDD → PMOS`, `PMOS → Y`, `RESISTOR(Y,GND)`, `A → PMOS.gate`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Expecting the PMOS to conduct on A=1.
- Forgetting the pull-down resistor.

## In-game hint draft

> VDD → PMOS → Y, resistor Y → GND, A → gate. Y should be 1 exactly when A=0.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [NMOS Switch](c-nmos.md) · [Resistor Inverter](c-rtl.md) →
