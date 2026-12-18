# 033 · MUX from NAND

> **NAND Workshop** · *Universal* · **Par 8** · **NAND ×8**

| | |
|---|---|
| **Level** | 33 of 113 |
| **ID** | `mux-nand` |
| **Chapter** | NAND Workshop |
| **Tag** | Universal |
| **Inputs** | `A`, `B`, `S` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 8 gates |
| **Budget** | NAND ×8 |
| **Stars** | ★★★ ≤ 8 · ★★ ≤ 10 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Build a 2:1 multiplexer: Y equals A when S is 0 and B when S is 1, using only NAND gates (budget 8). Think of the usual NOT–AND–OR mux, then replace each gate with NAND equivalents — a tied NAND is NOT, and NAND+NAND can make AND or OR via De Morgan. First invent ¬S with a tied NAND on S.

## Truth table

Exhaustive: all 8 input combinations.

| A | B | S | Selected | Y |
|---|---|---|---|---|
| 0 | 0 | 0 | A | 0 |
| 0 | 0 | 1 | B | 0 |
| 0 | 1 | 0 | A | 0 |
| 0 | 1 | 1 | B | 1 |
| 1 | 0 | 0 | A | 1 |
| 1 | 0 | 1 | B | 0 |
| 1 | 1 | 0 | A | 1 |
| 1 | 1 | 1 | B | 1 |

## What it teaches

Universal-gate workshop: rebuild adders, muxes, demuxes, and XNOR using only NAND. The pattern toolbox from the core chapter is the whole game.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (B ∧ S) ∨ (A ∧ ¬S)`

### 2. Plan the gate count

Par is **8 gates**; the reference build uses **NAND ×8**. The budget is **NAND ×8**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NAND(S, S) = ¬S`
- `g4 = NAND(S, B) = ¬(S ∧ B)`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Pattern toolbox (NAND)

- `NOT(x) = x ⊼ x`
- `AND(x,y) = (x ⊼ y) ⊼ (x ⊼ y)` (NAND + tied-NOT)
- `OR(x,y) = (x ⊼ x) ⊼ (y ⊼ y)` (invert inputs, then NAND)
- `XOR(x,y)` = the four-NAND build from the core chapter

## Reference solution (par)

**Gate budget:** NAND ×8. **Reference count:** 8 gates (NAND ×8).

**Boolean result:**

- `Y = (B ∧ S) ∨ (A ∧ ¬S)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `S`, `S` | `¬S` |
| `g2` | NAND | `¬S`, `A` | `¬(¬S ∧ A)` |
| `g3` | NAND | `¬(¬S ∧ A)`, `¬(¬S ∧ A)` | `¬S ∧ A` |
| `g4` | NAND | `S`, `B` | `¬(S ∧ B)` |
| `g5` | NAND | `¬(S ∧ B)`, `¬(S ∧ B)` | `S ∧ B` |
| `g6` | NAND | `¬S ∧ A`, `¬S ∧ A` | `¬(¬S ∧ A)` |
| `g7` | NAND | `S ∧ B`, `S ∧ B` | `¬(S ∧ B)` |
| `g8` | NAND | `¬(¬S ∧ A)`, `¬(S ∧ B)` | `¬(¬(¬S ∧ A) ∧ ¬(S ∧ B))` |

**Output wiring:**

- `Y` ← `g8` = `¬(¬(¬S ∧ A) ∧ ¬(S ∧ B))`

### Why this is par

The reference uses 8 gates (NAND ×8), matching par 8. Any solution with at most 8 gates earns ★★★; 10 gates still earn ★★.

## Common mistakes

- Forgetting that AND costs two NANDs (NAND + tied-NOT).
- Not cancelling back-to-back inverters, which inflates the gate count.
- Using a NOT gate that is not in the budget.

## In-game hint draft

> Build a 2:1 multiplexer: Y equals A when S is 0 and B when S is 1, using only NAND gates (budget 8). Think of the usual NOT–AND–OR mux, then replace each gate with NAND equivalents — a tied NAND is NOT, and NAND+NAND can make AND or OR via De Morgan. First invent ¬S with a tied NAND on S.

## Authoring notes

- Encourage learners to write the NAND equivalent of each sub-block before wiring.
- Fan-out is free; share inverters and intermediate terms.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [032 · XNOR from NAND](032-xnor-nand.md) · [034 · DEMUX from NAND](034-demux-nand.md) →
