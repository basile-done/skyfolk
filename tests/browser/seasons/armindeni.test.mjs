// Armindeni on the mock dashboard: the eve (the pole carried home and laid
// on a card, birch sprigs at the corners at dusk), the day (the pole raised,
// the fiddler and the feast; rain, snow, night only) and the afterglow (the
// fiddler goes home; the wilting pole and the villager alone), and the walk
// along the bottom of the screen without cards. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "armindeni";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 16 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 16, ...wx } });
const POLE_W = 26; // (11 + 2) × 2 px a frame
// Page helpers: the actors that can be seen (shown, on the screen), a
// decoration box's frame, the pole's state.
const install = (p) => p.evaluate((w) => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__pole = () => {
    const b = T.decor("armindeni-pole")[0], rig = b && b.querySelector(".rig");
    if (!rig) return null;
    return { lying: /rotate\(-90deg\)/.test(rig.style.transform), turning: rig.getAnimations().length > 0, frame: __frame(rig.querySelector("img"), w) };
  };
  window.__notes = (a) => a.querySelectorAll(":scope > div:not(.sq):not(.glow)").length; // a note rising from an actor
  window.__bodyFrame = (a) => { const img = a.querySelector("img.st"); return __frame(img, parseFloat(a.style.width)); };
}, POLE_W);
const seen = (p, name) => p.evaluate((n) => __seen(n).length, name);

describe("Armindeni", () => {
  h.test("the eve: the villager carries the pole on his shoulder, his wife behind; then it lies on a card", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").some((a) => a.querySelector('[data-look="pole-carried"]')), null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["lead", 0]);
    await until(p, () => __seen("wife").length === 1, null, 15000);
    const pole = await (await until(p, () => { const s = __pole(); return s && s.lying ? s : false; }, null, 30000)).jsonValue();
    assert.equal(pole.frame, 6, "bare, no wreath or ribbon yet");
    assert.equal(await p.evaluate(() => T.decor("armindeni-wheat").length), 1, "young wheat on another card");
    assert.equal(await p.evaluate(() => T.decor("armindeni-branches").length), 0, "no sprigs in the afternoon");
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("the eve at dusk: birch sprigs appear at the card corners with nobody near", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const boxes = T.decor("armindeni-branches");
      if (!boxes.length) return false;
      const acts = [...document.querySelectorAll("#skyfolk-show .a")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => __rect(a));
      const near = boxes.some((b) => { const q = __rect(b); return acts.some((a) => a.left < q.right + 40 && a.right > q.left - 40 && a.top < q.bottom + 40 && a.bottom > q.top - 40); });
      return { n: boxes.length, near };
    }, null, 15000)).jsonValue();
    assert.ok(r.n >= 1 && r.n <= 3, `${r.n} sprigs`);
    assert.equal(r.near, false, "nobody within 40 px as they appear");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "partlycloudy", phase: "dusk" }), timeout: 60000 });

  h.test("the day, morning: the pair walk up and raise the pole; then the fiddler plays by it and notes rise", async (p) => {
    await install(p);
    await until(p, () => { const s = __pole(); return s && s.lying; }, null, 15000);
    await until(p, () => { const s = __pole(); return s && s.turning; }, null, 30000);
    assert.ok(await seen(p, "villager") >= 1, "he is there as it turns up");
    const up = await (await until(p, () => { const s = __pole(); return s && !s.lying && !s.turning ? s : false; }, null, 15000)).jsonValue();
    assert.equal(up.frame, 0, "fresh, the wreath and ribbon on");
    await until(p, () => __seen("fiddler").length === 1, null, 40000);
    await until(p, () => __seen("fiddler").some((a) => __notes(a) > 0), null, 30000); // a note rising from him
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("the day, afternoon: the pole stands from the first frame of the window; the cloth is laid", async (p) => {
    await install(p);
    const s = await (await until(p, () => __pole(), null, 15000)).jsonValue();
    assert.deepEqual([s.lying, s.frame], [false, 0]);
    await until(p, () => T.decor("armindeni-cloth").length === 1, null, 5000);
    assert.equal(await p.evaluate(() => __frame(T.decor("armindeni-cloth")[0].querySelector("img"), 44)), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 60000 });

  h.test("the day, rain: the cloth is covered, the pole wet; he holds out his palm and looks up", async (p) => {
    await install(p);
    await until(p, () => T.decor("armindeni-cloth").length === 1 && __pole(), null, 15000);
    assert.equal(await p.evaluate(() => __frame(T.decor("armindeni-cloth")[0].querySelector("img"), 44)), 1);
    assert.equal(await p.evaluate(() => __pole().frame), 2);
    assert.equal(await p.evaluate(() => T.decor("armindeni-ox").length), 0, "the ox is in the stable");
    await until(p, () => __seen("villager").some((a) => __bodyFrame(a) === 9), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day, snow: caps on the cards, snow on the pole; they dance and nobody sits", async (p) => {
    await install(p);
    await until(p, () => T.match().ok, null, 15000);
    await until(p, () => { const s = __pole(); return s && s.frame === 3; }, null, 15000);
    await until(p, () => __seen("fiddler").length === 1, null, 30000);
    const sat = await p.evaluate(async () => {
      let sat = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 15000) {
        for (const n of ["villager", "wife"]) if (__seen(n).some((a) => __bodyFrame(a) === 7)) sat = true;
        await new Promise((r) => setTimeout(r, 100));
      }
      return sat;
    });
    assert.equal(sat, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "afternoon", temperature: -3 }), timeout: 90000 });

  h.test("the day, night only: the pole is raised by lantern; the fiddler rests (no notes)", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").some((a) => a.querySelector(".glow")), null, 20000);
    await until(p, () => { const s = __pole(); return s && !s.lying && !s.turning; }, null, 40000);
    await until(p, () => __seen("fiddler").length === 1, null, 40000);
    const notes = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 10000) {
        for (const a of __seen("fiddler")) n += __notes(a);
        await new Promise((r) => setTimeout(r, 100));
      }
      return n;
    });
    assert.equal(notes, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 120000 });

  h.test("2 May: the fiddler crosses the cards alone, going home; the cloth folded by the standing pole", async (p) => {
    await install(p);
    await until(p, () => T.decor("armindeni-cloth").length === 1 && __pole(), null, 15000);
    assert.equal(await p.evaluate(() => __frame(T.decor("armindeni-cloth")[0].querySelector("img"), 44)), 3);
    assert.equal(await p.evaluate(() => __pole().lying), false);
    await until(p, () => __seen("fiddler").length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => [__seen("villager").length, __seen("wife").length]), [0, 0]);
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 60000 });

  h.test("3 May: the pole wilts; only the villager comes, the wheat on the pole's card", async (p) => {
    await install(p);
    await until(p, () => { const s = __pole(); return s && s.frame === 5; }, null, 15000);
    const same = await p.evaluate(() => { const w = T.decor("armindeni-wheat")[0], b = T.decor("armindeni-pole")[0]; return !!w && !!b && Math.abs(__rect(w).bottom - __rect(b).bottom) < 6; });
    assert.ok(same, "the wheat stands on the pole's card");
    await until(p, () => __seen("villager").length === 1, null, 20000);
    const others = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 8000) { n += __seen("wife").length + __seen("fiddler").length; await new Promise((r) => setTimeout(r, 100)); }
      return n;
    });
    assert.equal(others, 0);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 60000 });

  h.test("no cards: the villager walks the bottom of the screen holding a short pole, the fiddler after him", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").some((a) => a.querySelector('[data-look="pole-hand"]')), null, 20000);
    await until(p, () => __seen("fiddler").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date (1 May 2028, this show alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("armindeni-pole").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-05-01", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
