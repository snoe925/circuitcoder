# 105 · AND/OR Swap

> **Debug Ward** · *Debug* · **Par 1** · **OR ×1**

| | |
|---|---|
| **Level** | 105 of 113 |
| **ID** | `dbg-swap` |
| **Chapter** | Debug Ward |
| **Tag** | Debug |
| **Inputs** | `A`, `B` |
| **Outputs** | `Y` |
| **Tests** | 4 (exhaustive) |
| **Par** | 1 gate |
| **Budget** | OR ×1 |
| **Stars** | ★★★ ≤ 1 · ★★ ≤ 3 · ★ otherwise |
| **Source** | `src/pack2.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Y must be the OR of A and B. The prefilled circuit is fully wired but fails rows where only one input is high. Fix the existing bench — swap or replace what is wrong instead of rebuilding from scratch.

## Truth table

Exhaustive: all 4 input combinations.

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

## What it teaches

Debugging: the bench starts with a nearly-correct circuit. Compare the live expression to the target, find the smallest faulty wire or gate, and fix it.

## Hint ladder

### 1. Reproduce the fault

Set the inputs to the failing row (row 2 of 4) and confirm the bench is wrong:

- Inputs: `A=0`, `B=1`
- Bench produces: `Y=0`
- Target: `Y=1`

### 2. Compare the expressions

Read the live expression on the bench and compare it with the target. Look for a single inverted input, a swapped gate type, or a missing wire rather than a completely wrong design.

### 3. Make the smallest fix

Y must be the OR of A and B. The prefilled circuit is fully wired but fails rows where only one input is high. Fix the existing bench — swap or replace what is wrong instead of rebuilding from scratch.

## Bench at start (debug level)

The level loads with these parts already placed:

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g0` | AND | `A`, `B` | `A ∧ B` |

**Start outputs:**

- `Y` ← `g0` = `A ∧ B`

### What is wrong

Y must be the OR of A and B. The prefilled circuit is fully wired but fails rows where only one input is high. Fix the existing bench — swap or replace what is wrong instead of rebuilding from scratch.

### Target expression

- `Y = B ∨ A`

## Reference solution (par)

**Gate budget:** OR ×1. **Reference count:** 1 gate (OR ×1).

**Boolean result:**

- `Y = B ∨ A`

> **Spoiler:** the table below is the full par build. Use it for authoring and verification, not as the first player hint.

| Signal | Gate | Inputs | Computes |
|---|---|---|---|
| `g1` | OR | `A`, `B` | `A ∨ B` |

**Output wiring:**

- `Y` ← `g1` = `A ∨ B`

### Why this is par

The reference uses 1 gate (OR ×1), matching par 1. Any solution with at most 1 gate earns ★★★; 3 gates still earn ★★.

## Common mistakes

- Rebuilding the whole circuit instead of making the smallest fix.
- Assuming the pre-filled circuit is completely wrong; usually one wire or gate is the bug.
- Forgetting to re-check after moving a wire.

## In-game hint draft

> Y must be the OR of A and B. The prefilled circuit is fully wired but fails rows where only one input is high. Fix the existing bench — swap or replace what is wrong instead of rebuilding from scratch.

## Authoring notes

- These levels are ideal for teaching systematic debugging: read the expression, compare, isolate.
- The doc includes the start expression and the target expression for each bug.
- Source of truth: `src/pack2.js` (level data) and `src/solutions.js` (par build).

## Related

← [104 · Broken Inverter](104-dbg-not.md) · [106 · Missing Inverters](106-dbg-notmiss.md) →
