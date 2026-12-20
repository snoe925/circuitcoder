# 070 · 2×2 Crossbar

> **Routing** · *Route* · **Par 7** · **AND ×4 · OR ×2 · NOT ×1**

| | |
|---|---|
| **Level** | 70 of 114 |
| **ID** | `crossbar` |
| **Chapter** | Routing |
| **Tag** | Route |
| **Inputs** | `A`, `B`, `S` |
| **Outputs** | `Y0`, `Y1` |
| **Tests** | 8 (exhaustive) |
| **Par** | 7 gates |
| **Budget** | AND ×4 · OR ×2 · NOT ×1 |
| **Stars** | ★★★ ≤ 7 · ★★ ≤ 9 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

A 2×2 crossbar routes A and B to Y0 and Y1 under select S. When S=0 (straight): Y0=A and Y1=B. When S=1 (crossed): Y0=B and Y1=A. First move: invert S once and share ¬S across both 2:1 muxes.

## Truth table

Exhaustive: all 8 input combinations.

| A | B | S | Mode | Y0 | Y1 |
|---|---|---|---|---|---|
| 0 | 0 | 0 | straight | 0 | 0 |
| 0 | 0 | 1 | cross | 0 | 0 |
| 0 | 1 | 0 | straight | 0 | 1 |
| 0 | 1 | 1 | cross | 1 | 0 |
| 1 | 0 | 0 | straight | 1 | 0 |
| 1 | 0 | 1 | cross | 0 | 1 |
| 1 | 1 | 0 | straight | 1 | 1 |
| 1 | 1 | 1 | cross | 1 | 1 |

## What it teaches

Routing challenges: use select lines to steer data (MUX/DEMUX), decode binary codes into one-hot outputs, and exploit one-hot inputs to simplify encoders.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y0 = (B ∧ S) ∨ (A ∧ ¬S)`
- `Y1 = (B ∧ ¬S) ∨ (A ∧ S)`

### 2. Plan the gate count

Par is **7 gates**; the reference build uses **NOT ×1 · AND ×4 · OR ×2**. The budget is **AND ×4 · OR ×2 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(S) = ¬S`
- `g3 = AND(S, B) = S ∧ B`
- `g6 = AND(S, A) = S ∧ A`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** AND ×4 · OR ×2 · NOT ×1. **Reference count:** 7 gates (NOT ×1 · AND ×4 · OR ×2).

**Boolean result:**

- `Y0 = (B ∧ S) ∨ (A ∧ ¬S)`
- `Y1 = (B ∧ ¬S) ∨ (A ∧ S)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `S` | `¬S` |
| `g2` | AND | `¬S`, `A` | `¬S ∧ A` |
| `g3` | AND | `S`, `B` | `S ∧ B` |
| `g4` | OR | `¬S ∧ A`, `S ∧ B` | `¬S ∧ A ∨ S ∧ B` |
| `g5` | AND | `¬S`, `B` | `¬S ∧ B` |
| `g6` | AND | `S`, `A` | `S ∧ A` |
| `g7` | OR | `¬S ∧ B`, `S ∧ A` | `¬S ∧ B ∨ S ∧ A` |

**Output wiring:**

- `Y0` ← `g4` = `¬S ∧ A ∨ S ∧ B`
- `Y1` ← `g7` = `¬S ∧ B ∨ S ∧ A`

### Why this is par

The reference uses 7 gates (NOT ×1 · AND ×4 · OR ×2), matching par 7. Any solution with at most 7 gates earns ★★★; 9 gates still earn ★★.

## Common mistakes

- Swapping the select polarity (0 selects the second input instead of the first).
- Assuming a priority encoder is the same as a plain encoder.
- Forgetting the enable input on the enabled decoder.

## In-game hint draft

> A 2×2 crossbar routes A and B to Y0 and Y1 under select S. When S=0 (straight): Y0=A and Y1=B. When S=1 (crossed): Y0=B and Y1=A. First move: invert S once and share ¬S across both 2:1 muxes.

## Authoring notes

- Trace one select value at a time through the circuit.
- For one-hot encoders, plain ORs are enough; priority encoders need the higher-index terms to mask lower ones.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [069 · 4:1 MUX](069-mux41.md) · [071 · AND-OR-Invert](071-aoi.md) →
