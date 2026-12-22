// Advent on the mock dashboard: the table at the window and the calendar on
// a card; the lit flames counted on the first and the fourth Sunday (never
// more than the Sunday's number, one more at one moment); the calendar's
// door, opened from the side it is on; the grown-up alone in the small hours;
// rain only in the pane, and no frost above freezing; nobody on a thing or
// on another; without cards at the bottom of the screen.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "advent-de";
const ON = { ...only(ID), shows: { cultures: ["germany"] } };
const cfg = (date, wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date, temperature: 7, condition: "cloudy", ...wx } });
const DAWN = { phase: "morning", rising: true }, EVENING = { phase: "night", rising: false, condition: "clear-night" }, SMALL = { phase: "night", rising: true, condition: "clear-night" };
// Watch every frame from the page's start: the flames shown, the doors, who
// is on screen, and any two that overlap (figures, the table, the calendar).
const install = (p) => p.evaluate(() => {
  const box = (e) => e.getBoundingClientRect();
  const visible = (e) => { for (let n = e; n && n.nodeType === 1; n = n.parentElement) if (+getComputedStyle(n).opacity < 0.5) return false; return true; };
  const tables = () => [...T.decor("advent"), ...document.querySelectorAll("#skyfolk-show [data-ad-table]")];
  const actors = (n) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)].filter(visible);
  const W = (window.__w = { flames: [], doors: [], kid: 0, parent: 0, hits: [], match: false, max: 0, feet: [], opening: null, kidNow: 0, kidLeft: 0, came: 0, parentNow: 0, nodes: 0, at0: [] });
  const tick = () => {
    const t = tables()[tables().length - 1];
    if (t) {
      if (!t.__adSeen) { t.__adSeen = true; W.nodes++; }
      const f0 = t.querySelector('[data-flame="0"]');
      if (f0) { const x = Math.round(box(f0).left); if (!W.at0.includes(x)) W.at0.push(x); }
      const n = t.querySelectorAll("[data-flame]").length;
      if (W.flames[W.flames.length - 1] !== n) W.flames.push(n);
      W.max = Math.max(W.max, n);
      if (t.querySelector('[data-flame="match"]')) W.match = true;
    }
    const c = T.decor("calendar");
    const img = c.length && c[c.length - 1].querySelectorAll("[data-doors]");
    if (img && img.length) { const d = +img[img.length - 1].dataset.doors; if (W.doors[W.doors.length - 1] !== d) W.doors.push(d); }
    const P = actors("parent"), K = actors("kid");
    // where the child and the calendar are as a door opens
    const door = c.length && c[c.length - 1].querySelector("[data-door-col]");
    if (!W.opening && door && K.length) {
      const a = box(K[0]), b = box(c[c.length - 1]);
      W.opening = { kid: [a.left, a.right], cal: [b.left, b.right], col: +door.dataset.doorCol };
    }
    if (P.length && !W.parentNow) W.came++;
    if (!K.length && W.kidNow) W.kidLeft++;
    W.parentNow = P.length;
    W.kidNow = K.length;
    W.parent = Math.max(W.parent, P.length);
    W.kid = Math.max(W.kid, K.length);
    const things = [...P, ...K, ...tables(), ...c];
    // a calendar on another card is visited by a jump: only those standing are compared
    const stand = things.filter((e) => !e.dataset.sfActor || !e.getAnimations().some((a) => a.playState === "running"));
    for (let i = 0; i < stand.length; i++) for (let j = i + 1; j < stand.length; j++) {
      const a = box(stand[i]), b = box(stand[j]);
      if (!stand[i].dataset.sfActor && !stand[j].dataset.sfActor) continue;
      if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 3 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 3) W.hits.push([stand[i].dataset.sfActor || "thing", stand[j].dataset.sfActor || "thing", Math.round(a.left), Math.round(b.left)]);
    }
    for (const e of [...P, ...K]) W.feet.push(box(e).bottom);
    requestAnimationFrame(tick);
  };
  tick();
});
const W = (p) => p.evaluate(() => window.__w);
// the count after the lighting, held a while
const lit = async (p, n) => {
  await until(p, (n) => window.__w.match && window.__w.flames[window.__w.flames.length - 1] === n && !document.querySelector('[data-flame="match"]'), n, 45000);
  await p.waitForTimeout(1500);
};

describe("Advent", () => {
  h.test("the first Sunday: no flame, then one, and never two; the grown-up and the child; the day's door opens, the child beside its half", async (p) => {
    await install(p);
    await lit(p, 1);
    await until(p, () => window.__w.doors[window.__w.doors.length - 1] === 3, null, 30000);
    const w = await W(p);
    assert.deepEqual(w.flames, [0, 1]);
    assert.equal(w.max, 1);
    assert.deepEqual(w.doors, [2, 3]);
    // the new door is in the calendar's half on the child's side, within reach
    const o = w.opening;
    assert.ok(o, "seen as it opens");
    const mid = (o.cal[0] + o.cal[1]) / 2, at = o.cal[0] + (3 + o.col * 4 + 1.5) * 2 - 2;
    const left = o.kid[1] <= mid;
    assert.ok(left ? at < mid : at > mid, JSON.stringify(o));
    assert.ok(Math.abs((left ? o.kid[1] : o.kid[0]) - at) < 30, JSON.stringify(o));
    assert.deepEqual([w.parent, w.kid], [1, 1]);
    assert.deepEqual(w.hits, []);
  }, { mode: "window", cfg: cfg("2028-12-03", DAWN), timeout: 120000 });

  h.test("the fourth Sunday's evening: three flames, then four, and never five; the day's door stands open", async (p) => {
    await install(p);
    await lit(p, 4);
    const w = await W(p);
    assert.deepEqual(w.flames, [3, 4]);
    assert.equal(w.max, 4);
    assert.deepEqual(w.doors, [19]);
    assert.deepEqual(w.hits, []);
  }, { mode: "window", cfg: cfg("2027-12-19", EVENING), timeout: 120000 });

  h.test("on a phone nobody stands on the table, the calendar or the other", async (p) => {
    await install(p);
    await lit(p, 2);
    await until(p, () => window.__w.kidLeft >= 1, null, 45000);
    assert.deepEqual((await W(p)).hits, []);
  }, { mode: "window", viewport: PHONE, cfg: cfg("2027-12-05", DAWN), timeout: 120000 });

  h.test("the small hours: one flame, then two; no child, the grown-up alone lights the candle", async (p) => {
    await install(p);
    await lit(p, 2);
    const w = await W(p);
    assert.deepEqual(w.flames, [1, 2]);
    assert.equal(w.max, 2);
    assert.equal(w.parent, 1);
    assert.equal(w.kid, 0);
    assert.deepEqual(w.doors, [4]);
  }, { mode: "window", cfg: cfg("2027-12-05", SMALL), timeout: 90000 });

  h.test("the first Sunday in November: the doors stay shut", async (p) => {
    await install(p);
    await lit(p, 1);
    await until(p, () => window.__w.kidLeft >= 1, null, 45000);
    assert.deepEqual((await W(p)).doors, [0]);
  }, { mode: "window", cfg: cfg("2027-11-28", DAWN), timeout: 120000 });

  h.test("rain at 7 °C: drops in the pane and no frost, no umbrella on the two, the flames as ever", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector("[data-fall='0']") || T.decor("advent").some((b) => b.querySelector("[data-fall='0']")), null, 30000);
    await lit(p, 3);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    assert.equal(await p.evaluate(() => !!document.querySelector("[data-frost]") || T.decor("advent").some((b) => b.querySelector("[data-frost]"))), false);
    assert.equal((await W(p)).max, 3);
  }, { mode: "window", cfg: cfg("2027-12-12", { ...DAWN, condition: "rainy" }), timeout: 120000 });

  h.test("no cards: the table stands at the bottom of the screen, the two beside it, and one more candle is lit", async (p) => {
    await install(p);
    await lit(p, 2);
    const w = await W(p);
    assert.deepEqual(w.flames, [1, 2]);
    assert.equal(await p.evaluate(() => T.decor("advent").length), 0);
    assert.equal(await p.evaluate(() => { const t = document.querySelector("[data-ad-table]"); return !!t && t.getBoundingClientRect().bottom > innerHeight - 20; }), true);
    assert.ok(w.feet.length && w.feet.some((y) => y > 700));
    assert.deepEqual(w.hits, []);
  }, { mode: "window", cfg: cfg("2027-12-05", DAWN), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("no cards, two sequences: one table stands through both, its flames where the first left them, none lit twice", async (p) => {
    await install(p);
    await lit(p, 2);
    await until(p, () => window.__w.came >= 2 && window.__w.kidLeft >= 2 && window.__w.parentNow === 0, null, 60000);
    const w = await W(p);
    assert.equal(w.nodes, 1, "one table, never made anew");
    assert.equal(w.at0.length, 1, `the first flame at one x: ${w.at0}`);
    assert.deepEqual(w.flames, [1, 2]);
    assert.equal(w.max, 2);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-ad-table]").length), 1);
  }, { mode: "window", cfg: cfg("2027-12-05", DAWN), query: { tiles: "0", stack: "0" }, timeout: 150000 });

  h.test("on its real date, switched on: 12 December 2027, the third Sunday", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.which]; }), [ID, "day", 2]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-12", condition: "sunny", phase: "morning", rising: true } }, timeout: 60000 });
});
