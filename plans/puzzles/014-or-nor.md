# 014 · OR from NOR

> **3 · Universal NOR** · *Double flip* · **Par 2** · **NOR ×2**

| | |
|---|---|
| **Level** | 14 of 113 |
| **ID** | `or-nor` |
| **Chapter** | 3 · Universal NOR |
| **Tag** | Double flip |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | NOR ×2 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Recover OR from NOR in two gates: NOR is already ¬(A∨B), so invert that output once. Wire A and B into a first NOR, then invert with a second tied-input NOR into Y.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

## What it teaches

NOR followed by a tied-NOR inverter cancels the bubble: (A ⊽ B) ⊽ (A ⊽ B) = A ∨ B.

## Chapter context

**3 · Universal NOR.** NOR is the dual universal gate. The same patterns appear with AND/OR roles swapped: tied-NOR NOT, double inversion, De Morgan's second form, and a six-NOR XOR (with a five-NOR bonus).

- Mirror the NAND chapter's rhythm so learners see the symmetry.
- Point out the 5-NOR bonus as an optional optimization.

## Hint ladder

### 1. NOR followed by NOT-from-NOR

Compute A ⊽ B, then feed that output into both inputs of a second NOR gate.

```
Y = (A ⊽ B) ⊽ (A ⊽ B) = A ∨ B  →  2 NORs
```

### Pattern toolbox (NOR)

- `NOT(x) = x ⊽ x`
- `OR(x,y) = (x ⊽ y) ⊽ (x ⊽ y)` (NOR + tied-NOT)
- `AND(x,y) = (x ⊽ x) ⊽ (y ⊽ y)` (invert inputs, then NOR)
- `XOR(x,y)` = the six-NOR build from the core chapter (five-NOR bonus exists)

## Reference solution (par)

**Gate budget:** NOR ×2. **Reference count:** 2 gates (NOR ×2).

**Boolean result:**

- `Y = B ∨ A`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOR | `A`, `B` | `¬(A ∨ B)` |
| `g2` | NOR | `¬(A ∨ B)`, `¬(A ∨ B)` | `A ∨ B` |

**Output wiring:**

- `Y` ← `g2` = `A ∨ B`

### Why this is par

The reference uses 2 gates (NOR ×2), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Stopping after the first NOR, which gives ¬(A ∨ B).
- Using a NOT gate outside the budget.

## In-game hint draft

> First NOR gives ¬(A ∨ B). Invert it with a second NOR whose inputs are tied together.

## Authoring notes

- Mirror of AND from NAND: double inversion cancels.
- The second NOR must have both inputs tied to the first NOR's output.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [013 · NOT from NOR](013-not-nor.md) · [015 · AND from NOR](015-and-nor.md) →
