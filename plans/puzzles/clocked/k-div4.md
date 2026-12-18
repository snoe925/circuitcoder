# 05 · Divide by 4

> **Clocked** · *Ripple* · **Par 2** · **TFF ×2**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 5 of 12 |
| **ID** | `k-div4` |
| **Chapter** | Clocked |
| **Tag** | Ripple |
| **Par** | 2 parts |
| **Budget** | TFF ×2 |
| **Stars** | ★★★ ≤ 2 · ★★ ≤ 4 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Ripple ÷4: first TFF divides CLK; clock the second from Q0's falling edge. Qb is inverted Q — when Q0 falls, Q0b rises, so wire Q0b into the second clock. Toggle HI to 1 for both T pins, then press Run.

## What it teaches

Ripple division: the second T flip-flop is clocked by the first stage's falling edge, so it divides again. Two stages give a quarter-rate output.

## Hint ladder

### 1. Identify the part

The budget is **TFF ×2** and par is **2**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

First TFF: T=HI, clock=CLK. Second TFF: T=HI, clock=Q0b. Probe Q0 and Q1.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | `HI` |
| Clocks | `CLK` |
| Probes | `Q0`, `Q1` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | HI (in) | Q0 (out) | Q1 (out) |
|---|---|---|---|
| 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 |
| 2 | 1 | 1 | 0 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 0 | 1 |
| 5 | 1 | 1 | 1 |
| 6 | 1 | 1 | 1 |
| 7 | 1 | 0 | 1 |

## Reference circuit (prose)

`HI → T0.T`, `CLK → T0.CLK`, `HI → T1.T`, `T0.Qb → T1.CLK`, probe `T0.Q` and `T1.Q`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Clocking both stages from CLK, which only divides by 2.
- Using Q0 instead of Q0b for the second clock.

## In-game hint draft

> First TFF: T=HI, clock=CLK. Second TFF: T=HI, clock=Q0b. Probe Q0 and Q1.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Divide by 2](k-div2.md) · [3-bit Counter](k-count3.md) →
