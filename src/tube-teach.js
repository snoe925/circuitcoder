/**
 * Teach graphics for the CMOS Lab tube chapter (Usagi Electric 24V style).
 * Pure SVG builders — no DOM. Used by the CMOS spec panel.
 */

/** Glass bottle with the same electrodes as the part: plate, one control grid, cathode, heater point. */
export function tubeInternalsSvg() {
  const W = 340, H = 228;
  return `<svg class="tube-teach-svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Vacuum tube internals: heater, cathode, control grid, and plate">`
    // envelope — miniature bottle, no pin base
    + `<path d="M76 104C76 56 96 34 128 30C160 34 180 56 180 104L180 152C180 180 158 194 128 194C98 194 76 180 76 152Z" fill="#0b1122" stroke="#e8eefc" stroke-width="2"/>`
    + `<path d="M90 52C86 78 86 120 92 148" fill="none" stroke="#9fb4d8" stroke-width="1.5" stroke-opacity="0.45"/>`
    + `<ellipse cx="128" cy="168" rx="28" ry="14" fill="#f59e0b" fill-opacity="0.14"/>`
    // plate (solid bar)
    + `<path d="M128 70V16" stroke="#8ea2c8" stroke-width="2"/>`
    + `<circle cx="128" cy="12" r="5" fill="#16213c" stroke="#e8eefc" stroke-width="1.5"/>`
    + `<path d="M102 70H154" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>`
    + `<text x="200" y="52" fill="#fca5a5" font-size="11" font-family="ui-sans-serif,system-ui">plate A</text>`
    // control grid (one dashed line — the logic pin)
    + `<path d="M94 112H162" stroke="#93c5fd" stroke-width="2.5" stroke-dasharray="4 3" stroke-linecap="round"/>`
    + `<path d="M94 112H48" stroke="#8ea2c8" stroke-width="2"/>`
    + `<circle cx="42" cy="112" r="5" fill="#16213c" stroke="#e8eefc" stroke-width="1.5"/>`
    + `<text x="6" y="100" fill="#93c5fd" font-size="11" font-family="ui-sans-serif,system-ui">grid G</text>`
    + `<text x="6" y="128" fill="#64748b" font-size="9" font-family="ui-sans-serif,system-ui">control</text>`
    // cathode bar with little feet
    + `<path d="M106 150H150" stroke="#34d399" stroke-width="4" stroke-linecap="round"/>`
    + `<path d="M114 150V158M142 150V158" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>`
    + `<path d="M128 150V204" stroke="#8ea2c8" stroke-width="2"/>`
    + `<circle cx="128" cy="208" r="5" fill="#16213c" stroke="#e8eefc" stroke-width="1.5"/>`
    + `<text x="148" y="214" fill="#6ee7b7" font-size="11" font-family="ui-sans-serif,system-ui">cathode B</text>`
    // heater point, lit by the bench
    + `<circle class="tube-heater-halo" cx="128" cy="166" r="8" fill="#f59e0b"/>`
    + `<circle cx="128" cy="166" r="2.6" fill="#fff7ed"/>`
    + `<text x="208" y="164" fill="#fbbf24" font-size="11" font-family="ui-sans-serif,system-ui">heater</text>`
    + `<text x="208" y="178" fill="#fbbf24" font-size="9" font-family="ui-sans-serif,system-ui">bench-lit</text>`
    + `<text x="208" y="72" fill="#94a3b8" font-size="11" font-family="ui-sans-serif,system-ui">electrons ↑</text>`
    + `<text x="208" y="88" fill="#94a3b8" font-size="11" font-family="ui-sans-serif,system-ui">when grid opens</text>`
    + `<text x="208" y="116" fill="#64748b" font-size="10" font-family="ui-sans-serif,system-ui">Usagi: +24V plate</text>`
    + `<text x="208" y="132" fill="#64748b" font-size="10" font-family="ui-sans-serif,system-ui">screen + suppressor</text>`
    + `<text x="208" y="148" fill="#64748b" font-size="10" font-family="ui-sans-serif,system-ui">stay inside the glass</text>`
    + `</svg>`;
}

/**
 * Idealized plate-current vs grid chart: analog curve abstracted to a
 * digital switch (cutoff ↔ conducting), annotated for +24V logic.
 */
export function tubeChartSvg() {
  const W = 300, H = 170;
  const padL = 40, padR = 14, padT = 22, padB = 30;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const x0 = padL, y0 = padT + plotH;
  // Soft pentode-like rise, then flatten — two markers at digital 0 and 1
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40; // 0..1 grid
    // logistic-ish: mostly off until mid, then saturates
    const ip = 1 / (1 + Math.exp(-14 * (t - 0.45)));
    pts.push(`${x0 + t * plotW},${y0 - ip * plotH}`);
  }
  return `<svg class="tube-teach-svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Plate current versus grid: cutoff when grid is low, conducting when grid is high">`
    + `<rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#0b1122" stroke="#223154"/>`
    // region washes
    + `<rect x="${padL}" y="${padT}" width="${plotW * 0.38}" height="${plotH}" fill="#1e293b55"/>`
    + `<rect x="${padL + plotW * 0.58}" y="${padT}" width="${plotW * 0.42}" height="${plotH}" fill="#064e3b33"/>`
    + `<text x="${padL + 8}" y="${padT + 14}" fill="#94a3b8" font-size="10" font-family="ui-sans-serif,system-ui">CUTOFF</text>`
    + `<text x="${padL + plotW - 8}" y="${padT + 14}" fill="#6ee7b7" font-size="10" text-anchor="end" font-family="ui-sans-serif,system-ui">CONDUCTING</text>`
    // axes
    + `<path d="M${padL} ${padT}V${y0}H${padL + plotW}" fill="none" stroke="#8ea2c8" stroke-width="1.5"/>`
    + `<text x="10" y="${padT + plotH / 2}" fill="#94a3b8" font-size="9" font-family="ui-sans-serif,system-ui" transform="rotate(-90 12 ${padT + plotH / 2})">plate current</text>`
    + `<text x="${padL + plotW / 2}" y="${H - 6}" fill="#94a3b8" font-size="10" text-anchor="middle" font-family="ui-sans-serif,system-ui">grid (G)</text>`
    + `<text x="${padL}" y="${H - 12}" fill="#64748b" font-size="10" text-anchor="middle" font-family="ui-sans-serif,system-ui">0</text>`
    + `<text x="${padL + plotW}" y="${H - 12}" fill="#64748b" font-size="10" text-anchor="middle" font-family="ui-sans-serif,system-ui">1</text>`
    // curve
    + `<polyline points="${pts.join(" ")}" fill="none" stroke="#60a5fa" stroke-width="2.5"/>`
    // digital markers
    + `<circle cx="${padL}" cy="${y0}" r="4" fill="#64748b" stroke="#e8eefc" stroke-width="1"/>`
    + `<circle cx="${padL + plotW}" cy="${padT + 6}" r="4" fill="#34d399" stroke="#e8eefc" stroke-width="1"/>`
    + `<text x="${padL + 10}" y="${y0 - 10}" fill="#94a3b8" font-size="9" font-family="ui-sans-serif,system-ui">off → pull wins</text>`
    + `<text x="${padL + plotW - 8}" y="${padT + 36}" fill="#6ee7b7" font-size="9" text-anchor="end" font-family="ui-sans-serif,system-ui">on → plate↔cathode</text>`
    + `</svg>`;
}

/** Full teach-panel HTML for tube-tagged CMOS levels. */
export function tubeTeachHtml({ open = false } = {}) {
  const openAttr = open ? " open" : "";
  return `<details id="tube-teach" class="tube-teach hint-box"${openAttr}>`
    + `<summary>Inside the tube</summary>`
    + `<div class="tube-teach-body">`
    + `<p class="tube-teach-lede">A vacuum tube is a hollow glass switch. The glowing point is the <b>heater</b>: it boils electrons off the <b>cathode</b> (pin B, the bar with little feet). The dashed <b>control grid</b> (pin G) lets them through to the solid <b>plate</b> (pin A) when it is high. The bench keeps every heater lit.</p>`
    + `<p class="tube-teach-lede">Usagi's 6AU6 is a <b>pentode</b>. Two more grids stay inside the glass at fixed voltages: the <b>screen</b> holds a steady positive voltage so the current stays flat while the tube switches, and the <b>suppressor</b> is tied to the cathode so electrons that bounce off the plate turn back. The control grid is the logic pin. The plate supply is a safe <b>+24&nbsp;V</b>, and the real −12&nbsp;V grid bias is already folded into this switch.</p>`
    + `<div class="tube-teach-figs">`
    + `<figure class="tube-teach-fig"><figcaption>Internals</figcaption>${tubeInternalsSvg()}</figure>`
    + `<figure class="tube-teach-fig"><figcaption>Grid → conduction (digital abstraction)</figcaption>${tubeChartSvg()}</figure>`
    + `</div>`
    + `<p class="muted tube-teach-foot">On this bench the analog curve collapses to a clean switch: grid&nbsp;=&nbsp;1 conducts plate↔cathode; grid&nbsp;=&nbsp;0 is cutoff — same digital role as an NPN.</p>`
    + `</div></details>`;
}

export function isTubeTeachLevel(level) {
  return level?.teach === "tube" || level?.tag === "Tubes";
}
