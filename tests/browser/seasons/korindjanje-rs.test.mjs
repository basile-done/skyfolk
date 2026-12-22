// Korinđanje on the mock dashboard: the small hours' shut gate and the bowl
// that stays full, the afternoon's walk along the street and visit, the song and the gifts at dusk, the evening's way home,
// the weather, a phone and no cards. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "korindjanje-rs";
const cfg = (wx = {}, date = "2027-01-06") => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date, temperature: 5, ...wx } });
const KIDS = ["bearer", "singerA", "singerB", "singerC"];
const install = (p) => p.evaluate((kids) => {
  window.__kids = kids;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].find((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.9 && r.left < innerWidth && r.right > 0 && r.top < innerHeight;
  });
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__gates = () => [...T.decor("gates"), ...document.querySelectorAll("#skyfolk-show [data-sf-stage-gate]")].map((b) => b.querySelector("[data-spot]"));
  window.__look = (name, look) => __seen(name) && __seen(name).querySelector(`[data-look="${look}"]`);
  // the bag's foot at or above the bearer's boots (the figure's box less its ring)
  window.__bagOk = () => { const a = __seen("bearer"), b = a && a.querySelector('[data-look="bag"]'); return !!b && __rect(b).bottom <= __rect(a).bottom + 1; };
  window.__near = (r) => { const c = (q) => [(q.left + q.right) / 2, (q.top + q.bottom) / 2], [x, y] = c(r); return __gates().map(__rect).sort((p, q) => Math.hypot(c(p)[0] - x, c(p)[1] - y) - Math.hypot(c(q)[0] - x, c(q)[1] - y))[0]; };
  window.__all = () => __kids.slice(0, 3).every((n) => __seen(n)) && [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].every((a) => __seen(a.dataset.sfActor));
  // the children apart from each other and from every gate, by their boxes less the 2 px ring
  window.__apart = () => {
    const box = (el) => __rect(el), hit = (a, b) => a.left < b.right - 3 && b.left < a.right - 3 && a.top < b.bottom - 3 && b.top < a.bottom - 3;
    const list = __kids.map(__seen).filter(Boolean).map(box);
    return list.every((a, i) => list.every((b, j) => i === j || !hit(a, b)) && __gates().every((g) => !hit(a, box(g))));
  };
}, KIDS);
const still = (p) => p.evaluate(() => new Promise((ok) => {
  const at = () => __kids.map((n) => { const a = __seen(n); return a ? Math.round(__rect(a).left) : ""; }).join();
  const was = at(); setTimeout(() => ok(was === at()), 250);
}));

describe("Korinđanje", () => {
  h.test("the small hours: a shut gate, the householder with the lantern filling the bowl, every other gate shut and empty, no children", async (p) => {
    await install(p);
    await until(p, () => __gates().length >= 1, null, 15000);
    await until(p, () => __frame(__gates()[0]) === 5, null, 15000);
    assert.ok(await p.evaluate(() => __gates().slice(1).every((g) => __frame(g) === 0)));
    await until(p, () => __frame(__gates()[0]) === 6, null, 15000);
    await until(p, () => __frame(__gates()[0]) === 11, null, 20000);
    assert.ok(await p.evaluate(() => __gates().slice(1).every((g) => __frame(g) === 0)));
    assert.ok(await p.evaluate(() => document.querySelector("[data-lamp]")));
    assert.equal(await p.evaluate(() => __kids.some((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`))), false);
    // the next repeat starts from the full bowl (10) and never shows fewer walnuts (5-9)
    await until(p, () => { const f = __frame(__gates()[0]); if (f >= 5 && f <= 9) window.__fewer = true; return f === 10; }, null, 20000);
    await until(p, () => { const f = __frame(__gates()[0]); if (f >= 5 && f <= 9) window.__fewer = true; return f === 11; }, null, 20000);
    assert.equal(await p.evaluate(() => !!window.__fewer), false, "the bowl emptied again");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("the afternoon: the children with a bag walk along the street to a gate, it opens, walnuts go in, and they go on", async (p) => {
    await install(p);
    await until(p, () => { const a = __seen("bearer"); if (a && window.__from == null) window.__from = (__rect(a).left + __rect(a).right) / 2; return !!a; }, null, 30000);
    await until(p, () => __all(), null, 30000);
    await until(p, () => { const a = __seen("bearer"); if (a) window.__to = (__rect(a).left + __rect(a).right) / 2; return __gates().some((g) => __frame(g) >= 1 && __frame(g) <= 4); }, null, 30000);
    const walked = await p.evaluate(() => Math.abs(window.__to - window.__from));
    assert.ok(walked >= 80, `the bearer walked ${walked} px to the gate`);
    assert.equal(await p.evaluate(() => __frame(__look("bearer", "bag"))), 0);
    assert.ok(await p.evaluate(() => __bagOk()), "the bag hangs below the boots");
    await until(p, () => __gates().some((g) => __frame(g) >= 1 && __frame(g) <= 4), null, 20000);
    await until(p, () => document.querySelector("#skyfolk-show [data-sf-gift]"), null, 30000);
    await until(p, () => __frame(__look("bearer", "bag")) === 1, null, 20000);
    await until(p, () => !__kids.some((n) => __seen(n)), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("dusk: the lit gate, notes of two colours and one size, the householder's hand out, the bag held out open and fuller; nobody overlaps", async (p) => {
    await install(p);
    await until(p, () => __all(), null, 30000);
    await until(p, () => document.querySelector("[data-pane]"), null, 10000);
    await until(p, () => document.querySelector("#skyfolk-show .sf-note"), null, 20000);
    assert.equal(await p.evaluate(() => new Set([...document.querySelectorAll("#skyfolk-show .sf-note")].map((n) => n.offsetWidth + "x" + n.offsetHeight)).size), 1);
    assert.equal(await still(p), true);
    assert.equal(await p.evaluate(() => __apart()), true);
    await until(p, () => __gates().some((g) => __frame(g) === 3), null, 30000);
    await until(p, () => __frame(__look("bearer", "bag")) >= 4 && __frame(__look("bearer", "bag")) <= 7, null, 5000);
    assert.ok(await p.evaluate(() => __bagOk()), "the bag held out hangs below the boots");
    await until(p, () => __frame(__look("bearer", "bag")) === 2, null, 30000);
    assert.ok(await p.evaluate(() => __bagOk()), "the bag hangs below the boots");
    await until(p, () => __gates().some((g) => __frame(g) === 4), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk" }), timeout: 120000 });

  h.test("the evening: a lantern, one more gate, then home at the other gate, where they go in with the full bag", async (p) => {
    await install(p);
    await until(p, () => { const g = __gates().find((q) => __frame(q) === 2); if (g) window.__sang = __rect(g); return !!g; }, null, 30000);
    assert.ok(await p.evaluate(() => __gates().length >= 2), "two gates on the demo");
    await until(p, () => __all(), null, 30000);
    assert.ok(await p.evaluate(() => __look("singerA", "lantern")));
    // home: their own gate opens on the yard (12) and the full bag is held up open on the bearer's hand
    await until(p, () => { const g = __gates().find((q) => __frame(q) === 12); if (g) window.__home = __rect(g); return !!g && __all() && __frame(__look("bearer", "bag")) === 7; }, null, 60000);
    assert.equal(await p.evaluate(() => __apart()), true);
    const [sang, home] = await p.evaluate(() => [__sang, __home]);
    assert.ok(Math.abs(sang.left - home.left) > 4 || Math.abs(sang.top - home.top) > 4, "home is another gate than the one they sang at");
    // they go in: the bearer walks towards the gate, the bag on its hand, and fades out over the gate's opening
    await until(p, () => __frame(__look("bearer", "bag")) === 3, null, 10000);
    const d0 = await p.evaluate(() => { const r = __rect(__seen("bearer")); return Math.abs((r.left + r.right) / 2 - (__home.left + __home.right) / 2); });
    await until(p, () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="bearer"]');
      if (a && +getComputedStyle(a).opacity > 0.05) { const r = __rect(a); window.__last = { x: (r.left + r.right) / 2, bag: !!a.querySelector('[data-look="bag"]') }; }
      return !a || +getComputedStyle(a).opacity < 0.05;
    }, null, 20000);
    const last = await p.evaluate(() => window.__last);
    assert.ok(last.x > home.left && last.x < home.right, `the bearer went in at the gate (${last.x} outside ${home.left}-${home.right})`);
    assert.ok(Math.abs(last.x - (home.left + home.right) / 2) < d0 - 20, "the bearer walked towards the gate");
    assert.ok(last.bag, "the bag goes in with them");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), query: { demo: "home" }, timeout: 120000 }); // the demo has two cards wide enough for a gate

  h.test("the evening with one gate: they sing there and walk on, and no homecoming is drawn", async (p) => {
    await install(p);
    await until(p, () => __gates().some((q) => __frame(q) === 2), null, 30000);
    assert.equal(await p.evaluate(() => __gates().length), 1);
    await until(p, () => __gates().some((q) => __frame(q) === 4), null, 30000);
    await until(p, () => { if (__gates().some((q) => __frame(q) === 12)) window.__home = true; return !__kids.some((n) => __seen(n)); }, null, 30000);
    assert.equal(await p.evaluate(() => !!window.__home), false);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("a phone, in the evening: as many children come home as sang at the gate", async (p) => {
    await install(p);
    // every child on the cards (as many as the home gate holds) and the song begun
    const every = () => __kids.some(__seen) && [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].every((a) => __seen(a.dataset.sfActor));
    await until(p, `(${every})() && document.querySelector("#skyfolk-show .sf-note")`, null, 40000);
    const n = await p.evaluate(() => __kids.filter(__seen).length);
    await until(p, () => __gates().some((q) => __frame(q) === 12), null, 60000);
    await until(p, `(${every})() && __kids.filter(__seen).length === ${n}`, null, 15000);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), query: { demo: "home" }, timeout: 120000 });

  h.test("rain: an umbrella over every child", async (p) => {
    await install(p);
    await until(p, () => __all(), null, 30000);
    assert.equal(await p.evaluate(() => __kids.filter(__seen).every((n) => !!__look(n, "umbrella"))), true);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("snow: snow on every hat and on the gate's roofs", async (p) => {
    await install(p);
    await until(p, () => __all(), null, 30000);
    assert.equal(await p.evaluate(() => __kids.filter(__seen).every((n) => !!__look(n, "snow"))), true);
    assert.ok(await p.evaluate(() => document.querySelector("[data-snow]")));
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "dusk", temperature: -4, band: "freezing" }), timeout: 90000 });

  h.test("the heat: the gate stands open on the empty yard and the children wear sunglasses", async (p) => {
    await install(p);
    await until(p, () => __gates().length && __gates().every((g) => __frame(g) === 12), null, 15000);
    await until(p, () => __all(), null, 30000);
    assert.ok(await p.evaluate(() => __look("singerB", "shades")));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", temperature: 33, band: "hot" }), timeout: 90000 });

  h.test("a phone, in rain: every child beside the gate, none on it or on another", async (p) => {
    await install(p);
    await until(p, () => __all(), null, 40000);
    await until(p, () => document.querySelector("#skyfolk-show .sf-note"), null, 20000);
    assert.equal(await still(p), true);
    assert.equal(await p.evaluate(() => __apart()), true);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("no cards: the gate stands on the bottom edge and the children stand apart before it", async (p) => {
    await install(p);
    await until(p, () => document.querySelector("#skyfolk-show [data-sf-stage-gate]"), null, 30000);
    await until(p, () => __all() && __kids.filter(__seen).every((n) => Math.abs(__rect(__seen(n)).bottom - innerHeight) <= 4), null, 30000);
    await until(p, () => document.querySelector("#skyfolk-show .sf-note"), null, 20000);
    assert.equal(await p.evaluate(() => __apart()), true);
    assert.equal(await p.evaluate(() => T.decor("gates").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on 6 January 2027 the show plays", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "korindjanje-rs", null, 20000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-06", phase: "dusk", condition: "sunny", temperature: 3 } }, timeout: 60000 });
});
