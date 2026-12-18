# 066 · Priority Encoder

> **Routing** · *Code* · **Par 4** · **OR ×2 · AND ×1 · NOT ×1**

| | |
|---|---|
| **Level** | 66 of 113 |
| **ID** | `prienc` |
| **Chapter** | Routing |
| **Tag** | Code |
| **Inputs** | `I3`, `I2`, `I1`, `I0` |
| **Outputs** | `Y1`, `Y0` |
| **Tests** | 16 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | OR ×2 · AND ×1 · NOT ×1 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

A priority encoder still outputs a 2-bit code on Y1 Y0, but when several of I3..I0 are high the highest index wins (I3 > I2 > I1 > I0). First move: build Y1 the easy way — OR I3 with I2 — then tackle the gated term on Y0.

## Truth table

Exhaustive: all 16 input combinations.

| I3 | I2 | I1 | I0 | Highest | Y1 | Y0 |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | none | 0 | 0 |
| 0 | 0 | 0 | 1 | I0 | 0 | 0 |
| 0 | 0 | 1 | 0 | I1 | 0 | 1 |
| 0 | 0 | 1 | 1 | I1 | 0 | 1 |
| 0 | 1 | 0 | 0 | I2 | 1 | 0 |
| 0 | 1 | 0 | 1 | I2 | 1 | 0 |
| 0 | 1 | 1 | 0 | I2 | 1 | 0 |
| 0 | 1 | 1 | 1 | I2 | 1 | 0 |
| 1 | 0 | 0 | 0 | I3 | 1 | 1 |
| 1 | 0 | 0 | 1 | I3 | 1 | 1 |
| 1 | 0 | 1 | 0 | I3 | 1 | 1 |
| 1 | 0 | 1 | 1 | I3 | 1 | 1 |
| 1 | 1 | 0 | 0 | I3 | 1 | 1 |
| 1 | 1 | 0 | 1 | I3 | 1 | 1 |
| 1 | 1 | 1 | 0 | I3 | 1 | 1 |
| 1 | 1 | 1 | 1 | I3 | 1 | 1 |

## What it teaches

Routing challenges: use select lines to steer data (MUX/DEMUX), decode binary codes into one-hot outputs, and exploit one-hot inputs to simplify encoders.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `Y1 = I2 ∨ I3`
- `Y0 = (¬I2 ∧ I1) ∨ I3`

### 2. Plan the gate count

Par is **4 gates**; the reference build uses **OR ×2 · NOT ×1 · AND ×1**. The budget is **OR ×2 · AND ×1 · NOT ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = OR(I3, I2) = I3 ∨ I2`
- `g2 = NOT(I2) = ¬I2`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** OR ×2 · AND ×1 · NOT ×1. **Reference count:** 4 gates (OR ×2 · NOT ×1 · AND ×1).

**Boolean result:**

- `Y1 = I2 ∨ I3`
- `Y0 = (¬I2 ∧ I1) ∨ I3`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | OR | `I3`, `I2` | `I3 ∨ I2` |
| `g2` | NOT | `I2` | `¬I2` |
| `g3` | AND | `¬I2`, `I1` | `¬I2 ∧ I1` |
| `g4` | OR | `I3`, `¬I2 ∧ I1` | `I3 ∨ ¬I2 ∧ I1` |

**Output wiring:**

- `Y1` ← `g1` = `I3 ∨ I2`
- `Y0` ← `g4` = `I3 ∨ ¬I2 ∧ I1`

### Why this is par

The reference uses 4 gates (OR ×2 · NOT ×1 · AND ×1), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Swapping the select polarity (0 selects the second input instead of the first).
- Assuming a priority encoder is the same as a plain encoder.
- Forgetting the enable input on the enabled decoder.

## In-game hint draft

> A priority encoder still outputs a 2-bit code on Y1 Y0, but when several of I3..I0 are high the highest index wins (I3 > I2 > I1 > I0). First move: build Y1 the easy way — OR I3 with I2 — then tackle the gated term on Y0.

## Authoring notes

- Trace one select value at a time through the circuit.
- For one-hot encoders, plain ORs are enough; priority encoders need the higher-index terms to mask lower ones.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [065 · 4-to-2 Encoder](065-enc42.md) · [067 · 2-to-4 Decoder](067-dec24.md) →
