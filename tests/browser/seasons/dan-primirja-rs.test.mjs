// Dan primirja on the mock dashboard: the dried plant and the badge pinned
// in a doorway on the 10th; on the 11th the plant turning green with the
// rain, in flower at dusk while the person passes once; what the date has
// seen stays.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
// the plant's stage as drawn (null before it stands)
const stage = () => { const e = T.decor("ramonda")[0]; return e ? +e.dataset.frame : null; };
const at = (n) => { const e = T.decor("ramonda")[0]; return !!e && +e.dataset.frame === n; };
const person = () => !!T.stage()?.querySelector('[data-sf-actor="person"]');
const doorway = () => T.decor("doorway").length === 1;
const pv = (part, condition, phase) => ({ mode: "window", cfg: { seasonal_preview: `dan-primirja-rs:${part}`, preview: { condition, phase, temperature: 8 } } });

describe("dan-primirja-rs", () => {
  h.test("10 November: the plant dried on its rock, and a person in a doorway pins the badge on", async (p) => {
    await until(p, person, null, 20000);
    await until(p, doorway, null, 5000);
    assert.equal(await p.evaluate(stage), 0);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
  }, pv("lead", "sunny", "morning"));

  h.test("11 November in rain: dried first, then green", async (p) => {
    await until(p, at, 0, 15000);
    await until(p, at, 3, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
  }, pv("day", "rainy", "morning"));

  h.test("11 November at dusk: in flower, and the person passes with the badge", async (p) => {
    await until(p, at, 4, 30000);
    await until(p, person, null, 20000);
  }, pv("day", "sunny", "dusk"));

  h.test("11 November, a sunny morning: it stays dried, and nobody comes", async (p) => {
    await until(p, at, 0, 15000);
    await p.waitForTimeout(6000);
    assert.equal(await p.evaluate(stage), 0);
    assert.equal(await p.evaluate(person), false);
  }, pv("day", "sunny", "morning"));

  h.test("in the evening it is green already, on its real date", async (p) => {
    await until(p, at, 4, 20000);
  }, { mode: "window", cfg: { ...only("dan-primirja-rs"), preview: { date: "2027-11-11", condition: "clear-night", phase: "night" } } });
});
