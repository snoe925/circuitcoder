# 032 · NIMPLY

> **Fluency** · *But-not* · **Par 2** · **NOT ×1 · AND ×1**

| | |
|---|---|
| **Level** | 32 of 114 |
| **ID** | `nimply` |
| **Chapter** | Fluency |
| **Tag** | But-not |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 2 gates |
| **Budget** | NOT ×1 · AND ×1 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

NIMPLY is “A but not B”: Y is 1 only when A is high and B is low. Invert B with the NOT, AND that with A, and send the AND to Y.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

## What it teaches

Gate-count fluency: chain or tree the gates to match a wide AND/OR, and learn the two 'forgotten' gates (IMPLY/NIMPLY).

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (A ∧ ¬B)`

### 2. Plan the gate count

Par is **2 gates**; the reference build uses **NOT ×1 · AND ×1**. The budget is **NOT ×1 · AND ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(B) = ¬B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×1 · AND ×1. **Reference count:** 2 gates (NOT ×1 · AND ×1).

**Boolean result:**

- `Y = (A ∧ ¬B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `B` | `¬B` |
| `g2` | AND | `A`, `¬B` | `A ∧ ¬B` |

**Output wiring:**

- `Y` ← `g2` = `A ∧ ¬B`

### Why this is par

The reference uses 2 gates (NOT ×1 · AND ×1), matching par 2. Any solution with at most 2 gates earns ★★★; 4 gates still earn ★★.

## Common mistakes

- Building a linear chain where a balanced tree would be clearer (both can hit par; the tree reads better).
- Treating IMPLY as a biconditional; A→B is false only for A=1,B=0.

## In-game hint draft

> NIMPLY is “A but not B”: Y is 1 only when A is high and B is low. Invert B with the NOT, AND that with A, and send the AND to Y.

## Authoring notes

- These levels are about clean structure, not new concepts.
- Use them as quick wins between harder chapters.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [031 · IMPLY](031-imply.md) · [033 · XNOR from NAND](033-xnor-nand.md) →
