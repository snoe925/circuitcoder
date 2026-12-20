# 098 · 7-seg A

> **Seven Segments** · *Display* · **Par 7** · **NOT ×2 · AND ×2 · OR ×3**

| | |
|---|---|
| **Level** | 98 of 114 |
| **ID** | `seg-a` |
| **Chapter** | Seven Segments |
| **Tag** | Display |
| **Inputs** | `w`, `x`, `y`, `z` |
| **Outputs** | `A` |
| **Tests** | 10 (sampled/custom) |
| **Par** | 7 gates |
| **Budget** | NOT ×2 · AND ×2 · OR ×3 |
| **Stars** | ★★★ ≤ 7 · ★★ ≤ 9 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Drive segment a — the top bar of the seven-segment digit. Inputs wxyz are BCD digits 0–9 (codes 10–15 are don't-cares). Open Hint: Karnaugh map under the truth table, read the minimized SOP, then place shared ¬x and ¬z first.

## Truth table

Sampled/custom: 10 test vectors (not a full 16-row table).

| w | x | y | z | Digit | A |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 2 | 1 |
| 0 | 0 | 1 | 1 | 3 | 1 |
| 0 | 1 | 0 | 0 | 4 | 0 |
| 0 | 1 | 0 | 1 | 5 | 1 |
| 0 | 1 | 1 | 0 | 6 | 1 |
| 0 | 1 | 1 | 1 | 7 | 1 |
| 1 | 0 | 0 | 0 | 8 | 1 |
| 1 | 0 | 0 | 1 | 9 | 1 |

## What it teaches

BCD-to-seven-segment decoding. Each segment is a Boolean function of the four BCD bits; the K-map cover shows the minimized sum-of-products, and inverters can be shared across segments.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `A = (¬x ∧ ¬z) ∨ y ∨ (x ∧ z) ∨ w`

### 2. Plan the gate count

Par is **7 gates**; the reference build uses **NOT ×2 · AND ×2 · OR ×3**. The budget is **NOT ×2 · AND ×2 · OR ×3**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(x) = ¬x`
- `g2 = NOT(z) = ¬z`
- `g4 = AND(x, z) = x ∧ z`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×2 · AND ×2 · OR ×3. **Reference count:** 7 gates (NOT ×2 · AND ×2 · OR ×3).

**Boolean result:**

- `A = (¬x ∧ ¬z) ∨ y ∨ (x ∧ z) ∨ w`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `x` | `¬x` |
| `g2` | NOT | `z` | `¬z` |
| `g3` | AND | `¬x`, `¬z` | `¬x ∧ ¬z` |
| `g4` | AND | `x`, `z` | `x ∧ z` |
| `g5` | OR | `¬x ∧ ¬z`, `y` | `¬x ∧ ¬z ∨ y` |
| `g6` | OR | `¬x ∧ ¬z ∨ y`, `x ∧ z` | `¬x ∧ ¬z ∨ y ∨ x ∧ z` |
| `g7` | OR | `¬x ∧ ¬z ∨ y ∨ x ∧ z`, `w` | `¬x ∧ ¬z ∨ y ∨ x ∧ z ∨ w` |

**Output wiring:**

- `A` ← `g7` = `¬x ∧ ¬z ∨ y ∨ x ∧ z ∨ w`

### Why this is par

The reference uses 7 gates (NOT ×2 · AND ×2 · OR ×3), matching par 7. Any solution with at most 7 gates earns ★★★; 9 gates still earn ★★.

## Common mistakes

- Treating inputs 10–15 as defined rows; the game tests only digits 0–9.
- Building each segment independently without sharing inverters.
- Mixing up the segment letters and the display layout.

## In-game hint draft

> Drive segment a — the top bar of the seven-segment digit. Inputs wxyz are BCD digits 0–9 (codes 10–15 are don't-cares). Open Hint: Karnaugh map under the truth table, read the minimized SOP, then place shared ¬x and ¬z first.

## Authoring notes

- The level provides a K-map cover; use it as the starting point.
- Share ¬x, ¬y, ¬z across terms wherever possible.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [097 · All-One Detector](097-allone4.md) · [099 · 7-seg B](099-seg-b.md) →
