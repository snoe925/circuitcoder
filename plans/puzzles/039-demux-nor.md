# 039 · DEMUX from NOR

> **NOR Workshop** · *Universal II* · **Par 7** · **NOR ×7**

| | |
|---|---|
| **Level** | 39 of 113 |
| **ID** | `demux-nor` |
| **Chapter** | NOR Workshop |
| **Tag** | Universal II |
| **Inputs** | `D`, `S` |
| **Outputs** | `Y0`, `Y1` |
| **Tests** | 4 (exhaustive) |
| **Par** | 7 gates |
| **Budget** | NOR ×7 |
| **Stars** | ★★★ ≤ 7 · ★★ ≤ 9 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Steer data D onto Y0 or Y1 with select S, using only NOR (par 7). Y0 gets D when S=0; Y1 gets D when S=1 — two steered ANDs, no OR. Tied-input NOR is your NOT; AND is De Morgan’s dual: invert both inputs, then NOR. First move: make ¬S with NOR(S,S), then build D∧¬S for Y0 and D∧S for Y1.

## Truth table

Exhaustive: all 4 input combinations.

| D | S | Selected | Y0 | Y1 |
|---|---|---|---|---|
| 0 | 0 | Y0 | 0 | 0 |
| 0 | 1 | Y1 | 0 | 0 |
| 1 | 0 | Y0 | 1 | 0 |
| 1 | 1 | Y1 | 0 | 1 |

## What it teaches

Universal-gate workshop with NOR. The same blocks cost more gates because NOR's AND equivalent needs two input inverters plus an output inverter.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y0 = (D ∧ ¬S)`
- `Y1 = (D ∧ S)`

### 2. Plan the gate count

Par is **7 gates**; the reference build uses **NOR ×7**. The budget is **NOR ×7**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOR(S, S) = ¬S`
- `g3 = NOR(D, D) = ¬D`
- `g5 = NOR(S, S) = ¬S`
- `g6 = NOR(D, D) = ¬D`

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

- `Y0 = (D ∧ ¬S)`
- `Y1 = (D ∧ S)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOR | `S`, `S` | `¬S` |
| `g2` | NOR | `¬S`, `¬S` | `S` |
| `g3` | NOR | `D`, `D` | `¬D` |
| `g4` | NOR | `S`, `¬D` | `¬(S ∨ ¬D)` |
| `g5` | NOR | `S`, `S` | `¬S` |
| `g6` | NOR | `D`, `D` | `¬D` |
| `g7` | NOR | `¬S`, `¬D` | `¬(¬S ∨ ¬D)` |

**Output wiring:**

- `Y0` ← `g4` = `¬(S ∨ ¬D)`
- `Y1` ← `g7` = `¬(¬S ∨ ¬D)`

### Why this is par

The reference uses 7 gates (NOR ×7), matching par 7. Any solution with at most 7 gates earns ★★★; 9 gates still earn ★★.

## Common mistakes

- Using NAND counts as a shortcut; NOR needs its own conversions.
- Forgetting the output inversion in AND-from-NOR.
- Missing shared inverters across multiple terms.

## In-game hint draft

> Steer data D onto Y0 or Y1 with select S, using only NOR (par 7). Y0 gets D when S=0; Y1 gets D when S=1 — two steered ANDs, no OR. Tied-input NOR is your NOT; AND is De Morgan’s dual: invert both inputs, then NOR. First move: make ¬S with NOR(S,S), then build D∧¬S for Y0 and D∧S for Y1.

## Authoring notes

- Compare the NAND and NOR costs side by side; it makes the duality concrete.
- The 5-NOR XOR bonus is worth showing after the par solution.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [038 · MUX from NOR](038-mux-nor.md) · [040 · Half Adder from NOR](040-ha-nor.md) →
