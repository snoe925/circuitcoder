# 080 · Full Subtractor

> **Arithmetic** · *Subtract* · **Par 7** · **XOR ×2 · AND ×2 · NOT ×2 · OR ×1**

| | |
|---|---|
| **Level** | 80 of 114 |
| **ID** | `fullsub` |
| **Chapter** | Arithmetic |
| **Tag** | Subtract |
| **Inputs** | `A`, `B`, `Bin` |
| **Outputs** | `S`, `Bout` |
| **Tests** | 8 (exhaustive) |
| **Par** | 7 gates |
| **Budget** | XOR ×2 · AND ×2 · NOT ×2 · OR ×1 |
| **Stars** | ★★★ ≤ 7 · ★★ ≤ 9 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Full subtractor: A − B − Bin. Output S is the difference bit (A⊕B⊕Bin). Bout is the outgoing borrow to the next higher bit. First move: compute T = A⊕B with one XOR — that intermediate feeds both S and the borrow logic.

## Truth table

Exhaustive: all 8 input combinations.

| A | B | Bin | Value | S | Bout |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | -1 | 1 | 1 |
| 0 | 1 | 0 | -1 | 1 | 1 |
| 0 | 1 | 1 | -2 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | -1 | 1 | 1 |

## What it teaches

Arithmetic blocks: comparators, adders, subtractors, incrementers, and multipliers. Most are built by reusing half/full adders and carry chains.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `S = (¬A ∧ ¬B ∧ Bin) ∨ (¬A ∧ B ∧ ¬Bin) ∨ (A ∧ ¬B ∧ ¬Bin) ∨ (A ∧ B ∧ Bin)`
- `Bout = (¬A ∧ Bin) ∨ (¬A ∧ B) ∨ (B ∧ Bin)`

### 2. Plan the gate count

Par is **7 gates**; the reference build uses **XOR ×2 · NOT ×2 · AND ×2 · OR ×1**. The budget is **XOR ×2 · AND ×2 · NOT ×2 · OR ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XOR(A, B) = A ⊕ B`
- `g3 = NOT(A) = ¬A`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XOR ×2 · AND ×2 · NOT ×2 · OR ×1. **Reference count:** 7 gates (XOR ×2 · NOT ×2 · AND ×2 · OR ×1).

**Boolean result:**

- `S = (¬A ∧ ¬B ∧ Bin) ∨ (¬A ∧ B ∧ ¬Bin) ∨ (A ∧ ¬B ∧ ¬Bin) ∨ (A ∧ B ∧ Bin)`
- `Bout = (¬A ∧ Bin) ∨ (¬A ∧ B) ∨ (B ∧ Bin)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | XOR | `A ⊕ B`, `Bin` | `A ⊕ B ⊕ Bin` |
| `g3` | NOT | `A` | `¬A` |
| `g4` | AND | `¬A`, `B` | `¬A ∧ B` |
| `g5` | NOT | `A ⊕ B` | `¬(A ⊕ B)` |
| `g6` | AND | `¬(A ⊕ B)`, `Bin` | `¬(A ⊕ B) ∧ Bin` |
| `g7` | OR | `¬A ∧ B`, `¬(A ⊕ B) ∧ Bin` | `¬A ∧ B ∨ ¬(A ⊕ B) ∧ Bin` |

**Output wiring:**

- `S` ← `g2` = `A ⊕ B ⊕ Bin`
- `Bout` ← `g7` = `¬A ∧ B ∨ ¬(A ⊕ B) ∧ Bin`

### Why this is par

The reference uses 7 gates (XOR ×2 · NOT ×2 · AND ×2 · OR ×1), matching par 7. Any solution with at most 7 gates earns ★★★; 9 gates still earn ★★.

## Common mistakes

- Swapping sum and carry (or difference and borrow).
- Forgetting the carry/borrow into the next bit.
- Recomputing A ⊕ B instead of sharing the intermediate.

## In-game hint draft

> Full subtractor: A − B − Bin. Output S is the difference bit (A⊕B⊕Bin). Bout is the outgoing borrow to the next higher bit. First move: compute T = A⊕B with one XOR — that intermediate feeds both S and the borrow logic.

## Authoring notes

- Draw the bit slices before wiring; label the carry between slices.
- Reuse the half-adder/full-adder patterns from the core chapter.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [079 · Half Subtractor](079-halfsub.md) · [081 · 2-bit Greater-Than](081-gt2.md) →
