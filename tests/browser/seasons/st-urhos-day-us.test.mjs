// St. Urho's Day on the mock dashboard: the morning (people put on purple and
// green; then the hero shouts the grasshoppers away from the vine, and they
// hop off their card after he opens his mouth, never touched), the afternoon's
// short parade along one card, the soup on the long table and the shout at
// dusk, the town at dawn, the scarf and the grasshopper that looks back at
// night and in the small hours, snow (hop-marks), rain (umbrellas, splashes),
// wind (scarves, a shout that carries further), a mild sunny day (shining
// grapes) and the real date. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "st-urhos-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: ID, preview: { date: "2027-03-16", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const count = (p, s) => p.evaluate((s) => document.querySelectorAll(s).length, s);
const seen = (p, name, timeout = 30000) => until(p, (s) => document.querySelector(s), actor(name), timeout);
// Every frame from now, what the page shows: how often a grasshopper's box met
// the hero's (the pitchfork in his hand is inside it), his shouting frames,
// the most rings at once and how far one got from him, hop-marks, splashes,
// and for each grasshopper that is on show with him: where it sat before the
// shout, how far it has gone from him since, how many leaps it made, whether
// it got past the end of the card it sat on. `after`: his shouting frames
// once every grasshopper had faded from view.
const watch = (p) => p.evaluate(() => {
  window.__ur = { touched: 0, shouts: 0, after: 0, rings: 0, reach: 0, marks: 0, splashes: 0, bugs: [] };
  const all = (s) => [...document.querySelectorAll(`#skyfolk-show ${s}`)], seen = (el) => +getComputedStyle(el).opacity > 0.5;
  window.__frame = (el) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(el.querySelector("img.st")).transform).m41 / parseFloat(el.style.width));
  const bugs = new Map();
  const tick = () => {
    const man = all('[data-sf-actor="urho"]').find(seen);
    if (man) {
      const m = man.getBoundingClientRect(), mx = (m.left + m.right) / 2, shouting = [8, 9].includes(__frame(man)), on = all('[data-sf-actor="grasshopper"]').filter(seen);
      if (shouting) { __ur.shouts++; if (!on.length) __ur.after++; }
      for (const b of on) {
        const r = b.getBoundingClientRect(), x = (r.left + r.right) / 2, leap = __frame(b) === 4;
        if (r.left < m.right && r.right > m.left && r.top < m.bottom && r.bottom > m.top) __ur.touched++;
        let t = bugs.get(b);
        if (!t) {
          const card = T.cards().find((c) => Math.abs(c.t - r.bottom) < 4 && x > c.l && x < c.r);
          bugs.set(b, t = { x0: x, d: Math.sign(x - mx), away: 0, back: 0, leaps: 0, off: false, leap: false, end: card && (x > mx ? card.r : card.l) });
          __ur.bugs.push(t);
        }
        const gone = (x - t.x0) * t.d;
        if (!__ur.shouts) { t.early = Math.max(t.early || 0, Math.abs(gone)); continue; }
        t.back = Math.max(t.back, t.away - gone);
        t.away = Math.max(t.away, gone);
        if (leap && !t.leap) t.leaps++;
        t.leap = leap;
        if (t.end != null && (x - t.end) * t.d > 0) t.off = true;
      }
      for (const el of all("[data-ring]")) { const r = el.getBoundingClientRect(); if (+getComputedStyle(el).opacity > 0.3) __ur.reach = Math.max(__ur.reach, Math.abs((r.left + r.right) / 2 - mx)); }
    }
    __ur.rings = Math.max(__ur.rings, all("[data-ring]").length);
    __ur.marks = Math.max(__ur.marks, all("[data-mark]").length);
    __ur.splashes = Math.max(__ur.splashes, all("*").filter((el) => el.style.background.includes("111, 180, 245")).length);
    requestAnimationFrame(tick);
  };
  tick();
});
// The shout from its first open mouth to the last grasshopper off its card.
const fled = async (p, n) => {
  await seen(p, "urho", 45000);
  await until(p, () => __ur.shouts > 0, null, 20000);
  await until(p, (s) => !document.querySelector(s), actor("urho"), 25000);
  const s = await p.evaluate(() => __ur);
  assert.equal(s.touched, 0, "no grasshopper ever meets him or his pitchfork");
  assert.ok(s.bugs.length >= n, `grasshoppers with him: ${s.bugs.length}`);
  for (const b of s.bugs) {
    assert.equal(b.early || 0, 0, "it sits still until he shouts");
    assert.ok(b.leaps >= 2, `it leaps away: ${JSON.stringify(b)}`);
    assert.ok(b.away > 40 && b.back < 3, `always away from him: ${JSON.stringify(b)}`);
    assert.ok(b.off, `it ends off its card: ${JSON.stringify(b)}`);
  }
  assert.ok(s.rings >= 2, `two or more arcs at once: ${s.rings}`);
  assert.ok(s.after < s.shouts / 3, `he does not shout on at an empty card: ${s.after} of ${s.shouts} frames`);
  return s;
};
// The frame a decoration shows (its strip moved left by whole frames).
const decorFrame = (p, id) => p.evaluate((id) => {
  const img = T.decor(id)[0].querySelector(`[data-k="${id}"] img`), box = img.closest(`[data-k="${id}"]`);
  return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / box.getBoundingClientRect().width);
}, id);

describe("st-urhos-day-us", () => {
  h.test("a morning: purple and green on three people, then the shout: the grasshoppers gather, he shouts, they leave untouched", async (p) => {
    await until(p, () => T.decor("vine").length === 1, null, 12000);
    await watch(p);
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("townsperson"), 20000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="townsperson"]')].every((el) => {
      const worn = [...el.querySelectorAll("img[data-look]")].map((i) => i.dataset.look);
      return worn.some((w) => w.includes("P")) && worn.some((w) => w.includes("G"));
    }) && document.querySelectorAll('#skyfolk-show [data-sf-actor="townsperson"]').length === 3, null, 25000);
    const s = await fled(p, 2);
    assert.equal(s.marks, 0, "no hop-marks on a cool dry morning");
    assert.equal(s.splashes, 0, "nor splashes");
    assert.ok(s.reach > 30 && s.reach < 75, `the arcs of a calm day: ${s.reach}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", temperature: 8 }), timeout: 120000 });

  h.test("a snowy morning: hop-marks where the grasshoppers jump, snow on the heads", async (p) => {
    await until(p, () => T.decor("vine").length === 1, null, 12000);
    await watch(p);
    await seen(p, "townsperson");
    assert.ok(await count(p, `${actor("townsperson")} img[data-look="snow"]`) >= 1);
    const s = await fled(p, 2);
    assert.ok(s.marks > 0, "hop-marks");
    assert.equal(s.splashes, 0, "no splashes");
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -8 }), timeout: 120000 });

  h.test("an afternoon in rain: the parade on one card (truck, giant grasshopper, children under umbrellas), soon over", async (p) => {
    await seen(p, "truck");
    // the way of each one while it can be seen: from, to, and the card top under its feet
    await p.evaluate(() => {
      window.__way = {};
      const tick = () => {
        for (const n of ["truck", "giant-grasshopper", "kid"]) document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`).forEach((el, i) => {
          const r = el.getBoundingClientRect(), x = (r.left + r.right) / 2;
          if (+getComputedStyle(el).opacity < 0.95 || x < 0) return; // not placed yet, or fading
          const w = (__way[n + i] = __way[n + i] || { x0: x, ys: new Set(), card: null, out: 0 });
          w.x1 = x;
          w.ys.add(Math.round(r.bottom));
          w.card = w.card || T.cards().find((c) => Math.abs(c.t - r.bottom) < 4 && x > c.l - 1 && x < c.r + 1);
          if (w.card && (x < w.card.l || x > w.card.r)) w.out++;
        });
        requestAnimationFrame(tick);
      };
      tick();
    });
    await seen(p, "giant-grasshopper");
    await seen(p, "kid");
    assert.equal(await count(p, `${actor("kid")} img[data-look="umbrella"]`), 3);
    await until(p, (s) => !document.querySelector(s), actor("truck"), 25000);
    const way = await p.evaluate(() => Object.fromEntries(Object.entries(__way).map(([k, w]) => [k, { ...w, ys: [...w.ys] }])));
    assert.deepEqual(Object.keys(way).sort(), ["giant-grasshopper0", "kid0", "kid1", "kid2", "truck0"]);
    for (const [k, w] of Object.entries(way)) {
      assert.ok(w.card && w.ys.length === 1 && w.out === 0, `${k} keeps to one card: ${JSON.stringify(w)}`);
      assert.ok(Math.abs(w.x1 - w.x0) > 100, `${k} goes by: ${JSON.stringify(w)}`);
      assert.deepEqual([w.card.l, w.card.t, Math.sign(w.x1 - w.x0)], [way.truck0.card.l, way.truck0.card.t, Math.sign(way.truck0.x1 - way.truck0.x0)], `${k}: the truck's card, the truck's way`);
    }
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("dusk: the long table stands and townspeople in purple and green come to it, then the shout", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    await watch(p);
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("townsperson"), 20000);
    assert.ok(await count(p, `${actor("townsperson")} img[data-look$="P"]`) >= 3);
    // they stand at the table: all within reach of it at once
    await until(p, (s) => {
      const t = T.rect(T.decor("table")[0]);
      return [...document.querySelectorAll(s)].filter((el) => { const r = T.rect(el); return Math.abs(r.x - t.x) < t.w / 2 + 70 && Math.abs(r.b - t.b) < 6; }).length === 3;
    }, actor("townsperson"), 25000);
    await fled(p, 1);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: 120000 });

  h.test("dawn: the town and the vine, an early riser; nobody shouting yet", async (p) => {
    await until(p, () => T.decor("vine").length === 1 && T.decor("town").length === 1, null, 12000);
    await seen(p, "townsperson");
    assert.equal(await count(p, actor("urho")), 0);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dawn" }), timeout: 60000 });

  for (const rising of [false, true]) {
    h.test(`night (${rising ? "small hours" : "evening"}): the scarf on its peg and one grasshopper that turns at the end of its way to look back`, async (p) => {
      await until(p, () => T.decor("peg").length === 1, null, 12000);
      await seen(p, "grasshopper");
      assert.equal(await count(p, actor("grasshopper")), 1);
      await watch(p);
      // it has hopped away from the scarf, then stretches up (frame 7) facing it
      const look = await (await until(p, (s) => {
        const el = document.querySelector(s);
        if (!el || __frame(el) !== 7) return null;
        const flip = new DOMMatrixReadOnly(getComputedStyle(el.fl).transform).a < 0;
        return { faces: flip ? -1 : 1, from: T.rect(el).x - T.rect(T.decor("peg")[0]).x };
      }, actor("grasshopper"), 20000)).jsonValue();
      assert.ok(Math.abs(look.from) > 60, `away from the peg: ${look.from}`);
      assert.equal(look.faces, -Math.sign(look.from), "it looks back at the scarf");
      await until(p, (s) => !document.querySelector(s), actor("grasshopper"), 15000);
      assert.equal(await p.evaluate(() => T.decor("vine").length), 0);
    }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising }), timeout: 60000 });
  }

  h.test("a windy morning: the scarves stream and the shout carries further", async (p) => {
    await until(p, () => T.decor("vine").length === 1, null, 12000);
    await watch(p);
    await until(p, (s) => document.querySelector(s), `${actor("townsperson")} img[data-look="scarfPw"]`, 30000);
    assert.equal(await count(p, `${actor("townsperson")} img[data-look="scarfP"]`), 0);
    const s = await fled(p, 2);
    assert.ok(s.reach > 80, `further than on a calm day: ${s.reach}`);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "morning", temperature: 8 }), timeout: 120000 });

  h.test("a windy night: the scarf streams on its peg", async (p) => {
    await until(p, () => T.decor("peg").length === 1, null, 12000);
    assert.equal(await decorFrame(p, "peg"), 2);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "night", rising: false }) });

  h.test("a mild sunny dusk: the grapes shine, and the grasshoppers splash in the thaw", async (p) => {
    await until(p, () => T.decor("vine").length === 1, null, 12000);
    assert.equal(await decorFrame(p, "vine"), 2);
    await watch(p);
    const s = await fled(p, 1);
    assert.ok(s.splashes > 0, "splashes");
    assert.equal(s.marks, 0, "no hop-marks");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", temperature: 20 }), timeout: 120000 });

  h.test("on its real date", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-16" } } });
});
