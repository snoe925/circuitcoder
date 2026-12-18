# 110 · Missing Term

> **Debug Ward** · *Debug* · **Par 5** · **AND ×4 · OR ×3 · NOT ×2**

| | |
|---|---|
| **Level** | 110 of 113 |
| **ID** | `dbg-maj` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B`, `C` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 5 gates |
| **Budget** | AND ×4 · OR ×3 · NOT ×2 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Y is 3-input majority: on when at least two of A, B, C are high. The prefilled SOP is incomplete — some two-high cases stay dark. Extend the existing ANDs/ORs; do not wipe the bench and start over.

## Truth table

Exhaustive: all 8 input combinations.

| A | B | C | Ones | Y |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 2 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 2 | 1 |
| 1 | 1 | 0 | 2 | 1 |
| 1 | 1 | 1 | 3 | 1 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 4 of 8) and confirm the bench is wrong:

- Inputs: `A=0`, `B=1`, `C=1`
- Bench produces: `Y=0`
- Target: `Y=1`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

Y is 3-input majority: on when at least two of A, B, C are high. The prefilled SOP is incomplete — some two-high cases stay dark. Extend the existing ANDs/ORs; do not wipe the bench and start over.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | AND | `A`, `B` | `A ∧ B` |
| `g1` | AND | `A`, `C` | `A ∧ C` |
| `g2` | OR | `A ∧ B`, `A ∧ C` | `A ∧ B ∨ A ∧ C` |
| `g3` | OR | `A ∧ B ∨ A ∧ C`, `0` | `A ∧ B ∨ A ∧ C ∨ 0` |

**Start outputs:**

- `Y` ← `g3` = `A ∧ B ∨ A ∧ C ∨ 0`

### What is wrong

Y is 3-input majority: on when at least two of A, B, C are high. The prefilled SOP is incomplete — some two-high cases stay dark. Extend the existing ANDs/ORs; do not wipe the bench and start over.

### Target expression

- `Y = (B ∧ C) ∨ (A ∧ C) ∨ (A ∧ B)`

## Reference solution (par)

**Gate budget:** AND ×4 · OR ×3 · NOT ×2. **Reference count:** 5 gates (AND ×3 · OR ×2).

**Boolean result:**

- `Y = (B ∧ C) ∨ (A ∧ C) ∨ (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `A`, `B` | `A ∧ B` |
| `g2` | AND | `A`, `C` | `A ∧ C` |
| `g3` | AND | `B`, `C` | `B ∧ C` |
| `g4` | OR | `A ∧ B`, `A ∧ C` | `A ∧ B ∨ A ∧ C` |
| `g5` | OR | `A ∧ B ∨ A ∧ C`, `B ∧ C` | `A ∧ B ∨ A ∧ C ∨ B ∧ C` |

**Output wiring:**

- `Y` ← `g5` = `A ∧ B ∨ A ∧ C ∨ B ∧ C`

### Why this is par

The reference uses 5 gates (AND ×3 · OR ×2), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> Y is 3-input majority: on when at least two of A, B, C are high. The prefilled SOP is incomplete — some two-high cases stay dark. Extend the existing ANDs/ORs; do not wipe the bench and start over.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [109 · NAND-XOR Fault](109-dbg-nandx.md) · [111 · Inverted Select](111-dbg-muxsel.md) →
