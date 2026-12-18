# 096 · All-One Detector

> **Codes & Detectors** · *Detect* · **Par 3** · **AND ×3**

| | |
|---|---|
| **Level** | 96 of 113 |
| **ID** | `allone4` |
| **Chapter** | Codes & Detectors |
| **Tag** | Detect |
| **Inputs** | `A`, `B`, `C`, `D` |
| **Outputs** | `Y` |
| **Tests** | 16 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | AND ×3 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

All-one detector: Y is 1 only when A, B, C, and D are all 1. Any zero input kills Y. AND is the natural gate — fold four inputs with a three-AND tree.

## Truth table

Exhaustive: all 16 input combinations.

| A | B | C | D | Ones | Y |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 0 | 1 | 1 | 2 | 0 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 2 | 0 |
| 0 | 1 | 1 | 0 | 2 | 0 |
| 0 | 1 | 1 | 1 | 3 | 0 |
| 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 2 | 0 |
| 1 | 0 | 1 | 0 | 2 | 0 |
| 1 | 0 | 1 | 1 | 3 | 0 |
| 1 | 1 | 0 | 0 | 2 | 0 |
| 1 | 1 | 0 | 1 | 3 | 0 |
| 1 | 1 | 1 | 0 | 3 | 0 |
| 1 | 1 | 1 | 1 | 4 | 1 |

## What it teaches

Codes and detectors: Gray code, parity, exactly-one, all-zero, and all-one detection. These are pattern-matching circuits built from XOR, XNOR, AND, and OR.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (A ∧ B ∧ C ∧ D)`

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **AND ×3**. The budget is **AND ×3**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = AND(A, B) = A ∧ B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** AND ×3. **Reference count:** 3 gates (AND ×3).

**Boolean result:**

- `Y = (A ∧ B ∧ C ∧ D)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | AND | `A`, `B` | `A ∧ B` |
| `g2` | AND | `A ∧ B`, `C` | `A ∧ B ∧ C` |
| `g3` | AND | `A ∧ B ∧ C`, `D` | `A ∧ B ∧ C ∧ D` |

**Output wiring:**

- `Y` ← `g3` = `A ∧ B ∧ C ∧ D`

### Why this is par

The reference uses 3 gates (AND ×3), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Confusing parity (count of 1s) with one-hot (exactly one 1).
- Forgetting that all-zero is the NOR of all inputs.
- Using XOR for equality when XNOR is the match detector.

## In-game hint draft

> All-one detector: Y is 1 only when A, B, C, and D are all 1. Any zero input kills Y. AND is the natural gate — fold four inputs with a three-AND tree.

## Authoring notes

- These levels reward recognizing a known pattern rather than deriving from scratch.
- Gray code outputs are direct XORs of adjacent binary bits.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [095 · All-Zero Detector](095-zero4.md) · [097 · 7-seg A](097-seg-a.md) →
