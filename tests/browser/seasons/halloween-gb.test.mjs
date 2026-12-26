// Halloween in Scotland on the mock dashboard: the turn at the door (performed
// before anything is given), the turnip lantern, what stands and plays by day,
// the small hours with no child, the weather, and no cards (dusk and dawn).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "halloween-gb";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-10-31", temperature: 8, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__n = (sel) => document.querySelectorAll(`#skyfolk-show ${sel}, #skyfolk-decor ${sel}`).length;
  window.__st = (sel) => [...document.querySelectorAll(sel)];
  window.__frame = (el) => {
    const img = el && el.querySelector("img");
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__part = (what) => __frame([...document.querySelectorAll(`[data-${what}]`)][0]);
  window.__guisers = ["sheet", "coat", "blanket"];
});
const phaseOf = (p) => p.evaluate(() => sfTest.SHOW.run.ctx().phase);

describe("Halloween (Scotland)", () => {
  h.test("dusk: three guisers at the door do their turn before anything is given; the turnip lantern is lit; apples stand in the basin", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__order = [];
      const look = () => {
        if (__n(".sf-note") && !__order.includes("turn")) __order.push("turn");
        if (__n("[data-gift]") && !__order.includes("gift")) __order.push("gift");
        requestAnimationFrame(look);
      };
      look();
    });
    await until(p, () => __guisers.every((n) => __seen(n).length), null, 30000);
    assert.equal(await phaseOf(p), "dusk");
    assert.equal(await p.evaluate(() => __part("neep")), 3);
    assert.equal(await p.evaluate(() => __part("basin")), 3);
    await until(p, () => __order.includes("gift"), null, 40000);
    assert.deepEqual(await p.evaluate(() => __order), ["turn", "gift"]);
  }, { mode: "window", cfg: cfg({ phase: "dusk" }), timeout: 90000 });

  h.test("the afternoon: the face is cut with a knife, a child dooks for an apple, a scone is bitten", async (p) => {
    await install(p);
    // the knife is taken up from the step for a cut and laid there again after it
    await until(p, () => __n('[data-look="knife"]') > 0 && __st("[data-knife]").length === 0, null, 30000);
    await until(p, () => __n('[data-look="knife"]') === 0 && __st("[data-knife]").length === 1, null, 10000);
    await until(p, () => __seen("dooker").some((a) => __frame(a) === 7), null, 30000);
    await until(p, () => __n('[data-scone="bitten"]') > 0, null, 40000);
    await until(p, () => __part("neep") === 2, null, 40000);
    assert.equal(await p.evaluate(() => __seen("sheet").length), 0);
  }, { mode: "window", cfg: cfg({ phase: "afternoon" }), timeout: 120000 });

  h.test("the small hours: a grown-up with a sack of apples by a whole turnip, no child", async (p) => {
    await install(p);
    await until(p, () => __seen("grownup").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __n('[data-look="sack"]')), 1);
    assert.equal(await p.evaluate(() => __part("neep")), 0);
    assert.equal(await p.evaluate(() => __part("basin")), 0);
    assert.equal(await p.evaluate(() => ["sheet", "coat", "blanket", "dooker", "watcher", "biter"].some((n) => __n(`[data-sf-actor="${n}"]`))), false);
  }, { mode: "window", cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }), timeout: 90000 });

  h.test("rain at dusk: umbrellas over the three, and the turn still happens", async (p) => {
    await install(p);
    await until(p, () => __guisers.every((n) => __seen(n).length), null, 30000);
    assert.equal(await p.evaluate(() => __n('[data-look="umbrella"]')), 3);
    await until(p, () => __n(".sf-note") > 0, null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "dusk", condition: "rainy" }), timeout: 90000 });

  h.test("no cards wide enough: the doorstep stands on the bottom edge with the three beside it, apart", async (p) => {
    await install(p);
    await until(p, () => __n('[data-sf-stage="hg-door"]') > 0 && __guisers.every((n) => __seen(n).length), null, 40000);
    const x = await p.evaluate(() => __guisers.map((n) => __rect(__seen(n)[0]).left).sort((a, b) => a - b));
    assert.ok(x[1] - x[0] >= 20 && x[2] - x[1] >= 20, String(x));
  }, { mode: "window", cfg: cfg({ phase: "dusk" }), query: { tiles: 0 }, timeout: 90000 });

  h.test("no cards at dawn: the apples go into the basin on the bottom edge, never at the doorstep", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__bad = 0;
      const look = () => { if (__n('[data-sf-stage="hg-door"]')) __bad++; requestAnimationFrame(look); };
      look();
    });
    await until(p, () => __n("[data-toss]") > 0 && __n('[data-sf-stage="hg-basin"]') > 0, null, 30000);
    await until(p, () => __part("basin") >= 1, null, 10000);
    assert.equal(await p.evaluate(() => __bad), 0);
  }, { mode: "window", cfg: cfg({ phase: "dawn", rising: true }), query: { tiles: 0 }, timeout: 90000 });
  // On the demo dashboard at phone width, where the doorstep stands on a real card.
  // nobody is taken away by the change: who did it is still there after it
  const stays = async (p, name) => {
    await p.waitForTimeout(900);
    assert.equal(await p.evaluate((n) => __seen(n).length, name), 1, `${name} stays`);
  };
  const phone = (wx, o = {}) => ({ mode: "window", cfg: cfg(wx), query: { demo: "home" }, viewport: PHONE, timeout: 90000, ...o });

  const gifts = async (p) => {
    await install(p);
    const got = await p.evaluate((names) => new Promise((done) => {
      const r = names.map(() => ({ at: null, held: 0, part: false, off: null, gone: false })), t0 = performance.now();
      let flying = null;
      const look = () => {
        const toss = document.querySelector("[data-gift]");
        if (toss) flying = __rect(toss);
        names.forEach((n, i) => {
          const g = document.querySelector(`[data-sf-actor="${n}"] [data-look="gift"]`), q = r[i];
          if (!g) { if (q.at != null) q.gone = true; return; }
          const op = +getComputedStyle(g).opacity, b = __rect(g), now = performance.now();
          if (q.at == null) { q.at = now; q.off = Math.max(Math.abs(b.left - flying.left), Math.abs(b.top - flying.top)); }
          if (op > 0.5) q.held = now - q.at;
          if (op > 0.1 && op < 0.9) q.part = true;
        });
        if (r.every((q) => q.gone) || performance.now() - t0 > 60000) done(r);
        else requestAnimationFrame(look);
      };
      look();
    }), ["sheet", "coat", "blanket"]);
    for (const q of got) {
      assert.ok(q.held >= 400, `held ${JSON.stringify(got)}`);
      assert.ok(q.part && q.gone, `fades away ${JSON.stringify(got)}`);
      assert.ok(q.off <= 6, `where it landed ${JSON.stringify(got)}`);
    }
  };
  // the guisers stand left of the house on the demo's card and right of it on the bottom edge: both facings
  h.test("a gift caught at the door stays at the child's hand, then fades", gifts, phone({ phase: "dusk" }));
  h.test("no cards wide enough: the gift stays at the hand of a child facing the other way", gifts,
    { mode: "window", cfg: cfg({ phase: "dusk" }), query: { tiles: 0 }, viewport: PHONE, timeout: 90000 });

  // The opacity, on screen, of the first of sel showing frame f (any: null),
  // every animation frame from its first sight until it is solid.
  const comesUp = (p, sel, f) => p.evaluate(([sel, f]) => new Promise((done) => {
    const seen = [], t0 = performance.now();
    const look = () => {
      const el = [...document.querySelectorAll(sel)].find((e) => f == null || __frame(e) === f);
      if (el) {
        let op = 1;
        for (let n = el; n instanceof Element; n = n.parentElement) op *= +getComputedStyle(n).opacity;
        seen.push(op);
      }
      if ((seen.length && seen[seen.length - 1] > 0.99) || performance.now() - t0 > 60000) done(seen);
      else requestAnimationFrame(look);
    };
    look();
  }), [sel, f]);

  h.test("the afternoon: the turnip's face comes up by a cross-fade", async (p) => {
    await install(p);
    const seen = await comesUp(p, "[data-neep]", 2);
    assert.ok(seen.some((o) => o > 0.1 && o < 0.9), String(seen.slice(0, 8)));
    await stays(p, "carver");
  }, phone({ phase: "afternoon" }));

  h.test("the morning: the scones come onto the frame by a cross-fade", async (p) => {
    await install(p);
    const seen = await comesUp(p, "[data-scone]", null);
    assert.ok(seen.some((o) => o > 0.1 && o < 0.9), String(seen.slice(0, 8)));
    await stays(p, "tier");
  }, phone({ phase: "morning", condition: "fog" }));

  h.test("no cards wide enough: the face comes up by a cross-fade on the bottom edge too", async (p) => {
    await install(p);
    const seen = await comesUp(p, '[data-sf-stage="hg-door"] [data-neep]', 2);
    assert.ok(seen.some((o) => o > 0.1 && o < 0.9), String(seen.slice(0, 8)));
    await stays(p, "carver");
  }, { mode: "window", cfg: cfg({ phase: "afternoon" }), query: { tiles: 0 }, viewport: PHONE, timeout: 90000 });

  h.test("an hour that begins between two sequences lights the turnip softly", async (p) => {
    await install(p);
    await until(p, () => __part("neep") === 1, null, 30000);
    await p.evaluate(() => { const run = sfTest.SHOW.run, ctx = run.ctx.bind(run); run.ctx = () => ({ ...ctx(), phase: "dusk" }); });
    const seen = await comesUp(p, "[data-neep]", 3);
    assert.ok(seen.some((o) => o > 0.1 && o < 0.9), String(seen.slice(0, 8)));
  }, phone({ phase: "morning" }));
});
