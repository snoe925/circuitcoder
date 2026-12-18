# 077 · Half Adder, No XOR

> **Arithmetic** · *Add* · **Par 6** · **AND ×3 · OR ×1 · NOT ×2**

| | |
|---|---|
| **Level** | 77 of 113 |
| **ID** | `ha-noxor` |
| **Chapter** | Arithmetic |
| **Tag** | Add |
| **Inputs** | `A`, `B` |
| **Outputs** | `S`, `C` |
| **Tests** | 4 (exhaustive) |
| **Par** | 6 gates |
| **Budget** | AND ×3 · OR ×1 · NOT ×2 |
| **Stars** | ★★★ ≤ 6 · ★★ ≤ 8 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Half adder: add bits A and B. Output S is the 1-bit sum (parity / XOR) and C is the carry (both high). No XOR chip — build the classic 5-gate XOR for S, then AND A∧B for C. Start with the two NOTs.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Sum | S | C |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 2 | 0 | 1 |

## What it teaches

Arithmetic blocks: comparators, adders, subtractors, incrementers, and multipliers. Most are built by reusing half/full adders and carry chains.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

### 2. Plan the gate count

Par is **6 gates**; the reference build uses **NOT ×2 · AND ×3 · OR ×1**. The budget is **AND ×3 · OR ×1 · NOT ×2**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(A) = ¬A`
- `g2 = NOT(B) = ¬B`
- `g6 = AND(A, B) = A ∧ B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** AND ×3 · OR ×1 · NOT ×2. **Reference count:** 6 gates (NOT ×2 · AND ×3 · OR ×1).

**Boolean result:**

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `A` | `¬A` |
| `g2` | NOT | `B` | `¬B` |
| `g3` | AND | `A`, `¬B` | `A ∧ ¬B` |
| `g4` | AND | `¬A`, `B` | `¬A ∧ B` |
| `g5` | OR | `A ∧ ¬B`, `¬A ∧ B` | `A ∧ ¬B ∨ ¬A ∧ B` |
| `g6` | AND | `A`, `B` | `A ∧ B` |

**Output wiring:**

- `S` ← `g5` = `A ∧ ¬B ∨ ¬A ∧ B`
- `C` ← `g6` = `A ∧ B`

### Why this is par

The reference uses 6 gates (NOT ×2 · AND ×3 · OR ×1), matching par 6. Any solution with at most 6 gates earns ★★★; 8 gates still earn ★★.

## Common mistakes

- Swapping sum and carry (or difference and borrow).
- Forgetting the carry/borrow into the next bit.
- Recomputing A ⊕ B instead of sharing the intermediate.

## In-game hint draft

> Half adder: add bits A and B. Output S is the 1-bit sum (parity / XOR) and C is the carry (both high). No XOR chip — build the classic 5-gate XOR for S, then AND A∧B for C. Start with the two NOTs.

## Authoring notes

- Draw the bit slices before wiring; label the carry between slices.
- Reuse the half-adder/full-adder patterns from the core chapter.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [076 · 1-bit Comparator](076-comp1.md) · [078 · Half Subtractor](078-halfsub.md) →
