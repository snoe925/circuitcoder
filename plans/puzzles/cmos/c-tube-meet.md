# 13 · Meet the Tube

> **CMOS Lab** · *Tubes* · **Par 2** · **TUBE ×1 · RESISTOR ×1**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 13 of 16 |
| **ID** | `c-tube-meet` |
| **Chapter** | CMOS Lab |
| **Tag** | Tubes |
| **Par** | 2 parts |
| **Budget** | TUBE ×1 · RESISTOR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Meet the tube as a hollow-state switch (Usagi Electric +24V style). TUBE conducts plate↔cathode when grid G is 1 — same digital role as NMOS/NPN. Pass VDD through the tube channel to probe Y, and put a RESISTOR from Y to GND so Y stays 0 when the grid is low (else amber FLOAT). Open the “Inside the tube” panel for internals + the conduction chart before you wire.

## What it teaches

A vacuum tube is a hollow-state switch: heater, cathode, grid, and plate. Grid high conducts plate↔cathode — the same digital role as an NMOS/NPN. The intro panel shows internals and a cutoff/conduction chart before the player wires a pass switch.

## Hint ladder

### 1. Identify the part

The budget is **TUBE ×1 · RESISTOR ×1** and par is **2**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Pass VDD through the TUBE to Y when grid A is 1; pull Y down to GND with a resistor so open-grid Y is 0.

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

`TUBE` between VDD and Y with grid from A; `RESISTOR(Y,GND)`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Forgetting the pull-down (FLOAT when the grid is low).
- Expecting inversion — this level is a pass switch, not an inverter.

## In-game hint draft

> Pass VDD through the TUBE to Y when grid A is 1; pull Y down to GND with a resistor so open-grid Y is 0.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [SR Latch](c-sr.md) · [Diode OR](c-diode-or.md) →
