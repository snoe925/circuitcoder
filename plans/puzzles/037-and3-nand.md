# 037 · AND×3 from NAND

> **NAND Workshop** · *Universal* · **Par 4** · **NAND ×4**

| | |
|---|---|
| **Level** | 37 of 114 |
| **ID** | `and3-nand` |
| **Chapter** | NAND Workshop |
| **Tag** | Universal |
| **Inputs** | `A`, `B`, `C` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | NAND ×4 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Build a 3-input AND so Y is high only when A, B, and C are all high, using only NAND gates (budget 4). Recall that a tied-input NAND is NOT, so NAND followed by that invert is a 2-input AND. First NAND A with B, invert to get A∧B, then fold in C the same way.

## Truth table

Exhaustive: all 8 input combinations.

| A | B | C | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

## What it teaches

Universal-gate workshop: rebuild adders, muxes, demuxes, and XNOR using only NAND. The pattern toolbox from the core chapter is the whole game.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (A ∧ B ∧ C)`

### 2. Plan the gate count

Par is **4 gates**; the reference build uses **NAND ×4**. The budget is **NAND ×4**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NAND(A, B) = ¬(A ∧ B)`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Pattern toolbox (NAND)

- `NOT(x) = x ⊼ x`
- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)
- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)
- `XOR(x,y)` = the four-NAND build from the core chapter

## Reference solution (par)

**Gate budget:** NAND ×4. **Reference count:** 4 gates (NAND ×4).

**Boolean result:**

- `Y = (A ∧ B ∧ C)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `A`, `B` | `¬(A ∧ B)` |
| `g2` | NAND | `¬(A ∧ B)`, `¬(A ∧ B)` | `A ∧ B` |
| `g3` | NAND | `A ∧ B`, `C` | `¬(A ∧ B ∧ C)` |
| `g4` | NAND | `¬(A ∧ B ∧ C)`, `¬(A ∧ B ∧ C)` | `A ∧ B ∧ C` |

**Output wiring:**

- `Y` ← `g4` = `A ∧ B ∧ C`

### Why this is par

The reference uses 4 gates (NAND ×4), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Forgetting that AND costs two NANDs (NAND + tied-NOT).
- Not cancelling back-to-back inverters, which inflates the gate count.
- Using a NOT gate that is not in the budget.

## In-game hint draft

> Build a 3-input AND so Y is high only when A, B, and C are all high, using only NAND gates (budget 4). Recall that a tied-input NAND is NOT, so NAND followed by that invert is a 2-input AND. First NAND A with B, invert to get A∧B, then fold in C the same way.

## Authoring notes

- Encourage learners to write the NAND equivalent of each sub-block before wiring.
- Fan-out is free; share inverters and intermediate terms.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [036 · Half Adder from NAND](036-ha-nand.md) · [038 · XNOR from NOR](038-xnor-nor.md) →
