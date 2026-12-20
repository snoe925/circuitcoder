# 024 · 2-bit Equality

> **4 · Building Blocks** · *Comparator* · **Par 5** · **AND ×3 · OR ×3 · NOT ×4 · XOR ×3**

| | |
|---|---|
| **Level** | 24 of 114 |
| **ID** | `compare` |
| **Chapter** | 4 · Building Blocks |
| **Tag** | Comparator |
| **Inputs** | `a1`, `a0`, `b1`, `b0` |
| **Outputs** | `EQ` |
| **Tests** | 16 (exhaustive) |
| **Par** | 5 gates |
| **Budget** | AND ×3 · OR ×3 · NOT ×4 · XOR ×3 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Say when two 2-bit numbers match: EQ is 1 only if a1a0 equals b1b0. Compare the high bits (a1 with b1) and low bits (a0 with b0) for equality, then AND those bit-equalities. Inputs order: a1, a0, b1, b0.

## Truth table

Exhaustive: all 16 input combinations.

| a1 | a0 | b1 | b0 | EQ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

## What it teaches

2-bit equality compares each bit pair with XOR, inverts both differences, and ANDs the results: EQ = ¬(a1⊕b1) ∧ ¬(a0⊕b0).

## Chapter context

**4 · Building Blocks.** These are the standard combinational blocks: XNOR, half adder, full adder, 2-bit ripple adder, multiplexer, majority, and equality. They reappear in arithmetic and routing challenges.

- Emphasize fan-out: one gate output can feed many inputs for free.
- Several levels have under-par factored forms; mention them after the straightforward solution.

## Hint ladder

### 1. Compare bit-by-bit with XOR + NOT

a1 == b1 is ¬(a1 ⊕ b1) and a0 == b0 is ¬(a0 ⊕ b0). AND both equalities together (2 XOR + 2 NOT + 1 AND = 5 gates).

```
EQ = ¬(a1 ⊕ b1) ∧ ¬(a0 ⊕ b0)  →  5 gates (par)
```

### 2. De Morgan trick (4 gates!)

Instead of two NOTs and an AND, notice ¬X ∧ ¬Y = ¬(X ∨ Y): OR the two XORs, then invert once!

```
EQ = ¬((a1 ⊕ b1) ∨ (a0 ⊕ b0))  →  2 XOR + 1 OR + 1 NOT = 4 gates
```

## Reference solution (par)

**Gate budget:** AND ×3 · OR ×3 · NOT ×4 · XOR ×3. **Reference count:** 5 gates (XOR ×2 · NOT ×2 · AND ×1).

**Boolean result:**

- `EQ = (¬a1 ∧ ¬a0 ∧ ¬b1 ∧ ¬b0) ∨ (¬a1 ∧ a0 ∧ ¬b1 ∧ b0) ∨ (a1 ∧ ¬a0 ∧ b1 ∧ ¬b0) ∨ (a1 ∧ a0 ∧ b1 ∧ b0)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `a1`, `b1` | `a1 ⊕ b1` |
| `g2` | XOR | `a0`, `b0` | `a0 ⊕ b0` |
| `g3` | NOT | `a1 ⊕ b1` | `¬(a1 ⊕ b1)` |
| `g4` | NOT | `a0 ⊕ b0` | `¬(a0 ⊕ b0)` |
| `g5` | AND | `¬(a1 ⊕ b1)`, `¬(a0 ⊕ b0)` | `¬(a1 ⊕ b1) ∧ ¬(a0 ⊕ b0)` |

**Output wiring:**

- `EQ` ← `g5` = `¬(a1 ⊕ b1) ∧ ¬(a0 ⊕ b0)`

### Why this is par

The reference uses 5 gates (XOR ×2 · NOT ×2 · AND ×1), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

**Under-par / alternative forms mentioned in the level notes:**

- **De Morgan trick (4 gates!).** Instead of two NOTs and an AND, notice ¬X ∧ ¬Y = ¬(X ∨ Y): OR the two XORs, then invert once! `EQ = ¬((a1 ⊕ b1) ∨ (a0 ⊕ b0))  →  2 XOR + 1 OR + 1 NOT = 4 gates`

## Common mistakes

- Comparing only one bit pair.
- Swapping the bit order (a1 with b0).
- Using XOR directly as equality (XOR is difference, not equality).

## In-game hint draft

> Equality means both bit pairs match: ¬(a1⊕b1) ∧ ¬(a0⊕b0).

## Authoring notes

- Par is 5 for the XOR + NOT + AND form.
- A 4-gate De Morgan form exists: EQ = ¬((a1⊕b1) ∨ (a0⊕b0)). Mention it as a bonus.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [023 · Majority Vote](023-majority.md) · [025 · AND ×3](025-and3.md) →
