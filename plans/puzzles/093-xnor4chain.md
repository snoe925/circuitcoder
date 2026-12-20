# 093 · XNOR Chain

> **Codes & Detectors** · *Code* · **Par 3** · **XNOR ×3**

| | |
|---|---|
| **Level** | 93 of 114 |
| **ID** | `xnor4chain` |
| **Chapter** | Codes & Detectors |
| **Tag** | Code |
| **Inputs** | `A`, `B`, `C`, `D` |
| **Outputs** | `Y` |
| **Tests** | 16 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | XNOR ×3 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Y is the cascade ((A ⊙ B) ⊙ C) ⊙ D — equal-pairs folded left-to-right. Each XNOR is 1 when its two inputs match. Chain three XNORs; do not try to build a balanced tree.

## Truth table

Exhaustive: all 16 input combinations.

| A | B | C | D | Y |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

## What it teaches

Codes and detectors: Gray code, parity, exactly-one, all-zero, and all-one detection. These are pattern-matching circuits built from XOR, XNOR, AND, and OR.

## Hint ladder

### 1. Read the target

The briefing states the target: *Y is the cascade ((A ⊙ B) ⊙ C) ⊙ D — equal-pairs folded left-to-right. Each XNOR is 1 when its two inputs match. Chain three XNORs; do not try to build a balanced tree.*

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **XNOR ×3**. The budget is **XNOR ×3**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XNOR(A, B) = ¬(A ⊕ B)`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XNOR ×3. **Reference count:** 3 gates (XNOR ×3).

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XNOR | `A`, `B` | `¬(A ⊕ B)` |
| `g2` | XNOR | `¬(A ⊕ B)`, `C` | `¬(¬(A ⊕ B) ⊕ C)` |
| `g3` | XNOR | `¬(¬(A ⊕ B) ⊕ C)`, `D` | `¬(¬(¬(A ⊕ B) ⊕ C) ⊕ D)` |

**Output wiring:**

- `Y` ← `g3` = `¬(¬(¬(A ⊕ B) ⊕ C) ⊕ D)`

### Why this is par

The reference uses 3 gates (XNOR ×3), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Confusing parity (count of 1s) with one-hot (exactly one 1).
- Forgetting that all-zero is the NOR of all inputs.
- Using XOR for equality when XNOR is the match detector.

## In-game hint draft

> Y is the cascade ((A ⊙ B) ⊙ C) ⊙ D — equal-pairs folded left-to-right. Each XNOR is 1 when its two inputs match. Chain three XNORs; do not try to build a balanced tree.

## Authoring notes

- These levels reward recognizing a known pattern rather than deriving from scratch.
- Gray code outputs are direct XORs of adjacent binary bits.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [092 · Evenness of 3 (XOR box)](092-even3.md) · [094 · Bus Parity](094-busparity.md) →
