/**
 * Playability overlays: clearer briefings + progressive pre-solve hints.
 * Applied onto level objects at module load so every bench (Gates, CMOS,
 * Clocked, Op-Amp) picks them up without rewriting every catalogue file.
 *
 * Each chapter module exports `{ [levelId]: { briefing?, hints? } }`.
 * hints: [{ title, body, formula? }, ...] — reveal gently → more concrete.
 */
import { COPY_CORE } from "./play-copy/core.js";
import { COPY_FLUENCY } from "./play-copy/fluency.js";
import { COPY_NAND_WS } from "./play-copy/nand-workshop.js";
import { COPY_NOR_WS } from "./play-copy/nor-workshop.js";
import { COPY_DEMORGAN } from "./play-copy/demorgan.js";
import { COPY_STORIES } from "./play-copy/stories.js";
import { COPY_ROUTING } from "./play-copy/routing.js";
import { COPY_ARITH } from "./play-copy/arith.js";
import { COPY_CODES } from "./play-copy/codes.js";
import { COPY_SEG7 } from "./play-copy/seg7.js";
import { COPY_DEBUG } from "./play-copy/debug.js";
import { COPY_CMOS } from "./play-copy/cmos.js";
import { COPY_CLOCKED } from "./play-copy/clocked.js";
import { COPY_ANALOG } from "./play-copy/analog.js";

export const PLAY_COPY = {
  ...COPY_CORE,
  ...COPY_FLUENCY,
  ...COPY_NAND_WS,
  ...COPY_NOR_WS,
  ...COPY_DEMORGAN,
  ...COPY_STORIES,
  ...COPY_ROUTING,
  ...COPY_ARITH,
  ...COPY_CODES,
  ...COPY_SEG7,
  ...COPY_DEBUG,
  ...COPY_CMOS,
  ...COPY_CLOCKED,
  ...COPY_ANALOG,
};

/** Mutate level objects in place with overlay briefings/hints. */
export function applyPlayCopy(levels) {
  if (!Array.isArray(levels)) return levels;
  for (const lv of levels) {
    const over = PLAY_COPY[lv.id];
    if (!over) continue;
    if (typeof over.briefing === "string" && over.briefing.trim()) {
      lv.briefing = over.briefing.trim();
    }
    if (Array.isArray(over.hints) && over.hints.length) {
      lv.hints = over.hints.map((h) => ({
        title: h.title || "Hint",
        body: h.body || "",
        formula: h.formula || undefined,
      }));
    }
  }
  return levels;
}
