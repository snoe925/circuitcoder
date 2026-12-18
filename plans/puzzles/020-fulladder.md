# 020 · Full Adder

> **4 · Building Blocks** · *Add with carry* · **Par 5** · **AND ×4 · OR ×2 · NOT ×2 · XOR ×3 · HA ×2**

| | |
|---|---|
| **Level** | 20 of 113 |
| **ID** | `fulladder` |
| **Chapter** | 4 · Building Blocks |
| **Tag** | Add with carry |
| **Inputs** | `A`, `B`, `Cin` |
| **Outputs** | `S`, `Cout` |
| **Tests** | 8 (exhaustive) |
| **Par** | 5 gates |
| **Budget** | AND ×4 · OR ×2 · NOT ×2 · XOR ×3 · HA ×2 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/levels.js` |
| **Doc status** | ✅ reviewed (core campaign) |

## The challenge

Add three bits: A, B, and carry-in Cin. S is the sum bit A ⊕ B ⊕ Cin; Cout is 1 when at least two of the three inputs are 1. After solving Half Adder you can drop HA chips — two HAs plus one OR — or build the same idea from XOR/AND gates and reuse T = A ⊕ B.

## Truth table

Exhaustive: all 8 input combinations.

| A | B | Cin | Sum | S | Cout |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 |
| 0 | 1 | 1 | 2 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 2 | 0 | 1 |
| 1 | 1 | 0 | 2 | 0 | 1 |
| 1 | 1 | 1 | 3 | 1 | 1 |

## What it teaches

A full adder adds three bits. Reuse T = A ⊕ B for both the sum and the carry: S = T ⊕ Cin, Cout = (A ∧ B) ∨ (T ∧ Cin).

## Chapter context

**4 · Building Blocks.** These are the standard combinational blocks: XNOR, half adder, full adder, multiplexer, majority, and equality. They reappear in arithmetic and routing challenges.

- Emphasize fan-out: one gate output can feed many inputs for free.
- Several levels have under-par factored forms; mention them after the straightforward solution.

## Hint ladder

### 1. Two half-adders share one OR for Cout

A full adder is two half adders plus an OR. If you solved Half Adder, drop two HA chips: first add A+B, then add that sum to Cin, and OR the two carries for Cout.

```
2× HA + 1 OR  (or 2 XOR + 2 AND + 1 OR = 5 gates)
```

### 2. Reuse T = A ⊕ B instead of computing Carry from scratch

Building Cout as (A∧B)∨(A∧Cin)∨(B∧Cin) takes 5 gates on its own. Instead, reuse T = A ⊕ B from the sum path!

```
T = A ⊕ B,  S = T ⊕ Cin,  Cout = (A ∧ B) ∨ (T ∧ Cin)
```

## Reference solution (par)

**Gate budget:** AND ×4 · OR ×2 · NOT ×2 · XOR ×3 · HA ×2. **Reference count:** 5 gates (XOR ×2 · AND ×2 · OR ×1).

**Boolean result:**

- `S = (¬A ∧ ¬B ∧ Cin) ∨ (¬A ∧ B ∧ ¬Cin) ∨ (A ∧ ¬B ∧ ¬Cin) ∨ (A ∧ B ∧ Cin)`
- `Cout = (B ∧ Cin) ∨ (A ∧ Cin) ∨ (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | XOR | `A ⊕ B`, `Cin` | `A ⊕ B ⊕ Cin` |
| `g3` | AND | `A`, `B` | `A ∧ B` |
| `g4` | AND | `A ⊕ B`, `Cin` | `(A ⊕ B) ∧ Cin` |
| `g5` | OR | `A ∧ B`, `(A ⊕ B) ∧ Cin` | `A ∧ B ∨ (A ⊕ B) ∧ Cin` |

**Output wiring:**

- `S` ← `g2` = `A ⊕ B ⊕ Cin`
- `Cout` ← `g5` = `A ∧ B ∨ (A ⊕ B) ∧ Cin`

### Why this is par

The reference uses 5 gates (XOR ×2 · AND ×2 · OR ×1), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

## Common mistakes

- Building Cout as the three-pair majority (A∧B)∨(A∧Cin)∨(B∧Cin); it works but costs more gates.
- Swapping S and Cout.
- Recomputing A ⊕ B instead of fanning out T.

## In-game hint draft

> Compute T = A ⊕ B once. S = T ⊕ Cin; Cout = (A ∧ B) ∨ (T ∧ Cin). Reuse T.

## Authoring notes

- Par is 5: 2 XOR + 2 AND + 1 OR.
- The shared T signal is the key gate-count insight.
- Source of truth: `src/levels.js` (level data) and `src/solutions.js` (par build).

## Related

← [019 · Half Adder](019-halfadder.md) · [021 · 2:1 MUX](021-mux.md) →
