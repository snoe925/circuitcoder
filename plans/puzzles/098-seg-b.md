# 098 · 7-seg B

> **Seven Segments** · *Display* · **Par 7** · **NOT ×3 · AND ×2 · OR ×2**

| | |
|---|---|
| **Level** | 98 of 113 |
| **ID** | `seg-b` |
| **Chapter** | Seven Segments |
| **Tag** | Display |
| **Inputs** | `w`, `x`, `y`, `z` |
| **Outputs** | `B` |
| **Tests** | 10 (sampled/custom) |
| **Par** | 7 gates |
| **Budget** | NOT ×3 · AND ×2 · OR ×2 |
| **Stars** | ★★★ ≤ 7 · ★★ ≤ 9 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Drive segment b — the upper-right bar. Inputs wxyz encode BCD 0–9; 10–15 are don't-cares. Use Hint: Karnaugh map for the SOP cover, then share ¬x, ¬y, and ¬z before wiring the AND/OR tree.

## Truth table

Sampled/custom: 10 test vectors (not a full 16-row table).

| w | x | y | z | Digit | B |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 0 | 1 | 0 | 2 | 1 |
| 0 | 0 | 1 | 1 | 3 | 1 |
| 0 | 1 | 0 | 0 | 4 | 1 |
| 0 | 1 | 0 | 1 | 5 | 0 |
| 0 | 1 | 1 | 0 | 6 | 0 |
| 0 | 1 | 1 | 1 | 7 | 1 |
| 1 | 0 | 0 | 0 | 8 | 1 |
| 1 | 0 | 0 | 1 | 9 | 1 |

## What it teaches

BCD-to-seven-segment decoding. Each segment is a Boolean function of the four BCD bits; the K-map cover shows the minimized sum-of-products, and inverters can be shared across segments.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `B = ¬x ∨ (¬y ∧ ¬z) ∨ (y ∧ z)`

### 2. Plan the gate count

Par is **7 gates**; the reference build uses **NOT ×3 · AND ×2 · OR ×2**. The budget is **NOT ×3 · AND ×2 · OR ×2**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(x) = ¬x`
- `g2 = NOT(y) = ¬y`
- `g3 = NOT(z) = ¬z`
- `g5 = AND(y, z) = y ∧ z`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×3 · AND ×2 · OR ×2. **Reference count:** 7 gates (NOT ×3 · AND ×2 · OR ×2).

**Boolean result:**

- `B = ¬x ∨ (¬y ∧ ¬z) ∨ (y ∧ z)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `x` | `¬x` |
| `g2` | NOT | `y` | `¬y` |
| `g3` | NOT | `z` | `¬z` |
| `g4` | AND | `¬y`, `¬z` | `¬y ∧ ¬z` |
| `g5` | AND | `y`, `z` | `y ∧ z` |
| `g6` | OR | `¬x`, `¬y ∧ ¬z` | `¬x ∨ ¬y ∧ ¬z` |
| `g7` | OR | `¬x ∨ ¬y ∧ ¬z`, `y ∧ z` | `¬x ∨ ¬y ∧ ¬z ∨ y ∧ z` |

**Output wiring:**

- `B` ← `g7` = `¬x ∨ ¬y ∧ ¬z ∨ y ∧ z`

### Why this is par

The reference uses 7 gates (NOT ×3 · AND ×2 · OR ×2), matching par 7. Any solution with at most 7 gates earns ★★★; 9 gates still earn ★★.

## Common mistakes

- Treating inputs 10–15 as defined rows; the game tests only digits 0–9.
- Building each segment independently without sharing inverters.
- Mixing up the segment letters and the display layout.

## In-game hint draft

> Drive segment b — the upper-right bar. Inputs wxyz encode BCD 0–9; 10–15 are don't-cares. Use Hint: Karnaugh map for the SOP cover, then share ¬x, ¬y, and ¬z before wiring the AND/OR tree.

## Authoring notes

- The level provides a K-map cover; use it as the starting point.
- Share ¬x, ¬y, ¬z across terms wherever possible.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [097 · 7-seg A](097-seg-a.md) · [099 · 7-seg C](099-seg-c.md) →
