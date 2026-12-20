# 063 · Quiz Buzzer

> **Everyday Logic** · *Story* · **Par 4** · **AND ×1 · OR ×2 · NOT ×1**

| | |
|---|---|
| **Level** | 63 of 114 |
| **ID** | `buzz` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `A`, `B`, `C`, `L` |
| **Outputs** | `Y` |
| **Tests** | 16 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | AND ×1 · OR ×2 · NOT ×1 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Quiz buzzer Y fires when any contestant A, B, or C presses, and the host has not locked out (L). “Any of A/B/C” is a three-input OR (chain two ORs); “and not locked” ANDs with ¬L. OR the contestants, invert L, AND them into Y. Reinforced: Y = (A ∨ B ∨ C) ∧ ¬L.

## Truth table

Exhaustive: all 16 input combinations.

| A | B | C | L | Y |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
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

- `Y = (C ∧ ¬L) ∨ (B ∧ ¬L) ∨ (A ∧ ¬L)`

### 2. Plan the gate count

Par is **4 gates**; the reference build uses **OR ×2 · NOT ×1 · AND ×1**. The budget is **AND ×1 · OR ×2 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = OR(A, B) = A ∨ B`
- `g3 = NOT(L) = ¬L`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · OR ×2 · NOT ×1. **Reference count:** 4 gates (OR ×2 · NOT ×1 · AND ×1).

**Boolean result:**

- `Y = (C ∧ ¬L) ∨ (B ∧ ¬L) ∨ (A ∧ ¬L)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | OR | `A`, `B` | `A ∨ B` |
| `g2` | OR | `A ∨ B`, `C` | `A ∨ B ∨ C` |
| `g3` | NOT | `L` | `¬L` |
| `g4` | AND | `A ∨ B ∨ C`, `¬L` | `(A ∨ B ∨ C) ∧ ¬L` |

**Output wiring:**

- `Y` ← `g4` = `(A ∨ B ∨ C) ∧ ¬L`

### Why this is par

The reference uses 4 gates (OR ×2 · NOT ×1 · AND ×1), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Quiz buzzer Y fires when any contestant A, B, or C presses, and the host has not locked out (L). “Any of A/B/C” is a three-input OR (chain two ORs); “and not locked” ANDs with ¬L. OR the contestants, invert L, AND them into Y. Reinforced: Y = (A ∨ B ∨ C) ∧ ¬L.

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [062 · Safe Lock](062-safe.md) · [064 · Veto Vote](064-veto.md) →
