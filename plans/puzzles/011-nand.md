# 011 · XOR from NAND

> **2 · Universal NAND** · *Universal capstone* · **Par 4** · **NAND ×4**

| | |
|---|---|
| **Level** | 11 of 113 |
| **ID** | `nand` |
| **Chapter** | 2 · Universal NAND |
| **Tag** | Universal capstone |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | NAND ×4 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

You've built NOT, AND, and OR from NAND — now build XOR using only 4 NAND gates! Start by computing D = A ⊼ B (that's 0 only when both inputs are 1). Then combine D with A (E = A ⊼ D) and with B (F = B ⊼ D), and finally Y = E ⊼ F.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

## What it teaches

XOR from four NANDs is the classic universal-gate capstone. The shared D = A ⊼ B gate avoids separate inverters and makes the whole build fit in four gates.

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

### 1. Naive substitution takes too many gates

Swapping NOT/AND/OR in (A∧¬B)∨(¬A∧B) directly with NAND equivalents would cost 9+ gates because of back-to-back inverters.

```
Naive: 2 NOT + 2 AND + 1 OR → 9 NANDs
```

### 2. Share a single D = A ⊼ B gate

Notice A ∧ ¬B = A ∧ ¬(A ∧ B) = A ∧ D! Because D is 0 only when both A and B are 1, combining A with D filters out the 11 case without inverting B separately.

```
D = A ⊼ B,  E = A ⊼ D,  F = B ⊼ D
```

### 3. Final NAND cancels the double inversions

By De Morgan's Law, E ⊼ F = ¬E ∨ ¬F = (A ∧ D) ∨ (B ∧ D) = A ⊕ B in just 4 NAND gates!

```
Y = E ⊼ F  →  4 NANDs (minimum possible)
```

### Pattern toolbox (NAND)

- `NOT(x) = x ⊼ x`
- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)
- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)
- `XOR(x,y)` = the four-NAND build from the core chapter

## Reference solution (par)

**Gate budget:** NAND ×4. **Reference count:** 4 gates (NAND ×4).

**Boolean result:**

- `Y = (¬A ∧ B) ∨ (A ∧ ¬B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `A`, `B` | `¬(A ∧ B)` |
| `g2` | NAND | `A`, `¬(A ∧ B)` | `¬(A ∧ ¬(A ∧ B))` |
| `g3` | NAND | `B`, `¬(A ∧ B)` | `¬(B ∧ ¬(A ∧ B))` |
| `g4` | NAND | `¬(A ∧ ¬(A ∧ B))`, `¬(B ∧ ¬(A ∧ B))` | `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))` |

**Output wiring:**

- `Y` ← `g4` = `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))`

### Why this is par

The reference uses 4 gates (NAND ×4), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Substituting each AND/OR/NOT from the 5-gate XOR naively; that costs 9+ NANDs.
- Tying the wrong inputs on the two middle NANDs.
- Building D but then using B instead of D in the E/F stages.

## In-game hint draft

> Start with D = A ⊼ B. Then E = A ⊼ D, F = B ⊼ D, and Y = E ⊼ F. That is the four-NAND XOR.

## Authoring notes

- The key insight is D = A ⊼ B is 0 only when both inputs are 1, so it can stand in for both ¬A and ¬B in the right context.
- Walk the signal names: D, E = A ⊼ D, F = B ⊼ D, Y = E ⊼ F.
- This level already has an expandable concept hint in the game; the banner appears automatically.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [010 · OR from NAND](010-or-nand.md) · [012 · Meet NOR](012-nor1.md) →
