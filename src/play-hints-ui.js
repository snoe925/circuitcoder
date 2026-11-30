/**
 * Progressive pre-solve hints for every bench.
 * Levels may define `hints: [{ title, body, formula? }, ...]`.
 * Reveal one at a time so later steps can be more concrete.
 */

const $ = (sel, root = document) => root.querySelector(sel);

/** Shared reveal counter so Gates / CMOS / Clocked / Op-Amp benches stay in sync. */
export const playHintState = { playHintCount: 0, levelId: null };

export function resetPlayHints(levelId = null) {
  playHintState.playHintCount = 0;
  playHintState.levelId = levelId;
  const ph = $("#play-hints");
  if (ph) ph.open = false;
}

/** Normalize whatever hint-shaped data a level carries. */
export function getPlayHints(level) {
  if (!level) return [];
  if (Array.isArray(level.hints) && level.hints.length) {
    return level.hints.map((h) => ({
      title: h.title || "Hint",
      body: h.body || "",
      formula: h.formula || null,
    }));
  }
  return [];
}

/**
 * Render / refresh the progressive hint panel for the current level.
 * @param {object|null} level
 * @param {{ playHintCount?: number }|null} state optional; defaults to playHintState
 */
export function renderPlayHints(level, state = playHintState) {
  const box = $("#play-hints");
  if (!box) return;
  const st = state || playHintState;
  if (level?.id && st.levelId !== level.id) {
    st.playHintCount = 0;
    st.levelId = level.id;
    box.open = false;
  }
  const list = getPlayHints(level);
  if (!list.length) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }
  box.hidden = false;
  const shown = Math.max(0, Math.min(st.playHintCount ?? 0, list.length));
  const remaining = list.length - shown;

  const parts = [];
  parts.push(`<summary>Need a hint?${shown ? ` (${shown}/${list.length} shown)` : ` (${list.length} available)`}</summary>`);
  parts.push(`<div class="play-hints-body">`);
  if (shown === 0) {
    parts.push(`<p class="muted">Hints get more specific as you go. Reveal the next one only if you're stuck.</p>`);
  }
  for (let i = 0; i < shown; i++) {
    const h = list[i];
    parts.push(`<div class="play-hint-step">`);
    parts.push(`<div class="play-hint-title">${escapeHtml(h.title)}</div>`);
    parts.push(`<p>${escapeHtml(h.body)}</p>`);
    if (h.formula) {
      parts.push(`<pre class="play-hint-formula">${escapeHtml(h.formula)}</pre>`);
    }
    parts.push(`</div>`);
  }
  if (remaining > 0) {
    parts.push(
      `<button type="button" class="btn" id="play-hint-next">${
        shown === 0 ? "Show first hint" : `Show next hint (${remaining} left)`
      }</button>`
    );
  } else if (list.length > 0) {
    parts.push(`<p class="muted">That's every hint for this level — use the truth table and live 0/1 pins to finish the wiring.</p>`);
  }
  parts.push(`</div>`);
  box.innerHTML = parts.join("");

  const btn = $("#play-hint-next", box);
  if (btn) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      st.playHintCount = Math.min(list.length, (st.playHintCount ?? 0) + 1);
      // Keep the details open after a reveal.
      box.open = true;
      renderPlayHints(level, st);
    });
  }
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
