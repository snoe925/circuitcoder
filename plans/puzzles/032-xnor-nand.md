# 032 · XNOR from NAND

> **NAND Workshop** · *Universal* · **Par 5** · **NAND ×5**

| | |
|---|---|
| **Level** | 32 of 113 |
| **ID** | `xnor-nand` |
| **Chapter** | NAND Workshop |
| **Tag** | Universal |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 5 gates |
| **Budget** | NAND ×5 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Make Y an XNOR of A and B — high when the inputs match — using only NAND gates (budget 5). A tied-input NAND is a NOT, so you can invert anything you build. Start by assembling the classic 4-NAND XOR of A and B; the fifth NAND inverts that XOR into XNOR.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

Universal-gate workshop: rebuild adders, muxes, demuxes, and XNOR using only NAND. The pattern toolbox from the core chapter is the whole game.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (¬A ∧ ¬B) ∨ (A ∧ B)`

### 2. Plan the gate count

Par is **5 gates**; the reference build uses **NAND ×5**. The budget is **NAND ×5**.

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

**Gate budget:** NAND ×5. **Reference count:** 5 gates (NAND ×5).

**Boolean result:**

- `Y = (¬A ∧ ¬B) ∨ (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `A`, `B` | `¬(A ∧ B)` |
| `g2` | NAND | `A`, `¬(A ∧ B)` | `¬(A ∧ ¬(A ∧ B))` |
| `g3` | NAND | `B`, `¬(A ∧ B)` | `¬(B ∧ ¬(A ∧ B))` |
| `g4` | NAND | `¬(A ∧ ¬(A ∧ B))`, `¬(B ∧ ¬(A ∧ B))` | `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))` |
| `g5` | NAND | `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))`, `¬(¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B)))` | `¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B))` |

**Output wiring:**

- `Y` ← `g5` = `¬(A ∧ ¬(A ∧ B)) ∧ ¬(B ∧ ¬(A ∧ B))`

### Why this is par

The reference uses 5 gates (NAND ×5), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

## Common mistakes

- Forgetting that AND costs two NANDs (NAND + tied-NOT).
- Not cancelling back-to-back inverters, which inflates the gate count.
- Using a NOT gate that is not in the budget.

## In-game hint draft

> Make Y an XNOR of A and B — high when the inputs match — using only NAND gates (budget 5). A tied-input NAND is a NOT, so you can invert anything you build. Start by assembling the classic 4-NAND XOR of A and B; the fifth NAND inverts that XOR into XNOR.

## Authoring notes

- Encourage learners to write the NAND equivalent of each sub-block before wiring.
- Fan-out is free; share inverters and intermediate terms.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [031 · NIMPLY](031-nimply.md) · [033 · MUX from NAND](033-mux-nand.md) →
