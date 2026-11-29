# 010 · OR from NAND

> **2 · Universal NAND** · *De Morgan's trick* · **Par 3** · **NAND ×3**

| | |
|---|---|
| **Level** | 10 of 113 |
| **ID** | `or-nand` |
| **Chapter** | 2 · Universal NAND |
| **Tag** | De Morgan's trick |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | NAND ×3 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

An OR gate is 0 only when BOTH A and B are 0 — i.e. when both ¬A and ¬B are 1. Invert A with a tied NAND, invert B with a tied NAND, then feed both into a third NAND! (See the De Morgan's Laws hint below.)

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

## What it teaches

De Morgan's Law turns OR into NAND: A ∨ B = ¬(¬A ∧ ¬B) = (¬A) ⊼ (¬B). Build each input's NOT with a tied NAND, then NAND the two inverted signals.

## Chapter context

**2 · Universal NAND.** NAND is universal: NOT, AND, OR, and XOR can all be built from it. This chapter teaches the tied-input NOT idiom, double inversion, De Morgan's Law, and the four-NAND XOR.

- Reinforce the pattern toolbox: NOT = NAND(x,x), AND = NAND+NOT, OR = NAND with inverted inputs.
- The De Morgan hint banner is available on the OR and XOR capstones.

## Concept hint

**Hint: De Morgan's Laws**

Negating a combined statement flips AND ↔ OR and negates each input. In words: 'not (both A and B)' means 'not A, or not B'; 'not (either A or B)' means 'not A, and not B'.

```
¬(A ∧ B) = ¬A ∨ ¬B   ⇒   A ∨ B = ¬(¬A ∧ ¬B) = NAND(¬A, ¬B)
```
```
¬(A ∨ B) = ¬A ∧ ¬B   ⇒   A ∧ B = ¬(¬A ∨ ¬B) = NOR(¬A, ¬B)
```

## Hint ladder

### 1. Rewrite OR with De Morgan's Law

Saying 'A or B is 1' is the exact same as saying 'it is NOT true that both A and B are 0'.

```
A ∨ B = ¬(¬A ∧ ¬B) = (¬A) ⊼ (¬B)
```

### 2. Replace each NOT with a tied NAND

Use 1 tied NAND for ¬A, 1 tied NAND for ¬B, and 1 final NAND to combine them.

```
Y = (A ⊼ A) ⊼ (B ⊼ B)  →  3 NANDs
```

### Pattern toolbox (NAND)

- `NOT(x) = x ⊼ x`
- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)
- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)
- `XOR(x,y)` = the four-NAND build from the core chapter

## Reference solution (par)

**Gate budget:** NAND ×3. **Reference count:** 3 gates (NAND ×3).

**Boolean result:**

- `Y = B ∨ A`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `A`, `A` | `¬A` |
| `g2` | NAND | `B`, `B` | `¬B` |
| `g3` | NAND | `¬A`, `¬B` | `¬(¬A ∧ ¬B)` |

**Output wiring:**

- `Y` ← `g3` = `¬(¬A ∧ ¬B)`

### Why this is par

The reference uses 3 gates (NAND ×3), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Inverting only one input; that gives ¬A ∨ B or A ∨ ¬B, not OR.
- Using AND at the end instead of NAND.
- Forgetting that the final gate's bubble supplies the outer NOT.

## In-game hint draft

> Use De Morgan: A ∨ B = ¬(¬A ∧ ¬B). Make ¬A and ¬B with tied NANDs, then NAND those two results.

## Authoring notes

- The De Morgan hint banner appears automatically on this level.
- This is the first level where the hint is a reusable concept, not just a wiring nudge.
- This level already has an expandable concept hint in the game; the banner appears automatically.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [009 · AND from NAND](009-and-nand.md) · [011 · XOR from NAND](011-nand.md) →
