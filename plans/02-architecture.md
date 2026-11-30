# 02 — Architecture

> **Still useful for the Gates combinational engine** (`src/engine.js`). The
> game now also ships separate pure simulators: `src/cmos.js`, `src/analog.js`,
> `src/clocked.js`. Treat the “v2 extensions” section at the bottom as a mix of
> **already shipped** (sequential / multi-mode) and **still deferred** items —
> see [`plans/README.md`](README.md).

## Principles
- **Engine is pure.** Simulation modules have zero DOM imports; importable from Node tests and browser.
- **No dependencies, no bundler.** ES modules via `<script type="module">`. Tests use `node:test` + `node:assert/strict`.
- **Single source of truth (per mode):** circuit / netlist object; UI mutates it, then calls the mode’s evaluate/simulate API.

## Data model (Gates)
```js
// Node
{ id: 'n3', type: 'AND', x: 120, y: 80, name?: 'A' }
// types: INPUT | OUTPUT | AND | OR | NOT | NAND | NOR | XOR | XNOR
// INPUT has runtime toggle stored separately in ui state or node.value

// Wire
{ id: 'w7', from: 'n1', fromPin: 0, to: 'n3', toPin: 1 }
// from must be an output pin, to must be an input pin.
// invariant: at most one wire per (to, toPin).
```

Pin counts (`GATE_DEFS`):
| type | inputs | outputs |
|------|--------|---------|
| INPUT | 0 | 1 |
| OUTPUT | 1 | 0 |
| NOT | 1 | 1 |
| AND/OR/NAND/NOR/XOR/XNOR | 2 | 1 |

## Simulation (`simulate`)
```
simulate(circuit, inputValues: Map<nodeId, 0|1>) -> { values: Map<wireKey|nodeOut, 0|1>, nodeOutputs: Map<nodeId,0|1>, inputPinValues: Map<`${nodeId}:${pin}`,0|1>, status: 'STABLE'|'UNSTABLE', ticks }
```
Algorithm: fixed-point iteration (≤ N+1 passes, N = gate count).
- Seed INPUT nodes from inputValues, constants.
- Repeat: evaluate every gate from current input-pin values; if any output changed, iterate.
- If not settled after N+1 passes → cycle/oscillation → `UNSTABLE`.
- Unconnected input pin = 0.
- Gate functions per boolean algebra; XOR = parity of 2 inputs.

Complexity O(passes × (nodes+wires)) — trivial for <200 nodes, runs per keystroke.

`evaluateLevel(circuit, level)` runs `simulate` for each `testCase`, compares outputs, returns `{ passed, results: [{inputs, expected, actual, ok}], unstable }`.

Also exports: `createCircuit()`, `addNode()`, `removeNode()`, `addWire()` (validates pin kinds + dedup), `removeWire()`, `validateWire()`, `truthTable()` helper, `GATE_DEFS`, `computeGate()`.

## UI (`src/app.js` + mode UIs)
- State includes mode (Gates / CMOS / Op-Amp / Clocked), level index, circuit/netlist, input states, selection, pending wire.
- Rendering: SVG wires + HTML nodes (Clocked reuses gate art with a tick simulator; CMOS/analog have dedicated UI modules).
- Live sim after every mutation; wire attributes drive CSS color.
- No framework; ES modules only.

## Persistence (`src/store.js`)
- Key `circuitcoder.v1` with per-mode progress buckets (unlocked / stars) plus sandbox snapshots as implemented.
- Defensive JSON parse; version check.

## Levels
- Gates: `src/levels.js` + `src/pack2.js` (113 total). Other modes: `src/clocked-levels.js`, `src/cmos-levels.js`, `src/analog-levels.js`.
- Shape (Gates): `{ id, name, tag, briefing, allowed, par, inputs, outputs, tests, … }` (+ `prefill` for Debug Ward).
- Tests reference-solve each level so an unsolvable level fails CI.

## Testing strategy
- Engine / mode unit tests for truth tables, edge cases, FLOAT/SHORT / waveforms as applicable.
- Level tests: every level has tests + coded reference at/under par + budgets.
- UI is not unit-tested (DOM); verified via e2e / manual checklist.

## Extensions — shipped vs still deferred

**Shipped since this doc was written (do not re-plan as “v2”):**
- Sequential / Clocked mode (`src/clocked.js` + traces).
- CMOS Lab and Op-Amp Lab (`src/cmos.js`, `src/analog.js`).
- Wider Gates catalogue (Pack 2), boolean authoring tools, expression / K-map player aids, debug `prefill`.

**Still deferred (need an explicit product decision):**
- User sub-circuits / reusable chips, first-class multi-bit buses, shareable URL-encoded circuits, sound.
- Op-amp AC/transient / non-ideal device models; clocked setup/hold / multi-phase / RAM cookbook — see mode plans.
