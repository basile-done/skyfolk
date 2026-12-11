// Caloianul on the mock dashboard: the making of the doll (lead-up), the
// laying-down at the bed (day 0: one doll, one banner at a time), the wait
// (day 1: no dew in rain, the fog's glow), the doll on the water with the
// cloud and its drops (day 2: the girls off the water on a phone, the lifting
// at dawn, the ice, the storm's umbrellas), rain's punchline (on the cards
// and without them), the afterglow's pie (only ever eaten further) and empty
// board, one girl at night, the walk along the bottom without cards, and the
// real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "caloianul-ro";
const SUNNY = { condition: "sunny", phase: "morning", temperature: 14 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen); the
// frame a picture shows.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__boxFrame = (id, cls, fw) => { const b = T.decor(id)[0], el = b && b.querySelector(`.${cls} img`); return el ? __frame(el, fw) : null; };
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 2 && r.bottom <= c.t + 6 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  window.__raft = () => { const b = T.decor("stream"), el = b.map((x) => x.querySelector(".rf")).find(Boolean); return el ? { x: __rect(el).left, f: __frame(el.querySelector("img"), 34) } : null; };
});
const BED_W = 64, DOLL_W = 26, PIE_W = 34, BOARD_W = 30;
const count = (p, name) => p.evaluate((n) => __seen(n).length, name);
// Before the card starts: the sequences' chance r (the show's test switch, internals.FORCE).
const FORCE_R = (r) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("caloianul-ro");
    if (s && s.internals) { s.internals.FORCE.r = r; clearInterval(t); }
  }, 5);
};
// Arms up and held still (frame 4 at the same x for 500 ms; a jump moves),
// counted over ms (in the page); where: "card" or "edge".
const joyHeld = (p, ms, where) => p.evaluate(async ({ ms, where }) => {
  const last = new Map();
  let held = 0;
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    for (const a of __seen("girl")) {
      const r = __rect(a), at = where === "card" ? __onCard(a) : Math.abs(r.bottom - innerHeight) <= 3;
      const up = __frame(a.querySelector("img.st"), 32) === 4 && at, q = last.get(a);
      if (!up) { last.delete(a); continue; }
      if (!q || Math.abs(q.x - r.left) > 1) last.set(a, { x: r.left, t: performance.now() });
      else if (performance.now() - q.t >= 500) { held++; last.delete(a); }
    }
    await new Promise((res) => setTimeout(res, 50));
  }
  return held;
}, { ms, where });

describe("Caloianul", () => {
  h.test("lead-up: the lump on its patch is shaped and capped; a girl walks on a card top", async (p) => {
    await install(p);
    await until(p, () => T.decor("making").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __boxFrame("making", "dl", w), DOLL_W), 0, "a clay lump");
    await until(p, () => __seen("girl").some(__onCard), null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    await until(p, (w) => __boxFrame("making", "dl", w) === 2, DOLL_W, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("day 0: the girls stop at the bed; she kneels and lays the doll down, the reed is planted; never two dolls or two banners", async (p) => {
    await install(p);
    await until(p, () => T.decor("bed").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __boxFrame("bed", "bd", w), BED_W), 0);
    await until(p, () => __seen("girl").some((a) => a.querySelector('[data-look="banner"]')), null, 20000);
    const r = await p.evaluate(async ({ bw, w }) => {
      let twoDolls = 0, twoBanners = 0, kneel = 0, f = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 30000 && !(f === 3 && performance.now() - t0 > 2000 && !__seen("girl").length)) {
        f = __boxFrame("bed", "bd", bw);
        const boards = [...document.querySelectorAll('#skyfolk-show [data-look="board"]')].filter((e) => __frame(e.querySelector("img"), w) !== 3);
        const banners = [...document.querySelectorAll('#skyfolk-show [data-look="banner"]')].filter((e) => e.style.opacity !== "0");
        if (f >= 1 && boards.length) twoDolls++;
        if (T.decor("bed")[0].querySelector(".bn") && banners.length) twoBanners++;
        if (__seen("girl").some((a) => __frame(a.querySelector("img.st"), 32) === 7 && __onCard(a))) kneel++;
        await new Promise((res) => setTimeout(res, 50));
      }
      return { twoDolls, twoBanners, kneel, f };
    }, { bw: BED_W, w: BOARD_W });
    assert.deepEqual([r.f, r.twoDolls, r.twoBanners], [3, 0, 0], JSON.stringify(r));
    assert.ok(r.kneel > 0, "she kneels at the bed");
    assert.ok(await p.evaluate(() => !!T.decor("bed")[0].querySelector(".bn")));
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("day 1: the blanket from the start, the reed planted; no board on the water", async (p) => {
    await install(p);
    await until(p, () => T.decor("bed").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __boxFrame("bed", "bd", w), BED_W), 3);
    assert.ok(await p.evaluate(() => !!T.decor("bed")[0].querySelector(".bn")));
    await until(p, () => __seen("girl").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("stream").length + document.querySelectorAll('#skyfolk-show [data-sf-actor="raft"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "cloudy", phase: "afternoon" }), timeout: 60000 });

  h.test("day 1 in rain at dawn: no dew on the bed", async (p) => {
    await install(p);
    await until(p, () => T.decor("bed").length === 1, null, 15000);
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => T.decor("bed")[0].querySelectorAll(".dw").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "rainy", phase: "dawn" }), timeout: 60000 });

  h.test("day 1 in fog: a glow at the planted reed", async (p) => {
    await install(p);
    await until(p, () => T.decor("bed").length === 1 && T.decor("bed")[0].querySelector(".glow") && T.decor("bed")[0].querySelector(".bn"), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "fog", phase: "afternoon" }), timeout: 60000 });

  h.test("day 2 at dawn: the bed starts with the blanket and the doll is lifted out", async (p) => {
    await install(p);
    await until(p, () => T.decor("bed").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __boxFrame("bed", "bd", w), BED_W), 3);
    await until(p, (w) => __boxFrame("bed", "bd", w) === 7, BED_W, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "sunny", phase: "dawn", temperature: 14 }), timeout: 60000 });

  h.test("day 2 on a phone: the girls keep off the water's cards", async (p) => {
    await install(p);
    await until(p, () => T.decor("stream").length >= 1, null, 15000);
    await until(p, () => __seen("girl").some(__onCard), null, 20000);
    const wet = await p.evaluate(async () => {
      const water = T.decor("stream").map((b) => b.getBoundingClientRect());
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 12000) {
        for (const a of __seen("girl")) {
          const r = __rect(a), cx = r.left + r.width / 2;
          if (__onCard(a) && water.some((w) => cx >= w.left && cx <= w.right && r.bottom >= w.top && r.bottom <= w.bottom + 6)) n++;
        }
        await new Promise((res) => setTimeout(res, 100));
      }
      return n;
    });
    assert.equal(wet, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day:2`), timeout: 60000 });

  h.test("day 2 in a storm: the shared umbrellas; the banner shows beside the umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").some((a) => a.querySelector('[data-look="banner"]') && a.querySelector('[data-look="umbrella"]')), null, 20000);
    const r = await p.evaluate(() => {
      const a = __seen("girl").find((g) => g.querySelector('[data-look="banner"]')), b = a.querySelector('[data-look="banner"]').getBoundingClientRect(), u = a.querySelector('[data-look="umbrella"]').getBoundingClientRect();
      return { outside: b.right <= u.left + 4 || b.left >= u.right - 4 }; // beside the canopy, not under it
    });
    assert.equal(r.outside, true);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("day 2 in a dry frost: the water is iced and stands still; the board crosses slowly", async (p) => {
    await install(p);
    await until(p, () => T.decor("stream").length >= 1 && __raft(), null, 15000);
    const r = await p.evaluate(async () => {
      const moving = T.decor("stream").some((b) => [...b.querySelectorAll(":scope > div img")].some((i) => i.getAnimations().length));
      const x0 = __raft().x;
      await new Promise((res) => setTimeout(res, 1000));
      const x1 = __raft() ? __raft().x : x0;
      return { moving, step: x1 - x0 };
    });
    assert.equal(r.moving, false, "the ice does not ripple");
    assert.ok(r.step < 40, `a slow board (${r.step} px a second)`);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "sunny", phase: "afternoon", band: "freezing", temperature: -6 }), timeout: 60000 });

  h.test("day 2: water on the cards, the board with the doll drifts right; a cloud passes and drops land", async (p) => {
    await install(p);
    await until(p, () => T.decor("stream").length >= 1, null, 15000);
    const a = await (await until(p, () => { const r = __raft(); return r && r.f <= 1 ? r : false; }, null, 15000)).jsonValue();
    await until(p, (x0) => { const r = __raft(); return r && r.x > x0 + 20; }, a.x, 10000);
    assert.equal(await p.evaluate((w) => __boxFrame("bed", "bd", w), BED_W), 7, "the bed is empty");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cloud"]'), null, 30000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="drop"]'), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`), timeout: 90000 });

  h.test("day 2: the cloud with drops rides along the water's row, its bottom just above the water", async (p) => {
    await install(p);
    await until(p, () => T.decor("stream").length >= 1, null, 15000);
    const r = await p.evaluate(async () => {
      const out = [];
      const t0 = performance.now();
      while (performance.now() - t0 < 40000 && out.length < 12) {
        const c = document.querySelector('#skyfolk-show [data-sf-actor="cloud"] .fr'), ws = T.decor("stream").map((b) => __rect(b));
        if (c && ws.length) { const b = __rect(c); if (b.right > 0 && b.left < innerWidth) out.push({ bottom: b.bottom, water: Math.min(...ws.map((w) => w.top)) }); }
        await new Promise((ok) => setTimeout(ok, 250));
      }
      return out;
    });
    assert.ok(r.length >= 4, `the cloud seen (${r.length})`);
    for (const q of r) assert.ok(q.bottom <= q.water && q.bottom >= q.water - 16, `cloud bottom ${q.bottom} over the water at ${q.water}`);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`), timeout: 90000 });

  h.test("day 1: the dry cloud passes well clear of the weather strip", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const tops = [];
      const t0 = performance.now();
      while (performance.now() - t0 < 30000 && tops.length < 12) {
        const c = document.querySelector('#skyfolk-show [data-sf-actor="cloud"] .fr');
        if (c) tops.push(__rect(c).top);
        await new Promise((ok) => setTimeout(ok, 250));
      }
      return { tops, strip: sfTest.DECOR.clear.y - 2 };
    });
    assert.ok(r.tops.length >= 4, `the cloud seen (${r.tops.length})`);
    assert.ok(Math.min(...r.tops) >= r.strip + 16, `cloud top ${Math.min(...r.tops)}, strip bottom ${r.strip}`);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 60000 });

  for (const [what, wx] of [["snow", { condition: "snowy", phase: "afternoon", temperature: -4 }], ["a storm", { condition: "lightning-rainy", phase: "afternoon" }]]) {
    h.test(`day 2 in ${what}: no girl is seen inside a card (no jump down the face of a card or over the water's row)`, async (p) => {
      await install(p);
      const r = await p.evaluate(async () => {
        let seen = 0;
        const inside = [], maybe = [], seenAt = new Map(), offAt = new Map();
        const t0 = performance.now();
        while (performance.now() - t0 < 40000) {
          // the cards a girl can stand on (the drop-in from under the strip
          // passes the cards above them); every frame counts, diagonal ones
          // too (a drop down a card's face, a hop over the water's row), but
          // not the arc's top over the gap between two cards of a row just
          // under a card (its feet in that card's bottom band, the lift of
          // the core's hop: 30 + 0.15 × the gap, so < 60 px), by design, nor
          // the long leap off the screen at the end (the core's: a frame
          // whose girl is off the screen or gone within 1.5 s)
          const now = performance.now(), cards = sfTest.DECOR.all.filter((c) => c.room >= 64);
          const overGap = (c, x, y) => y > c.top + c.height - 60 && sfTest.DECOR.all.some((k) => k !== c && k.top >= c.top + c.height && k.top - (c.top + c.height) <= 24 && x > k.l - 40 && x < k.r + 40);
          for (const a of __seen("girl")) {
            const r = __rect(a.querySelector(".fr")), x = (r.left + r.right) / 2;
            seen++;
            seenAt.set(a, now);
            if (r.right < 0 || r.left > innerWidth) { if (!offAt.has(a)) offAt.set(a, now); continue; }
            const c = cards.find((k) => x > k.l && x < k.r && r.bottom > k.top + 10 && r.bottom < k.top + k.height && !overGap(k, x, r.bottom));
            if (c) maybe.push({ a, t: now, at: [Math.round(x), Math.round(r.bottom), Math.round(c.top)] });
          }
          const leaving = (m) => (offAt.has(m.a) && offAt.get(m.a) - m.t < 1500) || seenAt.get(m.a) - m.t < 1500 - 200;
          while (maybe.length && now - maybe[0].t > 1500) { const m = maybe.shift(); if (!leaving(m)) inside.push(m.at); }
          await new Promise((ok) => setTimeout(ok, 100));
        }
        return { seen, inside };
      });
      assert.ok(r.seen > 50, `girls seen (${r.seen})`);
      assert.deepEqual(r.inside, []);
    }, { mode: "window", cfg: cfg(`${ID}:day:2`, wx), query: { demo: "home" }, timeout: 90000 }); // the demo's tall cards stand over smaller ones
  }

  h.test("day 2 in rain: no umbrellas, no drawn cloud; the girls throw their arms up and hold them there", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length >= 1, null, 20000);
    const [r, held] = await Promise.all([p.evaluate(async () => {
      let umbrella = 0, cloud = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 16000) {
        for (const a of __seen("girl")) if (a.querySelector('[data-look="umbrella"]')) umbrella++;
        if (document.querySelector('#skyfolk-show [data-sf-actor="cloud"]')) cloud++;
        await new Promise((res) => setTimeout(res, 100));
      }
      return { umbrella, cloud };
    }), joyHeld(p, 16000, "card")]);
    assert.deepEqual([r.umbrella, r.cloud], [0, 0]);
    assert.ok(held > 0, "arms up, standing still, on a card (not a jump)");
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("rain without cards: the arms go up on the bottom edge too", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length >= 1, null, 20000);
    assert.ok((await joyHeld(p, 20000, "edge")) > 0);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "rainy", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("afterglow day 0 (the crumbs forced each sequence): the pie cut, then crumbs, never cut again; the water on the Friday", async (p) => {
    await install(p);
    await until(p, () => T.decor("pie").length === 1 && T.decor("stream").length >= 1, null, 15000);
    const seen = await p.evaluate(async (w) => {
      const list = [];
      const t0 = performance.now();
      while (performance.now() - t0 < 40000) {
        const b = T.decor("pie")[0], f = b ? __frame(b.querySelector("img"), w) : null;
        if (f != null && f !== list[list.length - 1]) list.push(f);
        await new Promise((res) => setTimeout(res, 100));
      }
      return list;
    }, PIE_W);
    assert.deepEqual(seen, [1, 2], "cut, then crumbs for good");
  }, { mode: "window", cfg: cfg(`${ID}:after`), init: FORCE_R, initArg: 0.1, timeout: 90000 });

  h.test("afterglow day 1: the board drifts on without the doll", async (p) => {
    await install(p);
    await until(p, () => { const r = __raft(); return r && r.f === 3; }, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 60000 });

  h.test("night on day 0: one girl, with the soft glow", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("girl")[0].querySelector(".glow"), null, 20000);
    const most = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 10000) { n = Math.max(n, __seen("girl").length); await new Promise((r) => setTimeout(r, 100)); }
      return n;
    });
    assert.equal(most, 1);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 60000 });

  h.test("no cards: a girl strolls the bottom edge; on the Thursday the board drifts low across the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length >= 1, null, 20000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="raft"]'), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): 18 May 2027 is the Tuesday, 21 May the afterglow", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await until(p, () => T.decor("bed").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-18", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: 21 May 2027 plays the afterglow", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "after"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-21", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
