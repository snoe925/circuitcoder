# 043 · XNOR via XOR

> **De Morgan & Parity** · *Remix* · **Par 2** · **XOR ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 43 of 113 |
| **ID** | `xnor-x` |
| **Chapter** | De Morgan & Parity |
| **Tag** | Remix |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | XOR ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Y should be 1 when A and B match (both 0 or both 1) — that's XNOR, also called equivalence. You already know XOR is 1 when they differ; flip that result with a NOT. First move: XOR A with B.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

De Morgan duality and XOR parity chains. Parity is associative, so a chain of XORs computes any width; De Morgan lets you swap AND/OR with inverted inputs and outputs.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (¬A ∧ ¬B) ∨ (A ∧ B)`

### 2. Plan the gate count

Par is **2 gates**; the reference build uses **XOR ×1 · NOT ×1**. The budget is **XOR ×1 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XOR(A, B) = A ⊕ B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XOR ×1 · NOT ×1. **Reference count:** 2 gates (XOR ×1 · NOT ×1).

**Boolean result:**

- `Y = (¬A ∧ ¬B) ∨ (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | NOT | `A ⊕ B` | `¬(A ⊕ B)` |

**Output wiring:**

- `Y` ← `g2` = `¬(A ⊕ B)`

### Why this is par

The reference uses 2 gates (XOR ×1 · NOT ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Inverting only one side of a De Morgan transformation.
- Confusing even and odd parity (XNOR versus XOR).
- Building parity as a sum-of-products instead of a chain.

## In-game hint draft

> Y should be 1 when A and B match (both 0 or both 1) — that's XNOR, also called equivalence. You already know XOR is 1 when they differ; flip that result with a NOT. First move: XOR A with B.

## Authoring notes

- The De Morgan hint banner appears on the two 'De Morgan Way' levels.
- Parity chains are a good place to show that XOR is associative.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [042 · AND the De Morgan Way](042-and-oai.md) · [044 · 3-way Parity](044-xor3.md) →
