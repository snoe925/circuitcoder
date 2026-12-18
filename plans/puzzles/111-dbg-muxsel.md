# 111 · Inverted Select

> **Debug Ward** · *Debug* · **Par 4** · **AND ×4 · OR ×2 · NOT ×2**

| | |
|---|---|
| **Level** | 111 of 113 |
| **ID** | `dbg-muxsel` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B`, `S` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | AND ×4 · OR ×2 · NOT ×2 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

2:1 MUX: Y should equal A when S=0 and B when S=1. The prefilled mux is inverted — it picks the other data. Fix select wiring on the existing bench; do not rebuild from scratch.

## Truth table

Exhaustive: all 8 input combinations.

| A | B | S | Selected | Y |
|---|---|---|---|---|
| 0 | 0 | 0 | A | 0 |
| 0 | 0 | 1 | B | 0 |
| 0 | 1 | 0 | A | 0 |
| 0 | 1 | 1 | B | 1 |
| 1 | 0 | 0 | A | 1 |
| 1 | 0 | 1 | B | 0 |
| 1 | 1 | 0 | A | 1 |
| 1 | 1 | 1 | B | 1 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 3 of 8) and confirm the bench is wrong:

- Inputs: `A=0`, `B=1`, `S=0`
- Bench produces: `Y=1`
- Target: `Y=0`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

2:1 MUX: Y should equal A when S=0 and B when S=1. The prefilled mux is inverted — it picks the other data. Fix select wiring on the existing bench; do not rebuild from scratch.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | NOT | `S` | `¬S` |
| `g1` | AND | `S`, `A` | `S ∧ A` |
| `g2` | AND | `¬S`, `B` | `¬S ∧ B` |
| `g3` | OR | `S ∧ A`, `¬S ∧ B` | `S ∧ A ∨ ¬S ∧ B` |

**Start outputs:**

- `Y` ← `g3` = `S ∧ A ∨ ¬S ∧ B`

### What is wrong

2:1 MUX: Y should equal A when S=0 and B when S=1. The prefilled mux is inverted — it picks the other data. Fix select wiring on the existing bench; do not rebuild from scratch.

### Target expression

- `Y = (B ∧ S) ∨ (A ∧ ¬S)`

## Reference solution (par)

**Gate budget:** AND ×4 · OR ×2 · NOT ×2. **Reference count:** 4 gates (NOT ×1 · AND ×2 · OR ×1).

**Boolean result:**

- `Y = (B ∧ S) ∨ (A ∧ ¬S)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `S` | `¬S` |
| `g2` | AND | `¬S`, `A` | `¬S ∧ A` |
| `g3` | AND | `S`, `B` | `S ∧ B` |
| `g4` | OR | `¬S ∧ A`, `S ∧ B` | `¬S ∧ A ∨ S ∧ B` |

**Output wiring:**

- `Y` ← `g4` = `¬S ∧ A ∨ S ∧ B`

### Why this is par

The reference uses 4 gates (NOT ×1 · AND ×2 · OR ×1), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> 2:1 MUX: Y should equal A when S=0 and B when S=1. The prefilled mux is inverted — it picks the other data. Fix select wiring on the existing bench; do not rebuild from scratch.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [110 · Missing Term](110-dbg-maj.md) · [112 · Decoder Typo](112-dbg-dec.md) →
