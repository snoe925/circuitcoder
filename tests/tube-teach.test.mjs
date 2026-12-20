import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  tubeInternalsSvg, tubeChartSvg, tubeTeachHtml, isTubeTeachLevel,
} from "../src/tube-teach.js";

describe("tube teach graphics", () => {
  it("internals SVG labels the three electrodes", () => {
    const svg = tubeInternalsSvg();
    assert.match(svg, /plate A/);
    assert.match(svg, /grid G/);
    assert.match(svg, /cathode B/);
    assert.match(svg, /heater/);
    assert.match(svg, /\+24V/);
  });

  it("chart SVG marks cutoff and conducting regions", () => {
    const svg = tubeChartSvg();
    assert.match(svg, /CUTOFF/);
    assert.match(svg, /CONDUCTING/);
    assert.match(svg, /polyline/);
  });

  it("teach HTML opens when asked and closes by default", () => {
    assert.match(tubeTeachHtml({ open: true }), /<details[^>]* open/);
    assert.doesNotMatch(tubeTeachHtml(), /<details[^>]* open/);
    assert.match(tubeTeachHtml(), /Inside the tube/);
  });

  it("explains the pentode and the bench-lit heater", () => {
    const html = tubeTeachHtml();
    assert.match(html, /pentode/);
    assert.match(html, /control grid/);
    assert.match(html, /screen/);
    assert.match(html, /suppressor/);
    assert.match(html, /bench keeps every heater lit/);
    assert.match(tubeInternalsSvg(), /bench-lit/);
  });

  it("isTubeTeachLevel keys off teach or Tubes tag", () => {
    assert.equal(isTubeTeachLevel({ teach: "tube" }), true);
    assert.equal(isTubeTeachLevel({ tag: "Tubes" }), true);
    assert.equal(isTubeTeachLevel({ tag: "History" }), false);
    assert.equal(isTubeTeachLevel(null), false);
  });
});
