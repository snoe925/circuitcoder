# 018 · Equivalence

> **4 · Building Blocks** · *Both equal* · **Par 5** · **AND ×4 · OR ×2 · NOT ×4**

| | |
|---|---|
| **Level** | 18 of 114 |
| **ID** | `xnor` |
| **Chapter** | 4 · Building Blocks |
| **Tag** | Both equal |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 5 gates |
| **Budget** | AND ×4 · OR ×2 · NOT ×4 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Build XNOR (equality) from AND, OR, and NOT. Y should be 1 when A equals B. Make the 'both 1' case with AND, the 'both 0' case with AND of the inverted inputs, then OR those cases into Y.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

XNOR from AND/OR/NOT is the equality sum-of-products: (A ∧ B) ∨ (¬A ∧ ¬B). It is the dual of the XOR build.

## Chapter context

**4 · Building Blocks.** These are the standard combinational blocks: XNOR, half adder, full adder, 2-bit ripple adder, multiplexer, majority, and equality. They reappear in arithmetic and routing challenges.

- Emphasize fan-out: one gate output can feed many inputs for free.
- Several levels have under-par factored forms; mention them after the straightforward solution.

## Hint ladder

### 1. Match the two equal rows (00 and 11)

Output 1 when (A=1 and B=1) OR (A=0 and B=0).

```
Y = (A ∧ B) ∨ (¬A ∧ ¬B)  →  2 NOT + 2 AND + 1 OR = 5 gates
```

## Reference solution (par)

**Gate budget:** AND ×4 · OR ×2 · NOT ×4. **Reference count:** 5 gates (NOT ×2 · AND ×2 · OR ×1).

**Boolean result:**

- `Y = (¬A ∧ ¬B) ∨ (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `A` | `¬A` |
| `g2` | NOT | `B` | `¬B` |
| `g3` | AND | `A`, `B` | `A ∧ B` |
| `g4` | AND | `¬A`, `¬B` | `¬A ∧ ¬B` |
| `g5` | OR | `A ∧ B`, `¬A ∧ ¬B` | `A ∧ B ∨ ¬A ∧ ¬B` |

**Output wiring:**

- `Y` ← `g5` = `A ∧ B ∨ ¬A ∧ ¬B`

### Why this is par

The reference uses 5 gates (NOT ×2 · AND ×2 · OR ×1), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

## Common mistakes

- Building XOR instead of XNOR.
- Including only the 11 row and forgetting the 00 row.
- Using XOR directly when the budget does not allow it.

## In-game hint draft

> XNOR is 1 when both are 1 OR both are 0: (A ∧ B) ∨ (¬A ∧ ¬B).

## Authoring notes

- Par is 5; if XOR were allowed, XOR + NOT would be 2 gates, but the budget is the lesson.
- Contrast the two 1 rows with XOR's two 1 rows.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [017 · Meet XNOR](017-xnor1.md) · [019 · Half Adder](019-halfadder.md) →
