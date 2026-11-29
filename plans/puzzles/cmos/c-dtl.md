# 10 · DTL NAND

> **CMOS Lab** · *History* · **Par 5** · **DIODE ×2 · NPN ×1 · RESISTOR ×2**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 10 of 12 |
| **ID** | `c-dtl` |
| **Chapter** | CMOS Lab |
| **Tag** | History |
| **Par** | 5 parts |
| **Budget** | DIODE ×2 · NPN ×1 · RESISTOR ×2 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Diode-transistor logic, the 1960s: diode AND (output node pulled to VDD through a resistor) into an NPN inverter (collector pulled to VDD through a second resistor, emitter to GND).

## What it teaches

DTL combines diode AND with an NPN inverter: the diode node drives the base, and the transistor pulls the output low when the AND node is high.

## Hint ladder

### 1. Identify the part

The budget is **DIODE ×2 · NPN ×1 · RESISTOR ×2** and par is **5**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Diode AND (two diodes + pull-up) drives the NPN base; add a collector resistor to VDD and an emitter to GND.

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

`DIODE(A,M)`, `DIODE(B,M)`, pull-up `RESISTOR(VDD,M)`; `M → NPN.base`, emitter `GND`, collector `Y` with `RESISTOR(VDD,Y)`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Forgetting the collector resistor, so the output cannot pull high.
- Wiring the emitter to VDD instead of GND.

## In-game hint draft

> Diode AND (two diodes + pull-up) drives the NPN base; add a collector resistor to VDD and an emitter to GND.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [Diode AND](c-diode.md) · [Transmission Gate](c-tgate.md) →
