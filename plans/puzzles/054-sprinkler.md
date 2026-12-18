# 054 · Sprinkler

> **Everyday Logic** · *Story* · **Par 2** · **AND ×1 · OR ×1**

| | |
|---|---|
| **Level** | 54 of 113 |
| **ID** | `sprinkler` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `H`, `D`, `O` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | AND ×1 · OR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Sprinklers Y water when it is hot (H) and dry (D), or when the manual switch O is on. Same shape as the greenhouse: AND the weather pair, then OR with the override. Wire H and D into an AND, OR that with O into Y. Reinforced: Y = (H ∧ D) ∨ O.

## Truth table

Exhaustive: all 8 input combinations.

| H | D | O | Y |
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

- `Y = O ∨ (H ∧ D)`

### 2. Plan the gate count

Par is **2 gates**; the reference build uses **AND ×1 · OR ×1**. The budget is **AND ×1 · OR ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = AND(H, D) = H ∧ D`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · OR ×1. **Reference count:** 2 gates (AND ×1 · OR ×1).

**Boolean result:**

- `Y = O ∨ (H ∧ D)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `H`, `D` | `H ∧ D` |
| `g2` | OR | `H ∧ D`, `O` | `H ∧ D ∨ O` |

**Output wiring:**

- `Y` ← `g2` = `H ∧ D ∨ O`

### Why this is par

The reference uses 2 gates (AND ×1 · OR ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Sprinklers Y water when it is hot (H) and dry (D), or when the manual switch O is on. Same shape as the greenhouse: AND the weather pair, then OR with the override. Wire H and D into an AND, OR that with O into Y. Reinforced: Y = (H ∧ D) ∨ O.

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [053 · Burglar Alarm](053-alarm.md) · [055 · Elevator Door](055-elevator.md) →
