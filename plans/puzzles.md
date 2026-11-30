# Pack 2 proposal (alternate sketches — superseded)

> **Retired as a content plan.** The alternate ~30-puzzle sketch below was
> **not** what shipped. Implemented instead:
> [`plans/puzzles2.md`](puzzles2.md) (N01–N100) → `src/pack2.js`, merged into
> the Gates campaign as levels after the core ramp (see
> [`plans/puzzles/README.md`](puzzles/README.md)).
>
> Keep this file only for **alternate briefings** and the old “v2 teasers”
> paragraph. **Do not** copy its level numbers, ids, or pars into new work —
> several ids were reused later with different budgets/pars/order
> (`not-nand`, `alarm`, `crossbar`, etc.). Index: [`plans/README.md`](README.md).

Proposed follow-up content for Circuit Coder (historical). All puzzles were
designed for the combinational engine (`evaluateLevel`, 2-input gates).

## Design rules for new puzzles (still good hygiene)

1. **Engine-compatible:** no clocks/latches on the Gates bench; single output per gate; fanout OK; feedback loops stay illegal.
2. **Canvas fit:** reference uses a playable gate count on the bench.
3. **Table size:** prefer ≤ 4 inputs (16 exhaustive rows); 5 inputs only for capstones. Non-exhaustive custom test lists allowed (e.g. BCD).
4. **Each puzzle ships:** `id`, name, tag, briefing, `allowed`, `par`, `tests`, and a reference build in tests.
5. **Numbering:** this sketch’s “levels 13+” numbering is obsolete — use live campaign indices / string ids.

## Chapter 4 — Universal Workshop (levels 13–16) — sketch only

Teaches that NAND is universal by rebuilding basics, *before* the big XOR.

| # | id | Name | Allowed | Par | Spec |
|---|----|------|---------|-----|------|
| 13 | `not-nand` | NOT from NAND | NAND ×1 | 1 | Y = ¬A by tying both NAND inputs to A |
| 14 | `and-nand` | AND from NAND | NAND ×2 | 2 | Y = A∧B via NAND then NOT-from-NAND |
| 15 | `or-nand` | OR from NAND | NAND ×3 | 3 | Y = A∨B = (¬A)⊼(¬B): two tied-NOTs + 1 NAND |
| 16 | `demorgan` | De Morgan | AND ×1, NOT ×3 | 4 | Y = A∨B built as ¬(¬A∧¬B); teaches the law directly |

Reference sketches: L13 `Y=A⊼A`; L14 `t=A⊼B, Y=t⊼t`; L15
`nA=A⊼A, nB=B⊼B, Y=nA⊼nB`; L16 `nA=¬A, nB=¬B, t=nA∧nB, Y=¬t`.

## Chapter 5 — Everyday Logic (levels 17–20)

Word-problem framing of small circuits. Same skills, more charm.

| # | id | Name | Allowed | Par | Spec (story → logic) |
|---|----|------|---------|-----|----------------------|
| 17 | `alarm` | Burglar Alarm | AND ×1, OR ×1 | 2 | Armed AND (door OR window): `Y=M∧(D∨W)` |
| 18 | `sprinkler` | Sprinkler | AND ×1, OR ×1 | 2 | Water when (hot AND dry) OR manual: `Y=(H∧D)∨O` |
| 19 | `safe` | Safe Lock | AND ×3, OR ×1, NOT ×1 | 4 | Opens on (A∧B)∨(C∧¬B): two codes, second needs C without B |
| 20 | `veto` | Veto Vote | AND ×4, OR ×3, NOT ×1 | 7 | Pass = majority-of-3 AND no veto: `Y=maj(A,B,C)∧¬V` |

## Chapter 6 — Numbers & Codes (levels 21–27)

| # | id | Name | Allowed | Par | Spec |
|---|----|------|---------|-----|------|
| 21 | `gray` | Gray Code | XOR ×1 | 1 | 2-bit binary→Gray (shipped as `gray2` / related ids — see pack2) |
| 22 | `parity3` | Odd Parity | XOR ×2 | 2 | `P=A⊕B⊕C` |
| 23 | `halfsub` | Half Subtractor | XOR ×1, AND ×1, NOT ×1 | 3 | `D=A⊕B, Bout=¬A∧B` |
| 24 | `enc42` | 4-to-2 Encoder | OR ×2 | 2 | One-hot I3..I0 → `Y1=I3∨I2, Y0=I3∨I1` |
| 25 | `dec24` | 2-to-4 Decoder | AND ×4, NOT ×2 | 6 | `Yi` = minterm i of (A,B) |
| 26 | `gt2` | 2-bit Greater-Than | AND ×4, OR ×1, NOT ×3, XOR ×1 | 8 | GT formula as in sketch |
| 27 | `add2` | 2-bit Ripple Adder (capstone) | … | 7 | Not 1:1 with a single shipped id — see Pack 2 arithmetic chapter |

## Expert Annex (optional, levels 28–30) — sketch only

| # | id | Name | Allowed | Par | Spec |
|---|----|------|---------|-----|------|
| 28 | `mux41` | 4:1 MUX | AND ×8, OR ×3, NOT ×2 | 13 | Four-way select |
| 29 | `prienc` | Priority Encoder | OR ×2, AND ×1, NOT ×1 | 4 | Highest input wins |
| 30 | `seg-e` | 7-seg Segment E (BCD) | AND/OR/NOT/XOR ∞ | ~6 | Custom BCD tests |

## Bonus thematic reskins (cheap, optional)

- `stairs` (*): staircase light = XOR framed as two switches.
- `imply`: `A→B = ¬A∨B` — shipped in Fluency.
- `nand-mux`: 2:1 MUX from NANDs — see NAND workshop in Pack 2.

## Acceptance checklist (per puzzle) — still the house bar

- [ ] Catalogue entry with briefing, budgets, par, tests.
- [ ] Reference build in tests passes within budget at par.
- [ ] `starsFor` gives 3 stars at par.
- [ ] Playtest on laptop + phone.
- [ ] Prefer generating puzzle docs via `scripts/gen-puzzle-docs.mjs`.

## Old “v2 teasers” (partially shipped)

Sequential (SR latch, D flip-flop, ripple counter), multi-bit buses, and player
sub-circuits. **Sequential** and a CMOS **SR latch** shipped as separate modes;
buses and user sub-circuits remain deferred (see
[`02-architecture.md`](02-architecture.md)).
