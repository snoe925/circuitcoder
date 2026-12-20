# 100 · 7-seg C

> **Seven Segments** · *Display* · **Par 3** · **NOT ×1 · OR ×2**

| | |
|---|---|
| **Level** | 100 of 114 |
| **ID** | `seg-c` |
| **Chapter** | Seven Segments |
| **Tag** | Display |
| **Inputs** | `w`, `x`, `y`, `z` |
| **Outputs** | `C` |
| **Tests** | 10 (sampled/custom) |
| **Par** | 3 gates |
| **Budget** | NOT ×1 · OR ×2 |
| **Stars** | ★★★ ≤ 3 · ★★ ≤ 5 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Drive segment c — the lower-right bar (off only for digit 2). wxyz are BCD 0–9 with don't-cares 10–15. Hint: Karnaugh map gives a tiny SOP — invert y once, then OR with z and x.

## Truth table

Sampled/custom: 10 test vectors (not a full 16-row table).

| w | x | y | z | Digit | C |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 0 | 1 | 0 | 2 | 0 |
| 0 | 0 | 1 | 1 | 3 | 1 |
| 0 | 1 | 0 | 0 | 4 | 1 |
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

- `C = ¬y ∨ z ∨ x`

### 2. Plan the gate count

Par is **3 gates**; the reference build uses **NOT ×1 · OR ×2**. The budget is **NOT ×1 · OR ×2**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(y) = ¬y`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×1 · OR ×2. **Reference count:** 3 gates (NOT ×1 · OR ×2).

**Boolean result:**

- `C = ¬y ∨ z ∨ x`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `y` | `¬y` |
| `g2` | OR | `¬y`, `z` | `¬y ∨ z` |
| `g3` | OR | `¬y ∨ z`, `x` | `¬y ∨ z ∨ x` |

**Output wiring:**

- `C` ← `g3` = `¬y ∨ z ∨ x`

### Why this is par

The reference uses 3 gates (NOT ×1 · OR ×2), matching par 3. Any solution with at most 3 gates earns ★★★; 5 gates still earn ★★.

## Common mistakes

- Treating inputs 10–15 as defined rows; the game tests only digits 0–9.
- Building each segment independently without sharing inverters.
- Mixing up the segment letters and the display layout.

## In-game hint draft

> Drive segment c — the lower-right bar (off only for digit 2). wxyz are BCD 0–9 with don't-cares 10–15. Hint: Karnaugh map gives a tiny SOP — invert y once, then OR with z and x.

## Authoring notes

- The level provides a K-map cover; use it as the starting point.
- Share ¬x, ¬y, ¬z across terms wherever possible.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [099 · 7-seg B](099-seg-b.md) · [101 · 7-seg D](101-seg-d.md) →
