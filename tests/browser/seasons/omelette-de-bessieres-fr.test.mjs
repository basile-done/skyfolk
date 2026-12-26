// L'omelette géante de Bessières on the mock dashboard: the morning's eggs
// cracked, poured and stirred and the first plate; the afternoon's pan
// getting emptier; the quiet hours; rain; the figures apart from the embers
// and each other.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "omelette-de-bessieres-fr";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 14, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.9);
  window.__ob = () => (sfTest.SHOW.run && sfTest.SHOW.run.ob) || {};
  window.__pan = () => (__ob().pan ? __ob().pan.data : {});
  window.__tab = () => (__ob().table ? __ob().table.data : {});
});

// Every animation frame on the demo dashboard: each thing in a hand (its
// figure's opacity, its own, where it is), the plates that can be seen, the
// table's frame and whether a cook stands at the table.
const watch = (p) => p.evaluate(() => {
  const W = (window.__w = { things: [], plates: [], tables: [] }), known = new Map(), figures = new WeakSet();
  const plate = sfTest.season("omelette-de-bessieres-fr").internals.sprites().plate.url;
  const mid = (e) => { const r = e.getBoundingClientRect(); return { x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 }; };
  let n = 0;
  const tick = () => {
    n++;
    const here = new Set(), shown = [], actors = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")];
    for (const a of actors) {
      const fa = +getComputedStyle(a).opacity;
      for (const e of a.querySelectorAll('[data-look="pole"],[data-look="rag"],[data-look="prop"]')) {
        here.add(e);
        const s = { n, fa, op: getComputedStyle(e).visibility === "hidden" ? 0 : +getComputedStyle(e).opacity, ...mid(e) };
        let t = known.get(e);
        if (!t) {
          t = { look: e.dataset.look, who: a.dataset.sfActor, first: s, came: !figures.has(a), all: [] };
          known.set(e, t);
          W.things.push(t);
        }
        t.last = s;
        t.all.push(s);
        if (e.querySelector("img").src === plate && s.op > 0.3 && fa > 0.9) shown.push({ n, who: a.dataset.sfActor, x: s.x });
      }
      figures.add(a);
    }
    for (const [e, t] of known) if (!here.has(e) && !t.gone) t.gone = n;
    W.plates.push(...shown);
    const d = window.__ob().table, box = d && !d.dead && [...d.boxes.values()][0];
    if (box) {
      const r = box.el.getBoundingClientRect(), at = __seen("cook").some((c) => { const m = mid(c); return m.x > r.left && m.x < r.right + 10 && Math.abs(c.getBoundingClientRect().bottom - r.bottom) < 8; });
      // (a table on the way in or out, and how solid the table as a whole is)
      const ops = [...box.el.querySelectorAll("[data-table]")].map((e) => +getComputedStyle(e).opacity), whole = +getComputedStyle(box.el).opacity * Math.max(0, ...ops);
      W.tables.push({ n, table: d.data.table, cook: at, half: ops.some((o) => o > 0.1 && o < 0.9), whole });
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
// Things that appear or go at full strength in the hand of a figure in full
// view. A picture that goes where another stands in full from that very
// frame is handed over (the plate, as it arrives).
const abrupt = (p) => p.evaluate(() => {
  const out = [];
  for (const t of __w.things) {
    const handed = t.gone && __w.things.some((u) => u !== t && u.all.some((s) => s.n === t.gone && s.op > 0.9 && Math.abs(s.x - t.last.x) < 20 && Math.abs(s.y - t.last.y) < 8));
    if (!t.came && t.first.fa > 0.9 && t.first.op >= 0.3) out.push(`${t.who}'s ${t.look} appears at ${t.first.op}`);
    if (t.gone && t.last.fa > 0.9 && t.last.op >= 0.3 && !handed) out.push(`${t.who}'s ${t.look} goes at ${t.last.op}`);
  }
  return out;
});
const demo = (wx) => ({ mode: "window", cfg: cfg(wx), query: { demo: "home" }, viewport: PHONE, timeout: 150000 });
const AFTERNOON = { phase: "afternoon", rising: false, temperature: 17 };

describe("L'omelette géante de Bessières", () => {
  h.test("on a phone, the afternoon: poles, tray and plate come and go where they can be seen", async (p) => {
    await install(p);
    await watch(p);
    await until(p, () => __w.things.some((t) => t.who === "guest" && t.look === "prop" && t.gone), null, 90000);
    assert.ok((await p.evaluate(() => __w.things.filter((t) => t.look === "pole").length)) >= 2, "two poles seen");
    assert.deepEqual(await abrupt(p), []);
  }, demo(AFTERNOON));

  h.test("on a phone, the small hours: the cloth and the crate fade", async (p) => {
    await install(p);
    await watch(p);
    await until(p, () => __w.things.filter((t) => t.gone).length >= 2, null, 90000);
    assert.ok((await p.evaluate(() => __w.things.some((t) => t.look === "rag" && t.gone))), "the cloth seen");
    assert.deepEqual(await abrupt(p), []);
  }, demo({ condition: "clear-night", phase: "night", rising: true, temperature: 8 }));

  h.test("on a phone, the free plate slides along the table from the volunteer's hand to the guest's", async (p) => {
    await install(p);
    await watch(p);
    await until(p, () => __w.plates.some((s) => s.who === "guest"), null, 90000);
    const path = await p.evaluate(() => {
      const end = __w.plates.find((s) => s.who === "guest").n;
      return __w.plates.filter((s) => s.n <= end);
    });
    assert.equal(path[0].who, "volunteer");
    assert.ok(path[path.length - 1].x - path[0].x > 50, "across the table");
    for (let i = 1; i < path.length; i++) assert.ok(Math.abs(path[i].x - path[i - 1].x) <= 20, `a jump of ${path[i].x - path[i - 1].x} px`);
  }, demo(AFTERNOON));

  h.test("on a phone, the tray's plates arrive on the table while the cook stands at it, and the round leaves one", async (p) => {
    await install(p);
    await watch(p);
    await until(p, () => __tab().table === 4, null, 90000);
    await until(p, () => __tab().table === 9, null, 30000);
    const seen = await p.evaluate(() => __w.tables);
    assert.equal(seen[0].table, 9, "one plate at the start");
    const laid = seen.find((s) => s.table === 4);
    assert.ok(laid.cook, "a cook at the table");
    assert.ok(seen.some((s) => s.n >= laid.n && s.table === 4 && s.half), "the plates fade in");
    assert.ok(seen.filter((s) => s.n >= laid.n).every((s) => s.whole > 0.9), "the table itself stays solid");
  }, demo(AFTERNOON));


  h.test("the morning: eggs cracked, poured, stirred with poles, the first plate handed out", async (p) => {
    await install(p);
    await until(p, () => __pan().fill === 0 && __seen("volunteer").length === 2, null, 30000);
    await until(p, () => __tab().heap >= 1, null, 20000);
    await until(p, () => __pan().fill === 1, null, 20000);
    await until(p, () => __seen("cook").filter((c) => c.querySelector('[data-look="pole"]')).length === 2, null, 20000);
    await until(p, () => __pan().fill >= 2, null, 20000);
    await until(p, () => __tab().table === 8, null, 30000);
    await until(p, () => __seen("guest").some((g) => g.querySelector('[data-look="prop"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 150000 });

  h.test("a later morning: the bowl still on the table beside the plates, the next bowl seen poured into the golden pan", async (p) => {
    await install(p);
    await until(p, () => __tab().table === 8, null, 60000);
    await until(p, () => __pan().fill >= 6 && __tab().table === 10, null, 60000);
    const patch = await p.evaluate(() => __pan().fill);
    await until(p, () => __pan().fill >= 3 && __pan().fill <= 5, null, 20000);
    assert.ok(patch >= 6 && patch <= 9, "a raw patch on the golden, not a raw pan");
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 150000 });

  h.test("the afternoon: the omelette stirred, a wedge more gone, a free plate", async (p) => {
    await install(p);
    await until(p, () => __pan().fill === 3 && __tab().heap === 3, null, 30000);
    await until(p, () => __pan().fill === 4, null, 30000);
    await until(p, () => __seen("guest").some((g) => g.querySelector('[data-look="prop"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "afternoon", rising: false }), timeout: 150000 });

  h.test("the small hours: the fire cold, a cook wipes the pan, a second crate is brought, no child", async (p) => {
    await install(p);
    await until(p, () => __pan().f === 0 && __seen("cook").some((c) => c.querySelector('[data-look="rag"]')), null, 30000);
    await until(p, () => __tab().table === 6, null, 30000);
    assert.equal(await p.evaluate(() => __seen("child").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("the evening: ash, the clean pan, the heap, a broom beside it", async (p) => {
    await install(p);
    await until(p, () => __pan().f === 3 && __pan().fill === 0 && __tab().heap === 3, null, 30000);
    await until(p, () => __seen("volunteer").some((v) => v.querySelector('[data-look="prop"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("dusk: the empty pan, one empty crate, then the crates stacked", async (p) => {
    await install(p);
    await until(p, () => __tab().table === 7 && __pan().fill === 0 && __pan().f === 2, null, 30000);
    await until(p, () => __tab().table === 5, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("in the rain the guests have umbrellas and the cooks none", async (p) => {
    await install(p);
    await until(p, () => __seen("guest").some((g) => g.querySelector('[data-look="umbrella"]')), null, 60000);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="cook"] [data-look="umbrella"]')].length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false, temperature: 9 }), timeout: 150000 });

  h.test("with no cards to stand on: the pan and the table once along the bottom edge, the cooks at their spots, the filling fading in", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__twice = [];
      window.__edge = () => (__ob().edge ? __ob().edge.D : {});
      const n = (s) => document.querySelectorAll(s).length;
      setInterval(() => {
        if (n('[data-edge="pan"]') > 1 || n('[data-edge="table"]') > 1 || n('[data-edge="pan"] [data-pan]') > 1 || T.decor("pan").length || T.decor("eggtable").length) __twice.push(Date.now());
      }, 100);
    });
    await until(p, () => document.querySelectorAll('[data-edge="pan"]').length === 1 && document.querySelectorAll('[data-edge="table"]').length === 1, null, 30000);
    await until(p, () => __edge().fill === 1 && document.querySelector('[data-edge="pan"] [data-pan-new]'), null, 40000);
    await until(p, () => {
      const box = document.querySelector('[data-edge="pan"]').getBoundingClientRect(), I = sfTest.season("omelette-de-bessieres-fr").internals;
      const mid = (e) => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; };
      const at = __seen("cook").filter((c) => c.querySelector('[data-look="pole"]')).map(mid).sort((a, b) => a - b);
      return at.length === 2 && Math.abs(at[0] - box.left - I.SPOT_A) < 4 && Math.abs(at[1] - box.left - I.SPOT_B) < 4;
    }, null, 30000);
    await until(p, () => __edge().fill >= 2, null, 20000);
    await until(p, () => __seen("guest").some((g) => g.querySelector('[data-look="prop"]')), null, 40000);
    assert.deepEqual(await p.evaluate(() => __twice), [], "the pan or the table shown twice");
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), viewport: { width: 1280, height: 230 }, timeout: 150000 });

  for (const [when, phase, rising, frame] of [["small hours: the crate", "night", true, 6], ["dawn: the bowls", "dawn", true, 3], ["dusk: the stacked crates", "dusk", false, 5]]) h.test(`${when} on the table: the new table fades in over the old one`, async (p) => {
    await install(p);
    const r = await p.evaluate((frame) => new Promise((done) => {
      const t0 = performance.now(); let n = 0, two = 0;
      const look = () => {
        const d = __ob().table;
        if (d && d.data.table === frame) { n++; if (T.decor("eggtable").some((b) => b.querySelectorAll("[data-table]").length === 2)) two++; }
        if (n >= 10 || performance.now() - t0 > 60000) return done({ n, two });
        requestAnimationFrame(look);
      };
      look();
    }), frame);
    assert.ok(r.n >= 10 && r.two >= 6, JSON.stringify(r));
  }, { mode: "window", cfg: cfg({ phase, rising, ...(phase === "night" ? { condition: "clear-night" } : {}) }), timeout: 120000 });

  h.test("a guest holds the free plate in sight for at least 2.5 s", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__held = [];
      const since = new Map();
      setInterval(() => {
        const now = Date.now(), on = new Set(__seen("guest").filter((g) => g.querySelector('[data-look="prop"]')));
        for (const g of on) if (!since.has(g)) since.set(g, now);
        for (const [g, t] of since) if (!on.has(g)) { __held.push(now - t); since.delete(g); }
      }, 50);
    });
    await until(p, () => __held.length >= 1, null, 60000);
    assert.ok((await p.evaluate(() => __held[0])) >= 2500, "the plate held long enough to be seen");
  }, { mode: "window", cfg: cfg({ phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("the two cooks and two volunteers stand apart from each other and from the embers", async (p) => {
    await install(p);
    await until(p, () => __seen("cook").length === 2 && __seen("volunteer").length >= 1, null, 60000);
    await until(p, () => __seen("cook").filter((c) => c.querySelector('[data-look="pole"]')).length === 2, null, 30000);
    const bad = await p.evaluate(() => {
      const r = (e) => e.getBoundingClientRect(), list = [...__seen("cook"), ...__seen("volunteer")].map(r);
      const box = T.decor("pan").pop().getBoundingClientRect(), out = [];
      list.forEach((a, i) => {
        list.slice(i + 1).forEach((b) => { if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2) out.push("figures"); });
        // the embers: 58 to 114 px of the pan's box
        if (Math.abs(a.bottom - box.bottom) < 6 && a.right > box.left + 58 - 27 && a.left < box.left + 114 + 27) out.push("embers");
      });
      return out;
    });
    assert.deepEqual(bad, []);
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 120000 });
});
