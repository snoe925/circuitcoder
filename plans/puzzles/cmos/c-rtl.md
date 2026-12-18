# 04 · Resistor Inverter

> **CMOS Lab** · *RTL* · **Par 2** · **NMOS ×1 · RESISTOR ×1**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 4 of 15 |
| **ID** | `c-rtl` |
| **Chapter** | CMOS Lab |
| **Tag** | RTL |
| **Par** | 2 parts |
| **Budget** | NMOS ×1 · RESISTOR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

RTL inverter: RESISTOR from VDD to Y (pull-up), NMOS channel from Y to GND with input A on gate G. When G=1 the NMOS wins and Y=0; when G=0 the resistor holds Y=1. Leave the resistor off VDD and Y goes amber FLOAT. Do not wire VDD straight through the channel to GND with no resistor — SHORT.

## What it teaches

Resistor-transistor logic uses a pull-up resistor and an NMOS pull-down. When the NMOS is off, the resistor pulls Y high; when it is on, the NMOS wins and Y goes low.

## Hint ladder

### 1. Identify the part

The budget is **NMOS ×1 · RESISTOR ×1** and par is **2**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Pull-up resistor VDD → Y, NMOS Y → GND, A → gate. Y=¬A.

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

`RESISTOR(VDD,Y)`, `NMOS(Y,GND)`, `A → NMOS.gate`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Leaving the resistor's top end dangling (Y floats).
- Putting the resistor in series with the signal instead of pulling up.

## In-game hint draft

> Pull-up resistor VDD → Y, NMOS Y → GND, A → gate. Y=¬A.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [PMOS Switch](c-pmos.md) · [CMOS Inverter](c-inv.md) →
