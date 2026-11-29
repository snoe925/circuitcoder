# 008 · NOT from NAND

> **2 · Universal NAND** · *Tie the inputs* · **Par 1** · **NAND ×1**

| | |
|---|---|
| **Level** | 8 of 113 |
| **ID** | `not-nand` |
| **Chapter** | 2 · Universal NAND |
| **Tag** | Tie the inputs |
| **Inputs** | `A` |
| **Outputs** | `Y` |
| **Tests** | 2 (exhaustive) |
| **Par** | 1 gate |
| **Budget** | NAND ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Here is the trick that makes NAND universal: wire the SAME signal A into BOTH inputs of one NAND gate! When A=0, 0 NAND 0 = 1. When A=1, 1 NAND 1 = 0. One NAND gate just replaced NOT.

## Truth table

Exhaustive: all 2 input combinations.

| A | Y |
|---|---|
| 0 | 1 |
| 1 | 0 |

## What it teaches

Tying both NAND inputs to the same signal turns NAND into NOT, because A ⊼ A = ¬(A ∧ A) = ¬A. This tied-input idiom is the foundation of every NAND build.

## Chapter context

**2 · Universal NAND.** NAND is universal: NOT, AND, OR, and XOR can all be built from it. This chapter teaches the tied-input NOT idiom, double inversion, De Morgan's Law, and the four-NAND XOR.

- Reinforce the pattern toolbox: NOT = NAND(x,x), AND = NAND+NOT, OR = NAND with inverted inputs.
- The De Morgan hint banner is available on the OR and XOR capstones.

## Hint ladder

### 1. Tie both inputs to A

Since A ∧ A = A, feeding A into both pins of a NAND computes ¬(A ∧ A) = ¬A in a single gate.

```
Y = A ⊼ A = ¬A  →  1 NAND
```

### Pattern toolbox (NAND)

- `NOT(x) = x ⊼ x`
- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)
- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)
- `XOR(x,y)` = the four-NAND build from the core chapter

## Reference solution (par)

**Gate budget:** NAND ×1. **Reference count:** 1 gate (NAND ×1).

**Boolean result:**

- `Y = ¬A`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `A`, `A` | `¬A` |

**Output wiring:**

- `Y` ← `g1` = `¬A`

### Why this is par

The reference uses 1 gate (NAND ×1), matching par 1. Any solution with at most 1 gate earns ★★★; 3 gates still earn ★★.

## Common mistakes

- Leaving the second input unconnected; it reads 0, so the gate computes ¬(A ∧ 0) = 1 instead of ¬A.
- Using a NOT gate that is not in the budget.

## In-game hint draft

> Feed A into both NAND pins. Two A inputs make the gate compute ¬(A ∧ A) = ¬A.

## Authoring notes

- Demonstrate the tied-input trick on the bench; it is reused constantly.
- The same trick works for NOR: A ⊽ A = ¬A.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [007 · Build a NAND Gate](007-nand-build.md) · [009 · AND from NAND](009-and-nand.md) →
