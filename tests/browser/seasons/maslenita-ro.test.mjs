// Maslenița on the mock dashboard: the lead-up (the house and the plate, the
// cook's toss and the wind that carries it; Wednesday's plate one short;
// Thursday's chain and arrow; Friday's visit; the lotca's own frames), the
// day (the young and the old meet on a card, bow in turn and clasp hands in
// a glow, then the haravod; at night by the lit window; no toss in a storm;
// the cloth lifted from one plate in the rain), the quiet Monday's sweep, its
// real dates, and the meeting along the bottom edge without cards.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "maslenita-ro";
const SUNNY = { condition: "sunny", phase: "morning", temperature: 12 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 12, ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });
// Before the card starts: page helpers, and the show's test switches
// (internals.FORCE: the beats to play, the wind's drift) when given.
const INIT = (force) => {
  // actors of these names that can be seen now: shown (opacity > 0.5) and on the screen
  window.__vis = (names) => [...document.querySelectorAll(names.map((n) => `#skyfolk-show [data-sf-actor="${n}"]`).join(","))].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the frame a picture shows now (its running transform, loops included)
  window.__fr = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform === "none" ? undefined : getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentNode.offsetWidth) + 0;
  };
  window.__af = (a) => __fr(a.querySelector("img.st"));
  window.__face = (a) => (/scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1);
  window.__boxes = (id) => T.decor(id).map((b) => ({ f: __fr(b.querySelector("img")), r: __rect(b.querySelector("img").parentNode) }));
  window.__cx = (r) => (r.left + r.right) / 2;
  if (!force) return;
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("maslenita-ro");
    if (s && s.internals) { Object.assign(s.internals.FORCE, force); clearInterval(t); }
  }, 5);
};
const opts = (pv, wx, force, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, initArg: force || null, ...extra });
const plates = (p) => p.evaluate(() => __boxes("blini").map((b) => b.f));
// The meeting, read from the page: two villagers on one baseline close
// together and facing each other. bow: one of them bowing (its bow frame);
// clasp: both holding a hand out in a glow that can be seen.
const BOW = { cook: 10, elder: 7, lad: 7, dancer: 7 }, CLASP = { cook: 11, elder: 10, lad: 9, dancer: 9 };
const meeting = (p, what, timeout) => until(p, ({ what, BOW, CLASP }) => {
  const list = __vis(["lad", "dancer", "elder", "cook"]).map((a) => ({ a, r: __rect(a), k: a.dataset.sfActor }));
  const glowing = (a) => [...a.querySelectorAll(".glow")].some((g) => { let o = 1; for (let e = g; e && e !== a; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o > 0.5; });
  for (const p of list) for (const q of list) {
    if (p === q || Math.abs(p.r.bottom - q.r.bottom) > 4 || __cx(p.r) >= __cx(q.r) || __cx(q.r) - __cx(p.r) > (what === "bow" ? 34 : 24)) continue;
    if (__face(p.a) !== 1 || __face(q.a) !== -1) continue; // facing each other
    if (what === "bow" && (__af(p.a) === BOW[p.k]) !== (__af(q.a) === BOW[q.k])) return true; // one bows, the other waits
    if (what === "clasp" && __af(p.a) === CLASP[p.k] && __af(q.a) === CLASP[q.k] && (glowing(p.a) || glowing(q.a))) {
      const onPlate = __boxes("blini").some((b) => Math.abs(b.r.bottom - p.r.bottom) < 8 && b.r.right > p.r.left + 6 && b.r.left < q.r.right - 6);
      return { onPlate };
    }
  }
  return false;
}, { what, BOW, CLASP }, timeout);

describe("Maslenița", () => {
  h.test("lead-up, Monday: a house and a plate with one blin; the cook reaches a card top and tosses", async (p) => {
    await until(p, () => T.decor("houses").length >= 1 && T.decor("blini").length === 1, null, 20000);
    assert.deepEqual(await part(p), ["lead", 0]);
    assert.deepEqual(await plates(p), [1]);
    await until(p, () => __vis(["cook"]).length >= 1, null, 30000);
    await until(p, (s) => document.querySelector(s), actor("blin"), 30000);
  }, opts(`${ID}:lead`));

  h.test("lead-up, Wednesday in the wind: the pancakes drift, the cook steps after them on her card and never through the plate", async (p) => {
    await until(p, () => T.decor("blini").length === 1, null, 20000);
    // sample the cook and the plate while a pancake is in the air
    await p.evaluate(() => {
      window.__w = { n: 0, bad: [] };
      const t = setInterval(() => {
        const cook = __vis(["cook"])[0], b = __boxes("blini")[0];
        if (!cook || !b || !document.querySelector('#skyfolk-show [data-sf-actor="blin"]')) return;
        const r = __rect(cook), d = __cx(r) - __cx(b.r);
        if (Math.abs(r.bottom - b.r.bottom) > 8) return; // not yet at the plate
        __w.side = __w.side || Math.sign(d);
        __w.n++;
        if (d * __w.side < 14) __w.bad.push(Math.round(d));
      }, 40);
      window.__w.stop = () => clearInterval(t);
    });
    await until(p, () => __w.n >= 40 && !document.querySelector('#skyfolk-show [data-sf-actor="blin"]') && !__vis(["cook"]).length, null, 60000);
    const w = await p.evaluate(() => { __w.stop(); return { n: __w.n, bad: __w.bad }; });
    assert.deepEqual(w.bad, [], `the cook walked into the plate (${w.n} samples)`);
  }, opts(`${ID}:lead:2`, { condition: "windy", phase: "morning" }, { beats: ["cook"], drift: 18 }, { timeout: 90000 }));

  h.test("lead-up, Wednesday: the elder stops at the plate, it is one pancake short while he pats his belly, then full again", async (p) => {
    await until(p, () => T.decor("blini").length === 1, null, 20000);
    assert.deepEqual(await plates(p), [3]);
    await until(p, () => __boxes("blini")[0].f === 2 && __vis(["elder"]).some((a) => __af(a) === 8), null, 40000);
    await until(p, () => __boxes("blini")[0].f === 3, null, 5000);
  }, opts(`${ID}:lead:2`, { condition: "sunny", phase: "afternoon" }, { beats: ["elder"] }, { timeout: 90000 }));

  h.test("lead-up, Thursday: four or more of the chain on the cards at once, and the arrow", async (p) => {
    await until(p, () => T.decor("blini").length === 1, null, 20000);
    assert.deepEqual(await part(p), ["lead", 3]);
    assert.deepEqual(await plates(p), [4]);
    await until(p, () => __vis(["lad", "dancer", "elder"]).length >= 4, null, 45000);
    await until(p, (s) => document.querySelector(s), actor("strela"), 60000);
  }, opts(`${ID}:lead:3`, { condition: "sunny", phase: "afternoon" }, null, { timeout: 120000 }));

  h.test("lead-up, Friday: the lad with his plate bows to the cook, and she tosses a pancake onto it", async (p) => {
    await until(p, () => __vis(["cook"]).length && __vis(["lad"]).some((a) => __af(a) === 6), null, 40000);
    await until(p, (s) => document.querySelector(s), actor("blin"), 5000);
  }, opts(`${ID}:lead:4`, SUNNY, { beats: ["visit"] }, { timeout: 90000 }));

  h.test("lead-up, the lotca under sail in the wind: its own sail frames step while it crosses", async (p) => {
    const seen = await (await until(p, () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="lotca"]');
      if (!a) return false;
      window.__lf = window.__lf || new Set();
      __lf.add(__af(a));
      return __lf.size >= 2 ? [...__lf].sort() : false;
    }, null, 40000)).jsonValue();
    assert.deepEqual(seen, [2, 3]);
  }, opts(`${ID}:lead`, { condition: "windy", phase: "morning" }, { beats: ["lotca"] }, { timeout: 90000 }));

  h.test("the day: the full stack; the young and the old meet facing each other, one bows while the other waits, they clasp hands in a glow (not on the plate); then the haravod", async (p) => {
    await until(p, () => T.decor("blini").length >= 1, null, 20000);
    assert.deepEqual(await part(p), ["day", 0]);
    assert.ok((await plates(p)).every((f) => f === 8), "the full stack with butter");
    await meeting(p, "bow", 60000);
    const c = await (await meeting(p, "clasp", 15000)).jsonValue();
    assert.equal(c.onPlate, false, "the pair stands clear of the plate");
    await until(p, () => __vis(["lad", "dancer", "elder"]).length >= 4, null, 60000);
  }, opts(`${ID}:day`, SUNNY, { beats: ["meet", "haravod"] }, { timeout: 150000 }));

  h.test("the day in the rain: the cook lifts the cloth from her plate only; the others stay covered", async (p) => {
    await until(p, () => T.decor("blini").length >= 2, null, 20000);
    assert.ok((await plates(p)).every((f) => f === 10), "under the cloth");
    const f = await (await until(p, () => { const f = __boxes("blini").map((b) => b.f); return f.some((x) => x !== 10) ? f : false; }, null, 45000)).jsonValue();
    assert.equal(f.filter((x) => x !== 10).length, 1, JSON.stringify(f));
  }, opts(`${ID}:day`, { condition: "rainy", phase: "morning" }, { beats: ["cook"] }, { timeout: 90000 }));

  h.test("the day at night: lit windows with a glow, the meeting, then the haravod; no boat or birds", async (p) => {
    await p.evaluate((sel) => {
      window.__seen = 0;
      new MutationObserver(() => { if (document.querySelector(sel)) window.__seen++; }).observe(document.documentElement, { subtree: true, childList: true });
    }, `${actor("lotca")},${actor("pelicans")}`);
    await until(p, () => T.decor("houses").some((b) => b.querySelector(".glow")), null, 20000);
    await meeting(p, "bow", 60000);
    await until(p, () => __vis(["lad", "dancer", "elder"]).length >= 4, null, 60000);
    assert.equal(await p.evaluate(() => window.__seen), 0);
  }, opts(`${ID}:day`, { condition: "clear-night", phase: "night" }, null, { timeout: 150000 }));

  h.test("the day in a storm: the plate stays covered and no pancake is tossed; the meeting and the chain still cross", async (p) => {
    await p.evaluate((sel) => {
      window.__seen = 0;
      new MutationObserver(() => { if (document.querySelector(sel)) window.__seen++; }).observe(document.documentElement, { subtree: true, childList: true });
    }, actor("blin"));
    await until(p, () => T.decor("blini").length >= 1, null, 20000);
    assert.ok((await plates(p)).every((f) => f === 10), "under the cloth");
    await meeting(p, "bow", 60000);
    await until(p, () => __vis(["lad", "dancer", "elder"]).length >= 3, null, 60000);
    assert.equal(await p.evaluate(() => window.__seen), 0);
  }, opts(`${ID}:day`, { condition: "lightning-rainy", phase: "morning" }, null, { timeout: 150000 }));

  h.test("the quiet Monday: the pan by the door; the cook sweeps the plate's crumbs away with her broom; no notes", async (p) => {
    await until(p, () => T.decor("houses").length >= 1 && T.decor("blini").length === 1, null, 20000);
    assert.deepEqual(await part(p), ["after", 0]);
    assert.deepEqual(await plates(p), [11], "crumbs");
    assert.ok(await p.evaluate(() => T.decor("houses").every((b) => __fr(b.querySelector("img")) === 2)), "the pan by the door");
    await until(p, () => __vis(["cook"]).some((a) => [6, 7].includes(__af(a))), null, 40000);
    await until(p, () => __boxes("blini")[0].f === 0, null, 5000);
    const notes = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === sfTest.season("maslenita-ro").internals.sprites().note.url));
    assert.equal(notes, false);
  }, opts(`${ID}:after`, { condition: "cloudy", phase: "morning" }, { beats: ["sweep"] }));

  h.test("on its real dates (this show alone): 14 March 2027 is the day; 11 March is Thursday of Cheese Week", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-03-11", condition: "cloudy", phase: "morning" }));
    await until(p, () => { const b = sfTest.seasonFor(wb); return b && b.id === "maslenita-ro" && b.part === "lead" && b.dayIndex === 3; }, null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-14", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  h.test("the lotca crosses whole on the screen: its keel line just over the bottom edge, never under it", async (p) => {
    const r = await p.evaluate(async () => {
      const out = [];
      const t0 = performance.now();
      while (performance.now() - t0 < 40000 && out.length < 20) {
        const a = document.querySelector('#skyfolk-show [data-sf-actor="lotca"] .fr');
        if (a) { const b = __rect(a); if (b.right > 0 && b.left < innerWidth) out.push({ top: b.top, bottom: b.bottom }); }
        await new Promise((ok) => setTimeout(ok, 200));
      }
      return { out, h: innerHeight, vv: visualViewport.height };
    });
    assert.ok(r.out.length >= 5, `the lotca seen (${r.out.length})`);
    for (const b of r.out) assert.ok(b.bottom <= Math.min(r.h, r.vv) - 2 && b.bottom >= Math.min(r.h, r.vv) - 8, `lotca ${b.top}–${b.bottom} on a screen ${r.h} (seen ${r.vv}) tall`);
  }, opts(`${ID}:after`, { condition: "sunny", phase: "afternoon" }, { beats: ["lotca"] }, { timeout: 90000 }));

  h.test("Saturday in the rain: no pelicans over the cards", async (p) => {
    await p.evaluate((sel) => {
      window.__seen = 0;
      new MutationObserver(() => { if (document.querySelector(sel)) window.__seen++; }).observe(document.documentElement, { subtree: true, childList: true });
    }, actor("pelicans"));
    // Saturday's whole sequence: the dancers, the cook, then (in dry weather) the pelicans
    await until(p, () => __vis(["dancer"]).length >= 3, null, 40000);
    await until(p, () => __vis(["cook"]).length >= 1, null, 40000);
    await until(p, () => !__vis(["cook"]).length, null, 40000);
    await p.waitForTimeout(10000);
    assert.equal(await p.evaluate(() => window.__seen), 0);
  }, opts(`${ID}:lead:5`, { condition: "rainy", phase: "afternoon" }, null, { timeout: 150000 }));

  h.test("on a phone: the villagers stand on a tile, never on the card right under it (the tile's title and value stay readable)", async (p) => {
    const r = await p.evaluate(async () => {
      let n = 0;
      const bad = [];
      const t0 = performance.now();
      while (performance.now() - t0 < 50000) {
        // every short card is a tile (standable or not: one in the first row
        // under the weather strip still has its title and value there); the
        // plate stands on a card under none when there is one wide enough, so
        // the cook going to her plate is exempt only when there is not
        const cards = sfTest.DECOR.all, tiles = cards.filter((t) => t.height <= 80);
        const underOf = (c) => tiles.filter((t) => t !== c && t.top + t.height <= c.top && t.top + t.height >= c.top - 24).reduce((w, t) => w + Math.max(0, Math.min(t.r, c.r) - Math.max(t.l, c.l)), 0) >= (c.r - c.l) / 3;
        const clearPlace = cards.some((c) => c.width >= 150 && c.room >= 64 && !underOf(c));
        const plates = clearPlace ? [] : T.decor("blini").map((b) => sfTest.DECOR.all.find((c) => Math.abs(__rect(b).bottom - c.top) < 6 && __cx(__rect(b)) > c.l && __cx(__rect(b)) < c.r)).filter(Boolean).map((c) => c.el);
        // a villager in its jump frame is in the air: a hop from one card
        // down to a card far below passes the card tops between them
        const K = sfTest.season("maslenita-ro").internals.KINDS;
        for (const a of __vis(["cook", "lad", "dancer", "elder"])) {
          if (__af(a) === K[a.dataset.sfActor].jump) continue;
          const r = __rect(a.querySelector(".fr")), x = __cx(r);
          const c = cards.find((k) => Math.abs(r.bottom - k.top) <= 3 && x > k.l && x < k.r);
          if (!c) continue; // in the air
          n++;
          const t = tiles.find((t) => t !== c && t.top + t.height <= c.top && t.top + t.height >= c.top - 24 && r.right > t.l && r.left < t.r);
          if (t && !plates.includes(c.el)) bad.push([a.dataset.sfActor, Math.round(x), Math.round(c.top), Math.round(t.top)]);
        }
        await new Promise((ok) => setTimeout(ok, 150));
      }
      return { n, bad: bad.slice(0, 6), count: bad.length };
    });
    assert.ok(r.n > 40, `villagers seen on the cards (${r.n})`);
    assert.deepEqual(r.bad, [], `${r.count} samples under a tile`);
  }, { ...opts(`${ID}:day`, { condition: "sunny", phase: "afternoon" }, { beats: ["haravod", "meet", "cook"] }), viewport: PHONE, timeout: 120000 });

  h.test("on a phone with no cards: the two still meet and bow, along the bottom edge", async (p) => {
    await meeting(p, "bow", 60000);
  }, { ...opts(`${ID}:day`, { condition: "cloudy", phase: "dusk" }), viewport: PHONE, query: { tiles: "0" }, timeout: 90000 });
});
