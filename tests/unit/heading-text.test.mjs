// The heading colours over the sky (#118) and the sky held to them
// (SF.shown, SKY_COLOUR.hold). Headings scroll over the whole screen, so one
// colour has to read all over it: white over a night, a storm and every sky
// of the dark theme, black over the light theme's days, and every colour the
// sky is drawn with stays on its side of the middle. The drawn pixels are
// checked in Chromium (demo.test.mjs, "the whole sky holds").
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "./env.mjs";

const { SF, SKY_COLOUR, SKY_PAINTER } = T;
const W = [255, 255, 255], K = [0, 0, 0];
// Every sky the card can draw, at the ends of its strengths too.
function* skies() {
  for (const dark of [false, true]) for (const family of Object.keys(SF.BASE)) for (const band of SF.ORDER) for (const phase of SF.PHASES) for (const [bandStrength, phaseStrength] of [[1, 1], [1.6, 1.6], [0.5, 0.3], [1.6, 0.3]]) {
    yield { sky: SF.shown(SF.sky(family, band, phase, { bandStrength, phaseStrength }), dark), dark, name: `${dark ? "dark" : "light"} ${family} ${band} ${phase} ${bandStrength}/${phaseStrength}` };
  }
}

describe("the headings' colour (SF.shown)", () => {
  test("white over nights, storms and the dark theme, black over the light theme's days", () => {
    for (const { sky, dark, name } of skies()) {
      const white = dark || sky.night || sky.family === "storm";
      assert.equal(sky.head, white ? SF.HEAD_LIGHT : SF.HEAD_DARK, name);
      assert.equal(sky.ink, white ? "light" : "dark", name);
    }
  });
  test("it reads at 3:1 or more over every colour the sky and its clouds are drawn with", () => {
    for (const { sky, name } of skies()) {
      const ink = sky.ink === "light" ? W : K, stops = sky.stops.map(SF.hex2rgb), t = SKY_PAINTER.tones(sky, stops);
      for (const [k, c] of [...stops.map((c, i) => [`stop ${i}`, c]), ["cl", t.cl], ["cb", t.cb], ["cs", t.cs], ["mist", t.mist]]) {
        assert.ok(SF.ratio(ink, c) >= 3, `${name}: ${k} ${c} at ${SF.ratio(ink, c).toFixed(2)}`);
      }
    }
  });
  test("a colour already on its side is left alone; one that is not moves just enough", () => {
    assert.deepEqual(SKY_COLOUR.hold([200, 210, 220], "dark"), [200, 210, 220]);
    assert.deepEqual(SKY_COLOUR.hold([20, 30, 40], "light"), [20, 30, 40]);
    const up = SKY_COLOUR.lum(SKY_COLOUR.hold([10, 20, 60], "dark")), down = SKY_COLOUR.lum(SKY_COLOUR.hold(W, "light"));
    assert.ok(up >= 0.13 && up < 0.15, `${up}`);
    assert.ok(down <= 0.235 && down > 0.2, `${down}`);
  });
  test("the css is the gradient of the stops shown; the theme dims a day, not a night", () => {
    for (const { sky, name } of skies()) assert.equal(sky.css, SF.gradient(sky.stops), name);
    const at = (phase, dark) => SF.shown(SF.sky("clear", "cool", phase), dark).css;
    assert.equal(at("night", true), at("night", false));
    assert.notEqual(at("afternoon", true), at("afternoon", false));
  });
  test("SF.ratio is SF.contrast on [r, g, b]", () => {
    for (const [a, b] of [["#000000", "#ffffff"], ["#5e5e5e", "#d8eefa"], ["#123456", "#abcdef"]]) assert.ok(Math.abs(SF.ratio(SF.hex2rgb(a), SF.hex2rgb(b)) - SF.contrast(a, b)) < 1e-9);
  });
});
