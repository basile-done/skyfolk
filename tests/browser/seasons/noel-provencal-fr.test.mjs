// Noël en Provence on the mock dashboard: on a lead day the window with the
// three saucers of wheat at its step, the crib with one santon fewer until
// the child sets the day's one, and nothing else; on the 24th the angel and
// the cloths by day, the three cloths, wheat and candles at dusk, the thirteen
// desserts in the evening and the shepherds walking with the lamb's cart to
// the piper; on the 25th the figurine in the manger; after it the dishes
// thinned out. Scrolling, dialogs, keep-clear and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "noel-provencal-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
// How many of sel stand in the decoration id, and an attribute of the first.
const count = (p, id, sel) => p.evaluate(([id, sel]) => T.decor(id).reduce((n, b) => n + b.querySelectorAll(sel).length, 0), [id, sel]);
const attr = (p, id, name) => p.evaluate(([id, name]) => { const e = T.decor(id)[0] && T.decor(id)[0].querySelector(`[${name}]`); return e ? e.getAttribute(name) : null; }, [id, name]);
const counted = (p, id, sel, n, timeout = 60000) => until(p, ([id, sel, n]) => T.decor(id).reduce((k, b) => k + b.querySelectorAll(sel).length, 0) === n, [id, sel, n], timeout);

describe(ID, () => {
  h.test("lead day 4: three saucers at step 4, three santons until the child sets the fourth; the manger empty, no table", async (p) => {
    await until(p, () => T.decor("crib").length === 1 && T.decor("window").length === 1, null, 15000);
    assert.equal(await count(p, "window", "[data-saucer]"), 3);
    assert.equal(await count(p, "window", '[data-wheat="4"]'), 3);
    assert.equal(await attr(p, "crib", "data-manger"), "empty");
    await seen(p, actor("child"));
    await counted(p, "crib", "[data-santon]", 4);
    assert.equal(await count(p, "crib", "[data-angel]"), 0);
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
  }, { mode: "window", cfg: cfg("lead:3", "sunny", "morning"), timeout: 90000 });

  h.test("24 Dec by day: seven santons, the angel hung by the child", async (p) => {
    await until(p, () => T.decor("crib").length === 1 && T.decor("cupboard").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.equal(await count(p, "crib", "[data-santon]"), 7);
    assert.equal(await attr(p, "table", "data-cloths"), "0");
    await counted(p, "crib", "[data-angel]", 1);
    assert.equal(await attr(p, "crib", "data-manger"), "empty");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("24 Dec at dusk: the three cloths are spread, then the wheat moves to the table and three candles are lit", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    await until(p, () => T.decor("table")[0].querySelector('[data-cloths="3"]') && T.decor("table")[0].querySelectorAll('[data-candle="lit"]').length === 3, null, 60000);
    assert.equal(await count(p, "table", "[data-saucer]"), 3);
    await counted(p, "window", "[data-saucer]", 0);
  }, { mode: "window", cfg: cfg("day", "cloudy", "dusk"), timeout: 90000 });

  h.test("24 Dec in the evening: thirteen desserts, then the piper, the lamb's cart and a shepherd walk; the manger empty", async (p) => {
    await counted(p, "table", "[data-dish]", 13);
    assert.equal(await attr(p, "crib", "data-manger"), "empty");
    for (const who of ["piper", "carter", "shepherd"]) await seen(p, actor(who), 60000);
    assert.ok(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="piper"] [data-look="umbrella"]').length === 0), "both his hands are busy");
  }, { mode: "window", cfg: cfg("day", "rainy", "night"), timeout: 120000 });

  h.test("the small hours of the 25th: the figurine in the manger, the table with its thirteen dishes", async (p) => {
    await until(p, () => T.decor("crib").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.equal(await attr(p, "crib", "data-manger"), "filled");
    assert.equal(await count(p, "table", "[data-dish]"), 13);
    assert.equal(await count(p, "table", "[data-saucer]"), 3);
  }, { mode: "window", cfg: cfg("day:1", "clear-night", "night", { rising: true }), timeout: 90000 });

  for (const [day, dishes] of [[0, 8], [1, 4]]) {
    h.test(`${26 + day} Dec: the crib and the wheat stay, ${dishes} dishes`, async (p) => {
      await until(p, () => T.decor("crib").length === 1 && T.decor("table").length === 1, null, 15000);
      assert.equal(await count(p, "table", "[data-dish]"), dishes);
      assert.equal(await count(p, "table", '[data-wheat="7"]'), 3);
      assert.equal(await count(p, "crib", "[data-santon]"), 7);
      assert.equal(await attr(p, "crib", "data-manger"), "filled");
    }, { mode: "window", cfg: cfg(`after:${day}`, "sunny", "afternoon"), timeout: 90000 });
  }

  // A scene where nothing changes: the table, its lit candles and all, stands
  // still through the starts of the next sequences.
  for (const [name, c] of [["the evening of the 25th", cfg("day:1", "clear-night", "night", { rising: false })], ["the bare table of the 24th", cfg("day", "cloudy", "morning")]]) {
    h.test(`${name}: the table never fades while nothing on it changes`, async (p) => {
      const got = await p.evaluate(async (bare) => {
        const run = () => sfTest.SHOW.run, table = () => T.decor("table")[0], op = () => { let o = 1; for (let e = table(); e && e.id !== "skyfolk-decor"; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };
        const t0 = performance.now(), late = () => performance.now() - t0 > 60000;
        while (!late() && !(run() && run().npN >= 1 && table() && op() > 0.99)) await T.frames(1);
        const n0 = run().npN;
        let min = 1, seen = 0;
        while (!late() && run() && run().npN < n0 + (bare ? 1 : 2)) { if (table()) { min = Math.min(min, op()); seen++; } await T.frames(1); }
        for (let k = 0; k < 40 && table(); k++) { min = Math.min(min, op()); await T.frames(1); }
        return { min, seen, starts: run() ? run().npN - n0 : 0 };
      }, name.includes("bare"));
      assert.ok(got.starts >= 1 && got.seen > 100, JSON.stringify(got));
      assert.ok(got.min > 0.98, `the table's opacity fell to ${got.min}`);
    }, { mode: "window", cfg: c, timeout: 90000 });
  }

  // A resize in the middle of a beat: from the moment it was seen, what is out stays out.
  const least = (p, id, sel, name, end, ms = 45000) => p.evaluate(async ([id, sel, name, end, ms]) => {
    const read = () => { const b = T.decor(id)[0]; return !b ? null : name ? +(b.querySelector(sel) || { getAttribute: () => 0 }).getAttribute(name) : b.querySelectorAll(sel).length; };
    window.dispatchEvent(new Event("resize"));
    const t0 = performance.now(), from = read();
    let min = Infinity, max = -Infinity;
    while (performance.now() - t0 < ms) { const v = read(); if (v != null) { min = Math.min(min, v); max = Math.max(max, v); if (T.decor(end[0])[0] && T.decor(end[0])[0].querySelector(end[1])) break; } await T.frames(1); }
    return { from, min, max, done: !!(T.decor(end[0])[0] && T.decor(end[0])[0].querySelector(end[1])) };
  }, [id, sel, name, end, ms]);
  h.test("24 Dec at dusk, a resize with two cloths spread: they stay, the third follows", async (p) => {
    await until(p, () => T.decor("table")[0] && T.decor("table")[0].querySelector('[data-cloths="2"]'), null, 40000);
    assert.deepEqual(await least(p, "table", "[data-cloths]", "data-cloths", ["table", "[data-candle]"]), { from: 2, min: 2, max: 3, done: true });
  }, { mode: "window", cfg: cfg("day", "cloudy", "dusk"), timeout: 120000 });
  h.test("24 Dec in the evening, a resize with nine dishes out: they stay, the rest follow", async (p) => {
    await counted(p, "table", "[data-dish]", 9);
    assert.deepEqual(await least(p, "table", "[data-dish]", null, ["table", '[data-dish="12"]']), { from: 9, min: 9, max: 13, done: true });
  }, { mode: "window", cfg: cfg("day", "clear-night", "night"), timeout: 120000 });
  h.test("24 Dec by day, a resize as the cloths are taken: never back in the cupboard, they lie on the table", async (p) => {
    await until(p, () => T.decor("cupboard")[0] && T.decor("cupboard")[0].querySelector('[data-cupboard="2"]'), null, 60000);
    const got = await p.evaluate(async () => {
      window.dispatchEvent(new Event("resize"));
      const t0 = performance.now();
      let back = false;
      while (performance.now() - t0 < 12000) {
        const c = T.decor("cupboard")[0], t = T.decor("table")[0];
        if (c && c.querySelector('[data-cupboard="1"]')) back = true;
        if (performance.now() - t0 > 4000 && t && t.querySelector("[data-folded]")) break;
        await T.frames(1);
      }
      return { back, pile: !!(T.decor("table")[0] && T.decor("table")[0].querySelector("[data-folded]")) };
    });
    assert.deepEqual(got, { back: false, pile: true });
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 120000 });

  h.test("24 Dec, a window that runs from the day into dusk: the cupboard leaves as the laying begins", async (p) => {
    await until(p, () => T.decor("cupboard").length === 1 && T.decor("table").length === 1, null, 15000);
    await p.evaluate(() => { window.was = sfTest.SHOW.run; wb.setPreview({ condition: "sunny", phase: "dusk" }); });
    await until(p, () => T.decor("cupboard").length === 0 && T.decor("table")[0] && T.decor("table")[0].querySelector("[data-folded]"), null, 40000);
    assert.ok(await p.evaluate(() => sfTest.SHOW.run === window.was), "the same window");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  // The walk, frame by frame: how much of the lamb and its cart another walker covers, and of the home's things.
  for (const [vw, demo] of [[1280, null], [390, null], [1280, "home"], [390, "home"]]) {
    h.test(`the walk at ${vw} px${demo ? " on the demo dashboard" : ""}: nobody walks over the lamb, nor through the home`, async (p) => {
      const got = await p.evaluate(async () => {
        const q = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`), on = (e) => e && +getComputedStyle(e).opacity > 0.5 && T.rect(e).b > 0 && T.rect(e).x > 0 && T.rect(e).x < innerWidth; // (one still to come, or gone, waits off the screen)
        const meet = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
        const rect = (e) => { const r = T.rect(e); return { l: r.l, r: r.l + r.w, t: r.t, b: r.b }; };
        const t0 = performance.now(), out = { frames: 0, lamb: 0, home: 0 };
        let come = false;
        while (performance.now() - t0 < 75000) {
          const c = q("carter");
          if (come && !c) break;
          for (const who of ["piper", "carter", "shepherd"]) {
            const e = q(who);
            if (!on(e)) continue;
            const r = rect(e);
            if (r.t > innerHeight) continue;
            if (!e.hasAttribute("data-sf-fixed")) for (const id of ["window", "crib", "table"]) for (const b of T.decor(id)) if (meet(r, rect(b)) > 400) { out.home++; out.at = out.at || [who, id, r, rect(b)]; } // more than a corner, on a jump between cards
            if (who === "carter" || !on(c)) continue;
            const k = rect(c), d = c.querySelector(".fl").style.transform ? -1 : 1, mid = (k.l + k.r) / 2;
            const m = meet({ ...k, l: d > 0 ? k.l : mid + 2, r: d > 0 ? mid - 2 : k.r }, r); // the rear half: the cart
            if (m > out.lamb) Object.assign(out, { lamb: m, on: [who, d, k, r] });
          }
          if (on(c)) { come = true; out.frames++; }
          await T.frames(1);
        }
        return out;
      });
      assert.ok(got.frames > 60, JSON.stringify(got));
      assert.ok(got.lamb < 40, `the lamb's cart is covered: ${JSON.stringify(got)}`);
      assert.equal(got.home, 0, `the walk crosses the home: ${JSON.stringify(got)}`);
    }, { mode: "window", viewport: { width: vw, height: 800 }, cfg: cfg("day", "rainy", "night"), ...(demo ? { query: { demo } } : {}), timeout: 120000 });
  }

  h.test("the notes rise from the piper's pipe", async (p) => {
    await until(p, () => { const n = document.querySelector("#skyfolk-show [data-note]"); return n && +getComputedStyle(n).opacity > 0.6; }, null, 60000);
    const [dx, dy] = await p.evaluate(() => { const n = T.rect(document.querySelector("#skyfolk-show [data-note]")), a = T.rect(document.querySelector('#skyfolk-show [data-sf-actor="piper"]')); return [Math.abs(n.x - a.x), n.b - a.t]; });
    assert.ok(dx < 60 && dy < 24 && dy > -40, `beside his head: ${dx}, ${dy}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night"), timeout: 90000 });

  h.test("a scroll in the middle of a tune takes the notes off at once", async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show [data-note]"), null, 60000);
    const left = await p.evaluate(async () => { window.dispatchEvent(new Event("scroll")); await T.frames(3); return document.querySelectorAll("#skyfolk-show [data-note]").length; });
    assert.equal(left, 0);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night"), timeout: 90000 });

  h.test("the walk in the mistral: into the wind, the cloaks and ribbons blown the way the cypress leans", async (p) => {
    for (const who of ["piper", "shepherd", "carter"]) {
      await until(p, (sel) => { const e = document.querySelector(sel); return e && +getComputedStyle(e).opacity > 0.5 && T.rect(e).x > 0 && T.rect(e).x < innerWidth; }, actor(who), 60000); // on its way, not still to come
      const got = await p.evaluate(([sel, who]) => {
        const e = document.querySelector(sel), S = sfTest.season("noel-provencal-fr").internals.ART, img = e.querySelector("img"), src = img && img.src, url = (k) => sfTest.lazyArt({ [k]: S[k] })()[k].url;
        return { left: /-1/.test(e.querySelector(".fl").style.transform), wind: src === url(`${who}Wind`), calm: src === url(who) };
      }, [actor(who), who]);
      assert.deepEqual(got, { left: true, wind: true, calm: false }, who);
    }
    assert.equal(+(await attr(p, "window", "data-window")) % 2, 1, "the cypress bent");
  }, { mode: "window", cfg: cfg("day", "windy", "night"), timeout: 120000 });

  h.test("the walk in the snow: snow on every hat, no umbrella", async (p) => {
    for (const who of ["piper", "shepherd", "carter"]) await seen(p, `${actor(who)} [data-look="snow"]`, 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg("day", "snowy", "night"), timeout: 90000 });

  for (const condition of ["rainy", "snowy"]) h.test(`${condition}, indoors: the child at the crib wears nothing for the weather`, async (p) => {
    await seen(p, actor("child"));
    await counted(p, "crib", "[data-santon]", 4);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"], #skyfolk-show [data-look="snow"]').length), 0);
  }, { mode: "window", cfg: cfg("lead:3", condition, "morning"), timeout: 90000 });

  // What the home's things hide on the demo dashboard: words and icons, px².
  for (const vw of [1280, 390]) for (const [name, c] of [["a lead day", cfg("lead:6", "cloudy", "morning")], ["the 25th", cfg("day:1", "cloudy", "morning")]]) h.test(`${name} on the demo at ${vw} px: the home's things leave the labels readable`, async (p) => {
    // a lead day: the window with the wheat; the 25th: the table (the window, only the view by then, only where it hides no words)
    const lead = name === "a lead day";
    await until(p, (lead) => T.decor("crib").length === 1 && T.decor(lead ? "window" : "table").length === 1, lead, 15000);
    const hid = await p.evaluate(() => {
      const texts = [], walk = (n) => { for (const k of n.childNodes) { if (k.nodeType === 3 && k.data.trim()) { const g = document.createRange(); g.selectNodeContents(k); texts.push([k.data.trim(), ...g.getClientRects()]); } else if (k.nodeType === 1 && !/^(style|script)$/i.test(k.tagName) && !/^skyfolk-/.test(k.id)) { if (k.shadowRoot) walk(k.shadowRoot); walk(k); } } };
      walk(document.body);
      const out = [];
      for (const id of ["window", "crib", "table"]) for (const b of T.decor(id)) {
        const q = b.getBoundingClientRect();
        for (const [t, ...rs] of texts) for (const r of rs) { const w = Math.min(q.right, r.right) - Math.max(q.left, r.left), v = Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top); if (w > 0 && v > 0 && w * v > 0.1 * r.width * r.height) out.push(`${id} over ${t}`); }
      }
      return { out, texts: texts.length };
    });
    assert.ok(hid.texts > 20, `${hid.texts} texts read`);
    assert.deepEqual(hid.out, []);
  }, { mode: "window", viewport: { width: vw, height: 800 }, cfg: c, query: { demo: "home" }, timeout: 60000 });

  h.test("on its real dates (24 Dec 2027 is the first day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-24" } } });
});
