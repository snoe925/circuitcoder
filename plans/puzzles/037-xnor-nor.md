# 037 · XNOR from NOR

> **NOR Workshop** · *Universal II* · **Par 7** · **NOR ×7**

| | |
|---|---|
| **Level** | 37 of 113 |
| **ID** | `xnor-nor` |
| **Chapter** | NOR Workshop |
| **Tag** | Universal II |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 7 gates |
| **Budget** | NOR ×7 |
| **Stars** | ★★★ ≤ 7 · ★★ ≤ 9 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Make Y an XNOR of A and B using only NOR gates (par 7). XNOR is “equal”: Y is 1 when A and B match. Reminder: a tied-input NOR is NOT, and NOR+NOR rebuilds OR and AND via the De Morgan dual. First move: build the six-NOR XOR of A and B, then invert that result with one more tied NOR.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## What it teaches

Universal-gate workshop with NOR. The same blocks cost more gates because NOR's AND equivalent needs two input inverters plus an output inverter.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y = (¬A ∧ ¬B) ∨ (A ∧ B)`

### 2. Plan the gate count

Par is **7 gates**; the reference build uses **NOR ×7**. The budget is **NOR ×7**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOR(A, A) = ¬A`
- `g2 = NOR(B, B) = ¬B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

### Pattern toolbox (NOR)

- `NOT(x) = x ⊽ x`
- `OR(x,y) = (x ⊽ y) ⊽ (x ⊽ y)` (NOR + tied-NOT)
- `AND(x,y) = (x ⊽ x) ⊽ (y ⊽ y)` (invert inputs, then NOR)
- `XOR(x,y)` = the six-NOR build from the core chapter (five-NOR bonus exists)

## Reference solution (par)

**Gate budget:** NOR ×7. **Reference count:** 7 gates (NOR ×7).

**Boolean result:**

- `Y = (¬A ∧ ¬B) ∨ (A ∧ B)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOR | `A`, `A` | `¬A` |
| `g2` | NOR | `B`, `B` | `¬B` |
| `g3` | NOR | `¬A`, `B` | `¬(¬A ∨ B)` |
| `g4` | NOR | `A`, `¬B` | `¬(A ∨ ¬B)` |
| `g5` | NOR | `¬(¬A ∨ B)`, `¬(A ∨ ¬B)` | `¬(¬(¬A ∨ B) ∨ ¬(A ∨ ¬B))` |
| `g6` | NOR | `¬(¬(¬A ∨ B) ∨ ¬(A ∨ ¬B))`, `¬(¬(¬A ∨ B) ∨ ¬(A ∨ ¬B))` | `¬(¬A ∨ B) ∨ ¬(A ∨ ¬B)` |
| `g7` | NOR | `¬(¬A ∨ B) ∨ ¬(A ∨ ¬B)`, `¬(¬A ∨ B) ∨ ¬(A ∨ ¬B)` | `¬(¬(¬A ∨ B) ∨ ¬(A ∨ ¬B))` |

**Output wiring:**

- `Y` ← `g7` = `¬(¬(¬A ∨ B) ∨ ¬(A ∨ ¬B))`

### Why this is par

The reference uses 7 gates (NOR ×7), matching par 7. Any solution with at most 7 gates earns ★★★; 9 gates still earn ★★.

## Common mistakes

- Using NAND counts as a shortcut; NOR needs its own conversions.
- Forgetting the output inversion in AND-from-NOR.
- Missing shared inverters across multiple terms.

## In-game hint draft

> Make Y an XNOR of A and B using only NOR gates (par 7). XNOR is “equal”: Y is 1 when A and B match. Reminder: a tied-input NOR is NOT, and NOR+NOR rebuilds OR and AND via the De Morgan dual. First move: build the six-NOR XOR of A and B, then invert that result with one more tied NOR.

## Authoring notes

- Compare the NAND and NOR costs side by side; it makes the duality concrete.
- The 5-NOR XOR bonus is worth showing after the par solution.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [036 · AND×3 from NAND](036-and3-nand.md) · [038 · MUX from NOR](038-mux-nor.md) →
