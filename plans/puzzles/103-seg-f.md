# 103 · 7-seg F

> **Seven Segments** · *Display* · **Par 8** · **NOT ×2 · AND ×3 · OR ×3**

| | |
|---|---|
| **Level** | 103 of 114 |
| **ID** | `seg-f` |
| **Chapter** | Seven Segments |
| **Tag** | Display |
| **Inputs** | `w`, `x`, `y`, `z` |
| **Outputs** | `F` |
| **Tests** | 10 (sampled/custom) |
| **Par** | 8 gates |
| **Budget** | NOT ×2 · AND ×3 · OR ×3 |
| **Stars** | ★★★ ≤ 8 · ★★ ≤ 10 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Drive segment f — the upper-left bar. Inputs wxyz are BCD 0–9 with don't-cares 10–15. Use Hint: Karnaugh map for the SOP cover, then share ¬y and ¬z before building the three AND terms and OR tree.

## Truth table

Sampled/custom: 10 test vectors (not a full 16-row table).

| w | x | y | z | Digit | F |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 2 | 0 |
| 0 | 0 | 1 | 1 | 3 | 0 |
| 0 | 1 | 0 | 0 | 4 | 1 |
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

- `F = (¬y ∧ ¬z) ∨ (x ∧ ¬y) ∨ (x ∧ ¬z) ∨ w`

### 2. Plan the gate count

Par is **8 gates**; the reference build uses **NOT ×2 · AND ×3 · OR ×3**. The budget is **NOT ×2 · AND ×3 · OR ×3**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(y) = ¬y`
- `g2 = NOT(z) = ¬z`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×2 · AND ×3 · OR ×3. **Reference count:** 8 gates (NOT ×2 · AND ×3 · OR ×3).

**Boolean result:**

- `F = (¬y ∧ ¬z) ∨ (x ∧ ¬y) ∨ (x ∧ ¬z) ∨ w`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `y` | `¬y` |
| `g2` | NOT | `z` | `¬z` |
| `g3` | AND | `¬y`, `¬z` | `¬y ∧ ¬z` |
| `g4` | AND | `x`, `¬y` | `x ∧ ¬y` |
| `g5` | AND | `x`, `¬z` | `x ∧ ¬z` |
| `g6` | OR | `¬y ∧ ¬z`, `x ∧ ¬y` | `¬y ∧ ¬z ∨ x ∧ ¬y` |
| `g7` | OR | `¬y ∧ ¬z ∨ x ∧ ¬y`, `x ∧ ¬z` | `¬y ∧ ¬z ∨ x ∧ ¬y ∨ x ∧ ¬z` |
| `g8` | OR | `¬y ∧ ¬z ∨ x ∧ ¬y ∨ x ∧ ¬z`, `w` | `¬y ∧ ¬z ∨ x ∧ ¬y ∨ x ∧ ¬z ∨ w` |

**Output wiring:**

- `F` ← `g8` = `¬y ∧ ¬z ∨ x ∧ ¬y ∨ x ∧ ¬z ∨ w`

### Why this is par

The reference uses 8 gates (NOT ×2 · AND ×3 · OR ×3), matching par 8. Any solution with at most 8 gates earns ★★★; 10 gates still earn ★★.

## Common mistakes

- Treating inputs 10–15 as defined rows; the game tests only digits 0–9.
- Building each segment independently without sharing inverters.
- Mixing up the segment letters and the display layout.

## In-game hint draft

> Drive segment f — the upper-left bar. Inputs wxyz are BCD 0–9 with don't-cares 10–15. Use Hint: Karnaugh map for the SOP cover, then share ¬y and ¬z before building the three AND terms and OR tree.

## Authoring notes

- The level provides a K-map cover; use it as the starting point.
- Share ¬x, ¬y, ¬z across terms wherever possible.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [102 · 7-seg E](102-seg-e.md) · [104 · 7-seg G](104-seg-g.md) →
