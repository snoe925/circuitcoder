# 019 · Half Adder

> **4 · Building Blocks** · *Add 1-bit* · **Par 2** · **AND ×2 · OR ×2 · NOT ×2 · XOR ×2**

| | |
|---|---|
| **Level** | 19 of 114 |
| **ID** | `halfadder` |
| **Chapter** | 4 · Building Blocks |
| **Tag** | Add 1-bit |
| **Inputs** | `A`, `B` |
| **Outputs** | `S`, `C` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | AND ×2 · OR ×2 · NOT ×2 · XOR ×2 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Add two 1-bit numbers A + B. Output S is the sum bit (A XOR B) and C is the carry (A AND B) — because 1+1 is 10 in binary. Place one XOR into S and one AND into C; you may use XOR directly now.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Sum | S | C |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 2 | 0 | 1 |

## What it teaches

A half adder splits one-bit addition into sum and carry: S = A ⊕ B, C = A ∧ B. It introduces multi-output challenges.

## Chapter context

**4 · Building Blocks.** These are the standard combinational blocks: XNOR, half adder, full adder, 2-bit ripple adder, multiplexer, majority, and equality. They reappear in arithmetic and routing challenges.

- Emphasize fan-out: one gate output can feed many inputs for free.
- Several levels have under-par factored forms; mention them after the straightforward solution.

## Hint ladder

### 1. Split sum and carry

0+0=00, 0+1=01, 1+0=01, 1+1=10. Notice S matches XOR and C matches AND.

```
S = A ⊕ B,  C = A ∧ B  →  2 gates
```

## Reference solution (par)

**Gate budget:** AND ×2 · OR ×2 · NOT ×2 · XOR ×2. **Reference count:** 2 gates (XOR ×1 · AND ×1).

**Boolean result:**

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | AND | `A`, `B` | `A ∧ B` |

**Output wiring:**

- `S` ← `g1` = `A ⊕ B`
- `C` ← `g2` = `A ∧ B`

### Why this is par

The reference uses 2 gates (XOR ×1 · AND ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Swapping S and C outputs.
- Using OR for the sum (that would make 11 → 1 instead of 0).
- Forgetting to wire the second output.

## In-game hint draft

> Sum is XOR (1+1 writes 0 and carries), carry is AND (only 1+1 carries). Wire both outputs.

## Authoring notes

- Walk the four rows: 0+0=00, 0+1=01, 1+0=01, 1+1=10.
- Fan-out is free: both gates read A and B directly.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [018 · Equivalence](018-xnor.md) · [020 · Full Adder](020-fulladder.md) →
