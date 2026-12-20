# 113 · Decoder Typo

> **Debug Ward** · *Debug* · **Par 6** · **AND ×4 · NOT ×2**

| | |
|---|---|
| **Level** | 113 of 114 |
| **ID** | `dbg-dec` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y0`, `Y1`, `Y2`, `Y3` |
| **Tests** | 4 (exhaustive) |
| **Par** | 6 gates |
| **Budget** | AND ×4 · NOT ×2 |
| **Stars** | ★★★ ≤ 6 · ★★ ≤ 8 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

2-to-4 decoder: exactly one of Y0–Y3 should light for each AB code (Y0=00 … Y3=11). One minterm is wrong — Y2 fires on the wrong code. Fix the existing AND/NOT wiring; do not rebuild the whole decoder.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Code | Y0 | Y1 | Y2 | Y3 |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 2 | 0 | 0 | 1 | 0 |
| 1 | 1 | 3 | 0 | 0 | 0 | 1 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 1 of 4) and confirm the bench is wrong:

- Inputs: `A=0`, `B=0`
- Bench produces: `Y0=1`, `Y1=0`, `Y2=1`, `Y3=0`
- Target: `Y0=1`, `Y1=0`, `Y2=0`, `Y3=0`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

2-to-4 decoder: exactly one of Y0–Y3 should light for each AB code (Y0=00 … Y3=11). One minterm is wrong — Y2 fires on the wrong code. Fix the existing AND/NOT wiring; do not rebuild the whole decoder.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | NOT | `A` | `¬A` |
| `g1` | NOT | `B` | `¬B` |
| `g2` | AND | `¬A`, `¬B` | `¬A ∧ ¬B` |
| `g3` | AND | `¬A`, `B` | `¬A ∧ B` |
| `g4` | AND | `¬A`, `¬B` | `¬A ∧ ¬B` |
| `g5` | AND | `A`, `B` | `A ∧ B` |

**Start outputs:**

- `Y0` ← `g2` = `¬A ∧ ¬B`
- `Y1` ← `g3` = `¬A ∧ B`
- `Y2` ← `g4` = `¬A ∧ ¬B`
- `Y3` ← `g5` = `A ∧ B`

### What is wrong

2-to-4 decoder: exactly one of Y0–Y3 should light for each AB code (Y0=00 … Y3=11). One minterm is wrong — Y2 fires on the wrong code. Fix the existing AND/NOT wiring; do not rebuild the whole decoder.

### Target expression

- `Y0 = (¬A ∧ ¬B)`
- `Y1 = (¬A ∧ B)`
- `Y2 = (A ∧ ¬B)`
- `Y3 = (A ∧ B)`

## Reference solution (par)

**Gate budget:** AND ×4 · NOT ×2. **Reference count:** 6 gates (NOT ×2 · AND ×4).

**Boolean result:**

- `Y0 = (¬A ∧ ¬B)`
- `Y1 = (¬A ∧ B)`
- `Y2 = (A ∧ ¬B)`
- `Y3 = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `A` | `¬A` |
| `g2` | NOT | `B` | `¬B` |
| `g3` | AND | `¬A`, `¬B` | `¬A ∧ ¬B` |
| `g4` | AND | `¬A`, `B` | `¬A ∧ B` |
| `g5` | AND | `A`, `¬B` | `A ∧ ¬B` |
| `g6` | AND | `A`, `B` | `A ∧ B` |

**Output wiring:**

- `Y0` ← `g3` = `¬A ∧ ¬B`
- `Y1` ← `g4` = `¬A ∧ B`
- `Y2` ← `g5` = `A ∧ ¬B`
- `Y3` ← `g6` = `A ∧ B`

### Why this is par

The reference uses 6 gates (NOT ×2 · AND ×4), matching par 6. Any solution with at most 6 gates earns ★★★; 8 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> 2-to-4 decoder: exactly one of Y0–Y3 should light for each AB code (Y0=00 … Y3=11). One minterm is wrong — Y2 fires on the wrong code. Fix the existing AND/NOT wiring; do not rebuild the whole decoder.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [112 · Inverted Select](112-dbg-muxsel.md) · [114 · Flipped Parity](114-dbg-par.md) →
