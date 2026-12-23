// Pročka on the mock dashboard: the wedding party in file and its stop with
// drum and dance (morning), the drum decked while the ring goes round
// (afternoon), a torch turning beside someone at one house after another
// (dusk), the torches burning low with nobody by them (evening), the still
// picture at dawn, the weather on walkers and whirlers, a slip on ice, a part
// of the day or the weather that turns within a window, one row of cards, and
// no cards.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "procka-rs";
// a regional show: switched on with the Serbian calendar
const ON = { ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 10, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__boxes = (id) => T.decor(id);
  // the frame a walker shows now
  window.__frame = (a) => { const i = a.querySelector("img.st"); return Math.round(-new DOMMatrix(getComputedStyle(i).transform).e / parseFloat(a.style.width || a.getBoundingClientRect().width)); };
  window.__op = (e) => (e ? +getComputedStyle(e).opacity : 0);
  window.__lit = () => __boxes("lane").filter((b) => __op(b.querySelector("[data-rig]")) > 0.9);
  // the smallest gap between a flame as drawn and the figure's body beside it
  window.__gap = (el) => {
    const w = el.querySelector("[data-who]").getBoundingClientRect(), f = el.querySelector("[data-flame]").getBoundingClientRect();
    return Math.hypot(Math.max(0, f.left - w.right, w.left - f.right), Math.max(0, f.top - w.bottom, w.top - f.bottom));
  };
  window.__look = (name, look) => !!document.querySelector(`#skyfolk-show [data-sf-actor="${name}"] [data-look="${look}"]`);
});
const RING = ["hornA", "bride", "hornB", "lad", "guest"];
const PARTY = ["bearer", "drummer", "hornA", "bride", "hornB", "team"];

describe("Pročka", () => {
  h.test("morning: the whole party walks the cards, stops, the drum is beaten and the horned lads dance", async (p) => {
    await install(p);
    await until(p, (names) => names.every((n) => __seen(n).length > 0), PARTY, 40000);
    // the stop: the drummer's stroke (7) beside a horned lad's hop (4), the bride standing (6)
    await until(p, () => {
      const [d, a, b, br] = ["drummer", "hornA", "hornB", "bride"].map((n) => __seen(n)[0]);
      if (!d || !a || !b || !br) return false;
      window.__stop = window.__stop || { drum: false, hop: false };
      if (__frame(br) === 6) { if (__frame(d) === 7) __stop.drum = true; if (__frame(a) === 4 && __frame(b) === 4) __stop.hop = true; }
      return __stop.drum && __stop.hop;
    }, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 100000 });

  h.test("afternoon: the ring goes round hand in hand, some behind, while a ribbon is tied on the drum by the gate", async (p) => {
    await install(p);
    await until(p, () => __boxes("gate").length === 1 && __boxes("road").length === 1, null, 20000);
    await until(p, (names) => names.every((n) => __seen(n).length === 1) && __seen("bearer").length === 1, RING, 30000);
    assert.equal(await p.evaluate(() => __look("drummer", "ribbon")), false, "the dance begins before the drum is decked");
    const r = await p.evaluate(async (names) => {
      const out = { behind: new Set(), front: new Set(), arms: 0, n: 0, wide: 0, ribbon: false, danced: 0 }, last = {};
      for (let t0 = performance.now(); performance.now() - t0 < 9000;) {
        const at = names.map((n) => __seen(n)[0]);
        if (at.every(Boolean)) {
          const q = at.map((a) => { const r = a.getBoundingClientRect(); return { x: (r.left + r.right) / 2, y: r.bottom }; }), mid = (Math.max(...q.map((o) => o.y)) + Math.min(...q.map((o) => o.y))) / 2;
          q.forEach((o, i) => { (o.y < mid ? out.behind : out.front).add(names[i]); if (last[i] != null) out.danced += Math.abs(o.x - last[i]); last[i] = o.x; });
          for (let i = 1; i < q.length; i++) out.wide = Math.max(out.wide, Math.hypot(q[i].x - q[i - 1].x, q[i].y - q[i - 1].y));
          if (at.every((a) => __frame(a) >= 7)) out.arms++;
          out.n++;
        }
        out.ribbon = out.ribbon || __look("drummer", "ribbon");
        await T.sleep(80);
      }
      return { ...out, behind: out.behind.size, front: out.front.size, danced: out.danced / names.length };
    }, RING);
    assert.ok(r.n > 20);
    assert.ok(r.arms > r.n * 0.8, `arms held out in ${r.arms} of ${r.n}`);
    assert.ok(r.wide < 34, `hands never let go: ${r.wide} px`);
    assert.ok(r.behind === 5 && r.front === 5, `everyone comes round: ${r.behind} behind, ${r.front} in front`);
    assert.ok(r.danced > 120, `${r.danced} px each`);
    await until(p, () => __look("drummer", "ribbon"), null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: one house after another, and at each a torch that turns well clear of its holder, off the ground", async (p) => {
    await install(p);
    await until(p, () => __boxes("lane").length > 1, null, 20000);
    // the first torch burns while the last house has nobody out yet, then all
    await until(p, () => { const n = __lit().length; return n > 0 && n < __boxes("lane").length && __op(__boxes("lane").at(-1).querySelector("[data-who]")) < 0.1; }, null, 20000);
    await until(p, () => __lit().length === __boxes("lane").length, null, 30000);
    const r = await p.evaluate(async () => {
      let least = 1e9, low = -1e9; const moved = new Set();
      for (let t0 = performance.now(); performance.now() - t0 < 4500;) {
        for (const b of __boxes("lane")) {
          least = Math.min(least, __gap(b));
          const f = b.querySelector("[data-flame]").getBoundingClientRect(), w = b.querySelector("[data-who]").getBoundingClientRect();
          low = Math.max(low, f.bottom - w.bottom);
          moved.add(`${Math.round(f.left / 8)},${Math.round(f.top / 8)}`);
        }
        await new Promise((r) => requestAnimationFrame(r));
      }
      return { least, low, places: moved.size };
    });
    assert.ok(r.least >= 8, `the flame came within ${r.least.toFixed(1)} px of a figure`);
    assert.ok(r.low < 0, `the flame ${r.low} px under the feet`);
    assert.ok(r.places > 8, "the torches turn");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("dusk in snow and hard frost: collars, snow on heads and breath on those who whirl", async (p) => {
    await install(p);
    await until(p, () => __lit().length > 0 && __boxes("lane").every((b) => b.querySelector('[data-who] [data-look="collar"]') && b.querySelector('[data-who] [data-look="snow"]') && b.querySelector("[data-white]")), null, 30000);
    // a puff of breath in the decorations' layer, beside a whirler's face
    await until(p, () => [...document.querySelectorAll('[data-sf-decor="lane"] > :not(.db)')].some((e) => {
      const r = e.getBoundingClientRect();
      return r.width > 0 && r.width < 12 && __boxes("lane").some((b) => { const w = b.querySelector("[data-who]").getBoundingClientRect(); return r.left > w.left - 24 && r.right < w.right + 24 && r.top > w.top - 24 && r.bottom < w.bottom; });
    }), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "dusk", temperature: -6, band: "freezing" }), timeout: 90000 });

  h.test("dusk turns to night in one window: the houses and whirlers leave before the standing torches come", async (p) => {
    await install(p);
    await until(p, () => __lit().length > 0, null, 30000);
    await p.evaluate(() => {
      window.__both = 0;
      const see = () => { if (__boxes("circles").length && __boxes("lane").length) __both++; requestAnimationFrame(see); };
      see();
      wb.setPreview({ date: "2026-12-01", temperature: 10, condition: "clear-night", phase: "night", rising: false });
    });
    await until(p, () => __boxes("circles").length === 1, null, 50000);
    await until(p, () => { const all = [...(__boxes("circles")[0] || document.createElement("i")).querySelectorAll("[data-one]")]; return all.length > 1 && all.every((o) => __op(o) > 0.9); }, null, 20000);
    assert.equal(await p.evaluate(() => __both), 0, "a house or a whirler beside the standing torches");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk" }), timeout: 120000 });

  h.test("dusk on one row of cards: no flame or glow in the keep-clear zone", async (p) => {
    await install(p);
    await until(p, () => __lit().length > 0, null, 30000);
    const hits = await p.evaluate(async () => {
      const hits = new Set();
      for (let t0 = performance.now(); performance.now() - t0 < 5000;) {
        for (const x of sfTest.zoneHits(sfTest.showRects(__rect), sfTest.keepClear(wb), innerWidth)) hits.add(`${x.why} ${x.kind} ${x.name}`);
        await new Promise((r) => requestAnimationFrame(r));
      }
      return [...hits];
    });
    assert.deepEqual(hits, []);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk" }), query: { sections: "4", tiles: "2", stack: "0" }, timeout: 90000 });

  h.test("evening: the torches burn lower with nobody near, also after a scroll; the drummer walks elsewhere", async (p) => {
    await install(p);
    await until(p, () => __boxes("circles").length === 1 && __op(__boxes("circles")[0].querySelector("[data-one]:last-child")) > 0.9, null, 20000);
    // how high the flame stands over the stones
    const tall = () => p.evaluate(() => { const o = __boxes("circles")[0].querySelector('[data-one="0"]'); return o.getBoundingClientRect().top - o.querySelector("[data-flame]").getBoundingClientRect().top; });
    const first = await tall();
    await until(p, () => __seen("drummer").length > 0, null, 30000);
    const near = await p.evaluate(async () => {
      let near = 0;
      for (let t = 0; t < 8000; t += 100) {
        const b = __boxes("circles")[0];
        if (b) for (const one of b.querySelectorAll("[data-flame]")) {
          const f = one.getBoundingClientRect();
          for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
            const r = a.getBoundingClientRect();
            if (+getComputedStyle(a).opacity > 0.5 && r.left < f.right + 8 && r.right > f.left - 8 && r.top < f.bottom + 8 && r.bottom > f.top - 8) near++;
          }
        }
        await new Promise((r) => setTimeout(r, 100));
      }
      return near;
    });
    assert.equal(near, 0);
    const later = await tall();
    assert.ok(later < first - 1, `burning low: ${first} then ${later}`);
    // a scroll draws them anew: they go on from where they were
    await p.evaluate(() => { window.__old = __boxes("circles")[0].querySelector("[data-fire]"); });
    await p.mouse.move(600, 400);
    await p.mouse.wheel(0, 40);
    await until(p, () => { const b = __boxes("circles")[0]; return !!b && !__old.isConnected; }, null, 20000);
    const after = await tall();
    assert.ok(after <= later + 0.6, `after a scroll: ${later} then ${after}`);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("dawn: the fence with its mask, the drum by the door, a neighbour passing", async (p) => {
    await install(p);
    await until(p, () => __boxes("waiting").length === 1 && __seen("neighbour").length > 0, null, 30000);
    assert.equal(await p.evaluate(() => __boxes("lane").length + __boxes("circles").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn" }), timeout: 60000 });

  h.test("rain: collars up, the drum covered between beats and bare to be beaten", async (p) => {
    await install(p);
    await until(p, () => __seen("drummer").length > 0 && __look("drummer", "collar") && __look("bride", "collar"), null, 30000);
    const src = () => p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="drummer"] img.st').src);
    const covered = await src();
    await until(p, (s) => { const i = document.querySelector('#skyfolk-show [data-sf-actor="drummer"] img.st'); return !!i && i.src !== s; }, covered, 40000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning" }), timeout: 90000 });

  h.test("snow: snow on heads", async (p) => {
    await install(p);
    await until(p, () => __look("drummer", "snow") && __look("bride", "snow"), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -4 }), timeout: 60000 });

  h.test("ice without snow: one horned lad slips once", async (p) => {
    await install(p);
    await until(p, () => __seen("hornA").some((a) => __frame(a) === 5), null, 45000);
    assert.equal(await p.evaluate(() => __seen("bride").some((a) => __frame(a) === 5)), false);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", temperature: -6, band: "freezing" }), timeout: 90000 });

  h.test("a 390 px phone at dusk: a house, someone and a lit torch, all on the screen", async (p) => {
    await install(p);
    await until(p, () => __lit().some((b) => ["[data-house]", "[data-who]", "[data-flame]"].every((s) => {
      const e = b.querySelector(s), r = e.getBoundingClientRect();
      return r.width > 0 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight;
    }) && __op(b.querySelector("[data-who]")) > 0.9), null, 30000);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "clear-night", phase: "dusk" }), timeout: 60000 });

  h.test("no cards at dusk: one house and a whirled torch at the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("whirler").some((a) => __op(a.querySelector("[data-rig]")) > 0.9 && __op(a.querySelector("[data-who]")) > 0.9), null, 30000);
    assert.equal(await p.evaluate(() => __boxes("lane").length), 0);
    assert.ok(await p.evaluate(() => { const r = __seen("whirler")[0].querySelector("[data-flame]").getBoundingClientRect(); return r.bottom <= innerHeight && r.top > innerHeight - 120; }));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("dusk, the weather turns to snow and wind in one window: from the next sequence collars, white heads, the light on snow, the flame leaning", async (p) => {
    await install(p);
    await until(p, () => __lit().length > 0, null, 30000);
    const lean = () => p.evaluate(() => __boxes("lane")[0].querySelector("[data-flame]").style.transform);
    const calm = await lean();
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: -5, condition: "snowy", phase: "dusk" }));
    await until(p, () => __boxes("lane").length > 1 && __boxes("lane").every((b) => b.querySelector('[data-look="collar"]') && b.querySelector('[data-look="snow"]') && b.querySelector("[data-white]")), null, 45000);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: 5, condition: "windy", phase: "dusk" }));
    await until(p, (was) => __boxes("lane").length > 1 && __boxes("lane").every((b) => !b.querySelector("[data-white]") && !b.querySelector('[data-look="collar"]') && b.querySelector("[data-flame]").style.transform !== was), calm, 45000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk" }), timeout: 140000 });

  h.test("evening on one row of small cards: the torches stand on a card, fewer of them", async (p) => {
    await install(p);
    await until(p, () => { const b = __boxes("circles")[0], all = b ? [...b.querySelectorAll("[data-one]")] : []; return all.length >= 2 && all.length < 4 && all.every((o) => __op(o) > 0.9); }, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), query: { sections: "4", tiles: "2", stack: "0" }, timeout: 60000 });

  h.test("evening with no cards: the torches stand at the bottom of the screen, nobody by them, and leave when the scene changes", async (p) => {
    await install(p);
    await until(p, () => { const a = __seen("torches")[0], all = a ? [...a.querySelectorAll("[data-one]")] : []; return all.length >= 2 && all.every((o) => __op(o) > 0.9); }, null, 30000);
    assert.ok(await p.evaluate(() => [...__seen("torches")[0].querySelectorAll("[data-flame]")].every((f) => { const r = f.getBoundingClientRect(); return r.bottom <= innerHeight && r.top > innerHeight - 120; })));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 1);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: 10, condition: "clear-night", phase: "dusk" }));
    await until(p, () => __seen("whirler").length === 1, null, 50000);
    assert.equal(await p.evaluate(() => __seen("torches").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("afternoon with no cards: the ring goes round at the bottom of the screen", async (p) => {
    await install(p);
    await until(p, (names) => names.every((n) => __seen(n).length === 1 && __frame(__seen(n)[0]) >= 7), RING, 30000);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("dawn with no cards: a neighbour passes", async (p) => {
    await install(p);
    await until(p, () => __seen("neighbour").length > 0, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("afternoon: a scroll while the neighbour is out shuts the gate, and once tied the ribbon stays on", async (p) => {
    await install(p);
    // the gate's picture: 0 shut, 1 open
    const gate = () => p.evaluate(() => { const b = __boxes("gate")[0], i = b && b.querySelector("img"); return i ? i.outerHTML : null; });
    await until(p, () => __boxes("gate").length === 1, null, 20000);
    const shut = await gate();
    await until(p, () => __seen("neighbour").length > 0, null, 30000);
    assert.notEqual(await gate(), shut, "open while the neighbour is out");
    await p.mouse.move(600, 400);
    await p.mouse.wheel(0, 30);
    await until(p, () => __seen("neighbour").length === 0 && __boxes("gate").length === 1, null, 20000);
    assert.equal(await gate(), shut, "shut after the scroll");
    // the next pass ties it; the one after begins with it on and nobody at the gate
    await until(p, () => __look("drummer", "ribbon"), null, 40000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="drummer"]'), null, 40000);
    await until(p, () => __seen("drummer").length > 0, null, 30000);
    assert.equal(await p.evaluate(() => __look("drummer", "ribbon") && __seen("neighbour").length === 0), true);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 170000 });

  h.test("heat at dusk: those who whirl sweat, nobody's collar is up", async (p) => {
    await install(p);
    await until(p, () => __lit().length > 0 && [...document.querySelectorAll('[data-sf-decor="lane"] > :not(.db)')].some((e) => {
      const r = e.getBoundingClientRect();
      return r.width > 0 && r.width < 12 && __boxes("lane").some((b) => { const w = b.querySelector("[data-who]").getBoundingClientRect(); return r.left > w.left - 24 && r.right < w.right + 24 && r.top > w.top - 24 && r.bottom < w.bottom; });
    }), null, 40000);
    assert.equal(await p.evaluate(() => __boxes("lane").some((b) => b.querySelector('[data-look="collar"]'))), false);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk", temperature: 34, band: "hot" }), timeout: 90000 });

  h.test("a windy morning: the banner streams", async (p) => {
    await install(p);
    // two streaming frames in turn, both unlike the breeze's
    await until(p, () => {
      const i = __seen("bearer").map((a) => a.querySelector("img.st"))[0];
      window.__src = window.__src || new Set();
      if (i) __src.add(i.src);
      return __src.size === 2;
    }, null, 30000);
    const windy = await p.evaluate(() => [...__src]);
    await p.evaluate(() => { __src.clear(); wb.setPreview({ date: "2026-12-01", temperature: 10, condition: "sunny", phase: "morning" }); });
    await until(p, (old) => { const i = __seen("bearer").map((a) => a.querySelector("img.st"))[0]; return !!i && !old.includes(i.src); }, windy, 60000);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "morning" }), timeout: 120000 });

  h.test("no cards: the party walks along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("bride").length > 0, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });
});
