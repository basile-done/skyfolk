// Valentine's Day on the mock dashboard: on the 13th the table on a card,
// and the pile on it one card higher after a child's make; at dusk the
// bundle and the letterbox, a card posted; on the 14th the doves on a card
// all day, the letterbox at dawn and the card taken out, three children and
// the teacher at the teacher's table in the morning, Cupid flying over; the
// evening of the 13th in rain and the dawn of the 14th in snow; the real
// date with the show switched on. Scrolling, dialogs, teardown and
// every weather: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "valentines-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 6, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__f = (id) => { const b = T.decor(id)[0], el = b && b.querySelector("[data-f]"); return el ? +el.dataset.f : null; };
  // the frame a decoration's first picture shows (its strip moved left a frame's width per frame)
  window.__shown = (id) => { const b = T.decor(id)[0], img = b && b.querySelector("img"), m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1] / parseFloat(img.parentElement.parentElement.style.width)) + 0 : null; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
});

describe("Valentine's Day", () => {
  h.test("the 13th, morning: the table with two cards, then a child adds a third", async (p) => {
    await install(p);
    await until(p, () => __f("table") === 2, null, 20000);
    await until(p, () => __seen("kidA").length === 1 && __seen("parent").length === 1, null, 20000);
    await until(p, () => __f("table") === 3, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("doves").length), 0, "no doves on the 13th");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the 13th, dusk: the bundle on the table, a card posted in the letterbox", async (p) => {
    await install(p);
    await until(p, () => __f("table") === 7 && __f("letterbox") === 0, null, 20000);
    await until(p, () => __f("letterbox") === 1, null, 60000);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("the 13th, the evening in rain: the parent posts under an umbrella; the child at the table has none", async (p) => {
    await install(p);
    await until(p, () => __seen("kidA").length === 1 && __seen("parent").length === 1, null, 30000);
    const u = await p.evaluate(() => ["kidA", "parent"].map((k) => !!__seen(k)[0].querySelector('[data-look="umbrella"]')));
    assert.deepEqual(u, [false, true], "indoors at the table no umbrella; out to the letterbox under one");
  }, { mode: "window", cfg: cfg("lead", { condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("the 14th, dawn in snow: snow on the doves and on top of the letterbox", async (p) => {
    await install(p);
    await until(p, () => T.decor("doves").length === 1 && __f("letterbox") != null, null, 20000);
    assert.ok(await p.evaluate(() => !!T.decor("doves")[0].querySelector("[data-snow]")), "the doves' snow");
    assert.ok(await p.evaluate(() => __shown("letterbox") >= 3), "the letterbox with its row of snow");
    await until(p, () => __seen("friend").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "dawn", rising: true, temperature: -3 }), timeout: 90000 });

  h.test("the 14th, morning: the doves on a card; three children and the teacher at the teacher's table, cards laid on it", async (p) => {
    await install(p);
    await until(p, () => T.decor("doves").length === 1 && __f("table") === 8, null, 20000);
    await until(p, () => ["kidA", "kidB", "kidC", "teacher"].every((k) => __seen(k).length === 1), null, 40000);
    await until(p, () => __f("table") >= 9, null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true, temperature: 12 }), timeout: 150000 });

  h.test("the 14th, dawn: the card taken from the letterbox; Cupid flies over", async (p) => {
    await install(p);
    await until(p, () => __f("letterbox") === 1 && T.decor("doves").length === 1, null, 20000);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="cupid"]'), null, 20000);
    await until(p, () => __seen("friend").length === 1, null, 30000);
    await until(p, () => __f("letterbox") === 2, null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn", rising: true }), timeout: 180000 });

  h.test("the 14th, the evening: the doves asleep; the elderly couple open the heart box first", async (p) => {
    await install(p);
    await until(p, () => T.decor("doves").length === 1, null, 20000);
    await until(p, () => __seen("elder").length === 1 && __seen("elderB").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("on its real dates: 13 February 2027 is the lead-up", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-13", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
