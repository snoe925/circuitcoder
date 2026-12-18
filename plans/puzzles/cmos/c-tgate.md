# 11 · Transmission Gate

> **CMOS Lab** · *Switch* · **Par 4** · **NMOS ×2 · PMOS ×2**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 11 of 15 |
| **ID** | `c-tgate` |
| **Chapter** | CMOS Lab |
| **Tag** | Switch |
| **Par** | 4 parts |
| **Budget** | NMOS ×2 · PMOS ×2 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Transmission gate: NMOS + PMOS channels in parallel between input A and probe Y. Drive NMOS gate G with S; PMOS gate G needs ¬S — spend the spare NMOS+PMOS as a CMOS inverter on S. Tests only check S=1; if the pass path never closes, Y floats amber. Avoid SHORT by not tying VDD to GND in the inverter.

## What it teaches

A transmission gate passes a signal bidirectionally using an NMOS and a PMOS in parallel. The NMOS needs S and the PMOS needs ¬S, so an inverter is part of the build.

## Hint ladder

### 1. Identify the part

The budget is **NMOS ×2 · PMOS ×2** and par is **4**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Put NMOS and PMOS in parallel between A and Y. Drive the NMOS gate with S and the PMOS gate with ¬S.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | `A`, `S` |
| Probes | `Y` |

## Truth table

All 2 test vectors; probes must read the expected 0/1. A floating node (X) fails.

| # | A | S | Y |
|---|---|---|---|
| 1 | 0 | 1 | 0 |
| 2 | 1 | 1 | 1 |

## Reference circuit (prose)

Parallel `NMOS(A,Y)` and `PMOS(A,Y)`; `S → NMOS.gate`, `NOT(S) → PMOS.gate`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Driving both gates with S, so one transistor is always off.
- Forgetting the inverter for the PMOS gate.

## In-game hint draft

> Put NMOS and PMOS in parallel between A and Y. Drive the NMOS gate with S and the PMOS gate with ¬S.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [DTL NAND](c-dtl.md) · [SR Latch](c-sr.md) →
