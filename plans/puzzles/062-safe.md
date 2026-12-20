# 062 · Safe Lock

> **Everyday Logic** · *Story* · **Par 4** · **AND ×3 · OR ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 62 of 114 |
| **ID** | `safe` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `A`, `B`, `C` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | AND ×3 · OR ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Safe unlock Y accepts code A-and-B, or code C-without-B. “Without B” means C and NOT B. Build two AND paths — (A ∧ B) and (C ∧ ¬B) — then OR them into Y. Invert B first so the second code can use ¬B. Reinforced: Y = (A ∧ B) ∨ (C ∧ ¬B).

## Truth table

Exhaustive: all 8 input combinations.

| A | B | C | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (¬B ∧ C) ∨ (A ∧ B)`

### 2. Plan the gate count

Par is **4 gates**; the reference build uses **NOT ×1 · AND ×2 · OR ×1**. The budget is **AND ×3 · OR ×1 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(B) = ¬B`
- `g2 = AND(A, B) = A ∧ B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×3 · OR ×1 · NOT ×1. **Reference count:** 4 gates (NOT ×1 · AND ×2 · OR ×1).

**Boolean result:**

- `Y = (¬B ∧ C) ∨ (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `B` | `¬B` |
| `g2` | AND | `A`, `B` | `A ∧ B` |
| `g3` | AND | `C`, `¬B` | `C ∧ ¬B` |
| `g4` | OR | `A ∧ B`, `C ∧ ¬B` | `A ∧ B ∨ C ∧ ¬B` |

**Output wiring:**

- `Y` ← `g4` = `A ∧ B ∨ C ∧ ¬B`

### Why this is par

The reference uses 4 gates (NOT ×1 · AND ×2 · OR ×1), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Safe unlock Y accepts code A-and-B, or code C-without-B. “Without B” means C and NOT B. Build two AND paths — (A ∧ B) and (C ∧ ¬B) — then OR them into Y. Invert B first so the second code can use ¬B. Reinforced: Y = (A ∧ B) ∨ (C ∧ ¬B).

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [061 · Fire Panel](061-fire.md) · [063 · Quiz Buzzer](063-buzz.md) →
