# 063 · Veto Vote

> **Everyday Logic** · *Story* · **Par 7** · **AND ×4 · OR ×3 · NOT ×1**

| | |
|---|---|
| **Level** | 63 of 113 |
| **ID** | `veto` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `A`, `B`, `C`, `V` |
| **Outputs** | `Y` |
| **Tests** | 16 (exhaustive) |
| **Par** | 7 gates |
| **Budget** | AND ×4 · OR ×3 · NOT ×1 |
| **Stars** | ★★★ ≤ 7 · ★★ ≤ 9 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Motion Y passes when at least two of voters A, B, C say yes, and there is no veto V. Reuse a 2-of-3 majority (pair ANDs OR’d together), then AND with ¬V. Build the three pairwise ANDs, OR them into a majority bit, invert V, AND into Y. Reinforced: Y = maj(A,B,C) ∧ ¬V.

## Truth table

Exhaustive: all 16 input combinations.

| A | B | C | V | Y |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (B ∧ C ∧ ¬V) ∨ (A ∧ C ∧ ¬V) ∨ (A ∧ B ∧ ¬V)`

### 2. Plan the gate count

Par is **7 gates**; the reference build uses **AND ×4 · OR ×2 · NOT ×1**. The budget is **AND ×4 · OR ×3 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = AND(A, B) = A ∧ B`
- `g2 = AND(A, C) = A ∧ C`
- `g3 = AND(B, C) = B ∧ C`
- `g6 = NOT(V) = ¬V`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×4 · OR ×3 · NOT ×1. **Reference count:** 7 gates (AND ×4 · OR ×2 · NOT ×1).

**Boolean result:**

- `Y = (B ∧ C ∧ ¬V) ∨ (A ∧ C ∧ ¬V) ∨ (A ∧ B ∧ ¬V)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `A`, `B` | `A ∧ B` |
| `g2` | AND | `A`, `C` | `A ∧ C` |
| `g3` | AND | `B`, `C` | `B ∧ C` |
| `g4` | OR | `A ∧ B`, `A ∧ C` | `A ∧ B ∨ A ∧ C` |
| `g5` | OR | `A ∧ B ∨ A ∧ C`, `B ∧ C` | `A ∧ B ∨ A ∧ C ∨ B ∧ C` |
| `g6` | NOT | `V` | `¬V` |
| `g7` | AND | `A ∧ B ∨ A ∧ C ∨ B ∧ C`, `¬V` | `(A ∧ B ∨ A ∧ C ∨ B ∧ C) ∧ ¬V` |

**Output wiring:**

- `Y` ← `g7` = `(A ∧ B ∨ A ∧ C ∨ B ∧ C) ∧ ¬V`

### Why this is par

The reference uses 7 gates (AND ×4 · OR ×2 · NOT ×1), matching par 7. Any solution with at most 7 gates earns ★★★; 9 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Motion Y passes when at least two of voters A, B, C say yes, and there is no veto V. Reuse a 2-of-3 majority (pair ANDs OR’d together), then AND with ¬V. Build the three pairwise ANDs, OR them into a majority bit, invert V, AND into Y. Reinforced: Y = maj(A,B,C) ∧ ¬V.

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [062 · Quiz Buzzer](062-buzz.md) · [064 · 1:2 DEMUX](064-demux12.md) →
