# 038 · MUX from NOR

> **NOR Workshop** · *Universal II* · **Par 9** · **NOR ×9**

| | |
|---|---|
| **Level** | 38 of 113 |
| **ID** | `mux-nor` |
| **Chapter** | NOR Workshop |
| **Tag** | Universal II |
| **Inputs** | `A`, `B`, `S` |
| **Outputs** | `Y` |
| **Tests** | 8 (exhaustive) |
| **Par** | 9 gates |
| **Budget** | NOR ×9 |
| **Stars** | ★★★ ≤ 9 · ★★ ≤ 11 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Build a 2:1 mux: Y selects A when S=0 and B when S=1, using only NOR (par 9). Think of the classic form (A ∧ ¬S) ∨ (B ∧ S), then replace every NOT/AND/OR with NOR duals. Tied-input NOR is NOT; AND needs inverted inputs then a NOR; OR is NOR plus a tied NOT. First move: invert S with a tied NOR so you have both S and ¬S for the two select arms.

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

Universal-gate workshop with NOR. The same blocks cost more gates because NOR's AND equivalent needs two input inverters plus an output inverter.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (B ∧ S) ∨ (A ∧ ¬S)`

### 2. Plan the gate count

Par is **9 gates**; the reference build uses **NOR ×9**. The budget is **NOR ×9**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOR(S, S) = ¬S`
- `g3 = NOR(A, A) = ¬A`
- `g5 = NOR(S, S) = ¬S`
- `g6 = NOR(B, B) = ¬B`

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

- `Y = (B ∧ S) ∨ (A ∧ ¬S)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOR | `S`, `S` | `¬S` |
| `g2` | NOR | `¬S`, `¬S` | `S` |
| `g3` | NOR | `A`, `A` | `¬A` |
| `g4` | NOR | `S`, `¬A` | `¬(S ∨ ¬A)` |
| `g5` | NOR | `S`, `S` | `¬S` |
| `g6` | NOR | `B`, `B` | `¬B` |
| `g7` | NOR | `¬S`, `¬B` | `¬(¬S ∨ ¬B)` |
| `g8` | NOR | `¬(S ∨ ¬A)`, `¬(¬S ∨ ¬B)` | `¬(¬(S ∨ ¬A) ∨ ¬(¬S ∨ ¬B))` |
| `g9` | NOR | `¬(¬(S ∨ ¬A) ∨ ¬(¬S ∨ ¬B))`, `¬(¬(S ∨ ¬A) ∨ ¬(¬S ∨ ¬B))` | `¬(S ∨ ¬A) ∨ ¬(¬S ∨ ¬B)` |

**Output wiring:**

- `Y` ← `g9` = `¬(S ∨ ¬A) ∨ ¬(¬S ∨ ¬B)`

### Why this is par

The reference uses 9 gates (NOR ×9), matching par 9. Any solution with at most 9 gates earns ★★★; 11 gates still earn ★★.

## Common mistakes

- Using NAND counts as a shortcut; NOR needs its own conversions.
- Forgetting the output inversion in AND-from-NOR.
- Missing shared inverters across multiple terms.

## In-game hint draft

> Build a 2:1 mux: Y selects A when S=0 and B when S=1, using only NOR (par 9). Think of the classic form (A ∧ ¬S) ∨ (B ∧ S), then replace every NOT/AND/OR with NOR duals. Tied-input NOR is NOT; AND needs inverted inputs then a NOR; OR is NOR plus a tied NOT. First move: invert S with a tied NOR so you have both S and ¬S for the two select arms.

## Authoring notes

- Compare the NAND and NOR costs side by side; it makes the duality concrete.
- The 5-NOR XOR bonus is worth showing after the par solution.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [037 · XNOR from NOR](037-xnor-nor.md) · [039 · DEMUX from NOR](039-demux-nor.md) →
