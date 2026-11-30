# Circuit Coder (Browser Remake) — Overview Plan

> **Historical plan (retired as a scope guide).** This was the original v1
> sketch (~12 combinational challenges). The **shipped** game is four modes and
> **145** challenges: 113 Gates (14 chapters) + 12 Clocked + 12 CMOS Lab + 8
> Op-Amp Lab. Do not use the body below for level counts, non-goals, or
> deliverables.
>
> **Current pointers:** [`plans/README.md`](README.md) · repo
> [`README.md`](../README.md) · challenge index
> [`plans/puzzles/README.md`](puzzles/README.md) · live catalogues in
> `src/levels.js`, `src/pack2.js`, `src/clocked-levels.js`, `src/cmos-levels.js`,
> `src/analog-levels.js`.

## Goal (original intent — still true)

Recreate the iPad classic **Circuit Coder / Circuitry-style** game for the browser:
build small logic circuits and solve truth-table (and later waveform / transfer)
challenges.

No build step. No dependencies. Open `index.html` (via local server) and play.
`node --test` for logic tests.

## What "full game" meant in this sketch (superseded numbers)

- **Campaign:** 12 progressive challenge levels (gates → adders → mux → comparator).
  → **Shipped:** 113 Gates levels across 14 chapters (core + Pack 2).
- **Sandbox:** free playground with all unlocked parts. → Shipped (per mode).
- **Builder:** place / move / delete gates, click-drag wiring, toggle inputs, live simulation.
- **Win condition:** circuit matches all hidden truth-table test cases + respects parts budget.
- **Persistence:** progress + stars + sandbox autosave in `localStorage`.
- **Quality bar:** pure simulation engine fully unit-tested; levels validated by tests; accessible keyboard/mouse/touch UI.

## Non-goals in this sketch (several later shipped)

The original v1 list deferred sequential logic, multi-bit buses, sub-circuits,
multiplayer, and backend. **Clocked sequential**, **CMOS Lab**, and **Op-Amp Lab**
have since shipped as separate modes/engines. Still deferred unless explicitly
scoped: user sub-circuits / ICs, first-class multi-bit buses, shareable URL
circuits, sound, backend/multiplayer.

## Inspiration / research

- Circuitry (iPad): 21 logic challenges, 28 elements, playground mode.
- Circuit Snap: start with 2 gates, unlock complex circuits, 100+ puzzles, combinational only, sandbox mode.
- Circuit Scramble (web): 135+ puzzles, real-time signal viz, star ratings.

Our remake borrows: progressive unlock, truth-table verification, live wire colors, playground.

## Original deliverables list (historical)

```
plans/00–03 (this v1 set)
index.html, css/, src/engine.js, levels.js, store.js, app.js
tests/, package.json, README.md
```

Later additions (not in this sketch): Pack 2 / `pack2.js`, boolean tools,
CMOS / analog / clocked engines + UIs, `scripts/gen-puzzle-docs.mjs`,
`plans/puzzles/**`.

## Puzzle documentation

Every challenge has a generated reference document under
[`plans/puzzles/`](puzzles/README.md). Start at the
[documentation index](puzzles/README.md). Regenerate with
`node scripts/gen-puzzle-docs.mjs` after level data changes.

## Success criteria (original — still the quality bar)

1. Levels solvable with allowed parts (proven by reference solutions in tests).
2. Engine handles: unconnected pins, cycles, deletion, large nets at interactive rates.
3. `npm test` / `test:all` green on Node 20+.
4. Playable with mouse + touch, keyboard-accessible inputs.
