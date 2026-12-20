# 094 · Bus Parity

> **Codes & Detectors** · *Code* · **Par 4** · **XOR ×4**

| | |
|---|---|
| **Level** | 94 of 114 |
| **ID** | `busparity` |
| **Chapter** | Codes & Detectors |
| **Tag** | Code |
| **Inputs** | `A`, `B`, `C`, `D`, `E` |
| **Outputs** | `P` |
| **Tests** | 32 (exhaustive) |
| **Par** | 4 gates |
| **Budget** | XOR ×4 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Odd parity over a 5-wire bus A…E: P is 1 when an odd number of those wires are 1. XOR is exactly that counter mod 2. Chain four XORs left-to-right.

## Truth table

Exhaustive: all 32 input combinations.

<details>
<summary>Show all 32 rows</summary>

| A | B | C | D | E | P |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 0 | 1 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 | 1 |

</details>

## What it teaches

Codes and detectors: Gray code, parity, exactly-one, all-zero, and all-one detection. These are pattern-matching circuits built from XOR, XNOR, AND, and OR.

## Hint ladder

### 1. Read the target

The briefing states the target: *Odd parity over a 5-wire bus A…E: P is 1 when an odd number of those wires are 1. XOR is exactly that counter mod 2. Chain four XORs left-to-right.*

### 2. Plan the gate count

Par is **4 gates**; the reference build uses **XOR ×4**. The budget is **XOR ×4**.

### 3. Build the first layer

Start with the gates whose inputs are all terminals:

- `g1 = XOR(A, B) = A ⊕ B`

### 4. Assemble and check

Wire the remaining gates in signal order, connect the output terminal(s), and press **Check solution**. Fan-out is free: one gate output can feed many inputs.

## Reference solution (par)

**Gate budget:** XOR ×4. **Reference count:** 4 gates (XOR ×4).

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | XOR | `A`, `B` | `A ⊕ B` |
| `g2` | XOR | `A ⊕ B`, `C` | `A ⊕ B ⊕ C` |
| `g3` | XOR | `A ⊕ B ⊕ C`, `D` | `A ⊕ B ⊕ C ⊕ D` |
| `g4` | XOR | `A ⊕ B ⊕ C ⊕ D`, `E` | `A ⊕ B ⊕ C ⊕ D ⊕ E` |

**Output wiring:**

- `P` ← `g4` = `A ⊕ B ⊕ C ⊕ D ⊕ E`

### Why this is par

The reference uses 4 gates (XOR ×4), matching par 4. Any solution with at most 4 gates earns ★★★; 6 gates still earn ★★.

## Common mistakes

- Confusing parity (count of 1s) with one-hot (exactly one 1).
- Forgetting that all-zero is the NOR of all inputs.
- Using XOR for equality when XNOR is the match detector.

## In-game hint draft

> Odd parity over a 5-wire bus A…E: P is 1 when an odd number of those wires are 1. XOR is exactly that counter mod 2. Chain four XORs left-to-right.

## Authoring notes

- These levels reward recognizing a known pattern rather than deriving from scratch.
- Gray code outputs are direct XORs of adjacent binary bits.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [093 · XNOR Chain](093-xnor4chain.md) · [095 · Exactly-One Detector](095-onehot3.md) →
