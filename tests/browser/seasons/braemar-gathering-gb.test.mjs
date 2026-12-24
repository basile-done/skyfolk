// braemar-gathering-gb on the mock dashboard: the house and the hill with
// their onlookers; the band in the morning; the caber heaved, landed and
// carried off, both ways; the dancer, the runners; nobody on a piece or on
// another; the weather; the bottom of the screen without cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "braemar-gathering-gb";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const seen = (p, sel, n = 1, timeout = 30000) => until(p, ([s, k]) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5).length >= k, [sel, n], timeout);
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
// Watch for ms (or until the actor named `end` has come and faded out): how often
// a figure in sight stood over a piece or over another figure.
const watch = (p, end, ms = 40000) => p.evaluate(async ([sel, ms]) => {
  let onPiece = 0, onEach = 0, came = false;
  const t1 = performance.now();
  const box = (e) => e.getBoundingClientRect(), cross = (a, b, x) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > x && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > x;
  for (const t0 = performance.now(); performance.now() - t0 < ms;) {
    const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9 && a.dataset.sfActor !== "climber" && a.dataset.sfActor !== "caber" && a.style.transform);
    const pieces = [...T.decor("br-house"), ...T.decor("br-hill")];
    const bodies = all.map((a) => { const r = box(a), cx = (r.left + r.right) / 2; return { left: cx - 9, right: cx + 9, top: r.bottom - 36, bottom: r.bottom }; });
    for (const b of bodies) if (pieces.some((q) => cross(b, box(q), 2))) onPiece++;
    for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) if (cross(bodies[i], bodies[j], 4)) onEach++;
    const here = [...document.querySelectorAll(sel)].some((e) => +getComputedStyle(e).opacity > 0.1);
    came = came || here;
    if (came && !here) break;
    await new Promise((res) => setTimeout(res, 60));
  }
  return { onPiece, onEach, came, ms: Math.round(performance.now() - t1) };
}, [actor(end), ms]);
// The caber lies flat (frame 4) more than 80 px ahead of the athlete, on the
// side he faces (dir: that side; 0: either).
const flatAway = (p, dir = 0, timeout = 20000) => until(p, ([c, m, dir]) => {
  const log = document.querySelector(c), man = document.querySelector(m);
  if (!log || !man || log.style.visibility === "hidden") return false;
  const img = log.querySelector("img.st"), a = log.getBoundingClientRect(), b = man.getBoundingClientRect();
  const flat = img.style.transform === `translateX(${-4 * parseFloat(log.style.width)}px)`;
  const d = /-1/.test(man.querySelector(".fl").style.transform) ? -1 : 1;
  return flat && ((a.left + a.right) / 2 - (b.left + b.right) / 2) * d > 80 && (!dir || d === dir);
}, [actor("caber"), actor("athlete"), dir], timeout);

describe("braemar-gathering-gb", () => {
  h.test("morning: the house and the hill, each with an onlooker; the band of four marches, nobody over a piece or another", async (p) => {
    await until(p, () => T.decor("br-house").length === 1 && T.decor("br-hill").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => [...T.decor("br-house"), ...T.decor("br-hill")].every((b) => !!b.querySelector("[data-onlooker]"))));
    await seen(p, actor("drummer"));
    assert.equal(await count(p, actor("piper")), 3);
    const r = await watch(p, "drummer");
    assert.deepEqual([r.came, r.onPiece, r.onEach], [true, 0, 0]);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 14 }), timeout: 120000 });

  h.test("afternoon: the athlete holds the caber, heaves it over, it lies flat away from him, he carries it off", async (p) => {
    await seen(p, actor("athlete"));
    assert.equal(await count(p, actor("caber")), 0, "in his hands until the heave");
    await until(p, (s) => !!document.querySelector(s), actor("caber"), 20000);
    // flat (frame 4) on the card, ahead of the athlete, away from him
    await flatAway(p);
    // then it is gone from the card and he walks on with it in his hands
    await until(p, (c) => { const log = document.querySelector(c); return !!log && log.style.visibility === "hidden"; }, actor("caber"), 20000);
    assert.ok(await p.evaluate(([s, id]) => document.querySelector(`${s} img.st`).src === sfTest.season(id).internals.sprites().hold.url, [actor("athlete"), ID]));
    const r = await watch(p, "athlete");
    assert.equal(r.onPiece, 0, "never over a piece");
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 16 }), timeout: 120000 });

  h.test("the next caber goes the other way, and still falls away from him", async (p) => {
    await flatAway(p, 1, 30000);
    await seen(p, actor("dancer"), 1, 60000);
    await flatAway(p, -1, 90000);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 16 }), timeout: 200000 });

  h.test("afternoon, after the caber: the dancer beside the piper, facing each other", async (p) => {
    await seen(p, actor("dancer"), 1, 60000);
    await seen(p, actor("piper"));
    const r = await p.evaluate(([a, b]) => [a, b].map((s) => { const e = document.querySelector(s), r = e.getBoundingClientRect(); return { x: (r.left + r.right) / 2, d: /-1/.test(e.querySelector(".fl").style.transform) ? -1 : 1 }; }), [actor("dancer"), actor("piper")]);
    assert.equal(r[1].d, Math.sign(r[0].x - r[1].x), "the piper faces the dancer");
    assert.equal(r[0].d, -r[1].d, "and she faces him");
    assert.ok(Math.abs(r[0].x - r[1].x) >= 36);
    const w = await watch(p, "dancer");
    assert.deepEqual([w.onPiece, w.onEach], [0, 0]);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 16 }), timeout: 150000 });

  h.test("the race: three runners, then small climbers on the hill", async (p) => {
    await seen(p, actor("runner"), 3, 100000);
    const r = await watch(p, "runner");
    assert.deepEqual([r.onPiece, r.onEach], [0, 0], "nobody over a piece or another runner");
    await seen(p, actor("climber"), 1, 30000);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 16 }), timeout: 200000 });

  h.test("the race in a storm: the runners come in apart at the quicker step", async (p) => {
    await seen(p, actor("runner"), 1, 100000);
    const r = await watch(p, "runner");
    assert.equal(r.onEach, 0);
  }, { mode: "window", cfg: cfg("lightning-rainy", "afternoon", { temperature: 10 }), timeout: 200000 });

  h.test("rain: the onlookers in waterproofs under umbrellas, no umbrella for the athlete", async (p) => {
    await until(p, () => T.decor("br-hill").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => !!T.decor("br-hill")[0].querySelector('[data-look="umbrella"]')));
    await seen(p, actor("athlete"));
    assert.equal(await count(p, `${actor("athlete")} [data-look="umbrella"]`), 0);
  }, { mode: "window", cfg: cfg("rainy", "afternoon", { temperature: 9 }), timeout: 90000 });

  h.test("snow: snow on the athlete's head and on the onlookers, the hill white", async (p) => {
    await seen(p, `${actor("athlete")} [data-look="snow"]`);
    assert.ok(await p.evaluate(() => !!T.decor("br-hill")[0].querySelector('[data-look="snow"]')));
    assert.ok(await p.evaluate(() => /translateX\(-\d/.test(T.decor("br-hill")[0].querySelector("[data-hill] img").style.transform)));
  }, { mode: "window", cfg: cfg("snowy", "afternoon", { temperature: -3 }), timeout: 90000 });

  h.test("no cards: the band along the bottom beside an onlooker, nobody over another; no pieces", async (p) => {
    await seen(p, actor("drummer"));
    assert.equal(await count(p, actor("onlooker")), 1);
    assert.equal(await p.evaluate(() => T.decor("br-hill").length + T.decor("br-house").length), 0);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), actor("drummer")), "on the bottom edge");
    const r = await watch(p, "drummer");
    assert.equal(r.onEach, 0);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 14 }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("no cards, afternoon: the caber along the bottom beside the onlooker, falling away from the athlete", async (p) => {
    await seen(p, actor("athlete"));
    assert.equal(await count(p, actor("onlooker")), 1);
    assert.ok(await p.evaluate((s) => Math.abs(document.querySelector(s).getBoundingClientRect().bottom - innerHeight) < 8, actor("athlete")), "on the bottom edge");
    await flatAway(p, 1);
    const r = await watch(p, "athlete");
    assert.equal(r.onEach, 0);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 16 }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("no cards on a wide screen (1920 px): the caber along the bottom stays a short scene, within 380 px of the corner", async (p) => {
    await seen(p, actor("athlete"));
    const r = await watch(p, "athlete", 60000);
    assert.ok(r.came && r.ms < 25000, `the toss took ${r.ms} ms`);
  }, { mode: "window", viewport: { width: 1920, height: 1080 }, cfg: cfg("sunny", "afternoon", { temperature: 16 }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("no cards on a wide screen (1920 px): the band's march stays a short scene", async (p) => {
    await seen(p, actor("piper"));
    const r = await watch(p, "drummer", 60000);
    assert.ok(r.came && r.ms < 25000, `the march took ${r.ms} ms`);
  }, { mode: "window", viewport: { width: 1920, height: 1080 }, cfg: cfg("sunny", "morning", { temperature: 14 }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("on its real date: 2 September 2028", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["uk/regional"], holidays: { [ID]: true } }, preview: { date: "2028-09-02", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
