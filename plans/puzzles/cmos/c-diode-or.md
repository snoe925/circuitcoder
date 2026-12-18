# 14 · Diode OR

> **CMOS Lab** · *Tubes* · **Par 3** · **DIODE ×2 · RESISTOR ×1**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 14 of 16 |
| **ID** | `c-diode-or` |
| **Chapter** | CMOS Lab |
| **Tag** | Tubes |
| **Par** | 3 parts |
| **Budget** | DIODE ×2 · RESISTOR ×1 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Diode OR (Usagi NOR front-end): two diodes with anodes A on inputs A and B, cathodes K joined at Y; RESISTOR from Y to GND so lows are defined. Any high input conducts and lifts Y. Skip the resistor and Y floats amber when both inputs are low. Never short VDD to GND.

## What it teaches

Diode OR is the mirror of diode AND: anodes on the inputs, cathodes joined, and a pull-down defines the low when no diode conducts. It is the front half of Usagi Electric's 24V tube NOR.

## Hint ladder

### 1. Identify the part

The budget is **DIODE ×2 · RESISTOR ×1** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Two diodes with anodes on A and B and cathodes joined at Y; pull Y down to GND with a resistor.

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
| 2 | 0 | 1 | 1 |
| 3 | 1 | 0 | 1 |
| 4 | 1 | 1 | 1 |

## Reference circuit (prose)

`DIODE(A→Y)`, `DIODE(B→Y)`, `RESISTOR(Y,GND)`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Joining anodes instead of cathodes (that is diode AND).
- Omitting the pull-down, so Y floats when both inputs are low.

## In-game hint draft

> Two diodes with anodes on A and B and cathodes joined at Y; pull Y down to GND with a resistor.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [Meet the Tube](c-tube-meet.md) · [Tube Inverter](c-tube.md) →
