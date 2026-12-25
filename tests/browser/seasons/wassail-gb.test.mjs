// Wassailing on the mock dashboard: the villagers round the tree and the
// toast hung in the evening, the tree at either end of its card, dusk without
// toast, the small hours, rain (early and late in the evening, the small
// hours), a phone, one row of cards and no cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "wassail-gb";
const ON = { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
const EVENING = { condition: "clear-night", phase: "night", rising: false };
const install = (p, at = null, toast = null) => p.evaluate(([at, toast]) => {
  const I = sfTest.season("wassail-gb").internals;
  I.FORCE.at = at;
  I.FORCE.toast = toast;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__tree = () => { const g = document.querySelector("#skyfolk-show .wa-ground"); return g || (T.decor("tree")[0] || null); };
  window.__toast = () => (__tree() ? __tree().querySelectorAll(".wa-toast").length : 0);
  window.__frame = (a) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / parseFloat(a.style.width));
  // for ms: overlaps of people standing or walking on the ground, with each other and with the tree
  window.__paths = async (ms) => {
    const out = { bad: [], most: 0, struck: false, names: new Set(), v: [] }, last = new Map();
    for (let t = 0; t < ms; t += 100) {
      const tree = __tree(), list = __seen().filter((a) => __frame(a) !== 4), now = performance.now();
      // the walking speed: two samples in a row in a walk frame
      for (const a of list) {
        const r = __rect(a), c = (r.left + r.right) / 2, was = last.get(a), walking = __frame(a) <= 3;
        if (walking && was && was.walking && now - was.t > 50) out.v.push(Math.abs(c - was.c) / ((now - was.t) / 1000));
        last.set(a, { c, t: now, walking });
      }
      out.most = Math.max(out.most, list.length);
      for (const a of list) {
        out.names.add(a.dataset.sfActor);
        if (__frame(a) === 7) out.struck = true;
        const r = __rect(a), c = (r.left + r.right) / 2;
        if (tree) { const b = __rect(tree); if (c + 17 > b.left && c - 17 < b.right && r.bottom > b.top + 8) out.bad.push(["tree", a.dataset.sfActor, Math.round(c), Math.round(b.left)]); }
        for (const o of list) if (o !== a) { const s = __rect(o), d = (s.left + s.right) / 2 - c; if (d >= 0 && d < 30 && Math.abs(s.bottom - r.bottom) < 20) out.bad.push(["pair", a.dataset.sfActor, o.dataset.sfActor, Math.round(d)]); }
      }
      await new Promise((res) => setTimeout(res, 100));
    }
    const v = out.v.sort((a, b) => a - b);
    return { ...out, bad: out.bad.slice(0, 5), names: [...out.names], v: v.length, speed: v.length ? Math.round(v[v.length >> 1]) : null };
  };
}, [at, toast]);

describe("Wassailing", () => {
  h.test("evening: round the tree, the pans struck, a slice of toast hung and kept in the next sequence", async (p) => {
    await install(p);
    await until(p, () => __seen().length >= 4, null, 30000);
    assert.equal(await p.evaluate(() => __toast()), 0, "none before it is hung");
    await until(p, () => __seen().some((a) => __frame(a) === 7), null, 30000);
    await until(p, () => __toast() >= 1, null, 30000);
    await until(p, () => __seen().length === 0, null, 30000);
    assert.ok(await p.evaluate(() => __toast() >= 1), "it stays in the empty orchard");
    await until(p, () => __seen().length >= 1, null, 30000);
    assert.ok(await p.evaluate(() => __toast() >= 1));
  }, { mode: "window", cfg: cfg(EVENING), timeout: 120000 });

  for (const [name, at] of [["left end", 0], ["middle", 0.5], ["right end", 1]]) {
    h.test(`the tree at the ${name}: nobody walks or stands on it or on another`, async (p) => {
      await install(p, at);
      await until(p, () => __seen().length >= 1, null, 30000);
      const r = await p.evaluate(() => __paths(22000));
      assert.deepEqual(r.bad, []);
      assert.ok(r.most >= 4 && r.struck, JSON.stringify(r));
    }, { mode: "window", cfg: cfg(EVENING), timeout: 90000 });
  }

  h.test("dusk: the villagers walk in and bang, and no toast is on the tree", async (p) => {
    await install(p);
    await until(p, () => __seen("bearer").length === 1, null, 30000);
    await until(p, () => __seen().some((a) => __frame(a) === 7), null, 30000);
    await until(p, () => __seen().length === 0, null, 30000);
    assert.equal(await p.evaluate(() => __toast()), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("small hours: one grown-up, the robin asleep, no child", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").length === 1, null, 30000);
    const r = await p.evaluate(() => __paths(6000));
    assert.deepEqual(r.names, ["villager"]);
    assert.equal(await p.evaluate(() => { const b = __tree().querySelector(".wa-robin"), i = b.querySelector("img"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / parseFloat(b.style.width)); }), 1, "asleep");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  // who holds an umbrella: every free hand, nobody else
  const umbrellas = (p, want) => until(p, (want) => {
    const u = __seen().filter((a) => a.querySelector('[data-look="umbrella"]')).map((a) => a.dataset.sfActor).sort().join();
    const all = __seen().map((a) => a.dataset.sfActor);
    return u === want && all.includes("panner");
  }, want, 30000);
  h.test("rain: two umbrellas, the pans still struck", async (p) => {
    await install(p);
    await umbrellas(p, "bearer,singer");
    await until(p, () => __seen().some((a) => __frame(a) === 7), null, 30000);
  }, { mode: "window", cfg: cfg({ ...EVENING, condition: "rainy" }), timeout: 90000 });

  h.test("rain, later in the evening with three slices hung: still two umbrellas, the empty-handed villager's one of them", async (p) => {
    await install(p, null, [0, 1, 2]);
    await umbrellas(p, "singer,villager");
    assert.equal(await p.evaluate(() => __toast()), 3);
  }, { mode: "window", cfg: cfg({ ...EVENING, condition: "rainy" }), timeout: 90000 });

  h.test("rain in the small hours: the one grown-up holds an umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").length === 1 && !!__seen("villager")[0].querySelector('[data-look="umbrella"]'), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: true }), timeout: 60000 });

  h.test("phone: apart from each other and from the tree", async (p) => {
    await install(p);
    await until(p, () => __seen().length >= 1, null, 30000);
    const r = await p.evaluate(() => __paths(16000));
    assert.deepEqual(r.bad, []);
    assert.ok(r.most >= 3, JSON.stringify(r));
  }, { mode: "window", cfg: cfg(EVENING), viewport: PHONE, timeout: 90000 });

  const NO_CARDS = { tiles: "0", stack: "0" };
  for (const [name, query, viewport] of [["no cards", NO_CARDS, PHONE], ["no cards at 1280", NO_CARDS, undefined], ["one row of cards", { sections: "1", tiles: "2", stack: "0" }, PHONE]]) {
    h.test(`${name}: one tree fixed along the bottom, the villagers beside it, walking at the phone's px per second`, async (p) => {
      await install(p);
      await until(p, () => !!document.querySelector("#skyfolk-show .wa-ground[data-sf-fixed]"), null, 30000);
      await until(p, () => __seen().length >= 1, null, 30000);
      const r = await p.evaluate(() => __paths(14000));
      assert.deepEqual(r.bad, []);
      assert.ok(r.most >= 4, JSON.stringify(r));
      // the same speed in px per second at every width (70: a calm evening)
      assert.ok(r.v >= 5 && r.speed >= 60 && r.speed <= 80, JSON.stringify(r));
      assert.equal(await p.evaluate(() => T.decor("tree").length), 0, "not shown twice");
    }, { mode: "window", cfg: cfg(EVENING), viewport, query, timeout: 90000 });
  }
});
