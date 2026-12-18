# 007 · Build a NAND Gate

> **2 · Universal NAND** · *See inside NAND* · **Par 2** · **AND ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 7 of 113 |
| **ID** | `nand-build` |
| **Chapter** | 2 · Universal NAND |
| **Tag** | See inside NAND |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | AND ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

See inside NAND by building it from AND + NOT. Wire A and B into an AND, then send that AND's output through a NOT into Y. You should match the NAND truth table: Y is 0 only on the 11 row.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

## What it teaches

NAND is literally AND followed by NOT. This level makes the definition explicit before the universal-gate drills ask you to use NAND as a building block.

## Chapter context

**2 · Universal NAND.** NAND is universal: NOT, AND, OR, and XOR can all be built from it. This chapter teaches the tied-input NOT idiom, double inversion, De Morgan's Law, and the four-NAND XOR.

- Reinforce the pattern toolbox: NOT = NAND(x,x), AND = NAND+NOT, OR = NAND with inverted inputs.
- The De Morgan hint banner is available on the OR and XOR capstones.

## Hint ladder

### 1. NAND is literally AND followed by NOT

First compute A ∧ B with an AND gate, then invert that signal with a NOT gate.

```
Y = ¬(A ∧ B)  →  1 AND + 1 NOT = 2 gates
```

### Pattern toolbox (NAND)

- `NOT(x) = x ⊼ x`
- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)
- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)
- `XOR(x,y)` = the four-NAND build from the core chapter

## Reference solution (par)

**Gate budget:** AND ×1 · NOT ×1. **Reference count:** 2 gates (AND ×1 · NOT ×1).

**Boolean result:**

- `Y = ¬A ∨ ¬B`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `A`, `B` | `A ∧ B` |
| `g2` | NOT | `A ∧ B` | `¬(A ∧ B)` |

**Output wiring:**

- `Y` ← `g2` = `¬(A ∧ B)`

### Why this is par

The reference uses 2 gates (AND ×1 · NOT ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Trying to place a NAND gate (the budget only allows AND + NOT).
- Stopping after the AND and forgetting the inversion.

## In-game hint draft

> Build NAND the long way: one AND gate, then one NOT gate on its output.

## Authoring notes

- This is the bridge between 'meet NAND' and 'build everything from NAND'.
- After this, every NOT can be replaced by a tied NAND.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [006 · Meet NAND](006-nand1.md) · [008 · NOT from NAND](008-not-nand.md) →
