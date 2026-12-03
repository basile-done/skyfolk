// The heading colours the card sets over the sky (SF.headingText). Night: light,
// readable (contrast at least 4.5) on the sky's top colour. Dusk: light or dark,
// whichever reads better over every stop of the sky, only when it reaches 4.5 on
// all of them; otherwise the theme's own colours.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "./env.mjs";

const { SF } = T;
const FAMILIES = Object.values(SF.FAMILY).filter((f, i, a) => a.indexOf(f) === i);

describe("heading colours over the sky", () => {
  test("night: title and subtitle are light and reach 4.5 on the sky's top", () => {
    for (const f of FAMILIES) for (const b of SF.ORDER) {
      const sky = SF.sky(f, b, "night"), c = SF.headingText(sky);
      for (const k of ["title", "subtitle"]) assert.ok(SF.contrast(c[k], sky.stops[0]) >= 4.5, `${f} ${b} night ${k}`);
    }
  });
  test("dusk: light or dark only where it reaches 4.5 on every stop of the sky, else the theme's own", () => {
    const seen = new Set();
    let kept = 0;
    for (const f of FAMILIES) for (const b of SF.ORDER) {
      const sky = SF.sky(f, b, "dusk"), c = SF.headingText(sky);
      const worst = (col) => Math.min(...sky.stops.map((s) => SF.contrast(col, s)));
      if (!c) {
        kept++;
        for (const col of ["#ffffff", "#000000"]) assert.ok(worst(col) < 4.5, `${f} ${b} dusk: ${col} would have read`);
        continue;
      }
      seen.add(c.title);
      for (const k of ["title", "subtitle"]) assert.ok(worst(c[k]) >= 4.5, `${f} ${b} dusk ${k}: ${c[k]} on ${sky.stops.join(", ")}`);
    }
    assert.deepEqual([...seen], ["#000000"], "dark on today's dusk skies where one colour reads all the way down");
    assert.ok(kept > 0 && kept < FAMILIES.length * SF.ORDER.length, "the storm's dusk keeps the theme's colours");
    assert.equal(SF.headingText(SF.sky("storm", "mild", "dusk")), null);
    assert.equal(SF.headingText(SF.sky("clear", "hot", "dusk")).title, "#000000", "not white, which falls to 1.7 on the sky's middle");
  });
  test("other phases leave the theme's colours", () => {
    for (const ph of ["dawn", "morning", "afternoon"]) assert.equal(SF.headingText(SF.sky("clear", "mild", ph)), null);
  });
});
