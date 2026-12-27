// Le carnaval de Martinique on the mock dashboard: the giant king over
// dancers and drummers on the Sunday; pyjamas before sunrise and the small
// wedding on the Monday; red on the Tuesday, in the street and on the cards;
// black and white behind the king on the Wednesday, an empty street before
// (red paper) and after (black and white); the ordinary heat, rain, a storm,
// snow, weather that turns; phone width; one row of cards; no cards; the
// real date. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vaval-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (day, wx) => ({ ...ON, seasonal_preview: `${ID}:day${day ? `:${day}` : ""}`, preview: { date: "2027-06-01", temperature: 22, ...wx } });
const AFTERNOON = { condition: "cloudy", phase: "afternoon", rising: false };
// one long window, for a test that changes the weather in it
const LONG = { breaks: true, play_minutes: 9 };
const opts = (day, wx, extra = {}) => ({ mode: "window", cfg: cfg(day, wx), timeout: 120000, ...extra });
const install = (p) => p.evaluate(() => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__box = (el) => el.getBoundingClientRect();
  // the frame an actor's body shows now; an actor's middle
  window.__frame = (a) => { const i = a.querySelector("img.st"); return Math.round(-new DOMMatrix(getComputedStyle(i).transform).m41 / a.offsetWidth); };
  window.__mid = (e) => __box(e).left + __box(e).width / 2;
  window.__glows = () => document.querySelectorAll("#skyfolk-show .glow, #skyfolk-decor .glow").length;
});

describe("vaval-fr", () => {
  h.test("Sunday: the king stands several people high above the dancers and drummers, onlookers on the cards, no glow", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("dancer").length >= 2 && __seen("drummer").length >= 1, null, 40000);
    const r = await p.evaluate(() => {
      const king = __seen("vaval")[0], top = __box(king.querySelector('[data-look="king"]')).top, d = __box(__seen("dancer")[0]);
      return { kings: __all("vaval").length, height: __box(king).bottom - top, person: d.height, above: d.top - top, bar: top + (sfTest.season("vaval-fr").internals.BAR_ROW + 3) * 2, heads: d.top + 0, fixed: "sfFixed" in king.dataset, others: __all("mourner").length + __all("bride").length };
    });
    assert.equal(r.kings, 1);
    assert.ok(r.height >= 2.7 * r.person, `${r.height} beside ${r.person}`);
    assert.ok(r.above > r.person, "his head is well over theirs");
    assert.ok(r.bar <= r.heads + 2, `the bar under him (${r.bar}) over the heads (${r.heads})`);
    assert.equal(r.others, 0);
    assert.equal(r.fixed, false, "on a card");
    await until(p, () => T.decor("vv-crowd").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __glows()), 0);
  }, opts(0, AFTERNOON));

  h.test("Monday before sunrise: neighbours in pyjamas and one asleep who wakes; no king, no wedding", async (p) => {
    await install(p);
    await until(p, () => __seen("sleeper").length === 1 && __seen("neighbour").length >= 2, null, 40000);
    assert.ok(await p.evaluate(() => [...__all("sleeper"), ...__all("neighbour")].every((a) => a.dataset.dress === "pj")));
    assert.equal(await p.evaluate(() => __all("vaval").length + __all("bride").length + __glows()), 0);
    // the drummer goes ahead; the sleeper sleeps until they have come, then wakes, dances and walks along
    const first = await p.evaluate(() => { const s = __all("sleeper")[0], near = (e) => Math.abs(__mid(e) - __mid(s)); return { awake: s.dataset.awake, frame: __frame(s), x: __mid(s), drummer: near(__all("drummer")[0]) <= Math.min(...__seen("neighbour").map(near)) }; });
    assert.deepEqual([first.awake, first.frame, first.drummer], ["0", 8, true]);
    await until(p, () => { const s = __all("sleeper")[0]; return s && s.dataset.awake === "1" && __frame(s) !== 8; }, null, 30000);
    assert.ok(await p.evaluate(() => { const s = __all("sleeper")[0]; return Math.abs(__mid(__all("drummer")[0]) - __mid(s)) < 70; }), "the drummer beside him");
    await until(p, (x) => { const s = __all("sleeper")[0]; return s && Math.abs(__mid(s) - x) > 20; }, first.x, 20000);
  }, opts(1, { condition: "clear-night", phase: "night", rising: true }));

  h.test("Monday afternoon in the usual heat: bride and groom side by side, no taller than a guest, faces open; at the pause the bouquet goes up in the hand", async (p) => {
    await install(p);
    await until(p, () => __seen("bride").length === 1 && __seen("groom").length === 1 && __seen("dancer").length >= 1, null, 40000);
    const r = await p.evaluate(() => {
      const b = __seen("bride")[0], g = __seen("groom")[0], d = __seen("dancer")[0], h = (e) => __box(e).height;
      return { band: sfTest.SHOW.run.ctx().band, tall: Math.max(h(b), h(g)) - h(d), apart: Math.abs(__mid(b) - __mid(g)), over: [b, g].flatMap((e) => [...e.querySelectorAll("[data-look]")].map((q) => q.dataset.look)), kings: __all("vaval").length };
    });
    assert.deepEqual([r.band, r.tall, r.over, r.kings], ["hot", 0, [], 0]);
    assert.ok(r.apart >= 24 && r.apart < 60, `${r.apart}px apart`);
    // every pose of the bride until the walk goes on: his own frames, the bouquet drawn in each (unit test), up once at least
    await until(p, () => __seen("bride").some((b) => __frame(b) === 18), null, 40000);
    const poses = await p.evaluate(async () => { const s = new Set(); for (let t = 0; t < 2500; t += 100) { const b = __all("bride")[0]; if (b) s.add(__frame(b)); await new Promise((r) => setTimeout(r, 100)); } return [...s]; });
    assert.ok(poses.every((f) => [0, 1, 2, 3, 4, 18].includes(f)), poses.join());
    assert.ok(poses.includes(4) && poses.includes(18), poses.join());
  }, opts(1, { condition: "sunny", phase: "afternoon", rising: false, temperature: 33 }));

  h.test("Tuesday: everyone in red, in the street and standing on several cards", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length >= 3 && document.querySelectorAll('[data-sf-decor^="vv-crowd"] [data-spot]').length >= 4, null, 40000);
    const r = await p.evaluate(() => ({
      street: [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.dress),
      cards: [...document.querySelectorAll('[data-sf-decor^="vv-crowd"] [data-spot]')].map((e) => e.dataset.dress),
    }));
    assert.ok(r.street.every((d) => d === "red"), r.street.join());
    assert.ok(r.cards.length >= 4 && r.cards.every((d) => d === "red"), r.cards.join());
    assert.equal(await p.evaluate(() => __all("vaval").length), 0);
  }, opts(2, AFTERNOON));

  h.test("Wednesday: the king ahead, black and white behind him", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("mourner").length >= 3, null, 40000);
    const r = await p.evaluate(() => {
      const k = __seen("vaval")[0], d = /scaleX\(-1\)/.test(k.querySelector(".fl").style.transform) ? -1 : 1, x = (e) => __box(e).left + __box(e).width / 2;
      return { behind: __seen("mourner").every((m) => (x(k) - x(m)) * d > 0), dress: [k, ...__all("mourner")].map((e) => e.dataset.dress), dancers: __all("dancer").length };
    });
    assert.equal(r.behind, true);
    assert.ok(r.dress.every((x) => x === "mourn"), r.dress.join());
    assert.equal(r.dancers, 0);
    assert.equal(await p.evaluate(() => __glows()), 0);
  }, opts(3, { ...AFTERNOON, condition: "clear-night", phase: "dusk" }));

  for (const [when, rising, kind] of [["before sunrise", true, "paperRed"], ["evening", false, "paperMourn"]]) {
    h.test(`Wednesday ${when}: an empty street, ${rising ? "red paper and none in black and white" : "black and white paper"} on the cards, no glow`, async (p) => {
      await install(p);
      await until(p, () => T.decor("vv-scraps").length >= 2, null, 20000);
      const r = await p.evaluate(async (kind) => {
        const url = sfTest.season("vaval-fr").internals.sprites()[kind].url;
        let n = 0, wrong = 0;
        for (let t = 0; t < 8000; t += 200) {
          n += document.querySelectorAll("#skyfolk-show [data-sf-actor]").length + T.decor("vv-crowd").length + __glows();
          wrong += [...document.querySelectorAll('[data-sf-decor="vv-scraps"] img')].filter((i) => i.src !== url).length;
          await new Promise((r) => setTimeout(r, 200));
        }
        return { n, wrong };
      }, kind);
      assert.deepEqual(r, { n: 0, wrong: 0 });
    }, opts(3, { condition: "clear-night", phase: "night", rising }));
  }

  h.test("Tuesday in rain: red umbrellas; on the cards figure and umbrella are one picture, clear of names and icons, and hop as one", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length >= 2 && document.querySelectorAll('[data-sf-decor^="vv-crowd"] [data-spot]').length >= 3, null, 40000);
    const r = await p.evaluate(async () => {
      const I = sfTest.season("vaval-fr").internals, S = I.sprites(), wet = new Set(Object.keys(S).filter((k) => k.startsWith("wet_red")).map((k) => S[k].url));
      const cards = sfTest.DECOR.forPass(sfTest.SHOW.run.owner), spots = [...document.querySelectorAll('[data-sf-decor^="vv-crowd"] [data-spot]')];
      let hop = 0, still = 0;
      await T.until(() => spots.every((e) => e.getAnimations().length === 0), 10000, 50); // all stood up, nobody mid-hop
      const tops = spots.map((e) => __box(e).top);
      const covered = spots.map((e, i) => { const b = __box(e), c = cards.find((k) => Math.abs(b.bottom - 2 - k.top) < 7 && b.left >= k.l - 1 && b.right <= k.r + 1); return c && Array.isArray(c.ink) ? c.ink.filter((q) => Math.min(b.right, q.r) - Math.max(b.left, q.l) > 1 && Math.min(c.top, q.b) - Math.max(b.top, q.t) > 1).length : -1; });
      for (let t = 0; t < 5000; t += 40) { spots.forEach((e, i) => { const d = tops[i] - __box(e).top; if (d > 1) hop++; if (d > 6) still++; }); await new Promise((r) => setTimeout(r, 40)); }
      return { street: __seen("dancer").every((a) => { const u = a.querySelector('[data-look="umbrella"]'); return u && u.sfWorn.whole === S.umbrella_red; /* as given: the core paints the hand on it */ }), drummers: __seen("drummer").some((a) => a.querySelector('[data-look="umbrella"]')),
        wet: spots.every((e) => e.querySelectorAll("img").length === 1 && wet.has(e.querySelector("img").src)), covered, hop, still };
    });
    assert.deepEqual([r.street, r.drummers, r.wet, r.still], [true, false, true, 0]);
    assert.ok(r.covered.length >= 3 && r.covered.every((k) => k === 0), `words, icons or card edges covered by each: ${r.covered.join(", ")}`);
    assert.ok(r.hop > 0, "one of them hops");
  }, opts(2, { condition: "rainy", phase: "afternoon", rising: false }, { query: { demo: "home" } }));

  h.test("the weather turns: from the next sequence the onlookers have the umbrellas too", async (p) => {
    await install(p);
    const looks = () => [...document.querySelectorAll('[data-sf-decor^="vv-crowd"] [data-spot]')].map((e) => e.dataset.look);
    await until(p, () => document.querySelectorAll('[data-sf-decor^="vv-crowd"] [data-spot][data-look=""]').length >= 2, null, 40000);
    await p.evaluate(() => { window.__run = sfTest.SHOW.run; wb.setPreview({ condition: "rainy", phase: "afternoon", rising: false }); });
    await until(p, () => { const l = [...document.querySelectorAll('[data-sf-decor^="vv-crowd"] [data-spot]')].map((e) => e.dataset.look); return l.length >= 1 && l.every((k) => k === "umbrella"); }, null, 70000);
    assert.ok((await p.evaluate(looks)).length >= 1);
    assert.ok(await p.evaluate(() => sfTest.SHOW.run === window.__run && !window.__run.dead), "in the same window");
  }, { ...opts(2, AFTERNOON), cfg: { ...cfg(2, AFTERNOON), ...LONG } });

  h.test("a storm: the king hurries through and never stands still; in calm weather he stops", async (p) => {
    await install(p);
    // the longest time he stays within 2 px of a place, once fully in and until he starts to fade
    const rest = () => p.evaluate(async () => {
      let best = 0, x = null, t0 = 0, seen = false;
      const end = performance.now() + 60000;
      while (performance.now() < end) {
        const k = __seen("vaval")[0];
        if (!k && seen) break;
        if (k && +getComputedStyle(k).opacity > 0.98) { seen = true; const m = __mid(k), now = performance.now(); if (x == null || Math.abs(m - x) > 2) { x = m; t0 = now; } best = Math.max(best, now - t0); }
        await new Promise((r) => setTimeout(r, 50));
      }
      return seen ? best : -1;
    });
    const wild = await rest();
    assert.ok(wild >= 0 && wild < 1200, `still for ${wild} ms`);
    await p.evaluate(() => { wb.setPreview({ condition: "cloudy", phase: "afternoon", rising: false }); });
    await until(p, () => !__seen("vaval").length, null, 60000);
    await until(p, () => __seen("vaval").length, null, 60000);
    const calm = await rest();
    assert.ok(calm > 3000, `stopped for ${calm} ms`);
  }, opts(3, { condition: "lightning-rainy", phase: "afternoon", rising: false }, { timeout: 240000 }));

  h.test("snow lies on the king and on heads", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("dancer").length >= 1, null, 40000);
    assert.deepEqual(await p.evaluate(() => { const S = sfTest.season("vaval-fr").internals.sprites(), k = __seen("vaval")[0]; return [[...k.querySelectorAll("img")].some((i) => i.src === S.kingSnow.url), __seen("dancer").every((d) => !!d.querySelector('[data-look="snow"]'))]; }), [true, true]);
  }, opts(0, { condition: "snowy", phase: "afternoon", rising: false, temperature: -2 }));

  h.test("phone width: the king with his followers whole on the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("mourner").length >= 3, null, 40000);
    const r = await p.evaluate(() => [...__seen("vaval"), ...__seen("mourner")].map(__box).map((b) => [b.left, innerWidth - b.right, b.top, innerHeight - b.bottom].map(Math.round)));
    assert.ok(r.every((s) => s.every((v) => v >= 0)), JSON.stringify(r));
  }, opts(3, AFTERNOON, { viewport: { width: 390, height: 800 }, query: { demo: "home" } }));

  h.test("one row of cards under the strip: the whole street along the bottom, no onlookers left on the cards", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("dancer").length >= 1, null, 60000);
    const r = await p.evaluate(() => ({
      fixed: [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].every((a) => "sfFixed" in a.dataset),
      feet: Math.round(innerHeight - __box(__seen("dancer")[0]).bottom),
      crowd: T.decor("vv-crowd").length, standIn: sfTest.DECOR.forDecor(sfTest.SHOW.run.owner).standIn,
    }));
    assert.deepEqual([r.standIn, r.fixed, r.crowd], [true, true, 0]);
    assert.ok(r.feet < 40, `${r.feet}px over the bottom edge`);
  }, opts(0, AFTERNOON, { query: { sections: "4", tiles: "2", stack: "0" } }));

  h.test("no cards: the king along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("dancer").length >= 1, null, 60000);
    assert.deepEqual(await p.evaluate(() => [[...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].every((a) => "sfFixed" in a.dataset), T.decor("vv-crowd").length]), [true, 0]);
  }, opts(0, AFTERNOON, { query: { sections: "1", tiles: "0", stack: "0" } }));

  h.test("no cards: the paper lies along the bottom, stays there through a resize, and fades out when the window ends", async (p) => {
    await install(p);
    await until(p, () => { const l = [...document.querySelectorAll("#skyfolk-show [data-scraps]")]; return l.length === 2 && l.every((e) => +getComputedStyle(e).opacity > 0.95); }, null, 30000);
    const feet = () => p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-scraps]")].map((e) => [Math.round(innerHeight - __box(e).bottom), __box(e).right < innerWidth]));
    assert.deepEqual(await feet(), [[2, true], [2, true]]);
    await p.setViewportSize({ width: 700, height: 600 });
    await until(p, () => innerHeight === 600);
    assert.deepEqual(await feet(), [[2, true], [2, true]]);
    const seen = await p.evaluate(async () => {
      const e = document.querySelector("#skyfolk-show [data-scraps]"), o = [];
      sfTest.SHOW.run.finish();
      for (let t = 0; t < 3000 && e.isConnected; t += 20) { o.push(+getComputedStyle(e).opacity); await new Promise((r) => setTimeout(r, 20)); }
      return { gone: !e.isConnected, half: o.some((v) => v > 0.1 && v < 0.9), last: o[o.length - 1] };
    });
    assert.deepEqual([seen.gone, seen.half], [true, true]);
    assert.ok(seen.last < 0.3, `gone from ${seen.last}`);
  }, opts(3, { condition: "clear-night", phase: "night", rising: false }, { query: { sections: "1", tiles: "0", stack: "0" } }));

  h.test("on its real date: Ash Wednesday 2027 is 10 February", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 3]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-10", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
