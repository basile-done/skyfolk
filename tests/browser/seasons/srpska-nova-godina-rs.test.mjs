// Srpska nova godina on the mock dashboard: by day on 13 January the stage
// goes up; in the evening a crowd stands on the square under lit lamps and
// late arrivals walk in; before dawn there is a quiet street; on the 14th
// people embrace at midnight and a family is still up; the tray of breads
// comes out of the range onto the table; in the afternoon the oak ends go on
// the embers where no one walks; in the evening the square is empty and the
// stage comes down. Scrolling, dialogs, keep-clear and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "srpska-nova-godina-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, preview) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview });
const there = (p, sel, timeout = 30000) => until(p, (s) => !!document.querySelector(s), sel, timeout);
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
const SQUARE = '[data-sf-decor="square"]';

describe("srpska-nova-godina-rs", () => {
  h.test("13 January by day: two people carry planks and the stage rises", async (p) => {
    await there(p, actor("worker"));
    await there(p, `${SQUARE} [data-stage="3"]`, 60000);
    assert.equal(await count(p, `${SQUARE} [data-p]`), 0, "no crowd yet");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("13 January in the evening: the crowd, the players, the lit lamps, a knot elsewhere, late arrivals", async (p) => {
    await there(p, `${SQUARE} [data-p]`);
    assert.ok((await count(p, `${SQUARE} [data-p]`)) >= 15, "a crowd");
    assert.equal(await count(p, `${SQUARE} [data-player]`), 3);
    assert.ok((await count(p, `${SQUARE} [data-bulb] .glow`)) >= 4, "lit lamps");
    assert.ok((await count(p, '[data-sf-decor="knot"] [data-p]')) >= 3, "more people on another card");
    await there(p, actor("neighbour"));
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("13 January in rain: umbrellas over the crowd", async (p) => {
    await there(p, `${SQUARE} [data-umbrella]`);
    assert.ok((await count(p, `${SQUARE} [data-umbrella]`)) >= 5);
  }, { mode: "window", cfg: cfg("lead", { condition: "rainy", phase: "night", rising: false }), timeout: 60000 });

  h.test("before dawn on the 13th: a quiet street, one passer-by, no crowd", async (p) => {
    await there(p, actor("neighbour"));
    await there(p, '[data-sf-decor="knot"] [data-house]');
    assert.equal(await count(p, "[data-sf-decor] [data-p]"), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("midnight: people embrace on the square; a family is still up", async (p) => {
    await there(p, `${SQUARE} [data-p]`);
    await there(p, `${SQUARE} [data-hug]`);
    await there(p, '[data-sf-decor="room"]');
    await there(p, actor("neighbour"));
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the morning: the tray of breads goes from the range to the table", async (p) => {
    await there(p, '[data-sf-decor="kitchen"] [data-range="0"]');
    assert.equal(await count(p, "[data-tray]"), 0, "not out yet");
    await there(p, actor("baker"));
    await there(p, '[data-sf-decor="kitchen"] [data-range="1"]');
    await there(p, '[data-sf-decor="kitchen"] [data-tray]', 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the afternoon: the breads on the table; the oak ends on the embers, with no one on that card", async (p) => {
    await there(p, '[data-sf-decor="kitchen"] [data-tray]');
    await there(p, actor("family"));
    await there(p, '[data-sf-decor="hearth"] [data-oak="1"]', 60000);
    const near = await p.evaluate(async () => {
      let hits = 0;
      for (let i = 0; i < 80; i++) {
        const f = document.querySelector('[data-sf-decor="hearth"] [data-oak]').getBoundingClientRect();
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          const r = a.getBoundingClientRect();
          if (+getComputedStyle(a).opacity > 0.5 && r.left < f.right && r.right > f.left && r.top < f.bottom && r.bottom > f.top) hits++;
        }
        await T.sleep(100);
      }
      return hits;
    });
    assert.equal(near, 0);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("the evening of the 14th: no crowd, the stage comes down", async (p) => {
    await there(p, actor("worker"));
    await there(p, `${SQUARE} [data-stage="0"]`, 60000);
    assert.equal(await count(p, "[data-sf-decor] [data-p]"), 0);
    assert.equal(await count(p, `${SQUARE} [data-bulb]`), 0, "the strings gone");
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), timeout: 90000 });

  h.test("on its real dates: 13 January 2027 is the welcome, the 14th the day", async (p) => {
    await there(p, SQUARE);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-01-14", condition: "sunny", phase: "morning" }));
    await there(p, '[data-sf-decor="kitchen"]', 90000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-13", condition: "clear-night", phase: "night" } }, timeout: 150000 });
});
