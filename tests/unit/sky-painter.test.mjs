// The painted sky (src/core/11-sky-painter.js) and what the card does with
// it: which elements each sky has, their speeds, the night's stars and moon
// behind the clouds, a repaint only when the sky or the screen changes, and
// a browser without a canvas. The canvas here is a stand-in that takes every
// drawing call; what the picture looks like is not tested.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import { T, events, fake } from "./env.mjs";

const { SF, SKY_PAINTER } = T, C = T.SkyfolkCard;
const real = fake.doc.createElement;
const context = () => new Proxy({}, { get: (t, k) => (k in t ? t[k] : k === "createImageData" || k === "getImageData" ? (...a) => ({ data: new Uint8ClampedArray(a.at(-2) * a.at(-1) * 4) }) : /^create.*Gradient$/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: (t, k, v) => { t[k] = v; return true; } });
const canvas = (tag) => { const e = real(tag); if (tag === "canvas") { const g = context(); e.getContext = () => g; e.toDataURL = () => "data:image/png;base64,x"; } return e; };
const paint = (condition, phase = "afternoon", band = "cool", { dark = false, intensity = 1, vw = 390, vh = 844 } = {}) =>
  SKY_PAINTER.paint({ sky: SF.shown(SF.sky(SF.FAMILY[condition], band, phase), dark), condition, intensity, vw, vh });
const kinds = (els) => els.map((e) => e.className.replace(/^l /, ""));
const css = (e, k) => new RegExp(`${k}:([^;]+)`).exec(e.style.cssText)[1];

describe("the painted sky (SKY_PAINTER)", () => {
  before(() => { fake.doc.createElement = canvas; });
  after(() => { fake.doc.createElement = real; });

  test("what each sky is made of: one still picture, and only what moves over it", () => {
    const want = {
      sunny: "still,sun", partlycloudy: "still,cloud,cloud", windy: "still,cloud,cloud,cloud", cloudy: "still,cloud",
      rainy: "still,cloud,rain,rain b", pouring: "still,cloud,rain,rain b", hail: "still,cloud,rain,rain b,snow hail", "snowy-rainy": "still,cloud,rain,rain b,snow sleet",
      "lightning-rainy": "still,cloud,rain,rain b,flash", snowy: "still,cloud,snow,snow b", fog: "still,cloud,cloud", exceptional: "still",
    };
    for (const [c, w] of Object.entries(want)) assert.equal(kinds(paint(c)).join(), w, c);
    assert.equal(kinds(paint("sunny", "dusk")).join(), "still", "the low sun is in the picture: nothing moves");
    assert.equal(kinds(paint("rainy", "afternoon", "freezing")).join(), "still,cloud,rain,rain b,snow sleet", "freezing rain has sleet in it");
    assert.equal(kinds(paint("sunny", "afternoon", "hot")).join(), "still,sun,shimmer");
    assert.equal(kinds(paint("partlycloudy", "night", "hot")).join(), "still,cloud,cloud", "no shimmer at night");
    assert.deepEqual(paint("clear-night", "night"), [], "a clear night has no clouds to paint");
    assert.equal(kinds(paint("clear-night", "night", "freezing")).join(), "aurora");
  });
  test("intensity speeds up all that falls and drifts; windy clouds drift faster; warm drops fall faster", () => {
    const rain = (...a) => paint(...a).find((e) => /rain/.test(e.className)), cloud = (...a) => paint(...a).find((e) => /cloud/.test(e.className));
    const sec = (e, k) => parseFloat(css(e, k));
    assert.ok(Math.abs(sec(rain("rainy", "afternoon", "cool", { intensity: 1.5 }), "--sf-fall") * 1.5 - sec(rain("rainy"), "--sf-fall")) < 0.02);
    assert.ok(Math.abs(sec(cloud("cloudy", "afternoon", "cool", { intensity: 0.5 }), "--sf-drift") * 0.5 - sec(cloud("cloudy"), "--sf-drift")) < 0.2);
    assert.ok(sec(cloud("windy"), "--sf-drift") < sec(cloud("partlycloudy"), "--sf-drift") / 2);
    assert.ok(sec(rain("pouring"), "--sf-fall") < sec(rain("rainy"), "--sf-fall"));
    assert.ok(sec(rain("rainy", "afternoon", "hot"), "--sf-fall") < sec(rain("rainy", "afternoon", "cold"), "--sf-fall"));
  });
  test("a drifting row slides exactly one tile, and covers the screen all the way", () => {
    for (const [vw, vh] of [[390, 844], [1280, 800], [6016, 3384]]) for (const c of ["partlycloudy", "cloudy", "fog"]) {
      for (const e of paint(c, "afternoon", "cool", { vw, vh }).filter((x) => /cloud/.test(x.className))) {
        assert.ok(parseFloat(css(e, "width")) + parseFloat(css(e, "--sf-w")) >= vw, `${c} ${vw}: ${e.style.cssText}`);
      }
    }
  });
  test("the still picture stays small: half the screen's size, a third on a large screen", () => {
    const [a] = paint("cloudy"), [b] = paint("cloudy", "afternoon", "cool", { vw: 3840, vh: 2160 });
    assert.deepEqual([a.width, a.height, b.width, b.height], [195, 422, 1280, 720]);
  });

  test("the night's stars and moon stand behind the clouds", () => {
    const at = (family, band) => [...T.nightHtml(SF.shown(SF.sky(family, band, "night"), false)).matchAll(/class="l ([\w -]+)"/g)].map((m) => m[1]).join();
    assert.equal(at("clear", "cool"), "stars,stars near,moon");
    assert.equal(at("clear", "freezing"), "stars,stars near still,moon,frost");
    assert.equal(at("clear", "hot"), "stars,stars near,moon,haze");
    assert.equal(at("partly", "freezing"), "stars,stars near still,moon");
    for (const f of ["cloudy", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(at(f, "cool"), "", f);
    assert.equal(T.nightHtml(SF.shown(SF.sky("clear", "cool", "afternoon"), false)), "");
  });

  describe("on the card", () => {
    const size = [innerWidth, innerHeight], ms = C.RESIZE_MS;
    const turn = (w, h) => { globalThis.innerWidth = w; globalThis.innerHeight = h; };
    const draw = (key) => C.prototype._paint.call({ _connected: true, _config: { entity: "weather.test" } }, key);
    const soon = () => new Promise((r) => setTimeout(r, 5));
    const drawn = () => C._drawn && C._drawn.same;
    before(() => { C.RESIZE_MS = 0; turn(390, 844); });
    after(() => { C.RESIZE_MS = ms; turn(...size); C._unsky(); });

    test("painted again only when the sky changes", () => {
      draw("cloudy|afternoon|false|cool");
      const was = C._drawn;
      draw("cloudy|afternoon|false|cool");
      assert.equal(C._drawn, was, "the same sky keeps moving");
      draw("cloudy|dusk|false|cool");
      assert.notEqual(C._drawn, was);
    });
    test("painted again on the new size once the resizing has stopped; not for a browser's bar, nor once the sky is gone", async () => {
      draw("cloudy|afternoon|false|cool");
      assert.ok(events.includes("resize"), "listened to while the layer is up");
      const was = drawn();
      turn(844, 390);
      C._resized();
      assert.equal(drawn(), was, "not before the resizing has stopped");
      await soon();
      const turned = drawn();
      assert.notEqual(turned, was);
      turn(844, 360);
      C._resized();
      await soon();
      assert.equal(drawn(), turned, "a bar sliding in repaints nothing");
      C._unsky();
      turn(390, 844);
      C._resized();
      await soon();
      assert.equal(drawn(), turned);
    });
    test("the layer gone and back with the same sky: what was painted is used again", () => {
      draw("rainy|afternoon|false|cool");
      const { els, layer } = C._drawn;
      C._unsky();
      draw("rainy|afternoon|false|cool");
      assert.notEqual(C._drawn.layer, layer);
      assert.equal(C._drawn.els, els);
    });
    test("nothing painted in a hidden tab", () => {
      const was = C._drawn;
      fake.doc.hidden = true;
      try { draw("snowy|afternoon|false|cool"); assert.equal(C._drawn, was); } finally { fake.doc.hidden = false; }
      C._draw(fake.layer());
      assert.notEqual(C._drawn, was, "painted once the tab is back");
    });
    test("no canvas in the browser: the gradient alone, and nothing thrown", () => {
      fake.doc.createElement = real;
      try {
        draw("cloudy|afternoon|true|cool");
        assert.equal(fake.layer().style.background, SF.shown(SF.sky("cloudy", "cool", "afternoon"), true).css);
      } finally { fake.doc.createElement = canvas; }
    });
  });
});
