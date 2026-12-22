// Dužijanca on the mock dashboard: the girl plaits the wreath among the
// stooks; the loaf cools; the carriage waits before dawn; the wreath is set
// on his hat; the carriages pass at the foot of the screen; at dusk the
// couple carry the loaf and set it on the cloth; the ring turns in the
// evening. Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "duzijanca-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, preview) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The table's state as it is drawn now.
const table = () => (document.querySelector('[data-sf-decor="table"] [data-table]') || {}).dataset;

describe("duzijanca-rs", () => {
  h.test("13 August: the stooks and stubble; the girl plaits among them", async (p) => {
    await until(p, () => T.decor("stook").length === 1 && T.decor("wheat").length >= 1, null, 20000);
    await seen(p, actor("girl"));
    await seen(p, actor("girl") + ' [data-look="held"]');
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("14 August: the loaf cools on the cloth, the wreath on its peg", async (p) => {
    await until(p, () => T.decor("table").length === 1 && T.decor("peg").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-sf-decor="table"] [data-table]').dataset.table), "loaf");
    await seen(p, actor("girl"));
  }, { mode: "window", cfg: cfg("lead:1", { condition: "partlycloudy", phase: "morning" }), timeout: 60000 });

  h.test("before dawn: the carriage waits, a man with a lantern comes", async (p) => {
    await seen(p, actor("rig"));
    await seen(p, actor("man") + ' [data-look="lantern"]');
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the morning: the wreath is set on his hat", async (p) => {
    await seen(p, actor("bandas"));
    await seen(p, actor("bandasica"));
    await until(p, () => {
      const i = document.querySelector('#skyfolk-show [data-sf-actor="bandas"] img.st');
      const S = sfTest.season("duzijanca-rs").internals.sprites();
      return i && i.src === S.bandasBoth.url;
    }, null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the afternoon: the couple in front, the carriages behind, along the foot of the screen", async (p) => {
    await seen(p, actor("bandas"));
    await seen(p, actor("rig"));
    const ys = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="bandas"], #skyfolk-show [data-sf-actor="rig"]')].map((a) => [a.dataset.sfFixed !== undefined, a.getBoundingClientRect().bottom]));
    for (const [fixed, bottom] of ys) assert.ok(fixed && bottom > 700, `${fixed} ${bottom}`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("the dusk: the loaf is carried between them and set down on the cloth; nobody else is there", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-table]').dataset.table), "empty");
    await seen(p, actor("loaf"));
    const names = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor).sort());
    assert.deepEqual(names, ["bandas", "bandasica", "loaf"]);
    await until(p, () => (document.querySelector('[data-table]') || {}).dataset?.table === "loaf", null, 40000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="loaf"]') || +getComputedStyle(document.querySelector('#skyfolk-show [data-sf-actor="loaf"]')).opacity < 0.1, null, 10000);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("dusk in rain: the loaf under a cloth, carried and set down", async (p) => {
    await until(p, () => (document.querySelector('[data-table]') || {}).dataset?.table === "covered", null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("the evening: the ring turns, led in by the bandašica", async (p) => {
    await seen(p, actor("bandasica"));
    await seen(p, actor("kolo"));
    const frames = await p.evaluate(async () => {
      const out = new Set();
      for (let i = 0; i < 30; i++) {
        const img = document.querySelector('#skyfolk-show [data-sf-actor="kolo"] img.st');
        if (img) out.add(getComputedStyle(img).transform);
        await T.sleep(100);
      }
      return out.size;
    });
    assert.ok(frames > 3, `${frames} frames`);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("an evening in rain: the dance is under the arcade", async (p) => {
    await until(p, () => T.decor("arcade").length === 1, null, 20000);
    await seen(p, actor("kolo"));
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "night", rising: false }), timeout: 60000 });
});
