# 12 · SR Latch

> **CMOS Lab** · *Memory* · **Par 8** · **NMOS ×4 · PMOS ×4**

| | |
|---|---|
| **Mode** | CMOS Lab |
| **Level** | 12 of 16 |
| **ID** | `c-sr` |
| **Chapter** | CMOS Lab |
| **Tag** | Memory |
| **Par** | 8 parts |
| **Budget** | NMOS ×4 · PMOS ×4 |
| **Stars** | ★★★ ≤ 8 · ★★ ≤ 10 · ★ otherwise |
| **Source** | `src/cmos-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

SR latch: two cross-coupled CMOS NORs (8T). Each NOR has series PMOS pull-up to VDD and parallel NMOS pull-down to GND. Q = ¬(R ∨ Qb), Qb = ¬(S ∨ Q). Cross-wire the outputs into the other gate's inputs. Missing feedback floats or fails hold; fighting rails is SHORT. Vectors run in order and keep state.

## What it teaches

An SR latch is two cross-coupled NOR gates. Each output feeds back into the other gate, so the pair has two stable states and therefore memory.

## Hint ladder

### 1. Identify the part

The budget is **NMOS ×4 · PMOS ×4** and par is **8**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

Build two CMOS NORs: Q=¬(R∨Qb) and Qb=¬(S∨Q). Cross-couple Q and Qb.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs and probes

| Kind | Names |
|---|---|
| Inputs | `S`, `R` |
| Probes | `Q`, `Qb` |

## Truth table

This level is stateful: vectors run in order and carry node state unless marked **fresh state**.

| # | S | R | Q | Qb | Note |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 1 | 0 | fresh state |
| 2 | 0 | 0 | 1 | 0 | carries state |
| 3 | 0 | 1 | 0 | 1 | fresh state |
| 4 | 0 | 0 | 0 | 1 | carries state |

## Reference circuit (prose)

Two CMOS NORs; `NOR(R,Qb) → Q`, `NOR(S,Q) → Qb`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Building two independent inverters instead of cross-coupling.
- Asserting S and R together, which is the invalid state.

## In-game hint draft

> Build two CMOS NORs: Q=¬(R∨Qb) and Qb=¬(S∨Q). Cross-couple Q and Qb.

## Authoring notes

- Check the SHORT and FLOAT banners before assuming the logic is wrong.
- Par counts transistors, diodes, and resistors; rails, inputs, and probes are free.
- Source of truth: `src/cmos-levels.js`.
- Full design rationale: `plans/cmosplan.md`.

## Related

← [Transmission Gate](c-tgate.md) · [Meet the Tube](c-tube-meet.md) →
