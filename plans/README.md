# Plans index

Authoring and design notes for Circuit Coder. **Live challenge data lives in
code**, not here — edit catalogues / references / tests, then regenerate puzzle
mirrors.

## Source of truth

| Mode | Catalogue | Count |
|------|-----------|------:|
| Gates | `src/levels.js` + `src/pack2.js` (+ `src/solutions.js` for pars) | 113 |
| Clocked | `src/clocked-levels.js` | 12 |
| CMOS Lab | `src/cmos-levels.js` | 12 |
| Op-Amp Lab | `src/analog-levels.js` | 8 |

Per-challenge authoring mirrors: [`puzzles/README.md`](puzzles/README.md)
(regenerate with `node scripts/gen-puzzle-docs.mjs`).

**Constraints that still apply:** no game-bundle dependencies / no bundler;
simulation modules stay DOM-free and unit-tested; every challenge ships with an
in-repo reference that proves solvability at/under par.

## Document status

| File | Status | Use for |
|------|--------|---------|
| [`00-overview.md`](00-overview.md) | **Historical** (v1 sketch) | Original product intent only — not scope or level counts |
| [`01-game-design.md`](01-game-design.md) | **Historical** (UX still useful) | Gates core loop / controls / visual language |
| [`02-architecture.md`](02-architecture.md) | **Partial** — Gates engine still valid | Pure `engine.js` model; see banner for multi-mode reality |
| [`03-levels-progression.md`](03-levels-progression.md) | **Superseded** | Do not trust ids/pars — use `puzzles/README.md` |
| [`puzzles.md`](puzzles.md) | **Superseded** alternate Pack 2 sketch | Alternate briefings / old teasers only |
| [`puzzles2.md`](puzzles2.md) | **Shipped** (Pack 2 ledger) | N01–N100 design record → live levels 6–113 / pack2 |
| [`boolean-tools.md`](boolean-tools.md) | **Shipped** | Expr / QM / synth / `kmap.mjs` authoring |
| [`cmosplan.md`](cmosplan.md) | **Shipped** (Phase 1+2) | CMOS + Op-Amp rationale; **open: CMOS debug-prefill** |
| [`clockedplan.md`](clockedplan.md) | **Shipped** | Clocked tick sim / traces / K1–K12 |
| [`puzzles/`](puzzles/README.md) | Generated mirror | Hint authoring & level review |

Do **not** invent new product direction from historical files. Prefer this
index, the shipped plans above, `README.md` at repo root, and `src/*`.
