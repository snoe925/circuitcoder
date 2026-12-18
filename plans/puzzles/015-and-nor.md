# 015 · AND from NOR

> **3 · Universal NOR** · *De Morgan II* · **Par 3** · **NOR ×3**

| | |
|---|---|
| **Level** | 15 of 113 |
| **ID** | `and-nor` |
| **Chapter** | 3 · Universal NOR |
| **Tag** | De Morgan II |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | NOR ×3 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Build AND from three NORs with De Morgan: invert A, invert B, then NOR the inverted pair. Two tied NORs make ¬A and ¬B; a third NOR combines them into Y = A ∧ B.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

De Morgan's second form: A ∧ B = ¬(¬A ∨ ¬B) = (¬A) ⊽ (¬B). Invert each input with a tied NOR, then NOR the results.

## Chapter context

**3 · Universal NOR.** NOR is the dual universal gate. The same patterns appear with AND/OR roles swapped: tied-NOR NOT, double inversion, De Morgan's second form, and a six-NOR XOR (with a five-NOR bonus).

- Mirror the NAND chapter's rhythm so learners see the symmetry.
- Point out the 5-NOR bonus as an optional optimization.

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

### 1. Apply De Morgan's Law

Both A and B are 1 precisely when neither ¬A nor ¬B is 1.

```
A ∧ B = (A ⊽ A) ⊽ (B ⊽ B)  →  3 NORs
```

### Pattern toolbox (NOR)

- `NOT(x) = x ⊽ x`
- `OR(x,y) = (x ⊽ y) ⊽ (x ⊽ y)` (NOR + tied-NOT)
- `AND(x,y) = (x ⊽ x) ⊽ (y ⊽ y)` (invert inputs, then NOR)
- `XOR(x,y)` = the six-NOR build from the core chapter (five-NOR bonus exists)

## Reference solution (par)

**Gate budget:** NOR ×3. **Reference count:** 3 gates (NOR ×3).

**Boolean result:**

- `Y = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOR | `A`, `A` | `¬A` |
| `g2` | NOR | `B`, `B` | `¬B` |
| `g3` | NOR | `¬A`, `¬B` | `¬(¬A ∨ ¬B)` |

**Output wiring:**

- `Y` ← `g3` = `¬(¬A ∨ ¬B)`

### Why this is par

The reference uses 3 gates (NOR ×3), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Inverting only one input.
- Using OR at the end instead of NOR.
- Forgetting the final bubble supplies the outer NOT.

## In-game hint draft

> Use De Morgan: A ∧ B = ¬(¬A ∨ ¬B). Make ¬A and ¬B with tied NORs, then NOR those results.

## Authoring notes

- The De Morgan hint banner appears here too.
- This is the direct mirror of OR from NAND.
- This level already has an expandable concept hint in the game; the banner appears automatically.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [014 · OR from NOR](014-or-nor.md) · [016 · XOR from NOR](016-nor.md) →
