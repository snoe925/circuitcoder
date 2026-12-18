# 009 · AND from NAND

> **2 · Universal NAND** · *Double flip* · **Par 2** · **NAND ×2**

| | |
|---|---|
| **Level** | 9 of 113 |
| **ID** | `and-nand` |
| **Chapter** | 2 · Universal NAND |
| **Tag** | Double flip |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | NAND ×2 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Recover AND from NAND: NAND is already ¬(A∧B), so invert that result once more. Wire A and B into a first NAND, then invert its output with a second NAND whose inputs are tied together (the NOT-from-NAND trick).

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

A NAND followed by a tied-NAND inverter cancels the bubble: (A ⊼ B) ⊼ (A ⊼ B) = A ∧ B. It teaches double inversion and gate reuse.

## Chapter context

**2 · Universal NAND.** NAND is universal: NOT, AND, OR, and XOR can all be built from it. This chapter teaches the tied-input NOT idiom, double inversion, De Morgan's Law, and the four-NAND XOR.

- Reinforce the pattern toolbox: NOT = NAND(x,x), AND = NAND+NOT, OR = NAND with inverted inputs.
- The De Morgan hint banner is available on the OR and XOR capstones.

## Hint ladder

### 1. Cancel the bubble with a second NAND

First gate computes ¬(A ∧ B). Feeding that output into both inputs of a second NAND inverts it back to A ∧ B.

```
Y = (A ⊼ B) ⊼ (A ⊼ B) = A ∧ B  →  2 NANDs
```

### Pattern toolbox (NAND)

- `NOT(x) = x ⊼ x`
- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)
- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)
- `XOR(x,y)` = the four-NAND build from the core chapter

## Reference solution (par)

**Gate budget:** NAND ×2. **Reference count:** 2 gates (NAND ×2).

**Boolean result:**

- `Y = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `A`, `B` | `¬(A ∧ B)` |
| `g2` | NAND | `¬(A ∧ B)`, `¬(A ∧ B)` | `A ∧ B` |

**Output wiring:**

- `Y` ← `g2` = `A ∧ B`

### Why this is par

The reference uses 2 gates (NAND ×2), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Stopping after the first NAND, which gives ¬(A ∧ B).
- Using a NOT gate outside the budget.

## In-game hint draft

> First NAND gives ¬(A ∧ B). Feed that result into both pins of a second NAND to flip it back to A ∧ B.

## Authoring notes

- Double inversion is a recurring simplification; point it out now.
- The second NAND must have both inputs tied to the first NAND's output.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [008 · NOT from NAND](008-not-nand.md) · [010 · OR from NAND](010-or-nand.md) →
