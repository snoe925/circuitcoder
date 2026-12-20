# 105 · Broken Inverter

> **Debug Ward** · *Debug* · **Par 1** · **NOT ×1**

| | |
|---|---|
| **Level** | 105 of 114 |
| **ID** | `dbg-not` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A` |
| **Outputs** | `Y` |
| **Tests** | 2 (exhaustive) |
| **Par** | 1 gate |
| **Budget** | NOT ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

This bench should invert A into Y (Y = ¬A). The lamp never lights even when A is 0 — something on the existing layout is unfinished. Repair the prefilled inverter; do not clear the board and start over.

## Truth table

Exhaustive: all 2 input combinations.

| A | Y |
|---|---|
| 0 | 1 |
| 1 | 0 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 1 of 2) and confirm the bench is wrong:

- Inputs: `A=0`
- Bench produces: `Y=0`
- Target: `Y=1`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

This bench should invert A into Y (Y = ¬A). The lamp never lights even when A is 0 — something on the existing layout is unfinished. Repair the prefilled inverter; do not clear the board and start over.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | NOT | `A` | `¬A` |

**Start outputs:**

- `Y` ← — = `unconnected (reads 0)`

### What is wrong

This bench should invert A into Y (Y = ¬A). The lamp never lights even when A is 0 — something on the existing layout is unfinished. Repair the prefilled inverter; do not clear the board and start over.

### Target expression

- `Y = ¬A`

## Reference solution (par)

**Gate budget:** NOT ×1. **Reference count:** 1 gate (NOT ×1).

**Boolean result:**

- `Y = ¬A`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `A` | `¬A` |

**Output wiring:**

- `Y` ← `g1` = `¬A`

### Why this is par

The reference uses 1 gate (NOT ×1), matching par 1. Any solution with at most 1 gate earns ★★★; 3 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> This bench should invert A into Y (Y = ¬A). The lamp never lights even when A is 0 — something on the existing layout is unfinished. Repair the prefilled inverter; do not clear the board and start over.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [104 · 7-seg G](104-seg-g.md) · [106 · AND/OR Swap](106-dbg-swap.md) →
