# 086 · 2-bit Subtractor

> **Arithmetic** · *Subtract* · **Par 10** · **XOR ×3 · AND ×3 · NOT ×3 · OR ×1**

| | |
|---|---|
| **Level** | 86 of 113 |
| **ID** | `addsub2` |
| **Chapter** | Arithmetic |
| **Tag** | Subtract |
| **Inputs** | `a1`, `a0`, `b1`, `b0` |
| **Outputs** | `D1`, `D0`, `Bout` |
| **Tests** | 16 (exhaustive) |
| **Par** | 10 gates |
| **Budget** | XOR ×3 · AND ×3 · NOT ×3 · OR ×1 |
| **Stars** | ★★★ ≤ 10 · ★★ ≤ 12 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Subtract two 2-bit unsigned numbers: A − B. Outputs D1,D0 are the difference (D1 MSB, D0 LSB); Bout is 1 when A < B (final borrow). Chain a half-subtractor on the LSB (a0−b0), then a full-subtractor on the MSB using that borrow. Start with a0⊕b0 for D0.

## Truth table

Exhaustive: all 16 input combinations.

| a1 | a0 | b1 | b0 | Value | D1 | D0 | Bout |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | -1 | 1 | 1 | 1 |
| 0 | 0 | 1 | 0 | -2 | 1 | 0 | 1 |
| 0 | 0 | 1 | 1 | -3 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | -1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | -2 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | -1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 3 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 2 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |

## What it teaches

Arithmetic blocks: comparators, adders, subtractors, incrementers, and multipliers. Most are built by reusing half/full adders and carry chains.

## Hint ladder

### 1. Read the target

The briefing states the target: *Subtract two 2-bit unsigned numbers: A − B. Outputs D1,D0 are the difference (D1 MSB, D0 LSB); Bout is 1 when A < B (final borrow). Chain a half-subtractor on the LSB (a0−b0), then a full-subtractor on the MSB using that borrow. Start with a0⊕b0 for D0.*

### 2. Plan the gate count

Par is **10 gates**; the reference build uses **XOR ×3 · NOT ×3 · AND ×3 · OR ×1**. The budget is **XOR ×3 · AND ×3 · NOT ×3 · OR ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XOR(a0, b0) = a0 ⊕ b0`
- `g2 = NOT(a0) = ¬a0`
- `g4 = XOR(a1, b1) = a1 ⊕ b1`
- `g6 = NOT(a1) = ¬a1`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XOR ×3 · AND ×3 · NOT ×3 · OR ×1. **Reference count:** 10 gates (XOR ×3 · NOT ×3 · AND ×3 · OR ×1).

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `a0`, `b0` | `a0 ⊕ b0` |
| `g2` | NOT | `a0` | `¬a0` |
| `g3` | AND | `¬a0`, `b0` | `¬a0 ∧ b0` |
| `g4` | XOR | `a1`, `b1` | `a1 ⊕ b1` |
| `g5` | XOR | `a1 ⊕ b1`, `¬a0 ∧ b0` | `a1 ⊕ b1 ⊕ ¬a0 ∧ b0` |
| `g6` | NOT | `a1` | `¬a1` |
| `g7` | AND | `¬a1`, `b1` | `¬a1 ∧ b1` |
| `g8` | NOT | `a1 ⊕ b1` | `¬(a1 ⊕ b1)` |
| `g9` | AND | `¬(a1 ⊕ b1)`, `¬a0 ∧ b0` | `¬(a1 ⊕ b1) ∧ ¬a0 ∧ b0` |
| `g10` | OR | `¬a1 ∧ b1`, `¬(a1 ⊕ b1) ∧ ¬a0 ∧ b0` | `¬a1 ∧ b1 ∨ ¬(a1 ⊕ b1) ∧ ¬a0 ∧ b0` |

**Output wiring:**

- `D1` ← `g5` = `a1 ⊕ b1 ⊕ ¬a0 ∧ b0`
- `D0` ← `g1` = `a0 ⊕ b0`
- `Bout` ← `g10` = `¬a1 ∧ b1 ∨ ¬(a1 ⊕ b1) ∧ ¬a0 ∧ b0`

### Why this is par

The reference uses 10 gates (XOR ×3 · NOT ×3 · AND ×3 · OR ×1), matching par 10. Any solution with at most 10 gates earns ★★★; 12 gates still earn ★★.

## Common mistakes

- Swapping sum and carry (or difference and borrow).
- Forgetting the carry/borrow into the next bit.
- Recomputing A ⊕ B instead of sharing the intermediate.

## In-game hint draft

> Subtract two 2-bit unsigned numbers: A − B. Outputs D1,D0 are the difference (D1 MSB, D0 LSB); Bout is 1 when A < B (final borrow). Chain a half-subtractor on the LSB (a0−b0), then a full-subtractor on the MSB using that borrow. Start with a0⊕b0 for D0.

## Authoring notes

- Draw the bit slices before wiring; label the carry between slices.
- Reuse the half-adder/full-adder patterns from the core chapter.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [085 · Nibble Incrementer](085-inc4.md) · [087 · 2×2 Multiplier](087-mul2.md) →
