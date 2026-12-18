# 02 · NMOS Switch

> **CMOS Lab** · *Transistor* · **Par 2** · **NMOS ×1 · RESISTOR ×1**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 2 of 16 |
| **ID** | `c-nmos` |
| **Chapter** | CMOS Lab |
| **Tag** | Transistor |
| **Par** | 2 parts |
| **Budget** | NMOS ×1 · RESISTOR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

An NMOS conducts between channel ends A and B only when gate G is 1. Pass VDD through the NMOS to probe Y, and put a RESISTOR from Y to GND so Y stays 0 when the switch is open (else amber FLOAT). Watch for SHORT if VDD meets GND with no resistance.

## What it teaches

An NMOS conducts when its gate is 1. With a pull-down resistor, the output is 1 only while the switch is closed; otherwise the resistor defines 0.

## Hint ladder

### 1. Identify the part

The budget is **NMOS ×1 · RESISTOR ×1** and par is **2**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

VDD → NMOS → Y, resistor Y → GND, A → gate. Y should equal A.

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
| 1 | 0 | 0 |
| 2 | 1 | 1 |

## Reference circuit (prose)

`VDD → NMOS`, `NMOS → Y`, `RESISTOR(Y,GND)`, `A → NMOS.gate`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Omitting the pull-down, so Y floats when the switch opens.
- Wiring the gate to GND, so the switch never closes.

## In-game hint draft

> VDD → NMOS → Y, resistor Y → GND, A → gate. Y should equal A.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [Power It Up](c-power.md) · [PMOS Switch](c-pmos.md) →
