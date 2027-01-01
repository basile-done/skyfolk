// tucanijada-rs on the mock dashboard: the day before the grandmother and the
// boy in the kitchen, and the hen in the small hours; on Easter Sunday the
// contest in the afternoon, the walk at dawn, the cup at night; no umbrella in
// the rain; a walk along the bottom without a wide card; and a scene stopped
// halfway leaves no error.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "tucanijada-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, name, timeout = 30000) => until(p, (s) => document.querySelector(s), actor(name), timeout);
const names = (p) => p.evaluate(() => [...new Set([...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor))]);

describe("tucanijada-rs", () => {
  h.test("the day before, in the afternoon: the grandmother and the boy at the kitchen table", async (p) => {
    await seen(p, "gran");
    await seen(p, "boy");
    assert.ok((await names(p)).includes("table"));
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon"), timeout: 60000 });

  h.test("the day before, in the small hours: only a hen", async (p) => {
    await seen(p, "hen");
    const n = await names(p);
    assert.ok(!n.includes("gran") && !n.includes("boy"));
  }, { mode: "window", cfg: cfg("lead:0", "clear-night", "night", { rising: true }), timeout: 60000 });

  h.test("Easter Sunday afternoon: the judge at the table, two players and the hen", async (p) => {
    await seen(p, "judge");
    await seen(p, "gran");
    await seen(p, "young");
    await seen(p, "hen");
  }, { mode: "window", cfg: cfg("day:0", "sunny", "afternoon"), timeout: 60000 });

  h.test("the rain: nobody carries an umbrella, and a stop halfway leaves no error", async (p) => {
    await seen(p, "gran");
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    await p.evaluate(() => window.scrollBy(0, 300));
    await p.waitForTimeout(2000);
    assert.deepEqual(p.errs, []);
  }, { mode: "window", cfg: cfg("day:0", "rainy", "afternoon"), timeout: 60000 });

  h.test("Sunday dawn: the boy, the grandmother and the hen on the way", async (p) => {
    await seen(p, "boy");
    await seen(p, "gran");
    await seen(p, "hen");
  }, { mode: "window", cfg: cfg("day:0", "sunny", "dawn"), timeout: 60000 });

  h.test("Sunday night: the hen and the cup", async (p) => {
    await seen(p, "cup");
    await seen(p, "hen");
  }, { mode: "window", cfg: cfg("day:0", "clear-night", "night"), timeout: 60000 });
});
