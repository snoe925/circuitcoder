# 030 · IMPLY

> **Fluency** · *If-then* · **Par 2** · **NOT ×1 · OR ×1**

| | |
|---|---|
| **Level** | 30 of 113 |
| **ID** | `imply` |
| **Chapter** | Fluency |
| **Tag** | If-then |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | NOT ×1 · OR ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Implication A→B fails only when A is 1 and B is 0; otherwise Y stays 1. Build ¬A∨B: invert A with the NOT, then OR that with B and wire the result to Y.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

Gate-count fluency: chain or tree the gates to match a wide AND/OR, and learn the two 'forgotten' gates (IMPLY/NIMPLY).

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = ¬A ∨ B`

### 2. Plan the gate count

Par is **2 gates**; the reference build uses **NOT ×1 · OR ×1**. The budget is **NOT ×1 · OR ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(A) = ¬A`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×1 · OR ×1. **Reference count:** 2 gates (NOT ×1 · OR ×1).

**Boolean result:**

- `Y = ¬A ∨ B`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `A` | `¬A` |
| `g2` | OR | `¬A`, `B` | `¬A ∨ B` |

**Output wiring:**

- `Y` ← `g2` = `¬A ∨ B`

### Why this is par

The reference uses 2 gates (NOT ×1 · OR ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Building a linear chain where a balanced tree would be clearer (both can hit par; the tree reads better).
- Treating IMPLY as a biconditional; A→B is false only for A=1,B=0.

## In-game hint draft

> Implication A→B fails only when A is 1 and B is 0; otherwise Y stays 1. Build ¬A∨B: invert A with the NOT, then OR that with B and wire the result to Y.

## Authoring notes

- These levels are about clean structure, not new concepts.
- Use them as quick wins between harder chapters.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [029 · OR ×5](029-or5.md) · [031 · NIMPLY](031-nimply.md) →
