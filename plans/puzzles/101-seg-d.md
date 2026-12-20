# 101 · 7-seg D

> **Seven Segments** · *Display* · **Par 12** · **NOT ×3 · AND ×5 · OR ×4**

| | |
|---|---|
| **Level** | 101 of 114 |
| **ID** | `seg-d` |
| **Chapter** | Seven Segments |
| **Tag** | Display |
| **Inputs** | `w`, `x`, `y`, `z` |
| **Outputs** | `D` |
| **Tests** | 10 (sampled/custom) |
| **Par** | 12 gates |
| **Budget** | NOT ×3 · AND ×5 · OR ×4 |
| **Stars** | ★★★ ≤ 12 · ★★ ≤ 14 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Drive segment d — the bottom bar, the densest cover in this chapter (five product terms). Inputs wxyz are BCD 0–9; 10–15 are don't-cares. Open Hint: Karnaugh map, then share ¬x, ¬y, and ¬z before building the AND/OR tree.

## Truth table

Sampled/custom: 10 test vectors (not a full 16-row table).

| w | x | y | z | Digit | D |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 2 | 1 |
| 0 | 0 | 1 | 1 | 3 | 1 |
| 0 | 1 | 0 | 0 | 4 | 0 |
| 0 | 1 | 0 | 1 | 5 | 1 |
| 0 | 1 | 1 | 0 | 6 | 1 |
| 0 | 1 | 1 | 1 | 7 | 0 |
| 1 | 0 | 0 | 0 | 8 | 1 |
| 1 | 0 | 0 | 1 | 9 | 1 |

## What it teaches

BCD-to-seven-segment decoding. Each segment is a Boolean function of the four BCD bits; the K-map cover shows the minimized sum-of-products, and inverters can be shared across segments.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `D = (¬x ∧ ¬z) ∨ (¬x ∧ y) ∨ (x ∧ ¬y ∧ z) ∨ (y ∧ ¬z) ∨ w`

### 2. Plan the gate count

Par is **12 gates**; the reference build uses **NOT ×3 · AND ×5 · OR ×4**. The budget is **NOT ×3 · AND ×5 · OR ×4**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(x) = ¬x`
- `g2 = NOT(z) = ¬z`
- `g3 = NOT(y) = ¬y`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×3 · AND ×5 · OR ×4. **Reference count:** 12 gates (NOT ×3 · AND ×5 · OR ×4).

**Boolean result:**

- `D = (¬x ∧ ¬z) ∨ (¬x ∧ y) ∨ (x ∧ ¬y ∧ z) ∨ (y ∧ ¬z) ∨ w`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `x` | `¬x` |
| `g2` | NOT | `z` | `¬z` |
| `g3` | NOT | `y` | `¬y` |
| `g4` | AND | `¬x`, `¬z` | `¬x ∧ ¬z` |
| `g5` | AND | `¬x`, `y` | `¬x ∧ y` |
| `g6` | AND | `x`, `¬y` | `x ∧ ¬y` |
| `g7` | AND | `x ∧ ¬y`, `z` | `x ∧ ¬y ∧ z` |
| `g8` | AND | `y`, `¬z` | `y ∧ ¬z` |
| `g9` | OR | `¬x ∧ ¬z`, `¬x ∧ y` | `¬x ∧ ¬z ∨ ¬x ∧ y` |
| `g10` | OR | `¬x ∧ ¬z ∨ ¬x ∧ y`, `x ∧ ¬y ∧ z` | `¬x ∧ ¬z ∨ ¬x ∧ y ∨ x ∧ ¬y ∧ z` |
| `g11` | OR | `¬x ∧ ¬z ∨ ¬x ∧ y ∨ x ∧ ¬y ∧ z`, `y ∧ ¬z` | `¬x ∧ ¬z ∨ ¬x ∧ y ∨ x ∧ ¬y ∧ z ∨ y ∧ ¬z` |
| `g12` | OR | `¬x ∧ ¬z ∨ ¬x ∧ y ∨ x ∧ ¬y ∧ z ∨ y ∧ ¬z`, `w` | `¬x ∧ ¬z ∨ ¬x ∧ y ∨ x ∧ ¬y ∧ z ∨ y ∧ ¬z ∨ w` |

**Output wiring:**

- `D` ← `g12` = `¬x ∧ ¬z ∨ ¬x ∧ y ∨ x ∧ ¬y ∧ z ∨ y ∧ ¬z ∨ w`

### Why this is par

The reference uses 12 gates (NOT ×3 · AND ×5 · OR ×4), matching par 12. Any solution with at most 12 gates earns ★★★; 14 gates still earn ★★.

## Common mistakes

- Treating inputs 10–15 as defined rows; the game tests only digits 0–9.
- Building each segment independently without sharing inverters.
- Mixing up the segment letters and the display layout.

## In-game hint draft

> Drive segment d — the bottom bar, the densest cover in this chapter (five product terms). Inputs wxyz are BCD 0–9; 10–15 are don't-cares. Open Hint: Karnaugh map, then share ¬x, ¬y, and ¬z before building the AND/OR tree.

## Authoring notes

- The level provides a K-map cover; use it as the starting point.
- Share ¬x, ¬y, ¬z across terms wherever possible.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [100 · 7-seg C](100-seg-c.md) · [102 · 7-seg E](102-seg-e.md) →
