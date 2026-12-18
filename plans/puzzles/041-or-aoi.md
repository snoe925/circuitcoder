# 041 · OR the De Morgan Way

> **De Morgan & Parity** · *Duality* · **Par 4** · **AND ×1 · NOT ×3**

| | |
|---|---|
| **Level** | 41 of 113 |
| **ID** | `or-aoi` |
| **Chapter** | De Morgan & Parity |
| **Tag** | Duality |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | AND ×1 · NOT ×3 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Make Y behave like OR — high when A or B (or both) is high — without using an OR gate. De Morgan's trick: flip the combine (AND instead of OR), negate both inputs, then negate the result. First move: place two NOTs and invert A and B.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

## What it teaches

De Morgan duality and XOR parity chains. Parity is associative, so a chain of XORs computes any width; De Morgan lets you swap AND/OR with inverted inputs and outputs.

## Concept hint

**Hint: De Morgan's Laws**

Negating a combined statement flips AND ↔ OR and negates each input. In words: 'not (both A and B)' means 'not A, or not B'; 'not (either A or B)' means 'not A, and not B'.

```
¬(A ∧ B) = ¬A ∨ ¬B   ⇒   A ∨ B = ¬(¬A ∧ ¬B) = NAND(¬A, ¬B)
```
```
¬(A ∨ B) = ¬A ∧ ¬B   ⇒   A ∧ B = ¬(¬A ∨ ¬B) = NOR(¬A, ¬B)
```

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = B ∨ A`

### 2. Plan the gate count

Par is **4 gates**; the reference build uses **NOT ×3 · AND ×1**. The budget is **AND ×1 · NOT ×3**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(A) = ¬A`
- `g2 = NOT(B) = ¬B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** AND ×1 · NOT ×3. **Reference count:** 4 gates (NOT ×3 · AND ×1).

**Boolean result:**

- `Y = B ∨ A`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `A` | `¬A` |
| `g2` | NOT | `B` | `¬B` |
| `g3` | AND | `¬A`, `¬B` | `¬A ∧ ¬B` |
| `g4` | NOT | `¬A ∧ ¬B` | `¬(¬A ∧ ¬B)` |

**Output wiring:**

- `Y` ← `g4` = `¬(¬A ∧ ¬B)`

### Why this is par

The reference uses 4 gates (NOT ×3 · AND ×1), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Inverting only one side of a De Morgan transformation.
- Confusing even and odd parity (XNOR versus XOR).
- Building parity as a sum-of-products instead of a chain.

## In-game hint draft

> Make Y behave like OR — high when A or B (or both) is high — without using an OR gate. De Morgan's trick: flip the combine (AND instead of OR), negate both inputs, then negate the result. First move: place two NOTs and invert A and B.

## Authoring notes

- The De Morgan hint banner appears on the two 'De Morgan Way' levels.
- Parity chains are a good place to show that XOR is associative.
- This level already has an expandable concept hint in the game; the banner appears automatically.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [040 · Half Adder from NOR](040-ha-nor.md) · [042 · AND the De Morgan Way](042-and-oai.md) →
