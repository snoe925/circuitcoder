/**
 * Teach graphics for the CMOS Lab tube chapter (Usagi Electric 24V style).
 * Pure SVG builders — no DOM. Used by the CMOS spec panel.
 */

/** Cross-section of a triode / pentode used as a digital switch. */
export function tubeInternalsSvg() {
  const W = 300, H = 210;
  return `<svg class="tube-teach-svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Vacuum tube internals: heater, cathode, grid, and plate">`
    // envelope
    + `<ellipse cx="118" cy="100" rx="54" ry="74" fill="#0b1122" stroke="#e8eefc" stroke-width="2"/>`
    // plate (top bar)
    + `<path d="M90 48H146" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>`
    + `<path d="M118 48V22" stroke="#8ea2c8" stroke-width="2"/>`
    + `<circle cx="118" cy="18" r="5" fill="#16213c" stroke="#e8eefc" stroke-width="1.5"/>`
    + `<text x="130" y="16" fill="#fca5a5" font-size="11" font-family="ui-sans-serif,system-ui">plate A</text>`
    // grid (dashed control)
    + `<path d="M80 100H146" stroke="#93c5fd" stroke-width="2.5" stroke-dasharray="4 3"/>`
    + `<path d="M80 100H48" stroke="#8ea2c8" stroke-width="2"/>`
    + `<circle cx="42" cy="100" r="5" fill="#16213c" stroke="#e8eefc" stroke-width="1.5"/>`
    + `<text x="4" y="86" fill="#93c5fd" font-size="11" font-family="ui-sans-serif,system-ui">grid G</text>`
    + `<text x="4" y="114" fill="#64748b" font-size="9" font-family="ui-sans-serif,system-ui">control</text>`
    // cathode
    + `<path d="M96 146H140" stroke="#34d399" stroke-width="4" stroke-linecap="round"/>`
    + `<path d="M118 146V178" stroke="#8ea2c8" stroke-width="2"/>`
    + `<circle cx="118" cy="184" r="5" fill="#16213c" stroke="#e8eefc" stroke-width="1.5"/>`
    + `<text x="130" y="192" fill="#6ee7b7" font-size="11" font-family="ui-sans-serif,system-ui">cathode B</text>`
    // heater (filament under cathode) — label to the right, clear of the bracket
    + `<path d="M104 156V162H132V156" fill="none" stroke="#fbbf24" stroke-width="1.5"/>`
    + `<text x="178" y="164" fill="#fbbf24" font-size="10" font-family="ui-sans-serif,system-ui">heater</text>`
    // electron flow hint
    + `<path d="M118 138V58" stroke="#34d39955" stroke-width="6"/>`
    + `<text x="178" y="68" fill="#94a3b8" font-size="10" font-family="ui-sans-serif,system-ui">electrons ↑</text>`
    + `<text x="178" y="84" fill="#94a3b8" font-size="10" font-family="ui-sans-serif,system-ui">when grid opens</text>`
    + `<text x="178" y="120" fill="#64748b" font-size="9" font-family="ui-sans-serif,system-ui">Usagi: +24V plate</text>`
    + `<text x="178" y="136" fill="#64748b" font-size="9" font-family="ui-sans-serif,system-ui">· −12V grid bias</text>`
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
    + `<p class="tube-teach-lede">A vacuum tube is a hollow glass switch. The <b>heater</b> boils electrons off the <b>cathode</b>; the <b>grid</b> (pin G) decides whether they reach the <b>plate</b> (pin A). Usagi Electric runs this at a safe <b>+24&nbsp;V</b> plate (with −12&nbsp;V grid bias in the real circuit).</p>`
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
