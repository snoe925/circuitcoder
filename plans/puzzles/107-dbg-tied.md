# 107 · Tied Inputs

> **Debug Ward** · *Debug* · **Par 1** · **AND ×1**

| | |
|---|---|
| **Level** | 107 of 113 |
| **ID** | `dbg-tied` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 1 gate |
| **Budget** | AND ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Y should be A AND B. The prefilled AND ignores B — Y only tracks A. Fix the wiring on the existing gate; do not rebuild from scratch.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 3 of 4) and confirm the bench is wrong:

- Inputs: `A=1`, `B=0`
- Bench produces: `Y=1`
- Target: `Y=0`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

Y should be A AND B. The prefilled AND ignores B — Y only tracks A. Fix the wiring on the existing gate; do not rebuild from scratch.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | AND | `A`, `A` | `A` |

**Start outputs:**

- `Y` ← `g0` = `A`

### What is wrong

Y should be A AND B. The prefilled AND ignores B — Y only tracks A. Fix the wiring on the existing gate; do not rebuild from scratch.

### Target expression

- `Y = (A ∧ B)`

## Reference solution (par)

**Gate budget:** AND ×1. **Reference count:** 1 gate (AND ×1).

**Boolean result:**

- `Y = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `A`, `B` | `A ∧ B` |

**Output wiring:**

- `Y` ← `g1` = `A ∧ B`

### Why this is par

The reference uses 1 gate (AND ×1), matching par 1. Any solution with at most 1 gate earns ★★★; 3 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> Y should be A AND B. The prefilled AND ignores B — Y only tracks A. Fix the wiring on the existing gate; do not rebuild from scratch.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [106 · Missing Inverters](106-dbg-notmiss.md) · [108 · Swapped Sum/Carry](108-dbg-carry.md) →
