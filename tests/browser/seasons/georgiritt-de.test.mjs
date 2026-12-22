// georgiritt-de on the mock dashboard: in the morning the church on its hill
// and the column climbing its path; in the afternoon the sword dancers, under
// arcades in rain; at dawn the grooms at the horses; dusk and night the led
// horses; the column along the bottom without cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "georgiritt-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 40000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), sel, timeout);

describe("georgiritt-de", () => {
  h.test("morning: the church on its hill; the led horse, the riders, the team and the wagon climb past it", async (p) => {
    await until(p, () => T.decor("gr-hill").length === 1, null, 15000);
    for (const name of ["leader", "rider", "team", "wagon"]) await seen(p, actor(name));
    // a rider goes up over the card top on the hill
    await until(p, (s) => {
      const hill = T.decor("gr-hill")[0].getBoundingClientRect();
      return [...document.querySelectorAll(s)].some((a) => { const b = a.getBoundingClientRect(), x = (b.left + b.right) / 2; return +getComputedStyle(a).opacity > 0.9 && x > hill.left + 70 && x < hill.right - 70 && hill.bottom - b.bottom >= 8; });
    }, actor("rider"), 40000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 9 }), timeout: 120000 });

  h.test("afternoon: the sword dancers come and close into a ring; no hill", async (p) => {
    await seen(p, actor("dancers"));
    // a ring frame (4–9)
    await until(p, (s) => [...document.querySelectorAll(s)].some((a) => { const m = /translateX\((-?[\d.]+)px\)/.exec(a.querySelector("img.st").style.transform); return !!m && -parseFloat(m[1]) >= 4 * parseFloat(a.style.width); }), actor("dancers"), 30000);
    assert.equal(await p.evaluate(() => T.decor("gr-hill").length), 0);
    assert.equal(await p.evaluate(() => T.decor("gr-arcade").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 11 }), timeout: 90000 });

  h.test("afternoon rain: the dancers under the arcades", async (p) => {
    await until(p, () => T.decor("gr-arcade").length === 1, null, 15000);
    await seen(p, actor("dancers"));
    await until(p, (s) => {
      const a = document.querySelector(s), r = T.decor("gr-arcade")[0].getBoundingClientRect();
      if (!a || +getComputedStyle(a).opacity < 0.9) return false;
      const b = a.getBoundingClientRect(), x = (b.left + b.right) / 2;
      return Math.abs(x - (r.left + r.right) / 2) < 6 && Math.abs(b.bottom - r.bottom) < 6;
    }, actor("dancers"), 30000);
  }, { mode: "window", cfg: cfg("rainy", "afternoon", { temperature: 7 }), timeout: 90000 });

  h.test("dawn: two people at the horses, and flowers go into the manes", async (p) => {
    await until(p, () => T.decor("gr-stand").length === 1, null, 15000);
    const src = () => p.evaluate(() => T.decor("gr-stand")[0].querySelector("img").style.transform);
    const first = await src();
    await seen(p, actor("groom"));
    await until(p, (was) => T.decor("gr-stand")[0].querySelector("img").style.transform !== was, first, 30000);
  }, { mode: "window", cfg: cfg("sunny", "dawn", { rising: true, temperature: 4 }), timeout: 90000 });

  h.test("night: one horse led home with a lantern", async (p) => {
    await seen(p, actor("leader"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("leader")), 1);
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="lantern"]`), actor("leader")));
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: false, temperature: 4 }), timeout: 90000 });

  h.test("small hours: a horse dozes, nobody on the cards", async (p) => {
    await until(p, () => T.decor("gr-stand").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("gr-stand")[0].querySelectorAll("[data-horse]").length), 1);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true, temperature: -5 }), timeout: 60000 });

  h.test("no cards: the column along the bottom of the screen; no hill", async (p) => {
    await seen(p, actor("rider"));
    await seen(p, actor("wagon"));
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), actor("wagon")), "on the bottom edge");
    assert.equal(await p.evaluate(() => T.decor("gr-hill").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 9 }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("on its real date: Easter Monday, 17 April 2028", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["germany/regional"], holidays: { [ID]: true } }, preview: { date: "2028-04-17", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
