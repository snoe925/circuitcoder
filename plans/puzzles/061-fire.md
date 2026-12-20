# 061 · Fire Panel

> **Everyday Logic** · *Story* · **Par 3** · **AND ×1 · OR ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 61 of 114 |
| **ID** | `fire` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `S`, `H`, `T` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | AND ×1 · OR ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Fire panel alarm Y trips on smoke (S), or on heat (H) when not in test mode (T). “Smoke or (heat and not test)” → NOT on T, AND with H, then OR with S. Invert T first, then finish the heat path and merge smoke. Reinforced: Y = S ∨ (H ∧ ¬T).

## Truth table

Exhaustive: all 8 input combinations.

| S | H | T | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (H ∧ ¬T) ∨ S`

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **NOT ×1 · AND ×1 · OR ×1**. The budget is **AND ×1 · OR ×1 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(T) = ¬T`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · OR ×1 · NOT ×1. **Reference count:** 3 gates (NOT ×1 · AND ×1 · OR ×1).

**Boolean result:**

- `Y = (H ∧ ¬T) ∨ S`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `T` | `¬T` |
| `g2` | AND | `H`, `¬T` | `H ∧ ¬T` |
| `g3` | OR | `H ∧ ¬T`, `S` | `H ∧ ¬T ∨ S` |

**Output wiring:**

- `Y` ← `g3` = `H ∧ ¬T ∨ S`

### Why this is par

The reference uses 3 gates (NOT ×1 · AND ×1 · OR ×1), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Fire panel alarm Y trips on smoke (S), or on heat (H) when not in test mode (T). “Smoke or (heat and not test)” → NOT on T, AND with H, then OR with S. Invert T first, then finish the heat path and merge smoke. Reinforced: Y = S ∨ (H ∧ ¬T).

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [060 · Fridge Beep](060-fridge.md) · [062 · Safe Lock](062-safe.md) →
