# 113 · Flipped Parity

> **Debug Ward** · *Debug* · **Par 3** · **XOR ×3**

| | |
|---|---|
| **Level** | 113 of 113 |
| **ID** | `dbg-par` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B`, `C`, `D` |
| **Outputs** | `P` |
| **Tests** | 16 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | XOR ×3 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

P should be even/odd parity of A,B,C,D via XOR (P = A⊕B⊕C⊕D). The XOR chain is present but every answer is flipped. Fix the existing bench — remove the stray inversion; do not rebuild the chain from scratch.

## Truth table

Exhaustive: all 16 input combinations.

| A | B | C | D | P |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 1 of 16) and confirm the bench is wrong:

- Inputs: `A=0`, `B=0`, `C=0`, `D=0`
- Bench produces: `P=1`
- Target: `P=0`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

P should be even/odd parity of A,B,C,D via XOR (P = A⊕B⊕C⊕D). The XOR chain is present but every answer is flipped. Fix the existing bench — remove the stray inversion; do not rebuild the chain from scratch.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | XOR | `A`, `B` | `A ⊕ B` |
| `g1` | XOR | `A ⊕ B`, `C` | `A ⊕ B ⊕ C` |
| `g2` | XOR | `A ⊕ B ⊕ C`, `D` | `A ⊕ B ⊕ C ⊕ D` |
| `g3` | NOT | `A ⊕ B ⊕ C ⊕ D` | `¬(A ⊕ B ⊕ C ⊕ D)` |

**Start outputs:**

- `P` ← `g3` = `¬(A ⊕ B ⊕ C ⊕ D)`

### What is wrong

P should be even/odd parity of A,B,C,D via XOR (P = A⊕B⊕C⊕D). The XOR chain is present but every answer is flipped. Fix the existing bench — remove the stray inversion; do not rebuild the chain from scratch.

## Reference solution (par)

**Gate budget:** XOR ×3. **Reference count:** 3 gates (XOR ×3).

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | XOR | `A ⊕ B`, `C` | `A ⊕ B ⊕ C` |
| `g3` | XOR | `A ⊕ B ⊕ C`, `D` | `A ⊕ B ⊕ C ⊕ D` |

**Output wiring:**

- `P` ← `g3` = `A ⊕ B ⊕ C ⊕ D`

### Why this is par

The reference uses 3 gates (XOR ×3), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> P should be even/odd parity of A,B,C,D via XOR (P = A⊕B⊕C⊕D). The XOR chain is present but every answer is flipped. Fix the existing bench — remove the stray inversion; do not rebuild the chain from scratch.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [112 · Decoder Typo](112-dbg-dec.md)
