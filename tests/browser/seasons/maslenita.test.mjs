// Maslenița on the mock dashboard: the lead-up (the house and the plate, the
// cook's toss; Thursday's chain and arrow), the day (the young and the old
// meet on a card, then the haravod; at night by the lit window; no toss in a
// storm), the quiet Monday, its real dates, and the meeting along the bottom
// edge without cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "maslenita";
const SUNNY = { condition: "sunny", phase: "morning" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// actors of these names that can be seen now: shown (opacity > 0.5) and on the screen
const visible = (names) => [...document.querySelectorAll(names.map((n) => `#skyfolk-show [data-sf-actor="${n}"]`).join(","))].filter((a) => {
  const r = __rect(a);
  return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
});
const seen = (p, names, n = 1, timeout = 30000) => until(p, ({ names, n, src }) => (0, eval)(src)(names).length >= n, { names: [].concat(names), n, src: visible.toString() }, timeout);
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });
const frames = (p, id) => p.evaluate((id) => T.decor(id).map((b) => +b.dataset.frame), id);
// two actors of the pair within 24 px (centres) on the same y (on a card top or the bottom edge)
const met = (p, timeout) => until(p, (src) => {
  const list = (0, eval)(src)(["lad", "dancer", "elder", "cook"]).map((a) => __rect(a));
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j];
    if (Math.abs(a.bottom - b.bottom) < 4 && Math.abs((a.left + a.right) / 2 - (b.left + b.right) / 2) < 24) return true;
  }
  return false;
}, visible.toString(), timeout);

// count every time an element matching sel appears on the page (window.__seen)
const watchFor = (p, sel) => p.evaluate((sel) => {
  window.__seen = 0;
  new MutationObserver(() => { if (document.querySelector(sel)) window.__seen++; }).observe(document.documentElement, { subtree: true, childList: true });
}, sel);

describe("Maslenița", () => {
  h.test("lead-up, Monday: a house and a plate with one blin; the cook reaches a card top and tosses", async (p) => {
    await until(p, () => T.decor("houses").length >= 1 && T.decor("blini").length === 1, null, 20000);
    assert.deepEqual(await part(p), ["lead", 0]);
    assert.deepEqual(await frames(p, "blini"), [1]);
    await seen(p, "cook");
    await until(p, (s) => document.querySelector(s), actor("blin"), 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("lead-up, Thursday: four or more of the chain on the cards at once, and the arrow", async (p) => {
    await until(p, () => T.decor("blini").length === 1, null, 20000);
    assert.deepEqual(await part(p), ["lead", 3]);
    assert.deepEqual(await frames(p, "blini"), [4]);
    await seen(p, ["lad", "dancer", "elder"], 4, 45000);
    await until(p, (s) => document.querySelector(s), actor("strela"), 60000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:3`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day: the full stack; the young and the old meet on a card; then the haravod", async (p) => {
    await until(p, () => T.decor("blini").length >= 1, null, 20000);
    assert.deepEqual(await part(p), ["day", 0]);
    assert.ok((await frames(p, "blini")).every((f) => f === 8), "the full stack with butter");
    await met(p, 60000);
    await seen(p, ["lad", "dancer", "elder"], 4, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 150000 });

  h.test("the day at night: lit windows with a glow, the meeting, then the haravod; no boat or birds", async (p) => {
    await watchFor(p, `${actor("lotca")},${actor("pelicans")}`);
    await until(p, () => T.decor("houses").some((b) => b.querySelector(".glow")), null, 20000);
    await met(p, 60000);
    await seen(p, ["lad", "dancer", "elder"], 4, 60000);
    assert.equal(await p.evaluate(() => window.__seen), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 150000 });

  h.test("the day in a storm: the plate stays covered and no pancake is tossed; the meeting and the chain still cross", async (p) => {
    await watchFor(p, actor("blin"));
    await until(p, () => T.decor("blini").length >= 1, null, 20000);
    assert.ok((await frames(p, "blini")).every((f) => f === 10), "under the cloth");
    await met(p, 60000);
    await seen(p, ["lad", "dancer", "elder"], 3, 60000);
    assert.equal(await p.evaluate(() => window.__seen), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "morning" }), timeout: 150000 });

  h.test("the quiet Monday: the pan by the door, the empty plate, the cook with her broom; no notes", async (p) => {
    await until(p, () => T.decor("houses").length >= 1 && T.decor("blini").length === 1, null, 20000);
    assert.deepEqual(await part(p), ["after", 0]);
    await seen(p, ["cook", "elder"], 1, 40000);
    const r = await p.evaluate(() => ({ notes: [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === sfTest.season("maslenita").internals.sprites().note.url), plate: T.decor("blini").map((b) => +b.dataset.frame) }));
    assert.equal(r.notes, false);
    assert.ok(r.plate.every((f) => f === 11 || f === 0), JSON.stringify(r.plate));
  }, { mode: "window", cfg: cfg(`${ID}:after`, { condition: "cloudy", phase: "morning" }), timeout: 90000 });

  h.test("on its real dates (this show alone): 14 March 2027 is the day; 11 March is Thursday of Cheese Week", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-03-11", condition: "cloudy", phase: "morning" }));
    await until(p, () => { const b = sfTest.seasonFor(wb); return b && b.id === "maslenita" && b.part === "lead" && b.dayIndex === 3; }, null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-14", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  h.test("on a phone with no cards: the two still meet, along the bottom edge", async (p) => {
    await met(p, 60000);
  }, { mode: "window", viewport: PHONE, query: { tiles: "0" }, cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dusk" }), timeout: 90000 });
});
