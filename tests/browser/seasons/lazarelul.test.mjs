// Lăzărelul on the mock dashboard: the rehearsal day (the line sorting
// itself by height, the clothes line, the leader's kerchief), the day
// (the gates, the host and a gift into the basket; the home cloth and the
// share-out by one lantern; umbrellas for every second girl; snow), the
// quiet day after (two girls, the dress on the line, the basket empty), its
// real dates, and the stroll along the bottom edge without cards. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lazarelul";
const SUNNY = { condition: "sunny", phase: "afternoon" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const GIRLS = '#skyfolk-show [data-sf-actor="buianciu"], #skyfolk-show [data-sf-actor="girl"]';
// actors matching sel that can be seen now: shown (opacity > 0.5) and on the screen
const seen = (p, sel, n = 1, timeout = 30000) => until(p, ({ sel, n }) => [...document.querySelectorAll(sel)].filter((a) => {
  const r = __rect(a);
  return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
}).length >= n, { sel, n }, timeout);
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);

describe("Lăzărelul", () => {
  h.test("lead-up at dawn: the girls arrive out of order and end with the heights stepping down behind the tallest; the clothes line airs", async (p) => {
    assert.deepEqual(await part(p), ["lead", 0]);
    await seen(p, GIRLS, 3, 40000);
    await until(p, (sel) => {
      const vis = [...document.querySelectorAll(sel)].filter((a) => +getComputedStyle(a).opacity > 0.5);
      if (vis.length < 3) return false;
      const lead = document.querySelector('#skyfolk-show [data-sf-actor="buianciu"]'), d = /scaleX\(-1\)/.test(lead.fl ? lead.fl.style.transform : lead.querySelector(".fl").style.transform) ? -1 : 1;
      const at = (a) => { const r = __rect(a); return { x: (r.left + r.right) / 2, h: r.height, y: r.bottom }; };
      const pts = vis.map(at);
      if (Math.max(...pts.map((q) => q.y)) - Math.min(...pts.map((q) => q.y)) > 8) return false; // on one card
      pts.sort((a, b) => d * (b.x - a.x)); // front first
      return pts.every((q, i) => i === 0 || q.h < pts[i - 1].h);
    }, GIRLS, 45000);
    assert.equal(await count(p, '#skyfolk-show [data-sf-actor="host"]'), 0, "no host before the day");
    assert.equal(await p.evaluate(() => T.decor("yards").length), 0);
    await until(p, () => T.decor("dress-line").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("dress-line")[0].dataset.frame), "1");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dawn" }), timeout: 90000 });

  h.test("lead-up at dusk: the leader puts on her kerchief; beads on every girl; the line full of dress", async (p) => {
    await seen(p, '#skyfolk-show [data-sf-actor="buianciu"]');
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="buianciu"] [data-look="kerchief"]')));
    await until(p, () => { const k = document.querySelector('#skyfolk-show [data-sf-actor="buianciu"] [data-look="kerchief"]'); return k && +getComputedStyle(k).opacity > 0.9; }, null, 45000);
    assert.equal(await count(p, '#skyfolk-show [data-look="beads"]'), await count(p, GIRLS));
    await until(p, () => T.decor("dress-line").some((b) => b.dataset.frame === "2"), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the day, afternoon: gates on the cards, the host, a chain of six behind the leader; a gift flies and the basket fills", async (p) => {
    await until(p, () => T.decor("yards").length >= 1, null, 20000);
    await seen(p, '#skyfolk-show [data-sf-actor="host"]');
    await seen(p, GIRLS, 4, 40000);
    assert.equal(await count(p, GIRLS), 6, "six girls on a wide screen");
    const start = await p.evaluate(() => +document.querySelector('#skyfolk-show [data-sf-actor="buianciu"] [data-look="basket"]').dataset.frame);
    assert.equal(start, 1, "the afternoon basket starts with one egg");
    await until(p, () => document.querySelector('#skyfolk-show [data-lz="gift"]'), null, 45000);
    await until(p, () => { const b = document.querySelector('#skyfolk-show [data-sf-actor="buianciu"] [data-look="basket"]'); return b && +b.dataset.frame >= 2; }, null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("the day, night: the home cloth, exactly one light, an egg for every girl", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 20000);
    await seen(p, GIRLS, 4, 40000);
    assert.equal(await count(p, "#skyfolk-show .glow"), 1, "only the leader's lantern");
    await until(p, (sel) => { const g = [...document.querySelectorAll(sel)]; return g.length >= 4 && g.every((a) => +(a.dataset.lzEggs || 0) >= 1); }, GIRLS, 60000);
    assert.equal(await count(p, '#skyfolk-show [data-sf-actor="host"]'), 0, "no host at night");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 120000 });

  h.test("the day, dawn: the girls gather at the home cloth, then the first egg at a gate", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 20000);
    await until(p, () => { const b = document.querySelector('#skyfolk-show [data-sf-actor="buianciu"] [data-look="basket"]'); return b && +b.dataset.frame >= 1; }, null, 80000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn" }), timeout: 120000 });

  h.test("the day, dusk: the last yard, then home; the basket goes down on the cloth", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 20000);
    await until(p, () => T.decor("home").some((b) => b.dataset.frame === "1"), null, 100000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dusk" }), timeout: 150000 });

  h.test("the day in rain: umbrellas for half the chain, rounded up", async (p) => {
    await seen(p, '#skyfolk-show [data-sf-actor="buianciu"]');
    const r = await p.evaluate((sel) => ({ n: document.querySelectorAll(sel).length, u: [...document.querySelectorAll(sel)].filter((a) => a.querySelector('[data-look="umbrella"]')).length }), GIRLS);
    assert.equal(r.u, Math.ceil(r.n / 2), JSON.stringify(r));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "morning" }), timeout: 60000 });

  h.test("the day in snow: caps on the cards, snow on every girl's head", async (p) => {
    await seen(p, '#skyfolk-show [data-sf-actor="buianciu"]');
    assert.ok((await p.evaluate(() => T.decor("snow-caps").length)) >= 2);
    const r = await p.evaluate((sel) => [...document.querySelectorAll(sel)].every((a) => a.querySelector('[data-look="snow"]')), GIRLS);
    assert.equal(r, true);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "afternoon" }), timeout: 60000 });

  h.test("the quiet day after: the leader and the smallest in everyday dress, the dress on the line, the basket empty on the home cloth", async (p) => {
    assert.deepEqual(await part(p), ["after", 0]);
    await seen(p, '#skyfolk-show [data-sf-actor="buianciu"]');
    await until(p, () => T.decor("home").some((b) => b.dataset.frame === "3"), null, 20000);
    await until(p, () => T.decor("dress-line").some((b) => b.dataset.frame === "2"), null, 20000);
    assert.equal(await count(p, GIRLS), 2);
    assert.equal(await count(p, '#skyfolk-show [data-look="basket"]'), 0, "the basket is on the cloth, not carried");
    assert.equal(await count(p, '#skyfolk-show [data-sf-actor="host"]'), 0);
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 60000 });

  h.test("on its real dates (this show alone): 23 April 2027 is the lead-up, 24 April the day, 25 April the afterglow, 26 April nothing", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "lead", 0]);
    await p.evaluate(() => wb.setPreview({ date: "2027-04-24", condition: "cloudy", phase: "morning" }));
    await until(p, () => { const b = sfTest.seasonFor(wb); return b && b.part === "day"; }, null, 10000);
    await p.evaluate(() => wb.setPreview({ date: "2027-04-25", condition: "cloudy", phase: "morning" }));
    await until(p, () => { const b = sfTest.seasonFor(wb); return b && b.part === "after"; }, null, 10000);
    await p.evaluate(() => wb.setPreview({ date: "2027-04-26", condition: "cloudy", phase: "morning" }));
    await until(p, () => !sfTest.seasonFor(wb), null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-23", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  h.test("on a phone with no cards: the chain and the host along the bottom edge", async (p) => {
    await seen(p, '#skyfolk-show [data-sf-actor="buianciu"]');
    await seen(p, '#skyfolk-show [data-sf-actor="host"]');
    const r = await p.evaluate(() => { const a = document.querySelector('#skyfolk-show [data-sf-actor="host"]'), b = __rect(a); return { fixed: "sfFixed" in a.dataset, bottom: Math.round(innerHeight - b.bottom) }; });
    assert.equal(r.fixed, true);
    assert.ok(r.bottom <= 4, JSON.stringify(r));
    assert.equal(await p.evaluate(() => T.decor("yards").length), 0);
  }, { mode: "window", viewport: PHONE, query: { tiles: "0" }, cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "morning" }), timeout: 90000 });
});
