# 095 · Exactly-One Detector

> **Codes & Detectors** · *Detect* · **Par 9** · **XOR ×2 · AND ×4 · OR ×2 · NOT ×1**

| | |
|---|---|
| **Level** | 95 of 114 |
| **ID** | `onehot3` |
| **Chapter** | Codes & Detectors |
| **Tag** | Detect |
| **Inputs** | `A`, `B`, `C` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 9 gates |
| **Budget** | XOR ×2 · AND ×4 · OR ×2 · NOT ×1 |
| **Stars** | ★★★ ≤ 9 · ★★ ≤ 11 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Y lights only when exactly one of A, B, C is 1 (one-hot). Zero, two, or three highs must keep Y low. Think “odd parity, but reject any pair that is both high,” then AND those two checks.

## Truth table

Exhaustive: all 8 input combinations.

| A | B | C | Ones | Y |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 2 | 0 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 2 | 0 |
| 1 | 1 | 0 | 2 | 0 |
| 1 | 1 | 1 | 3 | 0 |

## What it teaches

Codes and detectors: Gray code, parity, exactly-one, all-zero, and all-one detection. These are pattern-matching circuits built from XOR, XNOR, AND, and OR.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (¬A ∧ ¬B ∧ C) ∨ (¬A ∧ B ∧ ¬C) ∨ (A ∧ ¬B ∧ ¬C)`

### 2. Plan the gate count

Par is **9 gates**; the reference build uses **XOR ×2 · AND ×4 · OR ×2 · NOT ×1**. The budget is **XOR ×2 · AND ×4 · OR ×2 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XOR(A, B) = A ⊕ B`
- `g3 = AND(A, B) = A ∧ B`
- `g4 = AND(A, C) = A ∧ C`
- `g5 = AND(B, C) = B ∧ C`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XOR ×2 · AND ×4 · OR ×2 · NOT ×1. **Reference count:** 9 gates (XOR ×2 · AND ×4 · OR ×2 · NOT ×1).

**Boolean result:**

- `Y = (¬A ∧ ¬B ∧ C) ∨ (¬A ∧ B ∧ ¬C) ∨ (A ∧ ¬B ∧ ¬C)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | XOR | `A ⊕ B`, `C` | `A ⊕ B ⊕ C` |
| `g3` | AND | `A`, `B` | `A ∧ B` |
| `g4` | AND | `A`, `C` | `A ∧ C` |
| `g5` | AND | `B`, `C` | `B ∧ C` |
| `g6` | OR | `A ∧ B`, `A ∧ C` | `A ∧ B ∨ A ∧ C` |
| `g7` | OR | `A ∧ B ∨ A ∧ C`, `B ∧ C` | `A ∧ B ∨ A ∧ C ∨ B ∧ C` |
| `g8` | NOT | `A ∧ B ∨ A ∧ C ∨ B ∧ C` | `¬(A ∧ B ∨ A ∧ C ∨ B ∧ C)` |
| `g9` | AND | `A ⊕ B ⊕ C`, `¬(A ∧ B ∨ A ∧ C ∨ B ∧ C)` | `(A ⊕ B ⊕ C) ∧ ¬(A ∧ B ∨ A ∧ C ∨ B ∧ C)` |

**Output wiring:**

- `Y` ← `g9` = `(A ⊕ B ⊕ C) ∧ ¬(A ∧ B ∨ A ∧ C ∨ B ∧ C)`

### Why this is par

The reference uses 9 gates (XOR ×2 · AND ×4 · OR ×2 · NOT ×1), matching par 9. Any solution with at most 9 gates earns ★★★; 11 gates still earn ★★.

## Common mistakes

- Confusing parity (count of 1s) with one-hot (exactly one 1).
- Forgetting that all-zero is the NOR of all inputs.
- Using XOR for equality when XNOR is the match detector.

## In-game hint draft

> Y lights only when exactly one of A, B, C is 1 (one-hot). Zero, two, or three highs must keep Y low. Think “odd parity, but reject any pair that is both high,” then AND those two checks.

## Authoring notes

- These levels reward recognizing a known pattern rather than deriving from scratch.
- Gray code outputs are direct XORs of adjacent binary bits.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [094 · Bus Parity](094-busparity.md) · [096 · All-Zero Detector](096-zero4.md) →
