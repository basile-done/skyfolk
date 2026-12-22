// mi-careme-fr on the mock dashboard: in the afternoon the group in red and
// black walks in step behind its drummers, people by the way clapping; at
// dusk it passes on, a lamp lit, and the last drum fades to an empty street;
// umbrellas only for free hands; nothing in the morning. Scrolling, dialogs,
// no cards, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mi-careme-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const real = (phase) => ({ ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } }, preview: { date: "2027-03-04", condition: "sunny", phase } });
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);

describe("mi-careme-fr", () => {
  h.test("the afternoon: drummers in front, shaker, conch and walkers behind, every step on one beat; people by the way clap", async (p) => {
    await until(p, () => T.decor("mc-crowd").length >= 2, null, 15000);
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("walker"), 30000);
    assert.equal(await count(p, actor("drummer")), 3);
    assert.equal(await count(p, actor("shaker")), 1);
    assert.equal(await count(p, actor("conch")), 1);
    assert.equal(await count(p, `${actor("conch")} [data-look="call"]`), 1, "the conch is blown");
    // the order on the route: every drummer was sent off before anyone behind
    const order = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor));
    assert.deepEqual(order, ["drummer", "drummer", "drummer", "shaker", "conch", "walker", "walker", "walker"]);
    // in step: every walking frame cycle runs on the same clock
    await until(p, () => {
      const t = [...document.querySelectorAll("#skyfolk-show [data-sf-actor] img.st")].flatMap((i) => i.getAnimations().filter((a) => a.effect.getTiming().iterations === Infinity));
      return t.length >= 3 && t.every((a) => a.startTime === 0 && a.effect.getTiming().duration === 520);
    }, null, 20000);
    // a clap: an onlooker's frame changes from standing
    await until(p, () => T.decor("mc-crowd").some((b) => /translateX\(-(1|2)\d\d/.test((b.querySelector("[data-spot] img") || { style: {} }).style.transform || "")), null, 40000);
    assert.equal(await p.evaluate(() => T.decor("mc-lamp").length), 0, "no lamp by day");
  }, { mode: "window", cfg: cfg("sunny", "afternoon"), timeout: 120000 });

  h.test("dusk: the group passes on, the people go home, the last drum fades and the lamp is left over an empty street", async (p) => {
    await until(p, () => T.decor("mc-lamp").length === 1, null, 15000);
    await until(p, (s) => !!document.querySelector(s), actor("lastdrum"), 30000);
    await until(p, (s) => { const a = document.querySelector(s); return !!a && +getComputedStyle(a.firstElementChild).opacity < 0.05; }, actor("lastdrum"), 60000);
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]:not([data-sf-actor='lastdrum'])") && T.decor("mc-crowd").every((b) => +getComputedStyle(b).opacity < 0.05), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("mc-lamp").length), 1, "the lamp stays");
  }, { mode: "window", cfg: cfg("clear-night", "dusk", { rising: false }), timeout: 150000 });

  h.test("rain: umbrellas for the walkers, none for a drum, the shaker or the conch", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("walker"), 30000);
    assert.equal(await count(p, `${actor("walker")} [data-look="umbrella"]`), 3);
    for (const who of ["drummer", "shaker", "conch"]) assert.equal(await count(p, `${actor(who)} [data-look="umbrella"]`), 0, who);
    assert.ok(await p.evaluate(() => T.decor("mc-crowd").some((b) => b.querySelector("[data-umb]"))), "the people by the way too");
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 90000 });

  h.test("on its real date, 4 March 2027: it plays in the afternoon", async (p) => {
    await until(p, (s) => !!document.querySelector(s), actor("drummer"), 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "afternoon"]);
  }, { mode: "window", cfg: real("afternoon"), timeout: 90000 });

  for (const phase of ["morning", "night"]) {
    h.test(`on its real date, ${phase}: nothing plays`, async (p) => {
      await new Promise((r) => setTimeout(r, 7000));
      assert.equal(await count(p, "#skyfolk-show [data-sf-actor]"), 0);
      assert.equal(await p.evaluate(() => T.decor("mc-crowd").length + T.decor("mc-lamp").length), 0);
    }, { mode: "window", cfg: real(phase), timeout: 60000 });
  }
});
