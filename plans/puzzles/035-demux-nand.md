# 035 · DEMUX from NAND

> **NAND Workshop** · *Universal* · **Par 5** · **NAND ×5**

| | |
|---|---|
| **Level** | 35 of 114 |
| **ID** | `demux-nand` |
| **Chapter** | NAND Workshop |
| **Tag** | Universal |
| **Inputs** | `D`, `S` |
| **Outputs** | `Y0`, `Y1` |
| **Tests** | 4 (exhaustive) |
| **Par** | 5 gates |
| **Budget** | NAND ×5 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Build a 1:2 demultiplexer: steer data D to Y0 or Y1 according to select S, using only NAND gates (budget 5). Y0 should carry D when S=0; Y1 when S=1. A tied-input NAND is NOT, and NAND+NAND makes AND via De Morgan. Start by making ¬S with a tied NAND.

## Truth table

Exhaustive: all 4 input combinations.

| D | S | Selected | Y0 | Y1 |
|---|---|---|---|---|
| 0 | 0 | Y0 | 0 | 0 |
| 0 | 1 | Y1 | 0 | 0 |
| 1 | 0 | Y0 | 1 | 0 |
| 1 | 1 | Y1 | 0 | 1 |

## What it teaches

Universal-gate workshop: rebuild adders, muxes, demuxes, and XNOR using only NAND. The pattern toolbox from the core chapter is the whole game.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y0 = (D ∧ ¬S)`
- `Y1 = (D ∧ S)`

### 2. Plan the gate count

Par is **5 gates**; the reference build uses **NAND ×5**. The budget is **NAND ×5**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NAND(S, S) = ¬S`
- `g4 = NAND(S, D) = ¬(S ∧ D)`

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

- `Y0 = (D ∧ ¬S)`
- `Y1 = (D ∧ S)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NAND | `S`, `S` | `¬S` |
| `g2` | NAND | `¬S`, `D` | `¬(¬S ∧ D)` |
| `g3` | NAND | `¬(¬S ∧ D)`, `¬(¬S ∧ D)` | `¬S ∧ D` |
| `g4` | NAND | `S`, `D` | `¬(S ∧ D)` |
| `g5` | NAND | `¬(S ∧ D)`, `¬(S ∧ D)` | `S ∧ D` |

**Output wiring:**

- `Y0` ← `g3` = `¬S ∧ D`
- `Y1` ← `g5` = `S ∧ D`

### Why this is par

The reference uses 5 gates (NAND ×5), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

## Common mistakes

- Forgetting that AND costs two NANDs (NAND + tied-NOT).
- Not cancelling back-to-back inverters, which inflates the gate count.
- Using a NOT gate that is not in the budget.

## In-game hint draft

> Build a 1:2 demultiplexer: steer data D to Y0 or Y1 according to select S, using only NAND gates (budget 5). Y0 should carry D when S=0; Y1 when S=1. A tied-input NAND is NOT, and NAND+NAND makes AND via De Morgan. Start by making ¬S with a tied NAND.

## Authoring notes

- Encourage learners to write the NAND equivalent of each sub-block before wiring.
- Fan-out is free; share inverters and intermediate terms.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [034 · MUX from NAND](034-mux-nand.md) · [036 · Half Adder from NAND](036-ha-nand.md) →
