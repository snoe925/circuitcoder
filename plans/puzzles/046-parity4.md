# 046 · Nibble Parity

> **De Morgan & Parity** · *Chain* · **Par 3** · **XOR ×3**

| | |
|---|---|
| **Level** | 46 of 113 |
| **ID** | `parity4` |
| **Chapter** | De Morgan & Parity |
| **Tag** | Chain |
| **Inputs** | `A`, `B`, `C`, `D` |
| **Outputs** | `P` |
| **Tests** | 16 (exhaustive) |
| **Par** | 3 gates |
| **Budget** | XOR ×3 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

P is odd parity over a nibble: 1 when an odd count of A–D is high. Keep chaining XORs — each new bit folds into the running parity. First move: XOR A with B to start the fold.

## Truth table

Exhaustive: all 16 input combinations.

| A | B | C | D | P |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 |

## What it teaches

De Morgan duality and XOR parity chains. Parity is associative, so a chain of XORs computes any width; De Morgan lets you swap AND/OR with inverted inputs and outputs.

## Hint ladder

### 1. Read the target

The briefing states the target: *P is odd parity over a nibble: 1 when an odd count of A–D is high. Keep chaining XORs — each new bit folds into the running parity. First move: XOR A with B to start the fold.*

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **XOR ×3**. The budget is **XOR ×3**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XOR(A, B) = A ⊕ B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XOR ×3. **Reference count:** 3 gates (XOR ×3).

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | XOR | `A ⊕ B`, `C` | `A ⊕ B ⊕ C` |
| `g3` | XOR | `A ⊕ B ⊕ C`, `D` | `A ⊕ B ⊕ C ⊕ D` |

**Output wiring:**

- `P` ← `g3` = `A ⊕ B ⊕ C ⊕ D`

### Why this is par

The reference uses 3 gates (XOR ×3), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Inverting only one side of a De Morgan transformation.
- Confusing even and odd parity (XNOR versus XOR).
- Building parity as a sum-of-products instead of a chain.

## In-game hint draft

> P is odd parity over a nibble: 1 when an odd count of A–D is high. Keep chaining XORs — each new bit folds into the running parity. First move: XOR A with B to start the fold.

## Authoring notes

- The De Morgan hint banner appears on the two 'De Morgan Way' levels.
- Parity chains are a good place to show that XOR is associative.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [045 · Evenness of 3](045-xnor3.md) · [047 · 5-bit Parity](047-parity5.md) →
