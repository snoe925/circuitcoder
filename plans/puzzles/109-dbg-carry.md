# 109 · Swapped Sum/Carry

> **Debug Ward** · *Debug* · **Par 2** · **AND ×2 · OR ×2 · NOT ×2 · XOR ×2**

| | |
|---|---|
| **Level** | 109 of 114 |
| **ID** | `dbg-carry` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B` |
| **Outputs** | `S`, `C` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | AND ×2 · OR ×2 · NOT ×2 · XOR ×2 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Half-adder goal: S = A XOR B (sum), C = A AND B (carry). Gates look right but S and C disagree with the truth table — often swapped. Fix the existing output wiring; do not rebuild the adder from scratch.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Sum | S | C |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 2 | 0 | 1 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 2 of 4) and confirm the bench is wrong:

- Inputs: `A=0`, `B=1`
- Bench produces: `S=0`, `C=1`
- Target: `S=1`, `C=0`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

Half-adder goal: S = A XOR B (sum), C = A AND B (carry). Gates look right but S and C disagree with the truth table — often swapped. Fix the existing output wiring; do not rebuild the adder from scratch.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | XOR | `A`, `B` | `A ⊕ B` |
| `g1` | AND | `A`, `B` | `A ∧ B` |

**Start outputs:**

- `S` ← `g1` = `A ∧ B`
- `C` ← `g0` = `A ⊕ B`

### What is wrong

Half-adder goal: S = A XOR B (sum), C = A AND B (carry). Gates look right but S and C disagree with the truth table — often swapped. Fix the existing output wiring; do not rebuild the adder from scratch.

### Target expression

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

## Reference solution (par)

**Gate budget:** AND ×2 · OR ×2 · NOT ×2 · XOR ×2. **Reference count:** 2 gates (XOR ×1 · AND ×1).

**Boolean result:**

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | AND | `A`, `B` | `A ∧ B` |

**Output wiring:**

- `S` ← `g1` = `A ⊕ B`
- `C` ← `g2` = `A ∧ B`

### Why this is par

The reference uses 2 gates (XOR ×1 · AND ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> Half-adder goal: S = A XOR B (sum), C = A AND B (carry). Gates look right but S and C disagree with the truth table — often swapped. Fix the existing output wiring; do not rebuild the adder from scratch.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [108 · Tied Inputs](108-dbg-tied.md) · [110 · NAND-XOR Fault](110-dbg-nandx.md) →
