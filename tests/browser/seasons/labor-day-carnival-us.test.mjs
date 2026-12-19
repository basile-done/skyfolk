// Labor Day Carnival on the mock dashboard: J'Ouvert in the small hours
// (the rack and its players, painted revellers; no truck, masquerader or
// bearer); the morning's parade (the truck, the bearer's pole flag, the
// fan, the crowd's hand flags); the afternoon's flags in turn; rain
// (no umbrella over a flag, none for the band, no fan); snow on the truck;
// the walk home with feathers at dusk; the pan and its listener in the
// evening; the real date. Scrolling, dialogs, keep-clear and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "labor-day-carnival-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-06-01", temperature: 24, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__any = (name) => document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`).length;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});

describe("labor-day-carnival-us", () => {
  h.test("small hours: J'Ouvert, the rack with its players and painted revellers; no truck, masquerader or bearer", async (p) => {
    await install(p);
    await until(p, () => __seen("reveller").length >= 1, null, 30000);
    assert.ok(await p.evaluate(() => __seen("reveller").every((a) => a.querySelector('[data-look="paint"]'))), "paint on every reveller");
    await until(p, () => __seen("rack").length === 1, null, 30000);
    const banned = await p.evaluate(async () => { let n = 0; for (let t = 0; t < 8000; t += 200) { n += __any("truck") + __any("masquerader") + __any("bearer"); await __sleep(200); } return n; });
    assert.equal(banned, 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true, temperature: 22 }), timeout: 120000 });

  h.test("morning: the bearer with a flag on the pole, a masquerader under the fan, the truck, the crowd's hand flags", async (p) => {
    await install(p);
    await until(p, () => T.decor("lc-crowd").some((b) => b.querySelector("[data-crowd-flag]")), null, 20000);
    await until(p, () => __seen("bearer").length === 1, null, 40000);
    const r = await p.evaluate(() => ({
      pole: !!__seen("bearer")[0].querySelector('[data-look="flag"]'),
      fan: [...document.querySelectorAll('#skyfolk-show [data-sf-actor="masquerader"]')].some((a) => a.querySelector('[data-look="fan"]')),
      flags: new Set([...document.querySelectorAll("#skyfolk-show [data-flag], [data-crowd-flag]")].map((e) => e.dataset.flag)).size,
    }));
    assert.deepEqual([r.pole, r.fan], [true, true]);
    assert.ok(r.flags >= 2, `${r.flags} different flags`);
    await until(p, () => __any("truck") === 1, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true, temperature: 27 }), timeout: 120000 });

  h.test("afternoon: after the parade, the flags: walkers with hand flags", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length >= 1, null, 100000);
    assert.ok(await p.evaluate(() => __seen("walker").every((a) => a.querySelector('[data-look="flag"]'))));
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon", rising: false, temperature: 28 }), timeout: 150000 });

  h.test("rain in the morning: the crowd holds its flags with no umbrella over them; the bearer and the masqueraders bare-headed; no fan", async (p) => {
    await install(p);
    await until(p, () => T.decor("lc-crowd").some((b) => b.querySelector("[data-crowd-flag]")), null, 20000);
    assert.ok(await p.evaluate(() => T.decor("lc-crowd").every((b) => !b.querySelector(":scope > img"))), "no umbrella in a flag holder's hand");
    await until(p, () => __seen("masquerader").length >= 1, null, 40000);
    const r = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="bearer"], #skyfolk-show [data-sf-actor="masquerader"]')].map((a) => !!a.querySelector('[data-look="umbrella"], [data-look="fan"]')));
    assert.ok(r.length >= 1);
    assert.ok(r.every((x) => !x));
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true, temperature: 19 }), timeout: 120000 });

  h.test("snow in the morning: snow on the truck and on the bearer", async (p) => {
    await install(p);
    await until(p, () => __any("truck") === 1, null, 40000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="truck"] [data-look="snow"]')));
    await until(p, () => __seen("bearer").length === 1, null, 30000);
    assert.ok(await p.evaluate(() => !!__seen("bearer")[0].querySelector('[data-look="snow"]')));
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", rising: true, temperature: -2 }), timeout: 120000 });

  h.test("dusk: feathers on the card tops, the walk home with the flag still on its pole", async (p) => {
    await install(p);
    await until(p, () => T.decor("lc-feathers").length >= 1, null, 20000);
    await until(p, () => __seen("bearer").length === 1 && __seen("masquerader").length === 1, null, 40000);
    assert.ok(await p.evaluate(() => !!__seen("bearer")[0].querySelector('[data-look="flag"]')));
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false, temperature: 23 }), timeout: 120000 });

  h.test("the evening: one pan on its stand, its player, a listener with a hand flag; a glow at night", async (p) => {
    await install(p);
    await until(p, () => T.decor("lc-pan").length === 1, null, 20000);
    await until(p, () => __seen("player").length === 1, null, 30000);
    await until(p, () => __seen("listener").length === 1, null, 30000);
    assert.ok(await p.evaluate(() => !!__seen("listener")[0].querySelector('[data-look="flag"]') && !!__seen("listener")[0].querySelector(".glow")));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false, temperature: 21 }), timeout: 120000 });

  h.test("on its real date: Labor Day 2027 is Monday 6 September", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-09-06", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
