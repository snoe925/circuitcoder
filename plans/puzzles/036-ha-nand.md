# 036 · Half Adder from NAND

> **NAND Workshop** · *Universal* · **Par 6** · **NAND ×6**

| | |
|---|---|
| **Level** | 36 of 114 |
| **ID** | `ha-nand` |
| **Chapter** | NAND Workshop |
| **Tag** | Universal |
| **Inputs** | `A`, `B` |
| **Outputs** | `S`, `C` |
| **Tests** | 4 (exhaustive) |
| **Par** | 6 gates |
| **Budget** | NAND ×6 |
| **Stars** | ★★★ ≤ 6 · ★★ ≤ 8 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Build a half adder with only NAND gates (budget 6): sum S is A⊕B and carry C is A∧B. Tied-input NAND is NOT, and two NANDs make AND. Start with the 4-NAND XOR for S; the remaining two NANDs build the carry AND.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Sum | S | C |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 2 | 0 | 1 |

## What it teaches

Universal-gate workshop: rebuild adders, muxes, demuxes, and XNOR using only NAND. The pattern toolbox from the core chapter is the whole game.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

### 2. Plan the gate count

Par is **6 gates**; the reference build uses **NAND ×6**. The budget is **NAND ×6**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NAND(A, B) = ¬(A ∧ B)`
- `g5 = NAND(A, B) = ¬(A ∧ B)`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Pattern toolbox (NAND)

- `NOT(x) = x ⊼ x`
- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)
- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)
- `XOR(x,y)` = the four-NAND build from the core chapter

## Reference solution (par)

**Gate budget:** NAND ×6. **Reference count:** 6 gates (NAND ×6).

**Boolean result:**

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `A`, `B` | `¬(A ∧ B)` |
| `g2` | NAND | `A`, `¬(A ∧ B)` | `¬(A ∧ ¬(A ∧ B))` |
| `g3` | NAND | `B`, `¬(A ∧ B)` | `¬(B ∧ ¬(A ∧ B))` |
| `g4` | NAND | `¬(A ∧ ¬(A ∧ B))`, `¬(B ∧ ¬(A ∧ B))` | `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))` |
| `g5` | NAND | `A`, `B` | `¬(A ∧ B)` |
| `g6` | NAND | `¬(A ∧ B)`, `¬(A ∧ B)` | `A ∧ B` |

**Output wiring:**

- `S` ← `g4` = `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))`
- `C` ← `g6` = `A ∧ B`

### Why this is par

The reference uses 6 gates (NAND ×6), matching par 6. Any solution with at most 6 gates earns ★★★; 8 gates still earn ★★.

## Common mistakes

- Forgetting that AND costs two NANDs (NAND + tied-NOT).
- Not cancelling back-to-back inverters, which inflates the gate count.
- Using a NOT gate that is not in the budget.

## In-game hint draft

> Build a half adder with only NAND gates (budget 6): sum S is A⊕B and carry C is A∧B. Tied-input NAND is NOT, and two NANDs make AND. Start with the 4-NAND XOR for S; the remaining two NANDs build the carry AND.

## Authoring notes

- Encourage learners to write the NAND equivalent of each sub-block before wiring.
- Fan-out is free; share inverters and intermediate terms.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [035 · DEMUX from NAND](035-demux-nand.md) · [037 · AND×3 from NAND](037-and3-nand.md) →
