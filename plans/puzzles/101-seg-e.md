# 101 · 7-seg E

> **Seven Segments** · *Display* · **Par 5** · **NOT ×2 · AND ×2 · OR ×1**

| | |
|---|---|
| **Level** | 101 of 113 |
| **ID** | `seg-e` |
| **Chapter** | Seven Segments |
| **Tag** | Display |
| **Inputs** | `w`, `x`, `y`, `z` |
| **Outputs** | `E` |
| **Tests** | 10 (sampled/custom) |
| **Par** | 5 gates |
| **Budget** | NOT ×2 · AND ×2 · OR ×1 |
| **Stars** | ★★★ ≤ 5 · ★★ ≤ 7 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Drive segment e — the lower-left bar (on for 0, 2, 6, 8). wxyz are BCD 0–9; codes 10–15 are don't-cares. Hint: Karnaugh map yields two products that both need ¬z — share ¬x and ¬z first.

## Truth table

Sampled/custom: 10 test vectors (not a full 16-row table).

| w | x | y | z | Digit | E |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 2 | 1 |
| 0 | 0 | 1 | 1 | 3 | 0 |
| 0 | 1 | 0 | 0 | 4 | 0 |
| 0 | 1 | 0 | 1 | 5 | 0 |
| 0 | 1 | 1 | 0 | 6 | 1 |
| 0 | 1 | 1 | 1 | 7 | 0 |
| 1 | 0 | 0 | 0 | 8 | 1 |
| 1 | 0 | 0 | 1 | 9 | 0 |

## What it teaches

BCD-to-seven-segment decoding. Each segment is a Boolean function of the four BCD bits; the K-map cover shows the minimized sum-of-products, and inverters can be shared across segments.

## Hint ladder

### 1. Read the target

The target Boolean function is:

- `E = (¬x ∧ ¬z) ∨ (y ∧ ¬z)`

### 2. Plan the gate count

Par is **5 gates**; the reference build uses **NOT ×2 · AND ×2 · OR ×1**. The budget is **NOT ×2 · AND ×2 · OR ×1**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = NOT(x) = ¬x`
- `g2 = NOT(z) = ¬z`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** NOT ×2 · AND ×2 · OR ×1. **Reference count:** 5 gates (NOT ×2 · AND ×2 · OR ×1).

**Boolean result:**

- `E = (¬x ∧ ¬z) ∨ (y ∧ ¬z)`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | NOT | `x` | `¬x` |
| `g2` | NOT | `z` | `¬z` |
| `g3` | AND | `¬x`, `¬z` | `¬x ∧ ¬z` |
| `g4` | AND | `y`, `¬z` | `y ∧ ¬z` |
| `g5` | OR | `¬x ∧ ¬z`, `y ∧ ¬z` | `¬x ∧ ¬z ∨ y ∧ ¬z` |

**Output wiring:**

- `E` ← `g5` = `¬x ∧ ¬z ∨ y ∧ ¬z`

### Why this is par

The reference uses 5 gates (NOT ×2 · AND ×2 · OR ×1), matching par 5. Any solution with at most 5 gates earns ★★★; 7 gates still earn ★★.

## Common mistakes

- Treating inputs 10–15 as defined rows; the game tests only digits 0–9.
- Building each segment independently without sharing inverters.
- Mixing up the segment letters and the display layout.

## In-game hint draft

> Drive segment e — the lower-left bar (on for 0, 2, 6, 8). wxyz are BCD 0–9; codes 10–15 are don't-cares. Hint: Karnaugh map yields two products that both need ¬z — share ¬x and ¬z first.

## Authoring notes

- The level provides a K-map cover; use it as the starting point.
- Share ¬x, ¬y, ¬z across terms wherever possible.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [100 · 7-seg D](100-seg-d.md) · [102 · 7-seg F](102-seg-f.md) →
