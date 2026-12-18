# 14 · Tube Inverter

> **CMOS Lab** · *Tubes* · **Par 2** · **TUBE ×1 · RESISTOR ×1**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 14 of 15 |
| **ID** | `c-tube` |
| **Chapter** | CMOS Lab |
| **Tag** | Tubes |
| **Par** | 2 parts |
| **Budget** | TUBE ×1 · RESISTOR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Tube inverter (Usagi Electric 24V style): TUBE conducts plate↔cathode when grid G is 1 — same digital role as an NPN, drawn as a hollow-state envelope. RESISTOR from VDD to Y (plate), cathode B to GND, input A on grid G. Grid high → plate dumps to GND → Y=0; grid low → pull-up holds Y=1. Missing the resistor floats amber; bare VDD–GND through the tube is SHORT.

## What it teaches

A vacuum tube at switch level is the hollow-state twin of an NPN: grid high conducts plate to cathode. Usagi Electric runs 6AU6 pentodes at a safe +24V plate supply; this bench abstracts the −12V grid bias into a clean digital switch.

## Hint ladder

### 1. Identify the part

The budget is **TUBE ×1 · RESISTOR ×1** and par is **2**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Pull Y up to VDD through a resistor, wire the tube cathode to GND and the grid to A.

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

`RESISTOR(VDD,Y)`; `TUBE` plate at Y, cathode `GND`, grid from A.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Forgetting the plate resistor (FLOAT when the tube is off).
- Wiring the cathode to VDD instead of GND.

## In-game hint draft

> Pull Y up to VDD through a resistor, wire the tube cathode to GND and the grid to A.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [Diode OR](c-diode-or.md) · [Tube NOR](c-tube-nor.md) →
