# 104 · 7-seg G

> **Seven Segments** · *Display* · **Par 9** · **NOT ×3 · AND ×3 · OR ×3**

| | |
|---|---|
| **Level** | 104 of 114 |
| **ID** | `seg-g` |
| **Chapter** | Seven Segments |
| **Tag** | Display |
| **Inputs** | `w`, `x`, `y`, `z` |
| **Outputs** | `G` |
| **Tests** | 10 (sampled/custom) |
| **Par** | 9 gates |
| **Budget** | NOT ×3 · AND ×3 · OR ×3 |
| **Stars** | ★★★ ≤ 9 · ★★ ≤ 11 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Drive segment g — the middle bar of the digit. wxyz are BCD 0–9; 10–15 are don't-cares. Open Hint: Karnaugh map for the SOP cover, then share ¬x, ¬y, and ¬z before wiring the three ANDs and OR tree.

## Truth table

Sampled/custom: 10 test vectors (not a full 16-row table).

| w | x | y | z | Digit | G |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 2 | 1 |
| 0 | 0 | 1 | 1 | 3 | 1 |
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

- `G = (¬x ∧ y) ∨ (x ∧ ¬y) ∨ w ∨ (y ∧ ¬z)`

### 2. Plan the gate count

Par is **9 gates**; the reference build uses **NOT ×3 · AND ×3 · OR ×3**. The budget is **NOT ×3 · AND ×3 · OR ×3**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(x) = ¬x`
- `g2 = NOT(y) = ¬y`
- `g3 = NOT(z) = ¬z`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×3 · AND ×3 · OR ×3. **Reference count:** 9 gates (NOT ×3 · AND ×3 · OR ×3).

**Boolean result:**

- `G = (¬x ∧ y) ∨ (x ∧ ¬y) ∨ w ∨ (y ∧ ¬z)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `x` | `¬x` |
| `g2` | NOT | `y` | `¬y` |
| `g3` | NOT | `z` | `¬z` |
| `g4` | AND | `¬x`, `y` | `¬x ∧ y` |
| `g5` | AND | `x`, `¬y` | `x ∧ ¬y` |
| `g6` | AND | `y`, `¬z` | `y ∧ ¬z` |
| `g7` | OR | `¬x ∧ y`, `x ∧ ¬y` | `¬x ∧ y ∨ x ∧ ¬y` |
| `g8` | OR | `¬x ∧ y ∨ x ∧ ¬y`, `w` | `¬x ∧ y ∨ x ∧ ¬y ∨ w` |
| `g9` | OR | `¬x ∧ y ∨ x ∧ ¬y ∨ w`, `y ∧ ¬z` | `¬x ∧ y ∨ x ∧ ¬y ∨ w ∨ y ∧ ¬z` |

**Output wiring:**

- `G` ← `g9` = `¬x ∧ y ∨ x ∧ ¬y ∨ w ∨ y ∧ ¬z`

### Why this is par

The reference uses 9 gates (NOT ×3 · AND ×3 · OR ×3), matching par 9. Any solution with at most 9 gates earns ★★★; 11 gates still earn ★★.

## Common mistakes

- Treating inputs 10–15 as defined rows; the game tests only digits 0–9.
- Building each segment independently without sharing inverters.
- Mixing up the segment letters and the display layout.

## In-game hint draft

> Drive segment g — the middle bar of the digit. wxyz are BCD 0–9; 10–15 are don't-cares. Open Hint: Karnaugh map for the SOP cover, then share ¬x, ¬y, and ¬z before wiring the three ANDs and OR tree.

## Authoring notes

- The level provides a K-map cover; use it as the starting point.
- Share ¬x, ¬y, ¬z across terms wherever possible.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [103 · 7-seg F](103-seg-f.md) · [105 · Broken Inverter](105-dbg-not.md) →
