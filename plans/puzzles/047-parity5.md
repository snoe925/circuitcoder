# 047 · 5-bit Parity

> **De Morgan & Parity** · *Chain* · **Par 4** · **XOR ×4**

| | |
|---|---|
| **Level** | 47 of 113 |
| **ID** | `parity5` |
| **Chapter** | De Morgan & Parity |
| **Tag** | Chain |
| **Inputs** | `A`, `B`, `C`, `D`, `E` |
| **Outputs** | `P` |
| **Tests** | 32 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | XOR ×4 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Odd parity over five bits A–E: P is 1 when an odd number of them are high (32 test rows). Extend the XOR chain one more hop. First move: start folding with XOR(A, B).

## Truth table

Exhaustive: all 32 input combinations.

<details>
<summary>Show all 32 rows</summary>

| A | B | C | D | E | P |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 0 | 1 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 | 1 |

</details>

## What it teaches

De Morgan duality and XOR parity chains. Parity is associative, so a chain of XORs computes any width; De Morgan lets you swap AND/OR with inverted inputs and outputs.

## Hint ladder

### 1. Read the target

The briefing states the target: *Odd parity over five bits A–E: P is 1 when an odd number of them are high (32 test rows). Extend the XOR chain one more hop. First move: start folding with XOR(A, B).*

### 2. Plan the gate count

Par is **4 gates**; the reference build uses **XOR ×4**. The budget is **XOR ×4**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XOR(A, B) = A ⊕ B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XOR ×4. **Reference count:** 4 gates (XOR ×4).

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | XOR | `A ⊕ B`, `C` | `A ⊕ B ⊕ C` |
| `g3` | XOR | `A ⊕ B ⊕ C`, `D` | `A ⊕ B ⊕ C ⊕ D` |
| `g4` | XOR | `A ⊕ B ⊕ C ⊕ D`, `E` | `A ⊕ B ⊕ C ⊕ D ⊕ E` |

**Output wiring:**

- `P` ← `g4` = `A ⊕ B ⊕ C ⊕ D ⊕ E`

### Why this is par

The reference uses 4 gates (XOR ×4), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Inverting only one side of a De Morgan transformation.
- Confusing even and odd parity (XNOR versus XOR).
- Building parity as a sum-of-products instead of a chain.

## In-game hint draft

> Odd parity over five bits A–E: P is 1 when an odd number of them are high (32 test rows). Extend the XOR chain one more hop. First move: start folding with XOR(A, B).

## Authoring notes

- The De Morgan hint banner appears on the two 'De Morgan Way' levels.
- Parity chains are a good place to show that XOR is associative.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [046 · Nibble Parity](046-parity4.md) · [048 · NAND ×5](048-nand5.md) →
