# 01 · Power It Up

> **CMOS Lab** · *Rails* · **Par 0** · **free wiring (no parts)**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 1 of 16 |
| **ID** | `c-power` |
| **Chapter** | CMOS Lab |
| **Tag** | Rails |
| **Par** | 0 parts |
| **Budget** | free wiring (no parts) |
| **Stars** | ★★★ ≤ 0 · ★★ ≤ 2 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Learn the rails before any transistors. Wire rail VDD to probe P1 (reads 1) and rail GND to probe P2 (reads 0). Never join VDD straight to GND — that is a SHORT. An unconnected probe floats amber (FLOAT).

## What it teaches

Rails are the reference points: VDD is a strong 1 and GND a strong 0. A probe only reads a defined value when it is connected to one of them.

## Hint ladder

### 1. Identify the part

The budget is **free wiring (no parts)** and par is **0**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Wire VDD to P1 and GND to P2. P1 should read 1 and P2 should read 0.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | — |
| Probes | `P1`, `P2` |

## Truth table

All 1 test vectors; probes must read the expected 0/1. A floating node (X) fails.

| # | P1 | P2 |
|---|---|---|
| 1 | 1 | 0 |

## Reference circuit (prose)

`VDD → P1`, `GND → P2`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Swapping the rails.
- Leaving a probe unconnected, which reads X (floating).

## In-game hint draft

> Wire VDD to P1 and GND to P2. P1 should read 1 and P2 should read 0.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

[NMOS Switch](c-nmos.md) →
