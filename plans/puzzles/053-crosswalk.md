# 053 · Crosswalk

> **Everyday Logic** · *Story* · **Par 2** · **AND ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 53 of 114 |
| **ID** | `crosswalk` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `B`, `T` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | AND ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Walk sign Y lights only when the pedestrian button B is pressed and there is no traffic (T). “Button and not traffic” → AND with a NOT on T. Invert T, AND with B, wire to Y. Reinforced: Y = B ∧ ¬T.

## Truth table

Exhaustive: all 4 input combinations.

| B | T | Y |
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

- `Y = (B ∧ ¬T)`

### 2. Plan the gate count

Par is **2 gates**; the reference build uses **NOT ×1 · AND ×1**. The budget is **AND ×1 · NOT ×1**.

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

**Gate budget:** AND ×1 · NOT ×1. **Reference count:** 2 gates (NOT ×1 · AND ×1).

**Boolean result:**

- `Y = (B ∧ ¬T)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `T` | `¬T` |
| `g2` | AND | `B`, `¬T` | `B ∧ ¬T` |

**Output wiring:**

- `Y` ← `g2` = `B ∧ ¬T`

### Why this is par

The reference uses 2 gates (NOT ×1 · AND ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Walk sign Y lights only when the pedestrian button B is pressed and there is no traffic (T). “Button and not traffic” → AND with a NOT on T. Invert T, AND with B, wire to Y. Reinforced: Y = B ∧ ¬T.

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [052 · Greenhouse Fan](052-greenhouse.md) · [054 · Burglar Alarm](054-alarm.md) →
