# 106 · Missing Inverters

> **Debug Ward** · *Debug* · **Par 5** · **AND ×4 · OR ×2 · NOT ×4**

| | |
|---|---|
| **Level** | 106 of 113 |
| **ID** | `dbg-notmiss` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 5 gates |
| **Budget** | AND ×4 · OR ×2 · NOT ×4 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Target is XOR: Y should be 1 only when A and B differ. The prefilled two-AND-plus-OR skeleton fails those rows. Repair the existing attempt — add what is missing and rewire; do not scrap the whole board unless you must.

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

Set the inputs to the failing row (row 2 of 4) and confirm the bench is wrong:

- Inputs: `A=0`, `B=1`
- Bench produces: `Y=0`
- Target: `Y=1`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

Target is XOR: Y should be 1 only when A and B differ. The prefilled two-AND-plus-OR skeleton fails those rows. Repair the existing attempt — add what is missing and rewire; do not scrap the whole board unless you must.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | AND | `A`, `B` | `A ∧ B` |
| `g1` | AND | `A`, `B` | `A ∧ B` |
| `g2` | OR | `A ∧ B`, `A ∧ B` | `A ∧ B` |

**Start outputs:**

- `Y` ← `g2` = `A ∧ B`

### What is wrong

Target is XOR: Y should be 1 only when A and B differ. The prefilled two-AND-plus-OR skeleton fails those rows. Repair the existing attempt — add what is missing and rewire; do not scrap the whole board unless you must.

### Target expression

- `Y = (¬A ∧ B) ∨ (A ∧ ¬B)`

## Reference solution (par)

**Gate budget:** AND ×4 · OR ×2 · NOT ×4. **Reference count:** 5 gates (NOT ×2 · AND ×2 · OR ×1).

**Boolean result:**

- `Y = (¬A ∧ B) ∨ (A ∧ ¬B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `A` | `¬A` |
| `g2` | NOT | `B` | `¬B` |
| `g3` | AND | `A`, `¬B` | `A ∧ ¬B` |
| `g4` | AND | `¬A`, `B` | `¬A ∧ B` |
| `g5` | OR | `A ∧ ¬B`, `¬A ∧ B` | `A ∧ ¬B ∨ ¬A ∧ B` |

**Output wiring:**

- `Y` ← `g5` = `A ∧ ¬B ∨ ¬A ∧ B`

### Why this is par

The reference uses 5 gates (NOT ×2 · AND ×2 · OR ×1), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> Target is XOR: Y should be 1 only when A and B differ. The prefilled two-AND-plus-OR skeleton fails those rows. Repair the existing attempt — add what is missing and rewire; do not scrap the whole board unless you must.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [105 · AND/OR Swap](105-dbg-swap.md) · [107 · Tied Inputs](107-dbg-tied.md) →
