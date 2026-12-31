// Lazarice on the mock dashboard: in the morning the girls come in at the gate,
// sing, the small two pass between the older two, and eggs, sweets and coins go
// into the basket; in the afternoon the basket fills further; at dawn a mother
// dresses her daughter; before dawn she hangs the dress on the porch; at dusk
// the eggs go into the bowl; in the evening the mother is there alone; rain,
// storm, wind; the yard growing in; rows close together; a narrow dashboard
// with no card for the yard, and one turned meanwhile; its real date.
// (Scrolling, dialogs, keep-clear, teardown, reduced motion: the conformance
// suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lazarice-rs";
const ONLY = only(ID);
const cfg = (wx) => ({ ...ONLY, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 12, ...wx } });
const T_OUT = 120000;

// What one sequence shows, sampled until the stage is empty again after
// someone was seen: who, gifts in the air (hosted: a grown woman there every
// time), gap: the least space between two figures' middles over the whole
// scene, coming and going too ({ px, who }), beside: the least one to the
// lady of the house, the basket's frames, notes, the bowl, the dress, gate and door (the yard's
// frame), the side of the older two the small girls are on, who shook her
// scarf, and the daughter's sheets.
const watch = (p, ms = 60000) => p.evaluate(async (ms) => {
  const S = sfTest.season("lazarice-rs").internals.sprites();
  const out = { who: new Set(), gifts: 0, basket: [], notes: false, bowl: [], dress: [], frames: new Set(), sashed: new Set(), sides: [], shook: new Set(), hosted: true, gap: { px: Infinity }, beside: Infinity, bottom: true };
  const t0 = performance.now(), gifts = new Set();
  const push = (a, v) => { if (v != null && a[a.length - 1] !== v) a.push(v); };
  let seen = false, empty = 0;
  while (performance.now() - t0 < ms) {
    let n = 0;
    const at = {};
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const rc = a.getBoundingClientRect();
      if (+getComputedStyle(a).opacity < 0.5 || rc.right < 0 || rc.left > innerWidth || rc.bottom < 0) continue;
      n++;
      out.who.add(a.dataset.who);
      at[a.dataset.who] = rc.left + rc.width / 2;
      if ("shake" in a.dataset) out.shook.add(a.dataset.who);
      if (rc.bottom < innerHeight - 24) out.bottom = false;
      const b = a.querySelector('[data-look="basket"] img');
      if (b) push(out.basket, Math.abs(Math.round(new DOMMatrix(getComputedStyle(b).transform).m41 / S.basket.w)));
      if (a.dataset.who === "daughter") {
        const src = a.querySelector("img.st").src;
        out.sashed.add(src === S.bare.url ? "bare" : src === S.sashed.url ? "sashed" : src === S.sashedWind.url ? "sashed, flying" : src === S.bigWind.url ? "dressed, flying" : "dressed");
      }
    }
    for (const g of document.querySelectorAll("[data-sf-gift]")) gifts.add(g);
    if (document.querySelector("[data-sf-gift]") && at.host == null && at.mother == null) out.hosted = false;
    const row = Object.entries(at).sort((x, y) => x[1] - y[1]);
    for (let i = 1; i < row.length; i++) {
      const px = row[i][1] - row[i - 1][1];
      if (row[i][0] === "host" || row[i - 1][0] === "host") out.beside = Math.min(out.beside, px);
      if (px < out.gap.px) out.gap = { px, who: `${row[i - 1][0]}, ${row[i][0]}` };
    }
    if (["a", "b", "s1", "s2"].every((k) => k in at)) {
      const f = Math.sign(at.b - at.a), all = (g) => ["s1", "s2"].every((k) => g(at[k]));
      if (all((x) => (x - at.b) * f > 0)) push(out.sides, "house"); else if (all((x) => (at.a - x) * f > 0)) push(out.sides, "gate");
    }
    if (document.querySelector("#skyfolk-show .lz-note")) out.notes = true;
    const bowl = document.querySelector("[data-bowl]"), dress = document.querySelector("[data-dress]");
    const y0 = document.querySelector('[data-sf-decor="yard"] [data-spot], [data-sf-stage-yard] [data-spot]');
    push(out.bowl, bowl && +bowl.dataset.bowl);
    if (y0) push(out.dress, dress ? +dress.dataset.dress : "none");
    const y = document.querySelector('[data-sf-decor="yard"] [data-spot] img, [data-sf-stage-yard] [data-spot] img');
    if (y) out.frames.add(Math.round(-new DOMMatrix(getComputedStyle(y).transform).m41 / S.yard.w));
    if (n) { seen = true; empty = 0; } else if (seen && ++empty > 25) break;
    await T.sleep(60);
  }
  return { ...out, gifts: gifts.size, who: [...out.who].sort(), sashed: [...out.sashed], shook: [...out.shook].sort(), frames: [...out.frames].sort() };
}, ms);
const yard = (p) => until(p, () => T.decor("yard").length === 1, null, 20000);
// nobody walks into or stands in anybody, from the first one in to the last
// one out (the morning's passing apart)
// They keep 17 px, less one for two moves that a busy page starts a moment apart.
const apart = (o) => assert.ok(o.gap.px >= 16, `${o.gap.who}: ${o.gap.px} px apart`);
const has = (o, bit) => o.frames.some((f) => f & bit);
// full-width tiles: a card wide enough for the yard
const opts = (wx) => ({ mode: "window", cfg: cfg(wx), query: { cols: "1" }, timeout: T_OUT });

describe("lazarice-rs", () => {
  h.test("a sunny morning: in at the gate, a song, eggs, sweets and coins into the basket", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["a", "b", "host", "s1", "s2"]);
    assert.ok(has(o, 1), "the gate opened");
    assert.ok(has(o, 2), "the door opened");
    assert.ok(has(o, 4), "blossom");
    assert.ok(o.notes, "singing");
    assert.equal(o.gifts, 3, "eggs, sweets, coins");
    assert.ok(o.hosted, "from the lady of the house");
    assert.ok(o.beside >= 17, `the lady of the house comes out beside the girls, not through them: ${o.beside} px`);
    assert.deepEqual(o.basket, [0, 1, 2, 3]);
    assert.deepEqual(o.sides, ["house", "gate", "house", "gate"], "the small two pass three times between the older two");
    assert.deepEqual(o.shook, [], "nothing to shake out of a dry scarf");
  }, opts({ condition: "sunny", phase: "morning" }));

  h.test("the afternoon: the round goes on with a fuller basket", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.basket, [3, 4, 5, 6], "a step for every gift");
    assert.ok(o.notes);
    assert.ok(!o.sides.includes("gate"), "no passing");
    apart(o);
  }, opts({ condition: "partlycloudy", phase: "afternoon" }));

  h.test("dawn: the daughter comes out bareheaded, the red is tied on, then the headscarf; friends come", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["a", "daughter", "mother", "s1"]);
    assert.deepEqual(o.sashed, ["bare", "sashed", "dressed"]);
    assert.equal(o.gifts, 1, "the red");
    apart(o);
  }, opts({ condition: "cloudy", phase: "dawn" }));

  h.test("before dawn: the mother alone carries the dress out, hangs it and ties the red to it", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["mother"]);
    assert.deepEqual(o.dress, ["none", 0, 1]);
    assert.equal(await p.evaluate(() => !!document.querySelector("[data-pane]")), true, "the window lit");
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  for (const condition of ["cloudy", "rainy"]) h.test(`dusk, ${condition}: the eggs go from the basket into the bowl, nobody stands in anybody`, async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["a", "b", "mother", "s1", "s2"]);
    assert.deepEqual(o.bowl, [0, 1, 2]);
    assert.deepEqual(o.basket, [6, 3, 7], "eggs in it for every toss");
    assert.equal(o.gifts, 2);
    assert.ok(o.hosted, "the mother is there");
    apart(o);
    assert.ok(!o.notes, "no song");
    assert.deepEqual(o.shook, condition === "rainy" ? ["a"] : []);
    if (condition === "cloudy") apart(await watch(p)); // the next house, the other way round
  }, opts({ condition, phase: "dusk" }));

  h.test("the evening: the mother alone, no girl out in the dark; the last eggs into the bowl", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["mother"]);
    assert.deepEqual(o.bowl, [2, 3]);
    assert.ok(!o.notes);
  }, opts({ condition: "clear-night", phase: "night", rising: false }));

  h.test("the next house, the other way round: it stays where it stands and the mother stays in it", async (p) => {
    const seen = await p.evaluate(async () => {
      const at = new Set(), out = [], t0 = performance.now();
      let n = 0;
      while (performance.now() - t0 < 60000 && n < 90) {
        const y = document.querySelector('[data-sf-decor="yard"] [data-spot]'), m = document.querySelector('#skyfolk-show [data-who="mother"]');
        if (y && y.firstChild.style.transform && m && +getComputedStyle(m).opacity > 0.9) {
          const q = y.getBoundingClientRect(), r = m.getBoundingClientRect(), x = r.left + r.width / 2;
          n++;
          at.add(Math.round(q.left));
          if (x < q.left || x > q.right) out.push([x, q.left, q.right]);
        }
        await T.sleep(100);
      }
      return { n, at: [...at], out };
    });
    assert.ok(seen.n >= 90, `seen ${seen.n} times`);
    assert.equal(seen.at.length, 1, `at ${seen.at}`);
    assert.deepEqual(seen.out, []);
  }, { ...opts({ condition: "clear-night", phase: "night", rising: false }), query: { demo: "home" } });

  h.test("dawn in the wind: the daughter's red streams as soon as it is tied", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.sashed, ["bare", "sashed, flying", "dressed, flying"]);
  }, opts({ condition: "windy", phase: "dawn" }));

  h.test("a storm: a song under the porch, no passing, the older two shake out their scarves", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.ok(o.notes);
    assert.ok(!o.sides.length, `${o.sides}`);
    assert.equal(o.gifts, 3);
    assert.deepEqual(o.shook, ["a", "b"]);
    apart(o);
  }, opts({ condition: "lightning-rainy", phase: "morning" }));

  h.test("the yard grows in first, the snow on it only once it stands", async (p) => {
    const seen = await p.evaluate(async () => {
      const list = [], t0 = performance.now();
      let first = 0;
      while (performance.now() - t0 < 30000 && (!first || performance.now() - first < 1500)) {
        const y = document.querySelector('[data-sf-decor="yard"] [data-spot]'), x = document.querySelector('[data-sf-decor="yard"] [data-extras]');
        if (y && x) {
          first = first || performance.now();
          const m = getComputedStyle(y).transform;
          list.push([m === "none" ? 1 : new DOMMatrix(m).a, +getComputedStyle(x).opacity, !!x.querySelector("[data-snow]")]);
        }
        await new Promise((r) => requestAnimationFrame(r));
      }
      return list;
    });
    assert.ok(seen.some(([k]) => k < 0.95), "seen growing");
    for (const [k, op] of seen) assert.ok(k > 0.99 || op < 0.05, `at ${k} the snow is at ${op}`);
    assert.deepEqual(seen[seen.length - 1], [1, 1, true]);
  }, opts({ condition: "snowy", phase: "morning" }));

  // the demo's media player stands right above the yard's card: neither the
  // first house nor the mirrored next one touches its round button
  for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 800 }]) h.test(`the demo at ${viewport.width} px: the yard keeps off the media player's buttons, both ways round`, async (p) => {
    const seen = await p.evaluate(async () => {
      const S = sfTest.season("lazarice-rs"), out = {}, t0 = performance.now();
      while (performance.now() - t0 < 60000 && Object.keys(out).length < 2) {
        const y = document.querySelector('[data-sf-decor="yard"] [data-spot]'), img = y && y.firstChild;
        if (img && getComputedStyle(y).transform === "none") {
          const flip = /scaleX\(-1\)/.test(img.style.transform), q = y.getBoundingClientRect(), { YW } = S.internals, rows = S.internals.yardFrame(0, 0, 0);
          let play = null;
          for (const e of T.deepAll((n) => n.localName !== "ha-card")) {
            const b = e.getBoundingClientRect();
            if (Math.abs(b.width - 48) < 1 && Math.abs(b.height - 48) < 1 && b.bottom > q.top - 20 && b.bottom < q.bottom && b.left < q.right && b.right > q.left - 60) play = b;
          }
          if (play) {
            const cx = play.left + play.width / 2, cy = play.top + play.height / 2;
            let gap = Infinity;
            rows.forEach((row, ay) => [...row].forEach((c, ax) => { if (c !== ".") gap = Math.min(gap, Math.hypot(q.left + 2 * (flip ? YW - ax : ax + 1) + 1 - cx, q.top + 2 * (ay + 1) + 1 - cy) - play.width / 2); }));
            out[flip ? "mirrored" : "first"] = gap;
          }
        }
        await T.sleep(100);
      }
      return out;
    });
    assert.deepEqual(Object.keys(seen).sort(), ["first", "mirrored"]);
    for (const [k, gap] of Object.entries(seen)) assert.ok(gap >= 2, `${k}: ${gap} px from the button`);
  }, { ...opts({ condition: "clear-night", phase: "night", rising: false }), query: { demo: "home" }, viewport });

  h.test("a frosty morning: breath drifts before the singers", async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show .lz-note") && document.querySelector("#skyfolk-show .lz-breath"), null, 40000);
  }, { ...opts({}), cfg: { ...cfg({ condition: "sunny", phase: "morning" }), preview: { date: "2026-12-01", condition: "sunny", phase: "morning", temperature: -4 } } });

  h.test("a foggy morning: the window is lit by day", async (p) => {
    await yard(p);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-decor="yard"] [data-pane]')));
  }, opts({ condition: "fog", phase: "morning" }));

  h.test("rain: the song is under the porch", async (p) => {
    await yard(p);
    await until(p, () => document.querySelector("#skyfolk-show .lz-note"), null, 30000);
    const under = await p.evaluate(() => {
      const d = document.querySelector('[data-sf-decor="yard"] [data-spot]').getBoundingClientRect();
      return [...document.querySelectorAll('#skyfolk-show [data-sf-actor="lazarka"]')].map((a) => { const r = a.getBoundingClientRect(); return (r.left + r.width / 2 - d.left) / d.width; });
    });
    assert.equal(under.length, 4);
    const [lo, hi] = await p.evaluate(() => { const { PORCH, YW } = sfTest.season("lazarice-rs").internals; return PORCH.map((x) => x / YW); });
    for (const x of under) assert.ok(x > lo && x < hi, `${under}`);
  }, opts({ condition: "rainy", phase: "morning" }));

  h.test("no card wide enough: the yard stands on the bottom edge and the round plays there", async (p) => {
    await until(p, () => document.querySelector("[data-sf-stage-yard]"), null, 20000);
    const o = await watch(p);
    assert.equal(await p.evaluate(() => T.decor("yard").length), 0);
    assert.deepEqual(o.who, ["a", "b", "host", "s1", "s2"]);
    assert.ok(o.bottom, "along the bottom edge");
    assert.equal(o.gifts, 3);
  }, { ...opts({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" } });

  h.test("rows close together (50 px tiles): the yard goes to a card with room for it, and the round plays", async (p) => {
    await p.evaluate(() => { for (const c of T.deepAll((n) => n.localName === "ha-card" && n.getRootNode().host && n.getRootNode().host.localName === "hui-tile-card")) c.style.height = "50px"; });
    await yard(p);
    const { SPOT } = await p.evaluate(() => { const { SPOT } = sfTest.season("lazarice-rs").internals; return { SPOT }; });
    const rooms = await p.evaluate(() => sfTest.DECOR.forPass().map((c) => c.room));
    assert.ok(rooms.some((r) => r < SPOT.up - 2), `a row too low for the yard: ${rooms}`);
    const o = await watch(p);
    assert.deepEqual(o.who, ["a", "b", "host", "s1", "s2"]);
    assert.equal(o.gifts, 3);
  }, opts({ condition: "sunny", phase: "morning" }));

  h.test("the screen turned while the yard stands on the bottom edge: the scene ends, the next stands in its new place", async (p) => {
    await until(p, () => document.querySelector('[data-sf-stage-yard]') && document.querySelector("#skyfolk-show [data-sf-actor]"), null, 20000);
    await p.evaluate(() => { document.querySelector("[data-sf-stage-yard]").dataset.old = ""; });
    await p.setViewportSize({ width: 800, height: 500 });
    await until(p, () => { const y = document.querySelector("[data-sf-stage-yard]:not([data-old])"); return y && Math.abs(y.getBoundingClientRect().bottom - innerHeight) <= 4; }, null, 30000);
  }, { ...opts({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, viewport: { width: 500, height: 800 } });

  h.test("on its real date (this show alone): Lazarus Saturday 2027 plays the day", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-04-24", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });
});
