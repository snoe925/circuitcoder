# Play-copy overlays

Clearer briefings and progressive pre-solve hints, one module per chapter.

## Schema

```js
export const COPY_FLUENCY = {
  and3: {
    briefing: "Plain-language goal + first move. 2–4 sentences.",
    hints: [
      { title: "Read the goal", body: "Conceptual — what Y means." },
      { title: "Structure", body: "Which gate types and how they combine." },
      { title: "Build order", body: "First layer of gates — not the full netlist." },
    ],
  },
};
```

## Rules

1. **Do not change** `id`, `tests`, `allowed`, `par`, `inputs`, `outputs`, `prefill`, or `cover`.
2. **Briefing:** lead with the goal in English, name the inputs/outputs, give a concrete first move. Formulas reinforce; they should not be the only cue.
3. **Hints:** 2–3 steps, gentle → concrete. Never dump the full par netlist in hint 1.
4. **Story levels:** map story nouns to terminal names (`M` = motion, `L` = daylight…).
5. **CMOS / Clocked / Op-Amp:** name exact pins and rails (`VDD`, `GND`, `Qb`, `+`/`−`).
6. Export name must match `src/play-copy.js` imports.
