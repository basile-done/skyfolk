// Wolfauslassen on the mock dashboard: the ringing to the farmhouse, the
// stick up and the silence, the coin, the ringing again; the small hours; a
// phone; no cards; dawn; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "wolfauslassen-de";
const ON = { ...only(ID), shows: { cultures: ["germany"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
const DUSK = { condition: "sunny", phase: "dusk", rising: false };
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("wolfauslassen-de").internals;
  const shown = (e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter(shown);
  window.__marks = () => document.querySelectorAll("#skyfolk-show [data-mark]").length;
  window.__frame = (a) => { const img = a.querySelector("img"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) + 0; };
  window.__house = () => { const b = T.decor("haus")[0]; if (!b) return null; const img = b.querySelector("img[src='" + I.sprites().haus.url + "']"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / I.sprites().haus.w) + 0 : null; };
  // every figure on the screen and the decorations, as boxes: the pairs that overlap
  window.__overlaps = () => {
    const boxes = [...__seen("hirte"), ...__seen("ringers")].map((e) => __rect(e)).concat(T.decor("haus").map((b) => __rect(b)));
    let n = 0;
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2) n++;
    }
    return n;
  };
});
// the silence: the stick up (frame 6), the herdsman speaking (8) or reaching for the coin (9)
const silent = () => { const a = __seen("hirte")[0]; return !!a && [6, 8, 9].includes(__frame(a)); };
// the walk frames (0-3) of the pairs walking now, sampled every 90 ms for a second
const walkSteps = (p) => p.evaluate(async () => {
  const out = [];
  for (let i = 0; i < 12; i++) { out.push(__seen("ringers").map(__frame).filter((f) => f <= 3)); await new Promise((r) => setTimeout(r, 90)); }
  return out;
});

describe("Wolfauslassen", () => {
  h.test("dusk: they ring to the farmhouse, the pairs walking in step; at the raised stick the marks go and the bells hang still; the coin; then the ringing again", async (p) => {
    await install(p);
    await until(p, () => __seen("hirte").length === 1 && __seen("ringers").length >= 2 && __marks() > 0, null, 20000);
    await until(p, () => __seen("ringers").filter((a) => __frame(a) <= 3).length >= 2, null, 20000);
    const steps = await walkSteps(p);
    assert.ok(steps.every((s) => s.every((f) => f === s[0])), `walking pairs on different frames: ${JSON.stringify(steps)}`);
    await until(p, silent, null, 30000);
    await p.waitForTimeout(500);
    const still = () => p.evaluate(() => ({ silent: (() => { const a = __seen("hirte")[0]; return !!a && [6, 8, 9].includes(__frame(a)); })(), marks: __marks(), frames: __seen("ringers").map(__frame), over: __overlaps() }));
    const s1 = await still();
    assert.equal(s1.marks, 0);
    assert.ok(s1.frames.length >= 2 && s1.frames.every((f) => f === 7), JSON.stringify(s1.frames));
    assert.equal(s1.over, 0, "nobody on the house or on another");
    // later in the same silence: still no marks, the bells still hanging
    await p.waitForTimeout(1500);
    const s2 = await still();
    assert.ok(s2.silent, "still the silence");
    assert.equal(s2.marks, 0);
    assert.ok(s2.frames.length >= 2 && s2.frames.every((f) => f === 7), JSON.stringify(s2.frames));
    await until(p, () => __house() === 4, null, 15000);
    await until(p, () => __marks() > 0 && __seen("ringers").some((a) => __frame(a) !== 7), null, 15000);
  }, { mode: "window", cfg: cfg(DUSK), timeout: 90000 });

  h.test("the small hours: the dark house, the bells standing beside it, the herdsman alone, no ringing", async (p) => {
    await install(p);
    await until(p, () => __house() === 0 && !!T.decor("haus")[0].querySelector("[data-bells]") && __seen("hirte").length === 1, null, 20000);
    await p.waitForTimeout(2500);
    assert.deepEqual(await p.evaluate(() => [__seen("ringers").length, __marks(), __overlaps()]), [0, 0, 0]);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("a phone: the herdsman and at least one pair beside the house, apart", async (p) => {
    await install(p);
    await until(p, silent, null, 40000);
    const s = await p.evaluate(() => [__seen("ringers").length, __overlaps()]);
    assert.ok(s[0] >= 1 && s[0] <= 2, `${s[0]}`);
    assert.equal(s[1], 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg(DUSK), timeout: 90000 });

  h.test("no cards: along the bottom of the screen, apart from each other, no decorations", async (p) => {
    await install(p);
    await until(p, silent, null, 40000);
    const s = await p.evaluate(() => [__seen("ringers").length, T.decor("haus").length, __overlaps(), __seen("hirte").every((a) => __rect(a).bottom > innerHeight - 20)]);
    assert.ok(s[0] >= 2, `${s[0]}`);
    assert.deepEqual(s.slice(1), [0, 0, true]);
    // at the end of the sequence the house fades out, never cut
    await p.evaluate(() => { window.__mid = false; });
    await until(p, () => {
      const e = document.querySelector("#skyfolk-show [data-haus]"), o = e ? +getComputedStyle(e).opacity : 0;
      if (o > 0.05 && o < 0.95) window.__mid = true;
      return !e;
    }, null, 30000);
    assert.equal(await p.evaluate(() => window.__mid), true, "the house went without fading");
  }, { mode: "window", cfg: cfg(DUSK), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on 10 November, switched on, at night: the round plays", async (p) => {
    await install(p);
    await until(p, () => __seen("hirte").length === 1 && __seen("ringers").length >= 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-10", condition: "cloudy", phase: "night", rising: false } }, timeout: 60000 });

  h.test("on 10 November in the morning nothing of it plays", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        if (document.querySelector('#skyfolk-show [data-sf-actor="hirte"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-10", condition: "cloudy", phase: "morning", rising: true } }, timeout: 60000 });
});
