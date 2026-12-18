# 013 · NOT from NOR

> **3 · Universal NOR** · *Tie the inputs* · **Par 1** · **NOR ×1**

| | |
|---|---|
| **Level** | 13 of 113 |
| **ID** | `not-nor` |
| **Chapter** | 3 · Universal NOR |
| **Tag** | Tie the inputs |
| **Inputs** | `A` |
| **Outputs** | `Y` |
| **Tests** | 2 (exhaustive) |
| **Par** | 1 gate |
| **Budget** | NOR ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Make a NOT from one NOR by tying both inputs to A — the same trick as with NAND. Wire A into both NOR pins and send the output to Y so Y = ¬A.

## Truth table

Exhaustive: all 2 input combinations.

| A | Y |
|---|---|
| 0 | 1 |
| 1 | 0 |

## What it teaches

Tying both NOR inputs to A gives ¬(A ∨ A) = ¬A. The tied-input idiom works for both universal gates.

## Chapter context

**3 · Universal NOR.** NOR is the dual universal gate. The same patterns appear with AND/OR roles swapped: tied-NOR NOT, double inversion, De Morgan's second form, and a six-NOR XOR (with a five-NOR bonus).

- Mirror the NAND chapter's rhythm so learners see the symmetry.
- Point out the 5-NOR bonus as an optional optimization.

## Hint ladder

### 1. Tie both inputs to A

Since A ∨ A = A, feeding A into both inputs of a NOR gives ¬(A ∨ A) = ¬A.

```
Y = A ⊽ A = ¬A  →  1 NOR
```

### Pattern toolbox (NOR)

- `NOT(x) = x ⊽ x`
- `OR(x,y) = (x ⊽ y) ⊽ (x ⊽ y)` (NOR + tied-NOT)
- `AND(x,y) = (x ⊽ x) ⊽ (y ⊽ y)` (invert inputs, then NOR)
- `XOR(x,y)` = the six-NOR build from the core chapter (five-NOR bonus exists)

## Reference solution (par)

**Gate budget:** NOR ×1. **Reference count:** 1 gate (NOR ×1).

**Boolean result:**

- `Y = ¬A`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOR | `A`, `A` | `¬A` |

**Output wiring:**

- `Y` ← `g1` = `¬A`

### Why this is par

The reference uses 1 gate (NOR ×1), matching par 1. Any solution with at most 1 gate earns ★★★; 3 gates still earn ★★.

## Common mistakes

- Leaving the second input unconnected (it reads 0, giving ¬A ∨ 0 = ¬A by accident, but the wiring is fragile and not the intended lesson).
- Using a NOT gate outside the budget.

## In-game hint draft

> Feed A into both NOR pins: A ⊽ A = ¬(A ∨ A) = ¬A.

## Authoring notes

- Point out the symmetry with NOT from NAND.
- Tied inputs are a deliberate idiom, not a wiring mistake.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [012 · Meet NOR](012-nor1.md) · [014 · OR from NOR](014-or-nor.md) →
