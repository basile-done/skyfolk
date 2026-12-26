// Osmi mart on the mock dashboard: the stall and its seller at each time of
// day, flowers bought and carried home, the red carnation, the evening
// window, the man's bunch for the colleague, the weather touches, where the
// figures stand, and no cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "osmi-mart-rs";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-08", condition: "sunny", phase: "morning", temperature: 16, ...wx } });
// Page helpers: the actors that can be seen, what they hold, the stall's level,
// and every actor that stands over the stall's flowers while it can be seen.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__holds = (name) => __seen(name).some((a) => a.querySelector('[data-look="prop"]'));
  window.__stall = () => (T.decor("stall")[0] || document.querySelector('#skyfolk-show [data-sf-still="stall"]'));
  window.__level = () => { const s = __stall(), e = s && s.querySelector("[data-stall]"); return e ? +e.dataset.level : null; };
  // the stall itself (not the seller beside it) and any figure walking over it
  window.__over = () => {
    const s = __stall(), t = s && s.querySelector("[data-stall]");
    if (!t) return [];
    const r = __rect(t);
    return [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => {
      const q = __rect(a);
      return +getComputedStyle(a).opacity > 0.5 && Math.min(q.right, r.right) - Math.max(q.left, r.left) > 8 && Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > 12;
    }).map((a) => a.dataset.sfActor);
  };
});
// Sampled until done() holds: never a figure over the stall.
const clearUntil = async (p, done, ms = 30000) => {
  const bad = await p.evaluate(async ([src, ms]) => {
    const done = new Function(`return (${src})()`), t0 = Date.now(), bad = new Set();
    while (!done() && Date.now() - t0 < ms) { __over().forEach((n) => bad.add(n)); await new Promise((r) => setTimeout(r, 120)); }
    return { bad: [...bad], done: !!done() };
  }, [done.toString(), ms]);
  assert.deepEqual(bad.bad, [], "nobody on the stall");
  assert.ok(bad.done, "the scene got there");
};

describe("Osmi mart", () => {
  h.test("morning: the stall heaped, the young woman buys and carries the bunch off, past nobody on the stall", async (p) => {
    await install(p);
    await until(p, () => __level() === 3 && __stall().querySelector("[data-seller]"), null, 15000);
    await until(p, () => __seen("young").length === 1, null, 15000);
    await clearUntil(p, () => __holds("young"));
    await clearUntil(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="young"]'));
  }, { mode: "window", cfg: cfg(), timeout: 90000 });

  h.test("small hours: the seller goes for a bucket and the stall fills", async (p) => {
    await install(p);
    await until(p, () => __level() === 1, null, 15000);
    await until(p, () => __seen("seller").some((a) => a.querySelector('[data-look="prop"]')), null, 20000);
    await until(p, () => __level() === 2 && __stall().querySelector("[data-seller]"), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: the last bucket, then the first buyer", async (p) => {
    await install(p);
    await until(p, () => __level() === 2, null, 15000);
    await until(p, () => __level() === 3, null, 20000);
    await clearUntil(p, () => __holds("young"));
  }, { mode: "window", cfg: cfg({ phase: "dawn" }), timeout: 90000 });

  h.test("afternoon: a buyer and women passing with flowers", async (p) => {
    await install(p);
    await until(p, () => __holds("older"), null, 20000);
    await clearUntil(p, () => __holds("young"));
  }, { mode: "window", cfg: cfg({ phase: "afternoon" }), timeout: 90000 });

  h.test("afternoon, a later sequence: a red carnation goes from the young woman to the older one", async (p) => {
    await install(p);
    await until(p, () => __seen("young").some((a) => { const i = a.querySelector('[data-look="prop"]'); return i && parseFloat(i.style.width) < 16; }), null, 60000);
    await until(p, () => __seen("older").some((a) => { const i = a.querySelector('[data-look="prop"]'); return i && parseFloat(i.style.width) < 16; }), null, 60000);
    // a bouquet goes by in the same sequence, and the carnation comes once a window
    await until(p, () => __holds("colleague"), null, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.om.carn), true);
  }, { mode: "window", cfg: cfg({ phase: "afternoon" }), timeout: 120000 });

  h.test("a new time of day in a running window: the stall's level and lamp cross-fade, never a cut", async (p) => {
    await install(p);
    await until(p, () => __level() === 3 && T.decor("stall").length === 1, null, 15000);
    await p.evaluate(() => wb.setPreview({ ...wb._preview, phase: "dusk" }));
    // both pictures in the stall's group at once, the old one fading out over the new
    const r = await p.evaluate(async () => {
      const ok = await T.until(() => T.decor("stall").length === 2, 60000, 20);
      const els = T.decor("stall");
      return { ok: !!ok, levels: els.map((e) => +e.querySelector("[data-stall]").dataset.level), fading: els.every((e) => e.getAnimations().some((a) => a.effect.getKeyframes().some((k) => +k.opacity === 0))) };
    });
    assert.deepEqual(r, { ok: true, levels: [3, 2], fading: true });
    await until(p, () => T.decor("stall").length === 1 && __level() === 2 && __stall().querySelector("[data-lamp]"), null, 5000);
  }, { mode: "window", cfg: cfg(), timeout: 120000 });

  h.test("one row of cards: the stall and its seller at the foot of the screen with the figures, the bunch handed over there", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-still="stall"] [data-seller]'), null, 15000);
    assert.deepEqual(await p.evaluate(() => [!!sfTest.platforms(sfTest.perches(wb)).standIn, T.decor("stall").length]), [true, 0], "the cards stand in; no stall on them");
    await clearUntil(p, () => __holds("young"));
    const r = await p.evaluate(() => ({ s: __rect(__stall()).bottom, a: __rect(__seen("young")[0]).bottom, h: innerHeight }));
    assert.ok(r.s > r.h - 20 && r.a > r.h - 20, JSON.stringify(r));
  }, { mode: "window", cfg: cfg(), query: { sections: "4", tiles: "1", cols: "1", stack: "0" }, timeout: 90000 }); // one row of cards some 300 px wide

  h.test("morning, a later sequence: a man buys a bunch and hands it to the colleague, once in the window", async (p) => {
    await install(p);
    // every man actor that ever appears
    await p.evaluate(() => {
      window.__men = new Set();
      setInterval(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="man"]').forEach((a) => __men.add(a)), 100);
    });
    await until(p, () => __holds("man"), null, 60000);
    await until(p, () => __holds("colleague") && __seen("man").length === 1 && !__holds("man"), null, 20000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="man"]'), null, 20000);
    // the next sequence: the older woman buys, and the man does not come back
    await until(p, () => __holds("older"), null, 60000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="older"]'), null, 40000);
    assert.equal(await p.evaluate(() => __men.size), 1);
  }, { mode: "window", cfg: cfg(), timeout: 180000 });

  h.test("dusk: the stall sold down, its lamp lit, a bunch carried home", async (p) => {
    await install(p);
    await until(p, () => __level() === 2 && __stall().querySelector(".glow"), null, 15000);
    await clearUntil(p, () => __holds("colleague"));
  }, { mode: "window", cfg: cfg({ phase: "dusk" }), timeout: 90000 });

  h.test("evening: the stall shut, a lit window, a woman walking home; the seller carries a bucket away", async (p) => {
    await install(p);
    await until(p, () => __level() === 0 && T.decor("window").length === 1, null, 15000);
    await until(p, () => __holds("young"), null, 20000);
    await until(p, () => __seen("seller").some((a) => a.querySelector('[data-look="prop"]')), null, 30000);
    await until(p, () => !__stall().querySelector("[data-seller]"), null, 5000);
    // the date keeps that she has gone, for the evening's next windows
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.owner.osDate.st.gone), true);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("rain: umbrellas for the buyer and the seller, drops on the awning", async (p) => {
    await install(p);
    await until(p, () => __stall() && __stall().querySelector("[data-umbrella]"), null, 15000);
    await until(p, () => __seen("young").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "rainy" }), timeout: 90000 });

  h.test("no cards: the stall fades in at the foot of the screen and the buyer walks to it", async (p) => {
    await install(p);
    const first = await p.evaluate(async () => {
      const el = await T.until(() => document.querySelector('#skyfolk-show [data-sf-still="stall"]'), 15000, 10);
      return el ? +getComputedStyle(el).opacity : null;
    });
    assert.ok(first != null && first < 1, `fading in: ${first}`);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-still="stall"] [data-seller]'), null, 15000);
    await clearUntil(p, () => __holds("young"));
    const r = await p.evaluate(() => ({ s: __rect(__stall()).bottom, a: __rect(__seen("young")[0]).bottom, h: innerHeight }));
    assert.ok(r.s > r.h - 20 && r.a > r.h - 20, JSON.stringify(r));
  }, { mode: "window", cfg: cfg(), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  // Every animation frame: the bunch drawn in the stall's box, and the young
  // woman's own.
  // Both ways round: on the demo's phone the seller's open side is the left
  // one, at the foot of the screen (no cards) the right one.
  for (const [where, query] of [["on a phone, to the left", { demo: "home" }], ["on a phone, to the right", { tiles: "0", stack: "0" }]]) h.test(`morning, ${where}: the seller comes up with the bunch and only then passes it on`, async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const out = { first: null, held: 0, after: 0 }, t0 = performance.now();
      let had = 0;
      while (performance.now() - t0 < 30000 && !(had && performance.now() - had > 1000)) {
        await new Promise(requestAnimationFrame);
        const s = __stall(), b = s && s.querySelector("[data-bunch]");
        if (!had && __holds("young")) had = performance.now();
        if (b && had) out.after++;
        if (b && !had) {
          const q = __rect(b), k = __rect(s);
          if (out.first == null) out.first = +getComputedStyle(b).opacity;
          const x = (q.left + q.right) / 2;
          if (x > k.left && x < k.right && q.top >= k.top - 1 && q.bottom <= k.bottom + 1) out.held++;
        }
      }
      out.had = !!had;
      return out;
    });
    assert.ok(r.had, "she got her bunch");
    assert.ok(r.held > 10, `held in the stall's box: ${JSON.stringify(r)}`);
    assert.ok(r.first < 0.5, `taken up in a fade: ${r.first}`);
    assert.equal(r.after, 0, "gone from the seller once the young woman has it");
  }, { mode: "window", viewport: PHONE, cfg: cfg(), query, timeout: 90000 });

  // The seller's bucket, every animation frame: its opacity when it first
  // appears and when it is last seen.
  const bucket = (p, ms) => p.evaluate(async (ms) => {
    const out = { first: null, last: null, frames: 0 }, t0 = performance.now();
    let gone = 0;
    while (performance.now() - t0 < ms && !(gone && performance.now() - gone > 1500)) {
      await new Promise(requestAnimationFrame);
      const i = document.querySelector('#skyfolk-show [data-sf-actor="seller"] [data-look="prop"]');
      if (!i) { if (out.frames && !gone) gone = performance.now(); continue; }
      const o = +getComputedStyle(i).opacity;
      if (!out.frames++) out.first = o;
      out.last = o;
    }
    return out;
  }, ms);
  h.test("small hours, on a phone: the bucket fades into the seller's hands and out again as the stall fills", async (p) => {
    await install(p);
    const r = await bucket(p, 30000);
    assert.ok(r.frames > 10 && r.first < 0.5 && r.last < 0.5, JSON.stringify(r));
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), query: { demo: "home" }, timeout: 90000 });

  h.test("evening, on a phone: the bucket fades into the seller's hands before she walks", async (p) => {
    await install(p);
    const r = await bucket(p, 40000);
    assert.ok(r.frames > 10 && r.first < 0.5, JSON.stringify(r));
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), query: { demo: "home" }, timeout: 90000 });

  h.test("morning, on a phone: the seller steps in to the flowers and back, never in a jump", async (p) => {
    await install(p);
    // where she stands, frame by frame, until she has gone in and come back
    const xs = await p.evaluate(() => new Promise((done) => {
      const xs = [], t0 = performance.now();
      const look = () => {
        const e = __stall() && __stall().querySelector("[data-seller]");
        if (e) xs.push(Math.round(__rect(e).left - __rect(__stall()).left));
        const far = xs.find((x) => Math.abs(x - xs[0]) >= 18), back = far !== undefined && xs.lastIndexOf(far) < xs.length - 1 && xs.at(-1) === xs[0];
        if (back || performance.now() - t0 > 40000) return done(xs);
        requestAnimationFrame(look);
      };
      look();
    }));
    const far = xs.findIndex((x) => Math.abs(x - xs[0]) >= 18), between = (list) => new Set(list.filter((x) => Math.abs(x - xs[0]) > 0 && Math.abs(x - xs[0]) < 18)).size;
    assert.ok(far > 0, "she bends to the flowers");
    assert.ok(between(xs.slice(0, far)) >= 2, "steps in");
    assert.ok(between(xs.slice(far)) >= 2, "steps back");
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(), timeout: 90000 });

  h.test("on its real date", async (p) => {
    await install(p);
    await until(p, () => __level() === 3, null, 15000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-08", condition: "sunny", phase: "morning", temperature: 16 } } });
});
