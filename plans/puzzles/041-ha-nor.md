# 041 · Half Adder from NOR

> **NOR Workshop** · *Universal II* · **Par 9** · **NOR ×9**

| | |
|---|---|
| **Level** | 41 of 114 |
| **ID** | `ha-nor` |
| **Chapter** | NOR Workshop |
| **Tag** | Universal II |
| **Inputs** | `A`, `B` |
| **Outputs** | `S`, `C` |
| **Tests** | 4 (exhaustive) |
| **Par** | 9 gates |
| **Budget** | NOR ×9 |
| **Stars** | ★★★ ≤ 9 · ★★ ≤ 11 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Half-add A and B with NOR only: sum S is XOR, carry C is AND (par 9). Reminder: tied-input NOR = NOT; OR is NOR then that NOT; AND inverts both inputs and NORs them. First move: grow the six-NOR XOR for S, then spend three more NORs on AND(A,B) for C — share the input inverters if you can.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Sum | S | C |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 2 | 0 | 1 |

## What it teaches

Universal-gate workshop with NOR. The same blocks cost more gates because NOR's AND equivalent needs two input inverters plus an output inverter.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

### 2. Plan the gate count

Par is **9 gates**; the reference build uses **NOR ×9**. The budget is **NOR ×9**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOR(A, A) = ¬A`
- `g2 = NOR(B, B) = ¬B`
- `g7 = NOR(A, A) = ¬A`
- `g8 = NOR(B, B) = ¬B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Pattern toolbox (NOR)

- `NOT(x) = x ⊽ x`
- `OR(x,y) = (x ⊽ y) ⊽ (x ⊽ y)` (NOR + tied-NOT)
- `AND(x,y) = (x ⊽ x) ⊽ (y ⊽ y)` (invert inputs, then NOR)
- `XOR(x,y)` = the six-NOR build from the core chapter (five-NOR bonus exists)

## Reference solution (par)

**Gate budget:** NOR ×9. **Reference count:** 9 gates (NOR ×9).

**Boolean result:**

- `S = (¬A ∧ B) ∨ (A ∧ ¬B)`
- `C = (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOR | `A`, `A` | `¬A` |
| `g2` | NOR | `B`, `B` | `¬B` |
| `g3` | NOR | `¬A`, `B` | `¬(¬A ∨ B)` |
| `g4` | NOR | `A`, `¬B` | `¬(A ∨ ¬B)` |
| `g5` | NOR | `¬(¬A ∨ B)`, `¬(A ∨ ¬B)` | `¬(¬(¬A ∨ B) ∨ ¬(A ∨ ¬B))` |
| `g6` | NOR | `¬(¬(¬A ∨ B) ∨ ¬(A ∨ ¬B))`, `¬(¬(¬A ∨ B) ∨ ¬(A ∨ ¬B))` | `¬(¬A ∨ B) ∨ ¬(A ∨ ¬B)` |
| `g7` | NOR | `A`, `A` | `¬A` |
| `g8` | NOR | `B`, `B` | `¬B` |
| `g9` | NOR | `¬A`, `¬B` | `¬(¬A ∨ ¬B)` |

**Output wiring:**

- `S` ← `g6` = `¬(¬A ∨ B) ∨ ¬(A ∨ ¬B)`
- `C` ← `g9` = `¬(¬A ∨ ¬B)`

### Why this is par

The reference uses 9 gates (NOR ×9), matching par 9. Any solution with at most 9 gates earns ★★★; 11 gates still earn ★★.

## Common mistakes

- Using NAND counts as a shortcut; NOR needs its own conversions.
- Forgetting the output inversion in AND-from-NOR.
- Missing shared inverters across multiple terms.

## In-game hint draft

> Half-add A and B with NOR only: sum S is XOR, carry C is AND (par 9). Reminder: tied-input NOR = NOT; OR is NOR then that NOT; AND inverts both inputs and NORs them. First move: grow the six-NOR XOR for S, then spend three more NORs on AND(A,B) for C — share the input inverters if you can.

## Authoring notes

- Compare the NAND and NOR costs side by side; it makes the duality concrete.
- The 5-NOR XOR bonus is worth showing after the par solution.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [040 · DEMUX from NOR](040-demux-nor.md) · [042 · OR the De Morgan Way](042-or-aoi.md) →
