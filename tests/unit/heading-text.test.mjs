// The heading colours the card sets over the sky (SF.headingText): readable
// (contrast at least 4.5) against the sky's top colour in every weather, band and
// phase that sets them. Night: light; dusk: light or dark by the sky's top.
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
  test("dusk: title and subtitle reach 4.5 on the sky's top in every weather and band", () => {
    const seen = new Set();
    for (const f of FAMILIES) for (const b of SF.ORDER) {
      const sky = SF.sky(f, b, "dusk"), c = SF.headingText(sky);
      seen.add(c.title);
      for (const k of ["title", "subtitle"]) assert.ok(SF.contrast(c[k], sky.stops[0]) >= 4.5, `${f} ${b} dusk ${k}: ${c[k]} on ${sky.stops[0]}`);
    }
    assert.equal(seen.size, 2, "light on dark dusk skies, dark on light ones");
  });
  test("other phases leave the theme's colours", () => {
    for (const ph of ["dawn", "morning", "afternoon"]) assert.equal(SF.headingText(SF.sky("clear", "mild", ph)), null);
  });
});
