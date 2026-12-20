# 058 · Sump Pump

> **Everyday Logic** · *Story* · **Par 3** · **AND ×1 · OR ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 58 of 114 |
| **ID** | `sump` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `H`, `M`, `T` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | AND ×1 · OR ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Pump Y runs when water is high (H) and the unit is not in service mode (M), or when the test switch T is on. “High and not in service” needs NOT on M then AND with H; “or test” is inclusive OR. Invert M, AND with H, OR with T into Y. Reinforced: Y = (H ∧ ¬M) ∨ T.

## Truth table

Exhaustive: all 8 input combinations.

| H | M | T | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = T ∨ (H ∧ ¬M)`

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **NOT ×1 · AND ×1 · OR ×1**. The budget is **AND ×1 · OR ×1 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(M) = ¬M`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · OR ×1 · NOT ×1. **Reference count:** 3 gates (NOT ×1 · AND ×1 · OR ×1).

**Boolean result:**

- `Y = T ∨ (H ∧ ¬M)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `M` | `¬M` |
| `g2` | AND | `H`, `¬M` | `H ∧ ¬M` |
| `g3` | OR | `H ∧ ¬M`, `T` | `H ∧ ¬M ∨ T` |

**Output wiring:**

- `Y` ← `g3` = `H ∧ ¬M ∨ T`

### Why this is par

The reference uses 3 gates (NOT ×1 · AND ×1 · OR ×1), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Pump Y runs when water is high (H) and the unit is not in service mode (M), or when the test switch T is on. “High and not in service” needs NOT on M then AND with H; “or test” is inclusive OR. Invert M, AND with H, OR with T into Y. Reinforced: Y = (H ∧ ¬M) ∨ T.

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [057 · Museum Case](057-museum.md) · [059 · Coop Door](059-coop.md) →
