# 023 · Majority Vote

> **4 · Building Blocks** · *2 of 3* · **Par 5** · **AND ×4 · OR ×3 · NOT ×2**

| | |
|---|---|
| **Level** | 23 of 114 |
| **ID** | `majority` |
| **Chapter** | 4 · Building Blocks |
| **Tag** | 2 of 3 |
| **Inputs** | `A`, `B`, `C` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 5 gates |
| **Budget** | AND ×4 · OR ×3 · NOT ×2 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Y should be 1 when at least two of A, B, and C are 1 — a 2-of-3 vote. AND each pair (A∧B, A∧C, B∧C), then OR those three pair-results together into Y (chain two 2-input ORs).

## Truth table

Exhaustive: all 8 input combinations.

| A | B | C | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

## What it teaches

Majority is true when at least two of three inputs are 1. The pairwise form (A∧B)∨(A∧C)∨(B∧C) is the direct translation; the factored form saves a gate.

## Chapter context

**4 · Building Blocks.** These are the standard combinational blocks: XNOR, half adder, full adder, 2-bit ripple adder, multiplexer, majority, and equality. They reappear in arithmetic and routing challenges.

- Emphasize fan-out: one gate output can feed many inputs for free.
- Several levels have under-par factored forms; mention them after the straightforward solution.

## Hint ladder

### 1. Three pairwise ANDs

At least two bits are 1 iff at least one pair is both 1: (A∧B), (A∧C), or (B∧C).

```
Y = (A ∧ B) ∨ (A ∧ C) ∨ (B ∧ C)  →  3 AND + 2 OR = 5 gates
```

### 2. Factored form (4 gates!)

Factor C out of two terms: (A∧B) ∨ (C ∧ (A∨B)) saves 1 AND gate!

```
Y = (A ∧ B) ∨ (C ∧ (A ∨ B))  →  2 AND + 2 OR = 4 gates
```

## Reference solution (par)

**Gate budget:** AND ×4 · OR ×3 · NOT ×2. **Reference count:** 5 gates (AND ×3 · OR ×2).

**Boolean result:**

- `Y = (B ∧ C) ∨ (A ∧ C) ∨ (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `A`, `B` | `A ∧ B` |
| `g2` | AND | `A`, `C` | `A ∧ C` |
| `g3` | AND | `B`, `C` | `B ∧ C` |
| `g4` | OR | `A ∧ B`, `A ∧ C` | `A ∧ B ∨ A ∧ C` |
| `g5` | OR | `A ∧ B ∨ A ∧ C`, `B ∧ C` | `A ∧ B ∨ A ∧ C ∨ B ∧ C` |

**Output wiring:**

- `Y` ← `g5` = `A ∧ B ∨ A ∧ C ∨ B ∧ C`

### Why this is par

The reference uses 5 gates (AND ×3 · OR ×2), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

**Under-par / alternative forms mentioned in the level notes:**

- **Factored form (4 gates!).** Factor C out of two terms: (A∧B) ∨ (C ∧ (A∨B)) saves 1 AND gate! `Y = (A ∧ B) ∨ (C ∧ (A ∨ B))  →  2 AND + 2 OR = 4 gates`

## Common mistakes

- Confusing majority with parity: 011 is majority 0 but odd parity 1.
- Missing one of the three pairs.
- Using XOR to combine the pairs.

## In-game hint draft

> At least two 1s means at least one pair is 11: (A∧B) ∨ (A∧C) ∨ (B∧C).

## Authoring notes

- Par is 5 for the pairwise form, but (A∧B)∨(C∧(A∨B)) is 4 gates. Mention the bonus.
- Majority is a building block for full adders and voting circuits.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [022 · 2:1 MUX](022-mux.md) · [024 · 2-bit Equality](024-compare.md) →
