import { test, expect } from "@playwright/test";

/** Fresh game state for every test (no stars / unlocks leaking between tests). */
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator("#level-name")).toContainText("1. NOT Trader");
});

async function nodeId(page, selector, index = 0) {
  return await page.locator(selector).nth(index).getAttribute("data-id");
}

/** Click output pin of one node, then input pin of another. */
async function wire(page, fromId, toId, toPin = 0) {
  await page.locator(`.node[data-id="${fromId}"] .pin.out`).click();
  await page.locator(`.node[data-id="${toId}"] .pin.in[data-pin="${toPin}"]`).click();
}

async function solveLevel1(page) {
  await page.locator('.pal-btn[data-type="NOT"]').click();
  const inId = await nodeId(page, ".node.type-INPUT");
  const outId = await nodeId(page, ".node.type-OUTPUT");
  const notId = await nodeId(page, ".node.type-NOT");
  await wire(page, inId, notId, 0);
  await wire(page, notId, outId, 0);
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
  return { inId, outId, notId };
}

test("level list shows the full campaign with progression lock", async ({ page }) => {
  const cards = page.locator(".level-card");
  await expect(cards).toHaveCount(113);
  await expect(cards.nth(0)).toBeEnabled();
  await expect(cards.nth(0)).toContainText("NOT Trader");
  // Fresh save: only level 1 unlocked
  await expect(cards.nth(1)).toBeDisabled();
  await expect(cards.nth(3)).toContainText("Meet XOR");
  await expect(cards.nth(112)).toContainText("Flipped Parity");
});

test("level 1 renders palette budget and truth table", async ({ page }) => {
  await expect(page.locator("#level-brief")).not.toBeEmpty();
  await expect(page.locator("#level-budget")).toContainText("NOT×1");
  await expect(page.locator("#level-budget")).toContainText("Par: 1");
  // header + 2 rows for 1 input
  await expect(page.locator("#truth-table tr")).toHaveCount(3);
  await expect(page.locator("#truth-table")).toContainText("live");
});

test("empty circuit fails check with helpful message", async ({ page }) => {
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Not yet");
});

test("solve level 1 end-to-end: place, wire, check, unlock level 2", async ({
  page,
}) => {
  await solveLevel1(page);
  // Palette budget consumed
  await expect(page.locator('.pal-btn[data-type="NOT"]')).toBeDisabled();
  // Check table shows pass marks
  await expect(page.locator("#truth-table")).toContainText("✓");
  // Level 2 unlocked and starred save persisted across reload
  await expect(page.locator(".level-card").nth(1)).toBeEnabled();
  await page.reload();
  await expect(page.locator(".level-card").nth(1)).toBeEnabled();
  await expect(page.locator(".level-card").nth(0)).toContainText("★★★");
});

test("challenge palette always shows every gate (unavailable ones locked)", async ({
  page,
}) => {
  const buttons = page.locator('#palette .pal-btn');
  await expect(buttons).toHaveCount(8);
  await expect(page.locator('.pal-btn[data-type="NOT"]')).toBeEnabled();
  // AND is not part of level 1 — visible but locked, not vanished
  await expect(page.locator('.pal-btn[data-type="AND"]')).toBeDisabled();
  await expect(page.locator('.pal-btn[data-type="AND"]')).toContainText("locked");
  await expect(page.locator("#palette-label")).toContainText("budget");
});

test("input/output terminals are visible inside the canvas", async ({ page }) => {
  const canvas = await page.locator("#canvas").boundingBox();
  for (const sel of [".node.type-INPUT", ".node.type-OUTPUT"]) {
    const box = await page.locator(sel).first().boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(canvas.x - 1);
    expect(box.x + box.width).toBeLessThanOrEqual(canvas.x + canvas.width + 1);
    expect(box.y).toBeGreaterThanOrEqual(canvas.y - 1);
    expect(box.y + box.height).toBeLessThanOrEqual(canvas.y + canvas.height + 1);
  }
});
test("wiring works input-pin-first too, and solves the level", async ({
  page,
}) => {
  await page.locator('.pal-btn[data-type="NOT"]').click();
  const inId = await nodeId(page, ".node.type-INPUT");
  const outId = await nodeId(page, ".node.type-OUTPUT");
  const notId = await nodeId(page, ".node.type-NOT");
  // Start from the gate's input pin, finish at the INPUT terminal's output
  await page.locator(`.node[data-id="${notId}"] .pin.in[data-pin="0"]`).click();
  await expect(page.locator("#status")).toContainText("now click an output pin");
  await page.locator(`.node[data-id="${inId}"] .pin.out`).click();
  await expect(page.locator("#status")).toContainText("Wired.");
  // Finish the second wire in the usual direction
  await page.locator(`.node[data-id="${notId}"] .pin.out`).click();
  await page.locator(`.node[data-id="${outId}"] .pin.in[data-pin="0"]`).click();
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
});

test("toggling an INPUT flips its lamp", async ({ page }) => {
  const lamp = page.locator(".node.type-INPUT .node-lamp").first();
  await expect(lamp).toHaveText("0");
  await page.locator(".node.type-INPUT").first().click();
  await expect(lamp).toHaveText("1");
  await page.locator(".node.type-INPUT").first().click();
  await expect(lamp).toHaveText("0");
});

test("live simulation lights the output lamp after wiring", async ({
  page,
}) => {
  await solveLevel1(page);
  // INPUT=0 -> NOT -> OUTPUT=1
  await expect(page.locator(".node.type-OUTPUT .node-lamp").first()).toHaveText("1");
  const inId = await nodeId(page, ".node.type-INPUT");
  void inId;
  await page.locator(".node.type-INPUT").first().click(); // INPUT=1
  await expect(page.locator(".node.type-OUTPUT .node-lamp").first()).toHaveText("0");
});

test("rewiring an occupied input replaces the wire instead of duplicating", async ({
  page,
}) => {
  await page.locator('.pal-btn[data-type="NOT"]').click();
  const inId = await nodeId(page, ".node.type-INPUT");
  const outId = await nodeId(page, ".node.type-OUTPUT");
  const notId = await nodeId(page, ".node.type-NOT");
  await wire(page, inId, notId, 0);
  await wire(page, notId, outId, 0);
  const wiresBefore = await page.locator("#wires path.wire").count();
  expect(wiresBefore).toBe(2);
  // Rewire same input pin again — setInputWire replaces, count must not grow
  await wire(page, inId, notId, 0);
  await expect(page.locator("#wires path.wire")).toHaveCount(2);
  await expect(page.locator("#status")).toContainText("Wired.");
});

test("sandbox mode unlocks all parts and can place gates", async ({ page }) => {
  await page.locator("#mode-sandbox").click();
  await expect(page.locator("#spec-sandbox")).toBeVisible();
  await expect(page.locator(".pal-btn")).toHaveCount(10);
  for (const t of ["AND", "XOR", "OUTPUT"]) {
    await expect(page.locator(`.pal-btn[data-type="${t}"]`)).toBeEnabled();
  }
  await page.locator('.pal-btn[data-type="AND"]').click();
  await expect(page.locator(".node.type-AND")).toHaveCount(1);
  await expect(page.locator("#sandbox-info")).toContainText("Gates: 1");
});

test("gates render traditional symbols (NOT triangle+bubble, D-shaped AND)", async ({
  page,
}) => {
  await page.locator("#mode-sandbox").click();
  for (const t of ["AND", "OR", "NOT", "XOR"]) {
    await page.locator(`.pal-btn[data-type="${t}"]`).click();
  }
  for (const t of ["AND", "OR", "NOT", "XOR"]) {
    await expect(page.locator(`.node.type-${t} svg.gate`)).toHaveCount(1);
  }
  // inversion bubbles only on NOT here
  await expect(page.locator('.node.type-NOT svg.gate circle')).toHaveCount(1);
  await expect(page.locator('.node.type-AND svg.gate circle')).toHaveCount(0);
});

test("help modal opens and closes", async ({ page }) => {
  await page.locator("#help-btn").click();
  await expect(page.locator("#help-modal")).toBeVisible();
  await expect(page.locator("#help-modal")).toContainText("Gate cheat-sheet");
  await page.locator("#help-close").click();
  await expect(page.locator("#help-modal")).toBeHidden();
});

test("narrow screens fit the bench to the screen width without sideways scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  const metrics = await page.evaluate(() => ({
    canvasWidth: document.querySelector("#canvas").clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    scale: parseFloat(document.querySelector("#canvas").style.getPropertyValue("--stage-scale")),
  }));
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
  expect(metrics.canvasWidth).toBeGreaterThanOrEqual(340);
  expect(metrics.scale).toBeGreaterThan(0.3);
});

test("level select groups 113 levels into 14 chapters", async ({ page }) => {
  await expect(page.locator(".level-card")).toHaveCount(113);
  const chapters = page.locator(".lvl-chapter");
  await expect(chapters).toHaveCount(14);
  await expect(page.locator(".lvl-chapter").first()).toContainText("1 · First Gates");
});

async function unlockAll(page) {
  await page.evaluate(() =>
    localStorage.setItem(
      "circuitcoder.v1",
      JSON.stringify({
        unlocked: 500, stars: {}, sandbox: null,
        cmos: { unlocked: 500, stars: {}, playground: null },
        analog: { unlocked: 500, stars: {}, playground: null },
        clocked: { unlocked: 500, stars: {} },
      })
    )
  );
  await page.reload();
  await expect(page.locator("#level-name")).not.toBeEmpty();
}

test("pack2 level solves end-to-end (Meet NAND)", async ({ page }) => {
  await unlockAll(page);
  await page.locator(".level-card", { hasText: "Meet NAND" }).click();
  await expect(page.locator("#level-name")).toContainText("Meet NAND");
  await page.locator('.pal-btn[data-type="NAND"]').click();
  const ids = await page.locator("#nodes .node").evaluateAll((els) =>
    els.map((e) => [e.dataset.id, e.className])
  );
  const idOf = (frag) => ids.find(([, c]) => c.includes(frag))[0];
  const in0 = (await page.locator(".node.type-INPUT").evaluateAll((els) => els.map((e) => e.dataset.id)))[0];
  void in0;
  const inputs = await page.locator(".node.type-INPUT").evaluateAll((els) => els.map((e) => e.dataset.id));
  const nand = idOf("type-NAND");
  const out = idOf("type-OUTPUT");
  await page.locator(`.node[data-id="${inputs[0]}"] .pin.out`).click();
  await page.locator(`.node[data-id="${nand}"] .pin.in[data-pin="0"]`).click();
  await page.locator(`.node[data-id="${inputs[1]}"] .pin.out`).click();
  await page.locator(`.node[data-id="${nand}"] .pin.in[data-pin="1"]`).click();
  await page.locator(`.node[data-id="${nand}"] .pin.out`).click();
  await page.locator(`.node[data-id="${out}"] .pin.in[data-pin="0"]`).click();
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
});

test("debug ward level loads its buggy prefill (unfinished wiring)", async ({ page }) => {
  await unlockAll(page);
  await page.locator(".level-card", { hasText: "Broken Inverter" }).click();
  await expect(page.locator("#level-name")).toContainText("Broken Inverter");
  await expect(page.locator(".node.type-NOT")).toHaveCount(1);
  // The prefill is broken: checking now must fail
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Not yet");
  // Finish the job: wire NOT -> Y
  const not = (await page.locator(".node.type-NOT").evaluateAll((els) => els.map((e) => e.dataset.id)))[0];
  const outp = (await page.locator(".node.type-OUTPUT").evaluateAll((els) => els.map((e) => e.dataset.id)))[0];
  await page.locator(`.node[data-id="${not}"] .pin.out`).click();
  await page.locator(`.node[data-id="${outp}"] .pin.in[data-pin="0"]`).click();
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
});

test("expression view shows live formulas per output", async ({ page }) => {
  await expect(page.locator("#expr-view")).toBeHidden();
  await page.locator("#expr-toggle").click();
  await expect(page.locator("#expr-view")).toBeVisible();
  await expect(page.locator("#expr-view")).toContainText("Y = 0");
  // Wire up NOT and watch the formula update
  await page.locator('.pal-btn[data-type="NOT"]').click();
  const inp = (await page.locator(".node.type-INPUT").evaluateAll((els) => els.map((e) => e.dataset.id)))[0];
  const not = (await page.locator(".node.type-NOT").evaluateAll((els) => els.map((e) => e.dataset.id)))[0];
  const outp = (await page.locator(".node.type-OUTPUT").evaluateAll((els) => els.map((e) => e.dataset.id)))[0];
  await page.locator(`.node[data-id="${inp}"] .pin.out`).click();
  await page.locator(`.node[data-id="${not}"] .pin.in[data-pin="0"]`).click();
  await page.locator(`.node[data-id="${not}"] .pin.out`).click();
  await page.locator(`.node[data-id="${outp}"] .pin.in[data-pin="0"]`).click();
  await expect(page.locator("#expr-view")).toContainText("Y = ¬A");
  await page.locator("#expr-toggle").click();
  await expect(page.locator("#expr-view")).toBeHidden();
});

test("K-map hint shows on 3-input levels, hides on 2-input and 1-input", async ({ page }) => {
  // Level 1 has a single input: no map
  await expect(page.locator("#hint-details")).toBeHidden();
  await unlockAll(page);
  // Two inputs is too small to be useful: no map
  await page.locator(".level-card", { hasText: "AND Gate" }).first().click();
  await expect(page.locator("#hint-details")).toBeHidden();
  // Three inputs: map appears
  await page.locator(".level-card", { hasText: "Majority Vote" }).first().click();
  await expect(page.locator("#hint-details")).toBeVisible();
  await page.locator("#hint-details summary").click();
  await expect(page.locator("#kmap-pre")).toContainText("Y:");
  await expect(page.locator("#kmap-pre")).toContainText("1");
});

test("CMOS Lab tab shows terminals and budgeted palette", async ({ page }) => {
  await page.locator("#mode-cmos").click();
  await expect(page.locator("#level-name")).toContainText("C1. Power It Up");
  await expect(page.locator('.cdev[data-name="P1"]')).toBeVisible();
  await expect(page.locator('.cdev[data-name="VDD"]')).toBeVisible();
  await expect(page.locator('.cdev[data-name="GND"]')).toBeVisible();
  // C1 budgets nothing: all parts locked but visible
  await expect(page.locator("#palette .pal-btn")).toHaveCount(5);
  await expect(page.locator('.pal-btn[data-type="NMOS"]')).toBeDisabled();
});

test("CMOS inverter solves end-to-end (place, wire, check)", async ({ page }) => {
  await unlockAll(page);
  await page.locator("#mode-cmos").click();
  await page.locator(".level-card", { hasText: "CMOS Inverter" }).click();
  await expect(page.locator("#level-name")).toContainText("CMOS Inverter");
  await page.locator('.pal-btn[data-type="PMOS"]').click();
  await page.locator('.pal-btn[data-type="NMOS"]').click();
  const pin = (name, p) => page.locator(`.cdev[data-name="${name}"] .pin[data-pin="${p}"]`);
  const gatePin = (kind, p, n = 0) => page.locator(`.cdev.kind-${kind} >> nth=${n} >> .pin[data-pin="${p}"]`);
  // VDD->PMOS.A, A->PMOS.G, A->NMOS.G, PMOS.B->Y, NMOS.A->Y, NMOS.B->GND
  const wire2 = async (a, b) => { await a.click(); await b.click(); };
  await wire2(pin("VDD", "Y"), gatePin("PMOS", "A"));
  await wire2(pin("A", "Y"), gatePin("PMOS", "G"));
  await wire2(pin("A", "Y"), gatePin("NMOS", "G"));
  await wire2(gatePin("PMOS", "B"), pin("Y", "A"));
  await wire2(gatePin("NMOS", "A"), pin("Y", "A"));
  await wire2(gatePin("NMOS", "B"), pin("GND", "Y"));
  await expect(page.locator("#wires path.wire:not(.wire-hit)")).toHaveCount(6);
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
  await expect(page.locator(".level-card", { hasText: "CMOS NAND" })).toBeEnabled();
});

test("NMOS switch solves with a resistor down to GND", async ({ page }) => {
  await unlockAll(page);
  await page.locator("#mode-cmos").click();
  await page.locator(".level-card", { hasText: "NMOS Switch" }).click();
  await expect(page.locator("#level-name")).toContainText("NMOS Switch");
  await page.locator('.pal-btn[data-type="NMOS"]').click();
  await page.locator('.pal-btn[data-type="RESISTOR"]').click();
  const pin = (name, p) => page.locator(`.cdev[data-name="${name}"] .pin[data-pin="${p}"]`);
  const nPin = (p) => page.locator(`.cdev.kind-NMOS .pin[data-pin="${p}"]`);
  const rPin = (p) => page.locator(`.cdev.kind-RESISTOR .pin[data-pin="${p}"]`);
  const wire2 = async (a, b) => { await a.click(); await b.click(); };
  await wire2(pin("VDD", "Y"), nPin("A"));
  await wire2(pin("A", "Y"), nPin("G"));
  await wire2(nPin("B"), pin("Y", "A"));
  await wire2(rPin("A"), nPin("B"));
  await wire2(rPin("B"), pin("GND", "Y"));
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
});

test("master sandbox switches benches and persists", async ({ page }) => {
  await page.locator("#mode-sandbox").click();
  await expect(page.locator(".level-card[data-bench]")).toHaveCount(4);
  // transistor bench: free CMOS parts
  await page.locator('.level-card[data-bench="cmos"]').click();
  await expect(page.locator('.pal-btn[data-type="NMOS"]')).toBeEnabled();
  await expect(page.locator('.pal-btn[data-type="IN"]')).toBeEnabled();
  await page.locator('.pal-btn[data-type="NMOS"]').click();
  await expect(page.locator(".cdev.kind-NMOS")).toHaveCount(1);
  // analog bench: free analog parts
  await page.locator("#mode-sandbox").click();
  await page.locator('.level-card[data-bench="analog"]').click();
  await expect(page.locator('.pal-btn[data-type="VSRC"]')).toBeEnabled();
  await page.locator('.pal-btn[data-type="OPAMP"]').click();
  await expect(page.locator(".cdev.kind-OPAMP")).toHaveCount(1);
  // gates bench still fine, and the pick persists across reload
  await page.locator("#mode-sandbox").click();
  await page.locator('.level-card[data-bench="gates"]').click();
  await page.locator('.pal-btn[data-type="AND"]').click();
  await expect(page.locator(".node.type-AND")).toHaveCount(1);
  await page.reload();
  await expect(page.locator("#mode-sandbox")).toHaveClass(/active/);
  await expect(page.locator('.level-card[data-bench="gates"]')).toHaveClass(/active/);
  await expect(page.locator(".node.type-AND")).toHaveCount(1);
});

test("Op-Amp Lab tab shows sources, rails and budgeted palette", async ({ page }) => {
  await page.locator("#mode-analog").click();
  await expect(page.locator("#level-name")).toContainText("O1. Voltage Follower");
  await expect(page.locator('.cdev[data-name="Vin"]')).toBeVisible();
  await expect(page.locator('.cdev[data-name="+12V"]')).toBeVisible();
  await expect(page.locator('.cdev[data-name="GND"]')).toBeVisible();
  await expect(page.locator('.cdev[data-name="Vin"] .pin')).toHaveCount(1);
  await expect(page.locator('.cdev[data-name="Vin"] .pin[data-pin="P"]')).toBeVisible();
  await expect(page.locator("#palette .pal-btn")).toHaveCount(3);
  await expect(page.locator('.pal-btn[data-type="OPAMP"]')).toBeEnabled();
  await expect(page.locator('.pal-btn[data-type="GND"]')).toBeEnabled();
  await expect(page.locator('.pal-btn[data-type="GND"]')).toContainText("free");
});

test("Voltage follower solves end-to-end (place, wire, check)", async ({ page }) => {
  await unlockAll(page);
  await page.locator("#mode-analog").click();
  await page.locator("#mode-analog").click();
  await expect(page.locator("#level-name")).toContainText("O1. Voltage Follower");
  await page.locator('.pal-btn[data-type="OPAMP"]').click();
  const pin = (name, p) => page.locator(`.cdev[data-name="${name}"] .pin[data-pin="${p}"]`);
  const opPin = (p) => page.locator(`.cdev.kind-OPAMP .pin[data-pin="${p}"]`);
  const wire2 = async (a, b) => { await a.click(); await b.click(); };
  await wire2(pin("Vin", "P"), opPin("+"));
  await wire2(opPin("OUT"), opPin("-"));
  await wire2(opPin("OUT"), pin("Out", "S"));
  await expect(page.locator("#wires path.wire:not(.wire-hit)")).toHaveCount(3);
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
  await expect(page.locator("#xfer path")).not.toHaveCount(0);
  await expect(page.locator(".level-card", { hasText: "Comparator" })).toBeEnabled();
});

test("a placed GND symbol grounds a node without using the bench ground", async ({ page }) => {
  await unlockAll(page);
  await page.locator("#mode-analog").click();
  await page.locator(".level-card", { hasText: "Non-inverting Amp" }).click();
  await expect(page.locator("#level-name")).toContainText("Non-inverting Amp");
  await page.locator('.pal-btn[data-type="OPAMP"]').click();
  await page.locator('.pal-btn[data-type="RES"]').click();
  await page.locator('.pal-btn[data-type="RES"]').click();
  await page.locator('.pal-btn[data-type="GND"]').click();
  const rin = page.locator(".cdev.kind-RES").nth(0);
  await rin.click();
  await rin.click();
  await expect(rin).toContainText("1k");
  await expect(page.locator(".cdev.kind-RES").nth(1)).toContainText("10k");
  const pin = (name, p) => page.locator(`.cdev[data-name="${name}"] .pin[data-pin="${p}"]`);
  const opPin = (p) => page.locator(`.cdev.kind-OPAMP .pin[data-pin="${p}"]`);
  const rPin = (n, p) => page.locator(".cdev.kind-RES").nth(n).locator(`.pin[data-pin="${p}"]`);
  const placedGnd = page.locator('.cdev.kind-GND:not([data-name="GND"]) .pin[data-pin="S"]');
  const wire2 = async (a, b) => { await a.click(); await b.click(); };
  await wire2(pin("Vin", "P"), opPin("+"));
  await wire2(rPin(0, "A"), opPin("-"));
  await wire2(rPin(0, "B"), placedGnd);
  await wire2(rPin(1, "A"), opPin("-"));
  await wire2(rPin(1, "B"), opPin("OUT"));
  await wire2(opPin("OUT"), pin("Out", "S"));
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
  await expect(page.locator("#level-budget")).toContainText("Parts used: 3");
});

test("free play opens every level and persists", async ({ page }) => {
  await expect(page.locator(".level-card").nth(1)).toBeDisabled();
  await page.locator("#freeplay").check();
  await expect(page.locator(".level-card").nth(1)).toBeEnabled();
  await expect(page.locator(".level-card").nth(112)).toBeEnabled();
  await page.locator(".level-card").nth(112).click();
  await expect(page.locator("#level-name")).toContainText("Flipped Parity");
  // CMOS Lab honors it too
  await page.locator("#mode-cmos").click();
  await expect(page.locator(".level-card", { hasText: "SR Latch" })).toBeEnabled();
  await page.locator(".level-card", { hasText: "SR Latch" }).click();
  await expect(page.locator("#level-name")).toContainText("SR Latch");
  // Op-Amp Lab too
  await page.locator("#mode-analog").click();
  await expect(page.locator(".level-card", { hasText: "Clipping Lab" })).toBeEnabled();
  // turning it off re-locks, and the flag survives reload
  await page.locator("#freeplay").uncheck();
  await page.locator("#mode-challenge").click();
  await expect(page.locator(".level-card").nth(1)).toBeDisabled();
  await page.locator("#freeplay").check();
  await page.reload();
  await expect(page.locator("#freeplay")).toBeChecked();
  await expect(page.locator(".level-card").nth(1)).toBeEnabled();
});

test("free play shows prev/next level buttons on each bench", async ({ page }) => {
  await expect(page.locator("#level-nav")).toBeHidden();
  await page.locator("#freeplay").check();
  await expect(page.locator("#level-nav")).toBeVisible();
  await expect(page.locator("#level-prev")).toBeDisabled();
  await expect(page.locator("#level-nav-pos")).toHaveText("Level 1 of 113");
  await page.locator("#level-next").click();
  await expect(page.locator("#level-nav-pos")).toHaveText("Level 2 of 113");
  await expect(page.locator("#level-name")).toContainText("2. ");
  await page.locator("#level-prev").click();
  await expect(page.locator("#level-nav-pos")).toHaveText("Level 1 of 113");
  await page.locator("#mode-cmos").click();
  await expect(page.locator("#level-nav-pos")).toHaveText("Level 1 of 16");
  await page.locator("#level-next").click();
  await expect(page.locator("#level-name")).toContainText("C2. ");
  await page.locator("#mode-sandbox").click();
  await expect(page.locator("#level-nav")).toBeHidden();
});

test("free play next-level button moves between levels on the phone layout", async ({ page }) => {
  await page.locator("#freeplay").check();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.locator("#level-nav")).toBeVisible();
  await page.locator("#level-next").click();
  await expect(page.locator("#level-nav-pos")).toHaveText("Level 2 of 113");
  await expect(page.locator("#level-name")).toContainText("2. ");
});

test("mode tabs switch cleanly with exactly one active", async ({ page }) => {
  const tabs = ["#mode-challenge", "#mode-cmos", "#mode-analog", "#mode-sandbox"];
  const activeCount = async () =>
    page.evaluate(() => document.querySelectorAll(".mode-btn.active").length);
  // Analog -> CMOS: the reported stickiness (tab highlight + transfer plot)
  await page.locator("#mode-analog").click();
  await expect(page.locator("#xfer-wrap")).toBeVisible();
  await page.locator("#mode-cmos").click();
  await expect(page.locator("#mode-analog")).not.toHaveClass(/active/);
  await expect(page.locator("#mode-cmos")).toHaveClass(/active/);
  await expect(page.locator("#xfer-wrap")).toBeHidden();
  await expect(await activeCount()).toBe(1);
  // full cycle back through every mode
  for (const tab of tabs) {
    await page.locator(tab).click();
    await expect(page.locator(tab)).toHaveClass(/active/);
    await expect(await activeCount()).toBe(1);
  }
  await expect(page.locator("#xfer-wrap")).toBeHidden();
});

test("logic probe watches a net live without affecting the solve", async ({ page }) => {
  // sandbox: probe follows the input toggle, on and off states obvious
  await page.locator("#mode-sandbox").click();
  await page.locator('.pal-btn[data-type="INPUT"]').click();
  await page.locator('.pal-btn[data-type="PROBE"]').click();
  const inp = (await page.locator(".node.type-INPUT").evaluateAll((els) => els.map((e) => e.dataset.id)))[0];
  const probe = (await page.locator(".node.type-PROBE").evaluateAll((els) => els.map((e) => e.dataset.id)))[0];
  await page.locator(`.node[data-id="${inp}"] .pin.out`).click();
  await page.locator(`.node[data-id="${probe}"] .pin.in[data-pin="0"]`).click();
  const lamp = page.locator(".node.type-PROBE .probe-led");
  await expect(lamp).toHaveText("0");
  await expect(page.locator(".node.type-PROBE")).not.toHaveClass(/on/);
  await page.locator(".node.type-INPUT").first().click();
  await expect(lamp).toHaveText("1");
  await expect(page.locator(".node.type-PROBE")).toHaveClass(/on/);
});

test("probes are free: unlimited and star-neutral in challenges", async ({ page }) => {
  await page.locator('.pal-btn[data-type="NOT"]').click();
  await page.locator('.pal-btn[data-type="PROBE"]').click();
  await page.locator('.pal-btn[data-type="PROBE"]').click();
  await expect(page.locator(".node.type-PROBE")).toHaveCount(2);
  await expect(page.locator('.pal-btn[data-type="PROBE"]')).toBeEnabled();
  // solve level 1 around the probes: A -> NOT -> Y, probe tapped on NOT
  const inId = await page.locator(".node.type-INPUT").first().getAttribute("data-id");
  const outId = await page.locator(".node.type-OUTPUT").first().getAttribute("data-id");
  const notId = await page.locator(".node.type-NOT").getAttribute("data-id");
  const probeId = await page.locator(".node.type-PROBE").first().getAttribute("data-id");
  const wire = async (a, b) => { await a.click(); await b.click(); };
  await wire(page.locator(`.node[data-id="${inId}"] .pin.out`), page.locator(`.node[data-id="${notId}"] .pin.in[data-pin="0"]`));
  await wire(page.locator(`.node[data-id="${notId}"] .pin.out`), page.locator(`.node[data-id="${outId}"] .pin.in[data-pin="0"]`));
  await wire(page.locator(`.node[data-id="${notId}"] .pin.out`), page.locator(`.node[data-id="${probeId}"] .pin.in[data-pin="0"]`));
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("★★★");
});

test("Clocked tab shows clock terminals and traces", async ({ page }) => {
  await page.locator("#mode-clocked").click();
  await expect(page.locator("#level-name")).toContainText("K1. Blink");
  await expect(page.locator("#nodes .node.type-CLOCK")).toHaveCount(1);
  await expect(page.locator("#trace-view")).toBeVisible();
  await expect(page.locator("#traces path")).not.toHaveCount(0);
  await expect(page.locator("#t-scrub")).toBeVisible();
  // K1 regression: probe is a separate Y terminal (not shadowing CLK).
  // Wire CLK -> Y and the level must solve starting-low.
  const clkId = await page.locator(".node.type-CLOCK").getAttribute("data-id");
  const outId = await page.locator(".node.type-OUTPUT").getAttribute("data-id");
  await page.locator(`.node[data-id="${clkId}"] .pin.out`).click();
  await page.locator(`.node[data-id="${outId}"] .pin.in[data-pin="0"]`).click();
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
});

test("Divide-by-2 solves end-to-end (toggle HI, wire, check)", async ({ page }) => {
  await unlockAll(page);
  await page.locator("#mode-clocked").click();
  await page.locator(".level-card", { hasText: "Divide by 2" }).click();
  await expect(page.locator("#level-name")).toContainText("Divide by 2");
  // HI is the logic-high input: toggle it to 1
  await page.locator('.node[data-id]').first().waitFor();
  const hiId = await page.locator(".node.type-INPUT").getAttribute("data-id");
  await page.locator(`.node[data-id="${hiId}"]`).click();
  await page.locator('.pal-btn[data-type="TFF"]').click();
  const tffId = await page.locator(".node.type-TFF").getAttribute("data-id");
  const outId = await page.locator(".node.type-OUTPUT").getAttribute("data-id");
  const clkId = await page.locator(".node.type-CLOCK").getAttribute("data-id");
  const wire = async (a, b) => { await a.click(); await b.click(); };
  await wire(
    page.locator(`.node[data-id="${hiId}"] .pin.out`),
    page.locator(`.node[data-id="${tffId}"] .pin.in[data-pin="0"]`)
  );
  await wire(
    page.locator(`.node[data-id="${clkId}"] .pin.out`),
    page.locator(`.node[data-id="${tffId}"] .pin.in[data-pin="1"]`)
  );
  await wire(
    page.locator(`.node[data-id="${tffId}"] .pin.out[data-pin="0"]`),
    page.locator(`.node[data-id="${outId}"] .pin.in[data-pin="0"]`)
  );
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
  await expect(page.locator(".level-card", { hasText: "Divide by 4" })).toBeEnabled();
});

test("Clocked bench appears in master sandbox", async ({ page }) => {
  await page.locator("#mode-sandbox").click();
  await page.locator('.level-card[data-bench="clocked"]').click();
  await expect(page.locator('.pal-btn[data-type="DFF"]')).toBeEnabled();
  await expect(page.locator("#trace-view")).toBeVisible();
  await page.locator('.pal-btn[data-type="CLOCK"]').click();
  await expect(page.locator(".node.type-CLOCK")).toHaveCount(1);
});

test("7-seg display tracks the BCD input digit", async ({ page }) => {
  await unlockAll(page);
  await page.locator("#mode-challenge").click();
  await page.locator(".level-card", { hasText: "7-seg E" }).click();
  await expect(page.locator("#level-name")).toContainText("7-seg E");
  await expect(page.locator("#seg-display")).toBeVisible();
  // inputs default 0000 -> digit 0; E is on for 0
  await expect(page.locator('#seg-display [data-seg="e"]')).toHaveClass(/seg-on/);
  await expect(page.locator('#seg-display [data-seg="e"]')).toHaveClass(/seg-target/);
  await expect(page.locator("#seg-display")).toContainText("input digit: 0");
  // toggle w (8s) -> digit 8; E is on for 8
  const wId = await page.locator(".node.type-INPUT").first().getAttribute("data-id");
  await page.locator(`.node[data-id="${wId}"]`).click();
  await expect(page.locator("#seg-display")).toContainText("input digit: 8");
  await expect(page.locator('#seg-display [data-seg="e"]')).toHaveClass(/seg-on/);
  // toggle x too -> digit 12 (invalid BCD) -> blank
  const xId = await page.locator(".node.type-INPUT").nth(1).getAttribute("data-id");
  await page.locator(`.node[data-id="${xId}"]`).click();
  await expect(page.locator("#seg-display")).toContainText("invalid BCD");
  await expect(page.locator('#seg-display [data-seg="e"]')).toHaveClass(/seg-off/);
});

test("7-seg C solves end-to-end (¬y ∨ z ∨ x)", async ({ page }) => {
  await unlockAll(page);
  await page.locator("#mode-challenge").click();
  await page.locator(".level-card", { hasText: "7-seg C" }).click();
  await page.locator('.pal-btn[data-type="NOT"]').click();
  await page.locator('.pal-btn[data-type="OR"]').click();
  await page.locator('.pal-btn[data-type="OR"]').click();
  const inIds = await page.locator(".node.type-INPUT").evaluateAll((els) => els.map((e) => e.dataset.id));
  const [wId, xId, yId, zId] = inIds; // inputs order w,x,y,z
  void wId;
  const outId = await page.locator(".node.type-OUTPUT").getAttribute("data-id");
  const notId = await page.locator(".node.type-NOT").getAttribute("data-id");
  const orIds = await page.locator(".node.type-OR").evaluateAll((els) => els.map((e) => e.dataset.id));
  const wire = async (a, b) => { await a.click(); await b.click(); };
  const outPin = (id) => page.locator(`.node[data-id="${id}"] .pin.out`);
  const inPin = (id, p) => page.locator(`.node[data-id="${id}"] .pin.in[data-pin="${p}"]`);
  await wire(outPin(yId), inPin(notId, 0));
  await wire(outPin(notId), inPin(orIds[0], 0));
  await wire(outPin(zId), inPin(orIds[0], 1));
  await wire(outPin(orIds[0]), inPin(orIds[1], 0));
  await wire(outPin(xId), inPin(orIds[1], 1));
  await wire(outPin(orIds[1]), inPin(outId, 0));
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
});

test("mobile layout: bench first, tabs switch the panels below it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  const y = (s) => page.evaluate((sel) => document.querySelector(sel).getBoundingClientRect().y, s);
  const cs = (s) => page.evaluate((sel) => getComputedStyle(document.querySelector(sel)).touchAction, s);
  expect(await y("#canvas")).toBeLessThan(await y(".phone-tabs"));
  expect(await y("#canvas")).toBeLessThan(844);
  expect(await cs("#canvas")).toBe("pan-x pan-y");
  expect(await cs(".node")).toBe("none");

  await expect(page.locator("#level-name")).toBeVisible();
  await expect(page.locator(".sidebar")).toBeHidden();
  await page.locator('.phone-tab[data-tab="table"]').click();
  await expect(page.locator("#truth-table")).toBeVisible();
  await expect(page.locator("#level-name")).toBeHidden();
  await page.locator('.phone-tab[data-tab="levels"]').click();
  await expect(page.locator(".sidebar")).toBeVisible();
  expect(await y("#canvas")).toBeLessThan(await y(".sidebar"));
});

test("mobile menu opens the modes and closes after choosing one", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.locator("#menu-sheet")).toBeHidden();
  await page.locator("#menu-btn").click();
  await expect(page.locator("#mode-cmos")).toBeVisible();
  await page.locator("#mode-cmos").click();
  await expect(page.locator(".topbar")).not.toHaveClass(/menu-open/);
  await expect(page.locator("#menu-mode")).toHaveText("CMOS Lab");
});

test.describe("touch wiring", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("tap output pin then input pin wires and solves", async ({ page }) => {
    await page.locator('.pal-btn[data-type="NOT"]').tap();
    const inId = await page.locator(".node.type-INPUT").first().getAttribute("data-id");
    const notId = await page.locator(".node.type-NOT").getAttribute("data-id");
    const outId = await page.locator(".node.type-OUTPUT").first().getAttribute("data-id");
    await page.locator(`.node[data-id="${inId}"] .pin.out`).tap();
    await expect(page.locator("#status")).toContainText("Output selected");
    await page.locator(`.node[data-id="${notId}"] .pin.in[data-pin="0"]`).tap();
    await expect(page.locator("#wires path.wire:not(.wire-hit):not(.pending-ghost)")).toHaveCount(1);
    await page.locator(`.node[data-id="${notId}"] .pin.out`).tap();
    await page.locator(`.node[data-id="${outId}"] .pin.in[data-pin="0"]`).tap();
    await expect(page.locator("#wires path.wire:not(.wire-hit):not(.pending-ghost)")).toHaveCount(2);
    await page.locator("#check-btn").tap();
    await expect(page.locator("#check-results")).toContainText("Solved!");
  });

  test("tap beside an input pin on the gate body wires that pin", async ({ page }) => {
    await unlockAll(page);
    await page.locator('.phone-tab[data-tab="levels"]').tap();
    await page.locator('.level-card[aria-label*="Level 2: AND Gate"]').tap();
    await page.locator('.pal-btn[data-type="AND"]').tap();
    const andId = await page.locator(".node.type-AND").getAttribute("data-id");
    const inIds = await page.locator(".node.type-INPUT").evaluateAll((els) => els.map((e) => e.dataset.id));
    const outId = await page.locator(".node.type-OUTPUT").first().getAttribute("data-id");
    const center = async (sel) => {
      const b = await page.locator(sel).boundingBox();
      return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    };
    const tapBodyBeside = async (pinSel) => {
      const c = await center(pinSel);
      await page.touchscreen.tap(c.x + 6, c.y);
    };
    await page.touchscreen.tap(...Object.values(await center(`.node[data-id="${inIds[0]}"] .pin.out`)));
    await tapBodyBeside(`.node[data-id="${andId}"] .pin.in[data-pin="0"]`);
    await expect(page.locator("#wires path.wire:not(.wire-hit):not(.pending-ghost)")).toHaveCount(1);
    await page.touchscreen.tap(...Object.values(await center(`.node[data-id="${inIds[1]}"] .pin.out`)));
    await tapBodyBeside(`.node[data-id="${andId}"] .pin.in[data-pin="1"]`);
    await expect(page.locator("#wires path.wire:not(.wire-hit):not(.pending-ghost)")).toHaveCount(2);
    await page.touchscreen.tap(...Object.values(await center(`.node[data-id="${andId}"] .pin.out`)));
    await page.touchscreen.tap(...Object.values(await center(`.node[data-id="${outId}"] .pin.in[data-pin="0"]`)));
    await expect(page.locator("#wires path.wire:not(.wire-hit):not(.pending-ghost)")).toHaveCount(3);
    await page.locator("#check-btn").tap();
    await expect(page.locator("#check-results")).toContainText("Solved!");
  });

  test("tapping a wire shows an × badge that deletes it", async ({ page }) => {
    await page.locator('.pal-btn[data-type="NOT"]').tap();
    const inId = await page.locator(".node.type-INPUT").first().getAttribute("data-id");
    const notId = await page.locator(".node.type-NOT").getAttribute("data-id");
    await page.locator(`.node[data-id="${inId}"] .pin.out`).tap();
    await page.locator(`.node[data-id="${notId}"] .pin.in[data-pin="0"]`).tap();
    // freshly wired -> already selected with badge
    await expect(page.locator(".wire-del")).toBeVisible();
    await expect(page.locator("#status")).toContainText("Wired.");
    await page.locator(".wire-del").tap();
    await expect(page.locator("#wires path.wire:not(.wire-hit):not(.pending-ghost)")).toHaveCount(0);
    await expect(page.locator("#status")).toContainText("Wire removed");
    // re-wire, deselect via background, re-select by tapping the wire
    await page.locator(`.node[data-id="${inId}"] .pin.out`).tap();
    await page.locator(`.node[data-id="${notId}"] .pin.in[data-pin="0"]`).tap();
    const canvasBox = await page.locator("#canvas").boundingBox();
    await page.locator("#canvas").tap({
      position: { x: Math.round(canvasBox.width * 0.92), y: Math.round(canvasBox.height * 0.92) },
    });
    await expect(page.locator(".wire-del")).toBeHidden();
    await page.locator("#wires path.wire-hit").first().tap();
    await expect(page.locator(".wire-del")).toBeVisible();
    await expect(page.locator("#status")).toContainText("Wire selected");
  });
});

test("reset button clears a placed gate", async ({ page }) => {
  await page.locator('.pal-btn[data-type="NOT"]').click();
  await expect(page.locator(".node.type-NOT")).toHaveCount(1);
  await page.locator("#reset-btn").click();
  await expect(page.locator(".node.type-NOT")).toHaveCount(0);
  await expect(page.locator("#level-budget")).toContainText("Gates used: 0");
  await expect(page.locator("#status")).toContainText("Bench cleared");
});

test("gate output pins show live 0/1 and unconnected outputs show green/grey stub wires", async ({ page }) => {
  await page.locator('.pal-btn[data-type="NOT"]').click();
  const inId = await nodeId(page, ".node.type-INPUT");
  const notId = await nodeId(page, ".node.type-NOT");
  // Unconnected NOT has input 0 -> output 1 -> pin shows "1", green stub wire visible
  const outPin = page.locator(`.node[data-id="${notId}"] .pin.out`);
  await expect(outPin).toHaveText("1");
  await expect(outPin).toHaveClass(/v1/);
  const stub = page.locator(`#wires path.wire-stub[data-node="${notId}"]`);
  await expect(stub).toHaveCount(1);
  await expect(stub).toHaveClass(/v1/);
  // Wire A -> NOT, toggle A=1 -> NOT outputs 0 -> pin shows "0", stub turns v0
  await wire(page, inId, notId, 0);
  await page.locator(`.node[data-id="${inId}"]`).click();
  await expect(outPin).toHaveText("0");
  await expect(outPin).toHaveClass(/v0/);
  await expect(stub).toHaveClass(/v0/);
  // Connecting NOT -> Y removes NOT's stub wire
  const outId = await nodeId(page, ".node.type-OUTPUT");
  await wire(page, notId, outId, 0);
  await expect(stub).toHaveCount(0);
});

test("drag gate from palette drops it at target coordinates on canvas", async ({ page }) => {
  const pal = await page.locator('.pal-btn[data-type="NOT"]').boundingBox();
  const canvas = await page.locator("#canvas").boundingBox();
  const dropX = canvas.x + canvas.width * 0.6;
  const dropY = canvas.y + canvas.height * 0.55;
  await page.mouse.move(pal.x + pal.width / 2, pal.y + pal.height / 2);
  await page.mouse.down();
  await page.mouse.move(dropX, dropY, { steps: 8 });
  await expect(page.locator(".pal-drag-ghost")).toBeVisible();
  await page.mouse.up();
  await expect(page.locator(".pal-drag-ghost")).toHaveCount(0);
  await expect(page.locator(".node.type-NOT")).toHaveCount(1);
  const box = await page.locator(".node.type-NOT").boundingBox();
  expect(Math.abs(box.x + box.width / 2 - dropX)).toBeLessThan(25);
  expect(Math.abs(box.y + box.height / 2 - dropY)).toBeLessThan(25);
});

test("toolbar Check button lights ready when solved live and quick-start dismisses", async ({ page }) => {
  await expect(page.locator("#quickstart")).toBeVisible();
  await expect(page.locator("#bench-check-btn")).not.toHaveClass(/ready/);
  await page.locator('.pal-btn[data-type="NOT"]').click();
  const inId = await nodeId(page, ".node.type-INPUT");
  const outId = await nodeId(page, ".node.type-OUTPUT");
  const notId = await nodeId(page, ".node.type-NOT");
  await wire(page, inId, notId, 0);
  await wire(page, notId, outId, 0);
  await expect(page.locator("#bench-check-btn")).toHaveClass(/ready/);
  await page.locator("#bench-check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
  await expect(page.locator("#quickstart")).toBeHidden();
});

test("flat +3 unlocking after OR opens Meet XOR, XOR From Scratch, and Meet NAND", async ({ page }) => {
  // Seed unlock up to Level 3 (OR Gate)
  await page.evaluate(() =>
    localStorage.setItem(
      "circuitcoder.v1",
      JSON.stringify({ unlocked: 3, stars: { not: 3, and: 3 }, sandbox: null })
    )
  );
  await page.reload();
  await page.locator(".level-card").nth(2).click();
  await expect(page.locator("#level-name")).toContainText("3. OR Gate");
  await page.locator('.pal-btn[data-type="OR"]').click();
  const inputs = await page.locator(".node.type-INPUT").evaluateAll((els) => els.map((e) => e.dataset.id));
  const orId = await nodeId(page, ".node.type-OR");
  const outId = await nodeId(page, ".node.type-OUTPUT");
  await wire(page, inputs[0], orId, 0);
  await wire(page, inputs[1], orId, 1);
  await wire(page, orId, outId, 0);
  await page.locator("#bench-check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
  // Levels 4 (Meet XOR), 5 (XOR From Scratch), and 6 (Meet NAND) are all unlocked
  await expect(page.locator(".level-card").nth(3)).toBeEnabled();
  await expect(page.locator(".level-card").nth(4)).toBeEnabled();
  await expect(page.locator(".level-card").nth(5)).toBeEnabled();
  await expect(page.locator(".level-card").nth(6)).toBeDisabled();
});

test("post-solve simplification steps and par solution preview/restore work", async ({ page }) => {
  await unlockAll(page);
  await page.locator(".level-card", { hasText: "XOR From Scratch" }).click();
  // Before solving, post-solve panel is hidden
  await expect(page.locator("#post-solve")).toBeHidden();
  // Solve with an over-par 6-gate circuit (classic 5-gate XOR + 1 unused NOT gate)
  for (const t of ["NOT", "NOT", "NOT", "AND", "AND", "OR"]) {
    await page.locator(`.pal-btn[data-type="${t}"]`).click();
  }
  const ins = await page.locator(".node.type-INPUT").evaluateAll((els) => els.map((e) => e.dataset.id));
  const nots = await page.locator(".node.type-NOT").evaluateAll((els) => els.map((e) => e.dataset.id));
  const ands = await page.locator(".node.type-AND").evaluateAll((els) => els.map((e) => e.dataset.id));
  const orId = await nodeId(page, ".node.type-OR");
  const outId = await nodeId(page, ".node.type-OUTPUT");
  await wire(page, ins[0], nots[0], 0);
  await wire(page, ins[1], nots[1], 0);
  await wire(page, ins[0], ands[0], 0);
  await wire(page, nots[1], ands[0], 1);
  await wire(page, nots[0], ands[1], 0);
  await wire(page, ins[1], ands[1], 1);
  await wire(page, ands[0], orId, 0);
  await wire(page, ands[1], orId, 1);
  await wire(page, orId, outId, 0);
  await page.locator("#check-btn").click();
  await expect(page.locator("#check-results")).toContainText("Solved!");
  await expect(page.locator("#post-solve")).toBeVisible();
  // Open reduction walkthrough: flags 1 unused gate on step 2
  await page.locator("#reduce-toggle-btn").click();
  await expect(page.locator(".reduce-card")).toContainText("6 gates");
  await page.locator(".reduce-nav button", { hasText: "Next" }).click();
  await expect(page.locator(".reduce-card")).toContainText("Remove 1 unused gate");
  await expect(page.locator(`.node[data-id="${nots[2]}"]`)).toHaveClass(/reduce-hl/);
  // Preview par solution (5 gates), test an input live, then restore user's 6-gate circuit
  await page.locator("#par-toggle-btn").click();
  await expect(page.locator("#par-banner")).toBeVisible();
  await expect(page.locator("#level-budget")).toContainText("Gates used: 5");
  await page.locator("#par-restore-btn").click();
  await expect(page.locator("#par-banner")).toBeHidden();
  await expect(page.locator("#level-budget")).toContainText("Gates used: 6");
});

test("clocked mode reset reloads terminals instead of wiping them", async ({ page }) => {
  await page.locator("#mode-clocked").click();
  await expect(page.locator("#level-name")).toContainText("K1. Blink");
  await page.locator("#reset-btn").click();
  await expect(page.locator("#nodes .node.type-CLOCK")).toHaveCount(1);
  await expect(page.locator("#nodes .node.type-OUTPUT")).toHaveCount(1);
});

test("De Morgan's Laws hint banner shows every time OR from NAND opens", async ({ page }) => {
  await expect(page.locator("#concept-hint")).toBeHidden();
  await unlockAll(page);
  await page.locator(".level-card", { hasText: "De Morgan's trick" }).click();
  await expect(page.locator("#concept-hint")).toBeVisible();
  await expect(page.locator("#concept-hint")).toHaveClass(/quickstart/);
  await expect(page.locator("#concept-hint-title")).toContainText("De Morgan's Laws");
  await expect(page.locator("#concept-hint-body")).toContainText("not (both A and B)");
  await expect(page.locator("#concept-hint-formulas")).toBeVisible();
  await expect(page.locator("#concept-hint-formulas")).toContainText("¬(A ∧ B) = ¬A ∨ ¬B");
  await expect(page.locator("#concept-hint-formulas")).toContainText("¬(A ∨ B) = ¬A ∧ ¬B");
  // Dismissible for this visit...
  await page.locator("#concept-hint-close").click();
  await expect(page.locator("#concept-hint")).toBeHidden();
  // ...but reopening the level brings it back.
  await page.locator(".level-card", { hasText: "NOT Trader" }).click();
  await expect(page.locator("#concept-hint")).toBeHidden();
  await page.locator(".level-card", { hasText: "De Morgan's trick" }).click();
  await expect(page.locator("#concept-hint")).toBeVisible();
  // The close control is a real, easy-to-hit button...
  const closeBox = await page.locator("#concept-hint-close").boundingBox();
  expect(closeBox.width).toBeGreaterThan(60);
  // ...and Escape also dismisses it.
  await page.keyboard.press("Escape");
  await expect(page.locator("#concept-hint")).toBeHidden();
  // Reopening the same level restores it.
  await page.locator(".level-card", { hasText: "De Morgan's trick" }).click();
  await expect(page.locator("#concept-hint")).toBeVisible();
});

test("reset progress modal erases stars and unlocks back to Level 1", async ({ page }) => {
  await solveLevel1(page);
  await expect(page.locator(".level-card").nth(1)).toBeEnabled();
  await expect(page.locator(".level-card").nth(0)).toContainText("★★★");
  await page.locator("#reset-progress-btn").click();
  await expect(page.locator("#reset-modal")).toBeVisible();
  await page.locator("#reset-confirm-btn").click();
  await expect(page.locator("#reset-modal")).toBeHidden();
  await expect(page.locator(".level-card").nth(1)).toBeDisabled();
  await expect(page.locator(".level-card").nth(0)).toContainText("☆☆☆");
  await expect(page.locator("#status")).toContainText("All progress reset");
  await page.reload();
  await expect(page.locator(".level-card").nth(1)).toBeDisabled();
});
