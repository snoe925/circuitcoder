# 059 · Fridge Beep

> **Everyday Logic** · *Story* · **Par 2** · **AND ×1 · OR ×1**

| | |
|---|---|
| **Level** | 59 of 113 |
| **ID** | `fridge` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `D`, `N`, `T` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | AND ×1 · OR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Fridge beep Y sounds when the door is open (D) and either it is night (N) or the door has been open a long time (T). “Door open and (night or long-open)” → OR the two reasons, AND with D. OR N with T, AND with D into Y. Reinforced: Y = D ∧ (N ∨ T).

## Truth table

Exhaustive: all 8 input combinations.

| D | N | T | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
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

- `Y = (D ∧ T) ∨ (D ∧ N)`

### 2. Plan the gate count

Par is **2 gates**; the reference build uses **OR ×1 · AND ×1**. The budget is **AND ×1 · OR ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = OR(N, T) = N ∨ T`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · OR ×1. **Reference count:** 2 gates (OR ×1 · AND ×1).

**Boolean result:**

- `Y = (D ∧ T) ∨ (D ∧ N)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | OR | `N`, `T` | `N ∨ T` |
| `g2` | AND | `D`, `N ∨ T` | `D ∧ (N ∨ T)` |

**Output wiring:**

- `Y` ← `g2` = `D ∧ (N ∨ T)`

### Why this is par

The reference uses 2 gates (OR ×1 · AND ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Fridge beep Y sounds when the door is open (D) and either it is night (N) or the door has been open a long time (T). “Door open and (night or long-open)” → OR the two reasons, AND with D. OR N with T, AND with D into Y. Reinforced: Y = D ∧ (N ∨ T).

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [058 · Coop Door](058-coop.md) · [060 · Fire Panel](060-fire.md) →
