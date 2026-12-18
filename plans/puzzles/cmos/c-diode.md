# 09 · Diode AND

> **CMOS Lab** · *History* · **Par 3** · **DIODE ×2 · RESISTOR ×1**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 9 of 15 |
| **ID** | `c-diode` |
| **Chapter** | CMOS Lab |
| **Tag** | History |
| **Par** | 3 parts |
| **Budget** | DIODE ×2 · RESISTOR ×1 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Diode AND with zero transistors: two diodes, cathodes K on inputs A and B, anodes A joined at Y; RESISTOR from VDD to Y so highs are defined. Any low input conducts and drags Y down. Skip the resistor and Y floats amber when both inputs are high. Never short VDD to GND.

## What it teaches

Diode logic is the pre-transistor era: diodes form a wired-AND node, and a pull-up resistor defines the high level when no diode conducts.

## Hint ladder

### 1. Identify the part

The budget is **DIODE ×2 · RESISTOR ×1** and par is **3**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Two diodes with cathodes on A and B and anodes joined at Y; pull Y up to VDD with a resistor.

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

`DIODE(A,Y)`, `DIODE(B,Y)`, `RESISTOR(VDD,Y)`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Reversing the diodes, which gives OR-like behavior.
- Omitting the pull-up, so Y floats when both inputs are high.

## In-game hint draft

> Two diodes with cathodes on A and B and anodes joined at Y; pull Y up to VDD with a resistor.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [AND from NAND+INV](c-and.md) · [DTL NAND](c-dtl.md) →
