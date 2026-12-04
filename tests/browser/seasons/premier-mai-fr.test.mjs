// Le 1er mai on the mock dashboard: the stall in the morning (a sprig bought,
// given and pinned on a lapel), the last sprig at dusk (the stall goes),
// picking at dawn, the glass of water at night, rain (the seller under the
// umbrella), a storm (no stall), a freeze and heat at the stall, the walk
// along the bottom of the screen without cards, and the real date.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "premier-mai-fr";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 16, ...wx } });
// frame widths in px: (art + 2) × 2
const W = { seller: 40, bucket: 28, clump: 24, glass: 18 };
const install = (p) => p.evaluate((W) => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__k = (id, k, w) => { const b = T.decor(id)[0], el = b && b.querySelector(`[data-k="${k}"] img`); return el ? __frame(el, W[w]) : null; };
  window.__held = (a) => { const l = a.querySelector('[data-look="sprig"]'); return !!l && +getComputedStyle(l).opacity > 0.5; };
  window.__lapel = () => __seen("grown-up").some((a) => { const l = a.querySelector('[data-look="lapel"]'); return l && +getComputedStyle(l).opacity > 0.5; });
}, W);

// Before the card starts: the sequences' chance r (the show's test switch, internals.FORCE).
const FORCE_R = (r) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("premier-mai-fr");
    if (s && s.internals) { s.internals.FORCE.r = r; clearInterval(t); }
  }, 5);
};
const forced = (r) => ({ init: FORCE_R, initArg: r });
// Watched in the page until the first hand-over to the grown-up (its sprig
// shown): where the two people and the stall box are then.
const atHandOver = (p, ms) => p.evaluate(async (ms) => {
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const big = __seen("grown-up")[0], kid = __seen("child")[0];
    if (big && kid && __held(big)) {
      const r = (el) => { const b = __rect(el); return { l: b.left, r: b.right, b: b.bottom }; };
      const box = T.decor("premier-mai-stall")[0];
      return { big: r(big), kid: r(kid), box: box ? r(box) : null, w: innerWidth };
    }
    await new Promise((res) => setTimeout(res, 50));
  }
  return null;
}, ms);

describe("Le 1er mai", () => {
  h.test("morning: the seller and her bucket on a card; the child and a grown-up; the sprig pinned on the lapel", async (p) => {
    await install(p);
    await until(p, () => T.decor("premier-mai-stall").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __k("premier-mai-stall", "bucket", "bucket")), 0, "the bucket full");
    await until(p, () => __seen("child").length === 1, null, 20000);
    await until(p, () => __seen("grown-up").length === 1, null, 40000);
    await until(p, () => __lapel(), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("dusk: the last bunch sold, the bucket empty; the stall goes", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "bucket", "bucket") === 2, null, 15000);
    await until(p, () => __k("premier-mai-stall", "bucket", "bucket") === 3, null, 40000);
    await until(p, () => T.decor("premier-mai-stall").length === 0, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("dawn: muguet on the card tops, and a clump picked", async (p) => {
    await install(p);
    await until(p, () => T.decor("premier-mai-woods").length >= 1, null, 15000);
    await until(p, () => T.decor("premier-mai-woods").some((b) => [...b.querySelectorAll("[data-k] img")].some((i) => __frame(i, 24) === 1)), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", temperature: 10 }), timeout: 90000 });

  h.test("night: by lantern glow, the sprig goes in a glass of water", async (p) => {
    await install(p);
    await until(p, () => T.decor("premier-mai-glass").length === 1, null, 15000);
    await until(p, () => [...__seen("child"), ...__seen("grown-up")].some((a) => a.querySelector(".glow")), null, 20000);
    await until(p, () => { const b = T.decor("premier-mai-glass")[0], i = b && b.querySelector("img"); return i && __frame(i, 18) === 1; }, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("rain: the seller sits under the umbrella", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "seller", "seller") === 6 && T.decor("premier-mai-stall")[0].querySelector('[data-look="umbrella"]'), null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", temperature: 11 }), timeout: 60000 });

  h.test("a storm: no stall, the pair still come by", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length === 1, null, 20000);
    const stalls = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 8000) { n += T.decor("premier-mai-stall").length; await new Promise((r) => setTimeout(r, 200)); }
      return n;
    });
    assert.equal(stalls, 0);
    await until(p, () => __seen("grown-up").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("a freeze: frost on the bucket", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "bucket", "bucket") === 5, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", temperature: -5 }), timeout: 60000 });

  h.test("heat: the seller sprinkles the bunches", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "seller", "seller") === 3, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", temperature: 33 }), timeout: 60000 });

  h.test("no cards: the pair along the bottom of the screen, and the sprig pinned", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length === 1, null, 20000);
    await until(p, () => __lapel(), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("afternoon, the grown-up buys: the child gets the sprig and holds it up; no lapel", async (p) => {
    await install(p);
    await until(p, () => T.decor("premier-mai-stall").length === 1, null, 15000);
    await until(p, () => __seen("child").some(__held), null, 50000);
    assert.equal(await p.evaluate(() => __lapel()), false);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", temperature: 21 }), ...forced(0.1), timeout: 90000 });

  h.test("a sprig for the seller: the child gives one back, she wears it, and the child still has one to give", async (p) => {
    await install(p);
    await until(p, () => { const b = T.decor("premier-mai-stall")[0]; return !!(b && b.querySelector('[data-k="gift"]')); }, null, 50000);
    await until(p, () => __lapel(), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), ...forced(0.01), timeout: 90000 });

  h.test("snow in the afternoon: snow on the half-full bucket", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "bucket", "bucket") === 6, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "afternoon", temperature: -2 }), timeout: 60000 });

  h.test("no cards at night: the sprig handed over well inside the screen, the two apart", async (p) => {
    await install(p);
    const at = await atHandOver(p, 40000);
    assert.ok(at, "a hand-over");
    for (const a of [at.big, at.kid]) assert.ok(a.l >= 0 && a.r <= at.w, `inside the screen: ${a.l}..${a.r} of ${at.w}`);
    assert.ok(Math.abs((at.big.l + at.big.r) / 2 - (at.kid.l + at.kid.r) / 2) >= 20, "not on the same spot");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("390 px: the buyer and the receiver meet clear of the stall", async (p) => {
    await install(p);
    await until(p, () => T.decor("premier-mai-stall").length === 1, null, 15000);
    const at = await atHandOver(p, 50000);
    assert.ok(at && at.box, "a hand-over beside the stall");
    for (const a of [at.big, at.kid]) {
      const c = (a.l + a.r) / 2, same = Math.abs(a.b - at.box.b) < 12;
      assert.ok(!same || c < at.box.l || c > at.box.r, `${a.l}..${a.r} over the stall ${at.box.l}..${at.box.r}`);
    }
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "morning" }), ...forced(0.6), timeout: 90000 });

  h.test("on its real date (1 May 2027, this show alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-01", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  for (const date of ["2027-04-30", "2027-05-02"]) {
    h.test(`not on ${date}`, async (p) => {
      await p.waitForTimeout(4000);
      assert.equal(await p.evaluate(() => { const r = sfTest.SHOW.run; return r && r.ctx ? r.ctx().season : null; }), null);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 30000 });
  }
});
