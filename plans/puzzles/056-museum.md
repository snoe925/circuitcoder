# 056 · Museum Case

> **Everyday Logic** · *Story* · **Par 3** · **AND ×1 · OR ×2**

| | |
|---|---|
| **Level** | 56 of 113 |
| **ID** | `museum` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `M`, `G`, `O`, `P` |
| **Outputs** | `Y` |
| **Tests** | 16 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | AND ×1 · OR ×2 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Case alarm Y trips when the system is armed (M) and any sensor fires: glass break G, motion O, or pressure P. “Armed and (glass or motion or pressure)” needs two OR gates chained for three sensors, then AND with M. OR two sensors, OR in the third, AND with armed. Reinforced: Y = M ∧ (G ∨ O ∨ P).

## Truth table

Exhaustive: all 16 input combinations.

| M | G | O | P | Y |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (M ∧ P) ∨ (M ∧ O) ∨ (M ∧ G)`

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **OR ×2 · AND ×1**. The budget is **AND ×1 · OR ×2**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = OR(G, O) = G ∨ O`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · OR ×2. **Reference count:** 3 gates (OR ×2 · AND ×1).

**Boolean result:**

- `Y = (M ∧ P) ∨ (M ∧ O) ∨ (M ∧ G)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | OR | `G`, `O` | `G ∨ O` |
| `g2` | OR | `G ∨ O`, `P` | `G ∨ O ∨ P` |
| `g3` | AND | `M`, `G ∨ O ∨ P` | `M ∧ (G ∨ O ∨ P)` |

**Output wiring:**

- `Y` ← `g3` = `M ∧ (G ∨ O ∨ P)`

### Why this is par

The reference uses 3 gates (OR ×2 · AND ×1), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Case alarm Y trips when the system is armed (M) and any sensor fires: glass break G, motion O, or pressure P. “Armed and (glass or motion or pressure)” needs two OR gates chained for three sensors, then AND with M. OR two sensors, OR in the third, AND with armed. Reinforced: Y = M ∧ (G ∨ O ∨ P).

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [055 · Elevator Door](055-elevator.md) · [057 · Sump Pump](057-sump.md) →
