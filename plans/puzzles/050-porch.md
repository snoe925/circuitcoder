# 050 · Porch Light

> **Everyday Logic** · *Story* · **Par 2** · **AND ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 50 of 113 |
| **ID** | `porch` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `M`, `L` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | AND ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

The porch light Y should come on when motion sensor M detects someone, but not while daylight sensor L says it is day. “Motion and not daylight” → AND plus NOT. Invert L first with a NOT, then AND that with M into Y. Reinforced: Y = M ∧ ¬L.

## Truth table

Exhaustive: all 4 input combinations.

| M | L | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (M ∧ ¬L)`

### 2. Plan the gate count

Par is **2 gates**; the reference build uses **NOT ×1 · AND ×1**. The budget is **AND ×1 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(L) = ¬L`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · NOT ×1. **Reference count:** 2 gates (NOT ×1 · AND ×1).

**Boolean result:**

- `Y = (M ∧ ¬L)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `L` | `¬L` |
| `g2` | AND | `M`, `¬L` | `M ∧ ¬L` |

**Output wiring:**

- `Y` ← `g2` = `M ∧ ¬L`

### Why this is par

The reference uses 2 gates (NOT ×1 · AND ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> The porch light Y should come on when motion sensor M detects someone, but not while daylight sensor L says it is day. “Motion and not daylight” → AND plus NOT. Invert L first with a NOT, then AND that with M into Y. Reinforced: Y = M ∧ ¬L.

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [049 · Two-Key Launch](049-twokey.md) · [051 · Greenhouse Fan](051-greenhouse.md) →
