# 109 · NAND-XOR Fault

> **Debug Ward** · *Debug* · **Par 4** · **NAND ×4**

| | |
|---|---|
| **Level** | 109 of 113 |
| **ID** | `dbg-nandx` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | NAND ×4 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Y must implement XOR using the NAND-only network already on the bench. Most rows are close, but a few fail — one gate has a bad feed. Fix that wire on the existing layout; do not rebuild unless needed.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 4 of 4) and confirm the bench is wrong:

- Inputs: `A=1`, `B=1`
- Bench produces: `Y=1`
- Target: `Y=0`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

Y must implement XOR using the NAND-only network already on the bench. Most rows are close, but a few fail — one gate has a bad feed. Fix that wire on the existing layout; do not rebuild unless needed.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | NAND | `A`, `B` | `¬(A ∧ B)` |
| `g1` | NAND | `A`, `¬(A ∧ B)` | `¬(A ∧ ¬(A ∧ B))` |
| `g2` | NAND | `B`, `B` | `¬B` |
| `g3` | NAND | `¬(A ∧ ¬(A ∧ B))`, `¬B` | `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬B)` |

**Start outputs:**

- `Y` ← `g3` = `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬B)`

### What is wrong

Y must implement XOR using the NAND-only network already on the bench. Most rows are close, but a few fail — one gate has a bad feed. Fix that wire on the existing layout; do not rebuild unless needed.

### Target expression

- `Y = (¬A ∧ B) ∨ (A ∧ ¬B)`

## Reference solution (par)

**Gate budget:** NAND ×4. **Reference count:** 4 gates (NAND ×4).

**Boolean result:**

- `Y = (¬A ∧ B) ∨ (A ∧ ¬B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `A`, `B` | `¬(A ∧ B)` |
| `g2` | NAND | `A`, `¬(A ∧ B)` | `¬(A ∧ ¬(A ∧ B))` |
| `g3` | NAND | `B`, `¬(A ∧ B)` | `¬(B ∧ ¬(A ∧ B))` |
| `g4` | NAND | `¬(A ∧ ¬(A ∧ B))`, `¬(B ∧ ¬(A ∧ B))` | `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))` |

**Output wiring:**

- `Y` ← `g4` = `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))`

### Why this is par

The reference uses 4 gates (NAND ×4), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> Y must implement XOR using the NAND-only network already on the bench. Most rows are close, but a few fail — one gate has a bad feed. Fix that wire on the existing layout; do not rebuild unless needed.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [108 · Swapped Sum/Carry](108-dbg-carry.md) · [110 · Missing Term](110-dbg-maj.md) →
