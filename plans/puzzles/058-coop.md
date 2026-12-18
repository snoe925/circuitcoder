# 058 · Coop Door

> **Everyday Logic** · *Story* · **Par 3** · **AND ×1 · OR ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 58 of 113 |
| **ID** | `coop` |
| **Chapter** | Everyday Logic |
| **Tag** | Story |
| **Inputs** | `D`, `R`, `M` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | AND ×1 · OR ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Coop door Y opens at dawn (D) when it is not raining (R), or when someone uses the manual override M — still only at dawn. “Dawn and (not rain or manual)” → NOT on R, OR with M, AND with D. Invert R first, then build the rest. Reinforced: Y = D ∧ (¬R ∨ M).

## Truth table

Exhaustive: all 8 input combinations.

| D | R | M | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

## What it teaches

Word problems: translate each clause into a gate. 'And' becomes AND, 'or' becomes inclusive OR, 'not' becomes NOT, and parentheses follow the sentence structure.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (D ∧ ¬R) ∨ (D ∧ M)`

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **NOT ×1 · OR ×1 · AND ×1**. The budget is **AND ×1 · OR ×1 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(R) = ¬R`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Translate the story

- 'and' / 'both' / 'needs' → **AND**
- 'or' / 'either' / 'at least one' → **OR** (inclusive, not XOR)
- 'not' / 'unless' / 'without' → **NOT** on the negated clause

## Reference solution (par)

**Gate budget:** AND ×1 · OR ×1 · NOT ×1. **Reference count:** 3 gates (NOT ×1 · OR ×1 · AND ×1).

**Boolean result:**

- `Y = (D ∧ ¬R) ∨ (D ∧ M)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `R` | `¬R` |
| `g2` | OR | `¬R`, `M` | `¬R ∨ M` |
| `g3` | AND | `D`, `¬R ∨ M` | `D ∧ (¬R ∨ M)` |

**Output wiring:**

- `Y` ← `g3` = `D ∧ (¬R ∨ M)`

### Why this is par

The reference uses 3 gates (NOT ×1 · OR ×1 · AND ×1), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Reading 'or' as exclusive XOR.
- Dropping a clause when the sentence has three conditions.
- Mixing up the polarity of a 'not' clause.

## In-game hint draft

> Coop door Y opens at dawn (D) when it is not raining (R), or when someone uses the manual override M — still only at dawn. “Dawn and (not rain or manual)” → NOT on R, OR with M, AND with D. Invert R first, then build the rest. Reinforced: Y = D ∧ (¬R ∨ M).

## Authoring notes

- Ask learners to underline the logic words in the briefing before wiring.
- These levels are intentionally solvable with a handful of gates; do not overcomplicate them.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [057 · Sump Pump](057-sump.md) · [059 · Fridge Beep](059-fridge.md) →
