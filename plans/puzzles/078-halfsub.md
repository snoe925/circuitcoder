# 078 · Half Subtractor

> **Arithmetic** · *Subtract* · **Par 3** · **XOR ×1 · AND ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 78 of 113 |
| **ID** | `halfsub` |
| **Chapter** | Arithmetic |
| **Tag** | Subtract |
| **Inputs** | `A`, `B` |
| **Outputs** | `D`, `Bout` |
| **Tests** | 4 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | XOR ×1 · AND ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Half subtractor: compute A − B. Difference D is A⊕B (same as half-adder sum). Borrow Bout goes high when you must borrow — A is 0 and B is 1. Place the XOR for D first, then NOT+AND for Bout.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Value | D | Bout |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | -1 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 |

## What it teaches

Arithmetic blocks: comparators, adders, subtractors, incrementers, and multipliers. Most are built by reusing half/full adders and carry chains.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `D = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `Bout = (¬A ∧ B)`

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **XOR ×1 · NOT ×1 · AND ×1**. The budget is **XOR ×1 · AND ×1 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XOR(A, B) = A ⊕ B`
- `g2 = NOT(A) = ¬A`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XOR ×1 · AND ×1 · NOT ×1. **Reference count:** 3 gates (XOR ×1 · NOT ×1 · AND ×1).

**Boolean result:**

- `D = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `Bout = (¬A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | NOT | `A` | `¬A` |
| `g3` | AND | `¬A`, `B` | `¬A ∧ B` |

**Output wiring:**

- `D` ← `g1` = `A ⊕ B`
- `Bout` ← `g3` = `¬A ∧ B`

### Why this is par

The reference uses 3 gates (XOR ×1 · NOT ×1 · AND ×1), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Swapping sum and carry (or difference and borrow).
- Forgetting the carry/borrow into the next bit.
- Recomputing A ⊕ B instead of sharing the intermediate.

## In-game hint draft

> Half subtractor: compute A − B. Difference D is A⊕B (same as half-adder sum). Borrow Bout goes high when you must borrow — A is 0 and B is 1. Place the XOR for D first, then NOT+AND for Bout.

## Authoring notes

- Draw the bit slices before wiring; label the carry between slices.
- Reuse the half-adder/full-adder patterns from the core chapter.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [077 · Half Adder, No XOR](077-ha-noxor.md) · [079 · Full Subtractor](079-fullsub.md) →
