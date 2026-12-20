# 050 · Two-Key Launch

> **Everyday Logic** · *Story* · **Par 1** · **AND ×1**

| | |
|---|---|
| **Level** | 50 of 114 |
| **ID** | `twokey` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 1 gate |
| **Budget** | AND ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Missile launch needs both keys turned at once — key A and key B. In English, “both … and …” becomes AND. Place one AND gate, wire A and B into its inputs, and send the output to Y. Reinforced: Y = A ∧ B.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (A ∧ B)`

### 2. Plan the gate count

Par is **1 gate**; the reference build uses **AND ×1**. The budget is **AND ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = AND(A, B) = A ∧ B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1. **Reference count:** 1 gate (AND ×1).

**Boolean result:**

- `Y = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `A`, `B` | `A ∧ B` |

**Output wiring:**

- `Y` ← `g1` = `A ∧ B`

### Why this is par

The reference uses 1 gate (AND ×1), matching par 1. Any solution with at most 1 gate earns ★★★; 3 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Missile launch needs both keys turned at once — key A and key B. In English, “both … and …” becomes AND. Place one AND gate, wire A and B into its inputs, and send the output to Y. Reinforced: Y = A ∧ B.

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [049 · NAND ×5](049-nand5.md) · [051 · Porch Light](051-porch.md) →
