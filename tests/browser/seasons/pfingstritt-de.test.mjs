// pfingstritt-de on the mock dashboard: in the morning the file comes by one
// after another behind the cross, over the whole road and nowhere else, also
// on a narrow card and after a scroll, then comes back into the decorated
// town and draws up; in the afternoon the priest hands over the tiny wreath,
// shown in a small close view, and the couple walks ahead of the lads; at
// dusk the wreath lies in a window, also without a card to walk on; ribbons at dawn, a dozing horse before
// it; the weather; no cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pfingstritt-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const RIDER = actor("riders");
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 40000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.8), sel, timeout);
const allSeen = (p, n) => until(p, ([s, n]) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.8).length >= n, [RIDER, n], 40000);
const count = (p, ...names) => p.evaluate((s) => document.querySelectorAll(s).length, names.map(actor).join());
const decor = (p, id) => p.evaluate((id) => T.decor(id).length, id);
// The riders in sight: their kind, centre, feet and facing.
const file = (p) => p.evaluate((s) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.8).map((a) => {
  const r = a.getBoundingClientRect();
  return { kind: a.dataset.pfRole, x: (r.left + r.right) / 2, bottom: r.bottom, d: /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1 };
}), RIDER);
// Follow one sequence of the ride from its first rider until its last one is
// gone: per rider the way seen (opacity over 0.3), how many at once at most,
// the road drawn (its strips and the bridges between them), and every rider
// seen with his middle off that road.
const watchRide = (p) => p.evaluate(async (s) => {
  const M = new Map(), off = [], op = (a) => +getComputedStyle(a).opacity;
  let most = 0, road = null, gone = 0, order = [], apart = Infinity;
  const t0 = performance.now();
  while (performance.now() - t0 < 80000) {
    const all = [...document.querySelectorAll(s)], up = all.filter((a) => op(a) > 0.3);
    const strips = [...document.querySelectorAll('[data-sf-decor="pf-road"] .db, [data-pf-bridge]')].map((e) => e.getBoundingClientRect()).sort((a, b) => a.left - b.left);
    if (strips.length && !road) road = { l: strips[0].left, r: Math.max(...strips.map((r) => r.right)) };
    most = Math.max(most, up.length);
    const mids = up.map((a) => { const r = a.getBoundingClientRect(); return (r.left + r.right) / 2; }).sort((x, y) => x - y);
    for (let i = 1; i < mids.length; i++) apart = Math.min(apart, Math.round(mids[i] - mids[i - 1]));
    for (const a of up) {
      const r = a.getBoundingClientRect(), x = (r.left + r.right) / 2;
      if (!M.has(a)) { M.set(a, { kind: a.dataset.pfRole, x0: x, x1: x }); order.push(a.dataset.pfRole); }
      const m = M.get(a);
      m.x0 = Math.min(m.x0, x); m.x1 = Math.max(m.x1, x);
      if (!strips.some((q) => x >= q.left - 1 && x <= q.right + 1 && Math.abs(r.bottom - q.bottom) < 8)) off.push(`${m.kind} at ${Math.round(x)},${Math.round(r.bottom)}`);
    }
    if (M.size && !all.length && ++gone > 2) break;
    await T.sleep(80);
  }
  return { riders: [...M.values()], most, road, order, apart, off: off.slice(0, 5) };
}, RIDER);
const rodeAlong = (r) => {
  assert.deepEqual(r.off, [], "every rider on the road");
  assert.ok(r.riders.length >= 8, `a long file: ${r.riders.length}`);
  assert.ok(r.riders.every((m) => ["cross", "lantern", "priest", "rider"].includes(m.kind)), "nobody but the men of the file");
  assert.deepEqual(r.order.slice(0, 3), ["cross", "lantern", "priest"], "they come in one after another, the cross first");
  const len = r.road.r - r.road.l;
  for (const m of r.riders) assert.ok(m.x1 - m.x0 > len - 90, `${m.kind} rode ${Math.round(m.x1 - m.x0)} of ${Math.round(len)} px`);
};

describe(ID, () => {
  h.test("morning: a long file one after another behind the cross, along the whole road; then the return into the decorated town, where it draws up", async (p) => {
    await until(p, () => T.decor("pf-road").length >= 1, null, 20000);
    for (const id of ["pf-houses", "pf-garland"]) assert.equal(await decor(p, id), 0, `no ${id} on the prayer ride`);
    const r = await watchRide(p);
    rodeAlong(r);
    assert.equal(await count(p, "couple", "close", "wreath"), 0, "nothing of the afternoon on the ride");
    // the return: the other way, between houses, over paving stones
    await until(p, () => T.decor("pf-houses").length >= 1 && T.decor("pf-garland").length >= 1, null, 20000);
    await until(p, (s) => {
      const M = [...document.querySelectorAll(s)];
      const xs = M.map((a) => Math.round(a.getBoundingClientRect().left)).join(), same = window.__xs === xs;
      window.__xs = xs;
      return M.length > 0 && same && M.every((a) => +getComputedStyle(a).opacity > 0.95);
    }, RIDER, 60000);
    const a = await file(p), lead = [...a].sort((u, v) => u.x - v.x);
    assert.ok(a.every((m) => m.d === -1), "all face the other way");
    assert.deepEqual(lead.slice(0, 3).map((m) => m.kind), ["cross", "lantern", "priest"].slice(0, a.length));
    assert.ok(Math.max(...a.map((m) => m.bottom)) - Math.min(...a.map((m) => m.bottom)) < 2, "on one road");
    const shift = await p.evaluate(() => [...document.querySelectorAll('[data-sf-decor="pf-road"] .db img')].map((i) => new DOMMatrix(getComputedStyle(i).transform).e));
    assert.ok(shift.length && shift.every((x) => x < 0), "paving stones, not grass");
    // they ride on
    const x0 = lead[0].x;
    await until(p, ([s, x]) => { const c = document.querySelector(`${s}[data-pf-role="cross"]`); return !c || c.getBoundingClientRect().left + c.offsetWidth / 2 < x - 20; }, [RIDER, x0], 20000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 16 }), timeout: 200000 });

  h.test("on a phone the file is longer than the road and still rides all of it", async (p) => {
    const r = await watchRide(p);
    rodeAlong(r);
    assert.ok(r.riders.length > r.most, `${r.riders.length} riders, ${r.most} at once`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "morning", { temperature: 16 }), query: { demo: "home" }, timeout: 120000 });

  h.test("on a desktop dashboard one road leads over its three columns, bridged between them", async (p) => {
    const r = await watchRide(p);
    rodeAlong(r);
    assert.ok(r.road.r - r.road.l > 1000, `${Math.round(r.road.r - r.road.l)} px`);
    // of the long rows, the one the riders hide least on; there is something
    // to read behind them all the same, so they leave air between them
    const at = await p.evaluate(() => {
      const D = sfTest.DECOR, I = sfTest.season("pfingstritt-de").internals, road = I.roadOf(D.forPass(D.owner), I.ROOM.ride, 0, innerHeight);
      const rows = I.rowsOfCards(D.forPass(D.owner).filter((c) => c.top < innerHeight - 4)).filter((w) => w.r - w.l > 1000);
      return { top: document.querySelector('[data-sf-decor="pf-road"] .db').getBoundingClientRect().bottom - 2, y: road.y, ink: road.ink, shares: rows.map((w) => I.roadOf(w.cards, I.ROOM.ride, 0, innerHeight).ink) };
    });
    assert.ok(Math.abs(at.top - at.y) < 4, `the road at ${at.top}, chosen ${at.y}`);
    assert.ok(at.shares.length >= 2 && at.shares.every((s) => at.ink <= s + 0.051), `${at.ink} of ${at.shares}`);
    if (at.ink >= 0.1) assert.ok(r.apart >= 96, `${r.apart} px apart`);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 16 }), query: { demo: "home" }, timeout: 120000 });

  h.test("narrow cards far apart: nobody rides on air", async (p) => {
    const r = await watchRide(p);
    rodeAlong(r);
    assert.ok(r.road.r - r.road.l < 260, `a short road: ${Math.round(r.road.r - r.road.l)} px`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "morning", { temperature: 16 }), query: { gap: "60", stack: "0" }, timeout: 120000 });

  h.test("a scroll during the ride: the file rides out again, with its road under it", async (p) => {
    await allSeen(p, 1);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, (s) => !document.querySelector(s), RIDER, 10000);
    const r = await watchRide(p);
    rodeAlong(r);
    assert.equal(await decor(p, "pf-houses"), 0, "still the way out");
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 16 }), query: { demo: "home" }, timeout: 150000 });

  h.test("afternoon: the priest hands the tiny wreath to the young man under a small close view; then the couple walks ahead of the lads through the town", async (p) => {
    await seen(p, actor("wreath"));
    await seen(p, actor("close"));
    const rect = (s) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: (r.left + r.right) / 2, w: r.width, h: r.height, top: r.top, bottom: r.bottom }; }, s);
    const w0 = await rect(actor("wreath")), priest = await rect(actor("priest")), groom = await rect(actor("groom")), close = await rect(actor("close"));
    assert.ok(w0.w <= 16 && w0.h <= 16, `tiny: ${w0.w} × ${w0.h}`);
    assert.ok(close.w >= 3 * w0.w && close.w <= 60, `the close view: ${close.w} px`);
    assert.ok(close.bottom <= priest.top + 2 || close.top >= priest.bottom || Math.abs(close.x - priest.x) > 40, "clear of their heads");
    assert.ok(Math.abs(w0.x - priest.x) < Math.abs(w0.x - groom.x), "first in the priest's hand");
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-pf-glint]`), actor("wreath")), "it glints");
    await until(p, ([w, a, b]) => { const c = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return (r.left + r.right) / 2; }; return Math.abs(c(w) - c(b)) < Math.abs(c(w) - c(a)); }, [actor("wreath"), actor("priest"), actor("groom")], 20000);
    await seen(p, actor("couple"));
    await seen(p, actor("lad"));
    const x = () => p.evaluate(([c, l]) => ({ c: document.querySelector(c).getBoundingClientRect(), lads: [...document.querySelectorAll(l)].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => a.getBoundingClientRect().left) }), [actor("couple"), actor("lad")]);
    const a = await x();
    assert.ok(a.lads.length >= 1 && a.lads.every((l) => l < a.c.left), "the couple at the head");
    await until(p, ([s, x0]) => { const c = document.querySelector(s); return !!c && c.getBoundingClientRect().left > x0 + 40; }, [actor("couple"), a.c.left], 20000);
    assert.ok(await decor(p, "pf-houses") >= 1 && await decor(p, "pf-garland") >= 1, "a decorated town");
    // the pennants hang over their heads
    const low = await p.evaluate(() => { const g = T.decor("pf-garland")[0].getBoundingClientRect(); return { top: g.top, h: g.height }; });
    assert.ok(low.top + 20 <= a.c.top, `the garland's top ${low.top}, the couple's ${a.c.top}`);
    assert.equal(await count(p, "riders"), 0);
  }, { mode: "window", cfg: cfg("partlycloudy", "afternoon", { temperature: 19 }), timeout: 150000 });

  h.test("a scroll during the handover: the wreath is handed over again before anyone walks", async (p) => {
    await seen(p, actor("wreath"));
    await p.evaluate(() => T.scrollBy(120));
    await until(p, (s) => !document.querySelector(s), actor("wreath"), 10000);
    await until(p, ([w, c]) => document.querySelector(c) || [...document.querySelectorAll(w)].some((a) => +getComputedStyle(a).opacity > 0.8), [actor("wreath"), actor("couple")], 40000);
    assert.equal(await count(p, "couple"), 0, "the wreath first");
  }, { mode: "window", cfg: cfg("partlycloudy", "afternoon", { temperature: 19 }), timeout: 120000 });

  h.test("dusk: the wreath lies in the small window, glinting, and a young man stops beside it", async (p) => {
    await until(p, () => T.decor("pf-window").length === 1, null, 20000);
    const w = await p.evaluate(() => { const e = T.decor("pf-window")[0], r = e.getBoundingClientRect(); return { w: r.width, h: r.height, glint: !!e.querySelector("[data-pf-glint]") }; });
    assert.ok(w.w <= 56 && w.h <= 56 && w.glint, JSON.stringify(w));
    await seen(p, actor("groom"));
    await until(p, (s) => {
      const m = document.querySelector(s), w = T.decor("pf-window")[0];
      if (!m || !w) return false;
      const a = m.getBoundingClientRect(), b = w.getBoundingClientRect();
      return Math.min(Math.abs(a.left - b.right), Math.abs(b.left - a.right)) < 14 && Math.abs(a.bottom - b.bottom) < 6;
    }, actor("groom"), 30000);
    assert.equal(await count(p, "riders", "couple"), 0, "a quiet street");
    for (const id of ["pf-houses", "pf-garland"]) assert.equal(await decor(p, id), 0, `no ${id} in the evening`);
  }, { mode: "window", cfg: cfg("sunny", "dusk", { temperature: 16 }), timeout: 90000 });

  // a dashboard without a card anybody can walk on
  const ONE = { sections: "1", tiles: "1", cols: "1", stack: "0" }, ROW = { ...ONE, tiles: "2", cols: "2" };
  h.test("dusk with a single card: the window with the wreath stands at the bottom of the screen, and the young man stops beside it", async (p) => {
    await seen(p, actor("window"));
    assert.equal(await decor(p, "pf-window"), 0);
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-pf-glint]`), actor("window")), "the wreath glints in it");
    await until(p, ([m, w]) => {
      const a = document.querySelector(m), b = document.querySelector(w);
      if (!a || !b || !(+getComputedStyle(b).opacity > 0.8)) return false;
      const q = a.getBoundingClientRect(), r = b.getBoundingClientRect();
      return Math.min(Math.abs(q.left - r.right), Math.abs(r.left - q.right)) < 14 && Math.abs(q.bottom - r.bottom) < 6;
    }, [actor("groom"), actor("window")], 30000);
  }, { mode: "window", cfg: cfg("sunny", "dusk", { temperature: 16 }), query: ONE, timeout: 90000 });

  h.test("dusk with one row of cards right under the strip: the window is on a card; the young man only walks by, he never bows to an empty place", async (p) => {
    await until(p, () => T.decor("pf-window").length === 1, null, 20000);
    await seen(p, actor("groom"));
    const bowed = await p.evaluate(async (s) => {
      let bow = false, x0 = null, x1 = null;
      for (let m; (m = document.querySelector(s)) && !(x1 - x0 > 200);) {
        if (new DOMMatrix(getComputedStyle(m.querySelector("img.st")).transform).e === -4 * m.offsetWidth) bow = true;
        x1 = m.getBoundingClientRect().left;
        if (x0 == null) x0 = x1;
        await T.sleep(100);
      }
      return { bow, way: x1 - x0 };
    }, actor("groom"));
    assert.equal(bowed.bow, false);
    assert.ok(bowed.way > 200, `he walks on: ${bowed.way} px`);
    assert.equal(await count(p, "window"), 0, "one window, not two");
  }, { mode: "window", cfg: cfg("sunny", "dusk", { temperature: 16 }), query: ROW, timeout: 90000 });

  h.test("the small hours without a card to walk on: the lantern on a card where one can carry it, the horse dozes all the same", async (p) => {
    await until(p, () => T.decor("pf-post").length === 1, null, 20000);
    await seen(p, actor("horse"));
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true, temperature: 9 }), query: ROW, timeout: 90000 });

  h.test("dawn: the man ties the ribbons, then the green, to the horse's bridle", async (p) => {
    await seen(p, actor("horse"));
    await seen(p, actor("keeper"));
    const frame = (n) => until(p, ([s, n]) => { const a = document.querySelector(s); return !!a && a.querySelector("img.st").style.transform === `translateX(${-n * parseFloat(a.style.width)}px)`; }, [actor("horse"), n], 20000);
    await frame(1);
    await frame(2);
  }, { mode: "window", cfg: cfg("sunny", "dawn", { rising: true, temperature: 10 }), timeout: 90000 });

  h.test("the small hours: a horse dozes beside the lantern, nobody rides", async (p) => {
    await until(p, () => T.decor("pf-post").length === 1, null, 20000);
    await seen(p, actor("horse"));
    assert.equal(await count(p, "riders", "groom"), 0);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true, temperature: 9 }), timeout: 90000 });

  h.test("rain in the morning: every rider under a cape", async (p) => {
    await allSeen(p, 2);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => !!a.querySelector('[data-look="cape"]')), RIDER));
  }, { mode: "window", cfg: cfg("rainy", "morning", { temperature: 11 }), timeout: 90000 });

  h.test("snow in the morning: snow and a cape on every rider, each kind its own", async (p) => {
    await allSeen(p, 3);
    const src = await p.evaluate((s) => [...document.querySelectorAll(s)].map((a) => [a.dataset.pfRole, (a.querySelector('[data-look="snow"]') || {}).src || "", !!a.querySelector('[data-look="cape"]')]), RIDER);
    assert.ok(src.every(([, url, cape]) => url && cape));
    assert.equal(new Set(src.map(([, url]) => url)).size, new Set(src.map(([k]) => k)).size, "a strip per kind");
  }, { mode: "window", cfg: cfg("snowy", "morning", { temperature: -3 }), timeout: 90000 });

  h.test("fog in the morning: the lantern glows", async (p) => {
    await until(p, (s) => !!document.querySelector(`${s}[data-pf-role="lantern"] [data-lamp]`), RIDER, 20000);
  }, { mode: "window", cfg: cfg("fog", "morning", { temperature: 8 }), timeout: 60000 });

  h.test("a freezing morning: the horses' breath comes out ahead of their noses", async (p) => {
    // Each little cloud is looked at in the moment it is put on the stage
    // (its path is set in the same step), so a slow machine changes nothing.
    await p.evaluate((s) => {
      window.__puffs = [];
      const x = (t) => new DOMMatrix(t).e;
      new MutationObserver((list) => {
        for (const e of list.flatMap((m) => [...m.addedNodes])) {
          if (!e.matches || !e.matches("[data-pf-steam]")) continue;
          const kf = e.getAnimations()[0].effect.getKeyframes(), from = x(kf[0].transform), to = x(kf[kf.length - 1].transform), d = Math.sign(to - from), half = e.offsetWidth / 2;
          const noses = [...document.querySelectorAll(s)].map((a) => { const r = a.getBoundingClientRect(); return d > 0 ? r.right : r.left; });
          window.__puffs.push({ ahead: Math.min(...noses.map((n) => Math.abs(from + half - n))), way: (to - from) * d, d });
        }
      }).observe(document.documentElement, { childList: true, subtree: true });
    }, RIDER);
    await until(p, () => window.__puffs.length >= 6, null, 60000);
    const puffs = await p.evaluate(() => window.__puffs);
    assert.ok(puffs.every((q) => q.ahead <= 24), `px from the nose: ${puffs.map((q) => Math.round(q.ahead))}`);
    assert.ok(puffs.every((q) => q.d === 1 && q.way > 40), "each drifts on ahead of the horse");
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: -6 }), timeout: 120000 });

  h.test("a hot morning: a horse rests under a tree off the road, and no rider passes through it", async (p) => {
    await until(p, () => T.decor("pf-shade").length === 1, null, 20000);
    const r = await watchRide(p);
    rodeAlong(r);
    const t = await p.evaluate(() => { const q = T.decor("pf-shade")[0].getBoundingClientRect(), s = document.querySelector('[data-sf-decor="pf-road"] .db').getBoundingClientRect(); return { l: q.left, r: q.right, t: q.top, b: q.bottom, road: s.bottom }; });
    // the band the riders pass through: 62 px over the road, all of its length
    assert.ok(t.b <= t.road - 62 || t.t >= t.road || t.r <= r.road.l || t.l >= r.road.r, JSON.stringify({ t, road: r.road }));
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 32 }), query: { demo: "home" }, timeout: 150000 });

  // the frame the pennants on the house and the garland show, and whether they flutter
  const pennants = (p) => p.evaluate(() => ["pf-houses", "pf-garland"].map((id) => { const i = T.decor(id)[0].querySelector(`[data-${id}] img`), n = i.getAnimations().length; return n ? "flutter" : Math.round(-new DOMMatrix(getComputedStyle(i).transform).e / i.parentElement.offsetWidth); }));
  for (const [condition, temperature, want] of [["partlycloudy", 19, "flutter"], ["windy", 14, 2], ["rainy", 12, 3]]) h.test(`${condition} in the afternoon: the pennants answer it${condition === "rainy" ? "; umbrellas over the young man and the priest" : ""}`, async (p) => {
    await until(p, () => T.decor("pf-houses").length >= 1 && T.decor("pf-garland").length >= 1, null, 20000);
    assert.deepEqual(await pennants(p), [want, want]);
    if (condition !== "rainy") return;
    await seen(p, actor("wreath"));
    for (const who of ["priest", "groom"]) assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="umbrella"]`), actor(who)), who);
  }, { mode: "window", cfg: cfg(condition, "afternoon", { temperature }), timeout: 90000 });

  h.test("snow in the afternoon: on the roofs", async (p) => {
    await until(p, () => T.decor("pf-houses").length >= 1 && T.decor("pf-houses").every((b) => b.querySelector("[data-pf-snow]")), null, 20000);
  }, { mode: "window", cfg: cfg("snowy", "afternoon", { temperature: -2 }), timeout: 60000 });
  h.test("snow in the evening: on the window", async (p) => {
    await until(p, () => T.decor("pf-window").length === 1, null, 20000);
    assert.ok(await p.evaluate(() => { const i = T.decor("pf-window")[0].querySelector("[data-pf-window] img"); return new DOMMatrix(getComputedStyle(i).transform).e < 0; }));
  }, { mode: "window", cfg: cfg("snowy", "night", { rising: false, temperature: -4 }), timeout: 60000 });

  h.test("no cards: the file rides along the bottom of the screen", async (p) => {
    await allSeen(p, 4);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), RIDER), "on the bottom edge");
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 16 }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date: Whit Monday 17 May 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["germany/regional"], holidays: { [ID]: true } }, preview: { date: "2027-05-17", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
