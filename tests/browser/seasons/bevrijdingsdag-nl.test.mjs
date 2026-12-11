// Bevrijdingsdag on the mock dashboard: the two runners in the small hours
// (nothing else on the cards, the torch's glow steady), the flag put out at
// the pole's tip and the fire bowl lit at dawn, the stage and the blanket in
// the afternoon (covered and silent in a storm), the flag taken in at dusk,
// the floating stage in the evening, the runners without umbrellas in the
// rain, a phone, and the real dates: 5 May plays, the evening of 4 May and
// 6 May play nothing of it. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bevrijdingsdag-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("bevrijdingsdag-nl").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  window.__fire = () => { const b = T.decor("fire")[0], f = b && [...b.querySelectorAll(".ember-f img")]; return f && f.length ? __frameOf(f[f.length - 1]) : null; };
  window.__flag = () => { const b = T.decor("house")[0]; return b ? b.querySelector('[data-k="flag"]') : undefined; };
  window.__stageF = () => { const b = T.decor("stage")[0], i = b && b.querySelector('[data-k="podium"] img'); return i ? __frameOf(i) : null; };
  window.__notes = () => [...document.querySelectorAll("#skyfolk-show img"), ...T.decor("stage").flatMap((b) => [...b.querySelectorAll("img")])].filter((i) => i.getAttribute("src") === __url("noot")).length;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Bevrijdingsdag", () => {
  h.test("the small hours: two runners, one torch lit from the other, a steady glow, and nothing else on the cards", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("loper").length === 1 && __seen("loperB").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('#skyfolk-show [data-sf-actor="loper"] [data-k="tglow"]')).animationName), "none");
    await until(p, () => { const f = document.querySelector('#skyfolk-show [data-sf-actor="loperB"] [data-k="flame"]'); return f && +getComputedStyle(f).opacity > 0.9; }, null, 30000);
    assert.equal(await p.evaluate(() => ["house", "fire", "stage", "blanket"].reduce((n, id) => n + T.decor(id).length, 0)), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: the flag put out at the pole's tip with no slide, then the bowl lit from the torch, its glow steady", async (p) => {
    await install(p);
    await until(p, () => __flag() === null && __fire() === 0, null, 20000);
    await until(p, () => !!__flag(), null, 30000);
    const flag = await p.evaluate(() => { const w = __flag(); return { left: parseFloat(w.style.left), top: parseFloat(w.style.top), slides: w.getAnimations().some((a) => /translate/.test(JSON.stringify(a.effect.getKeyframes()))) }; });
    assert.ok(flag.left < 10 && flag.top < 10, JSON.stringify(flag));
    assert.equal(flag.slides, false);
    await until(p, () => __seen("loper").length === 1, null, 40000);
    await until(p, () => __fire() === 2, null, 40000);
    assert.equal(await p.evaluate(() => getComputedStyle(T.decor("fire")[0].querySelector(".ember-g .glow")).animationName), "none");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("afternoon: the band on the stage, the blanket by it, notes rising, the flag out and the bowl burning", async (p) => {
    await install(p);
    await until(p, () => T.decor("stage").length === 1 && T.decor("blanket").length === 1, null, 20000);
    assert.ok([1, 2].includes(await p.evaluate(() => __stageF())), "the band playing");
    await until(p, () => __notes() > 0, null, 20000);
    await until(p, () => __seen("buur").length === 1 && __seen("kind").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => [!!__flag(), __fire()].join()), "true,2");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("afternoon, storm: the stage under its tarpaulin and no notes", async (p) => {
    await install(p);
    await until(p, () => __stageF() === 3, null, 20000);
    const n = await p.evaluate(async () => { let n = 0; for (let t = 0; t < 12000; t += 200) { n += __notes(); await __sleep(200); } return n; });
    assert.equal(n, 0);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "afternoon", rising: false }), timeout: 60000 });

  h.test("dusk: the flag furled and taken in; the windows lit", async (p) => {
    await install(p);
    await until(p, () => !!__flag(), null, 20000);
    await until(p, () => __seen("bewoner").length === 1, null, 30000);
    await until(p, () => __flag() === null, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("evening: the floating stage fixed to the screen on the water, the bowl burning, no flag", async (p) => {
    await install(p);
    await until(p, () => { const r = document.querySelector('#skyfolk-show [data-sf-actor="ponton"]'); return r && r.hasAttribute("data-sf-fixed") && +getComputedStyle(r).opacity > 0.9; }, null, 20000);
    assert.ok(await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-fixed]")].some((e) => !e.dataset.sfActor && /background/.test(e.innerHTML))), "the water");
    assert.equal(await p.evaluate(() => [__flag() || null, __fire()].join()), ",2");
    await until(p, () => __notes() > 0, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("rain in the morning: the runner carries no umbrella, the townspeople do", async (p) => {
    await install(p);
    await until(p, () => __seen("loper").length === 1 && __seen("buur").length === 1, null, 40000);
    assert.deepEqual(await p.evaluate(() => ["loper", "buur"].map((n) => !!__seen(n)[0].querySelector('[data-look="umbrella"]'))), [false, true]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("a phone in the morning: the arrival with at most three figures", async (p) => {
    await install(p);
    await until(p, () => __seen("loper").length === 1, null, 40000);
    const most = await p.evaluate(async () => { let m = 0; for (let t = 0; t < 15000; t += 200) { m = Math.max(m, __seen().length); await __sleep(200); } return m; });
    assert.ok(most >= 1 && most <= 3, `${most}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("no cards: a runner with the torch along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("loper").length >= 1, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date, switched on: 5 May 2027", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen().length >= 1, null, 40000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-05", condition: "cloudy", phase: "morning", rising: true } }, timeout: 60000 });

  for (const [date, phase, rising] of [["2027-05-04", "night", false], ["2027-05-04", "dusk", false], ["2027-05-06", "dawn", true]]) {
    h.test(`${date} (${phase}) plays nothing of it`, async (p) => {
      const hit = await p.evaluate(async () => {
        for (let t = 0; t < 6000; t += 100) {
          const run = sfTest.SHOW.run;
          if ((run && run.ctx && run.ctx().season === "bevrijdingsdag-nl") || document.querySelector('#skyfolk-show [data-sf-actor="loper"]')) return true;
          await new Promise((res) => setTimeout(res, 100));
        }
        return false;
      });
      assert.equal(hit, false);
    }, { mode: "window", cfg: { ...ON, preview: { date, condition: "clear-night", phase, rising } }, timeout: 60000 });
  }
});
