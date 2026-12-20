# 056 · Elevator Door

> **Everyday Logic** · *Story* · **Par 2** · **AND ×1 · OR ×1**

| | |
|---|---|
| **Level** | 56 of 114 |
| **ID** | `elevator` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `F`, `D`, `A` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | AND ×1 · OR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Doors Y open when the car is at the floor (F) and stopped (D), or when the attendant key A is turned. “At floor and stopped” is AND; “or attendant” is inclusive OR. AND F with D, then OR with A into Y. Reinforced: Y = (F ∧ D) ∨ A.

## Truth table

Exhaustive: all 8 input combinations.

| F | D | A | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = A ∨ (F ∧ D)`

### 2. Plan the gate count

Par is **2 gates**; the reference build uses **AND ×1 · OR ×1**. The budget is **AND ×1 · OR ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = AND(F, D) = F ∧ D`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · OR ×1. **Reference count:** 2 gates (AND ×1 · OR ×1).

**Boolean result:**

- `Y = A ∨ (F ∧ D)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `F`, `D` | `F ∧ D` |
| `g2` | OR | `F ∧ D`, `A` | `F ∧ D ∨ A` |

**Output wiring:**

- `Y` ← `g2` = `F ∧ D ∨ A`

### Why this is par

The reference uses 2 gates (AND ×1 · OR ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Doors Y open when the car is at the floor (F) and stopped (D), or when the attendant key A is turned. “At floor and stopped” is AND; “or attendant” is inclusive OR. AND F with D, then OR with A into Y. Reinforced: Y = (F ∧ D) ∨ A.

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [055 · Sprinkler](055-sprinkler.md) · [057 · Museum Case](057-museum.md) →
