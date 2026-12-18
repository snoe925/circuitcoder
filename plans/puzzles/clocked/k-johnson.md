# 11 · Johnson Counter

> **Clocked** · *Ring* · **Par 4** · **DFF ×3 · NOT ×1**

| | |
|---|---|
| **Mode** | Clocked |
| **Level** | 11 of 12 |
| **ID** | `k-johnson` |
| **Chapter** | Clocked |
| **Tag** | Ring |
| **Par** | 4 parts |
| **Budget** | DFF ×3 · NOT ×1 |
| **Stars** | ★★★ ≤ 4 · ★★ ≤ 6 · ★ otherwise |
| **Source** | `src/clocked-levels.js` |
| **Doc status** | 🌱 seeded — data extracted; editorial pass pending |

## The challenge

Johnson (twisted-ring) counter: three DFFs share CLK and sample on rising edges. Feed D0=¬Q2 (one NOT), D1=Q0, D2=Q1 — six clean phases per lap. No data inputs; press Run and read Q2 Q1 Q0.

## What it teaches

A Johnson counter is a twisted ring: the inverted last stage feeds the first. Three flops produce six states, so it divides by 6 and gives clean phase outputs.

## Hint ladder

### 1. Identify the part

The budget is **DFF ×3 · NOT ×1** and par is **4**. Choose only the parts the briefing names; extra parts count against the stars.

### 2. Wire the signal path

D0=¬Q2, D1=Q0, D2=Q1, all sharing CLK. The NOT on Q2 is the twist.

### 3. Run and compare

Run the scenario (Clocked) or press **Check solution** (CMOS / Op-Amp), then read the first failing tick or vector. Fix the smallest wrong connection rather than rebuilding.

## Inputs, clocks, and probes

| Kind | Names |
|---|---|
| Inputs | — |
| Clocks | `CLK` |
| Probes | `Q2`, `Q1`, `Q0` |
| Ticks | 8 |

## Expected waveform

Tick 0 is the initial state before the first rising edge. Scalar inputs are held for every tick; array inputs are per-tick programs.

| t | Q2 (out) | Q1 (out) | Q0 (out) |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 |
| 2 | 0 | 0 | 1 |
| 3 | 0 | 1 | 1 |
| 4 | 0 | 1 | 1 |
| 5 | 1 | 1 | 1 |
| 6 | 1 | 1 | 1 |
| 7 | 1 | 1 | 0 |

## Reference circuit (prose)

`NOT(Q2) → D0.D`, `Q0.Q → D1.D`, `Q1.Q → D2.D`, shared `CLK`, probe `Q2,Q1,Q0`.

> **Spoiler:** this describes the intended build. It is for authoring and verification, not the first player hint.

## Common mistakes

- Wiring a straight ring (D0=Q2), which gives a different sequence.
- Forgetting the inverter on the feedback path.

## In-game hint draft

> D0=¬Q2, D1=Q0, D2=Q1, all sharing CLK. The NOT on Q2 is the twist.

## Authoring notes

- Run the scenario and read the trace lane by lane; compare the first diverging tick when a check fails.
- Par counts flops and gates, not probes or clocks.
- Source of truth: `src/clocked-levels.js`.
- Full design rationale: `plans/clockedplan.md`.

## Related

← [Divide by 5](k-div5.md) · [PWM Generator](k-pwm.md) →
