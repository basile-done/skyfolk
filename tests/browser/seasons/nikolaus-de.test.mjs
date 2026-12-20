// Nikolaus on the mock dashboard: the doorstep with its two boots, the cat in
// the small hours, the children polishing in the evening of the 5th and
// finding the boots in the morning, St Nicholas and his helper at the door in
// the afternoon, and the farewell. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "nikolaus-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, extra = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...extra } });
const house = (p) => until(p, () => T.decor("doorstep").length >= 1, null, 15000);
const boots = (p) => p.evaluate(() => T.decor("doorstep")[0].querySelectorAll("[data-boot]").length);
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase]; });

describe("nikolaus-de", () => {
  h.test("the afternoon: the saint and his helper come to the door; the children come out, one after the other", async (p) => {
    await house(p);
    assert.equal(await boots(p), 2, "two boots");
    await until(p, (s) => document.querySelector(s), actor("bishop"), 15000);
    await until(p, (s) => document.querySelector(s), actor("rup"), 15000);
    await until(p, (s) => document.querySelector(s), actor("kid"), 30000);
    assert.deepEqual(await ctxOf(p), ["day", "afternoon"]);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s), actor("bishop")));
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 120000 });

  h.test("the evening of the 5th: a child comes out and polishes a boot", async (p) => {
    await house(p);
    await until(p, (s) => document.querySelector(s), actor("kid"), 20000);
    assert.deepEqual(await ctxOf(p), ["lead", "night"]);
  }, { mode: "window", cfg: cfg("lead", "cloudy", "night"), timeout: 90000 });

  h.test("the small hours of the 6th: the cat comes and no child is seen", async (p) => {
    await house(p);
    await until(p, (s) => document.querySelector(s), actor("cat"), 15000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("kid")), false);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: true }), timeout: 60000 });

  h.test("the morning of the 6th: the children find the boots full", async (p) => {
    await house(p);
    await until(p, (s) => document.querySelector(s), actor("kid"), 20000);
    await until(p, (s) => document.querySelector(s), actor("kid2"), 20000);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("dusk of the 6th: the saint walks on with his helper", async (p) => {
    await house(p);
    await until(p, (s) => document.querySelector(s), actor("bishop"), 20000);
    await until(p, (s) => document.querySelector(s), actor("rup"), 20000);
  }, { mode: "window", cfg: cfg("day", "cloudy", "dusk"), timeout: 90000 });

  h.test("on its real dates (5 Dec is the eve)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-05" } } });
});
