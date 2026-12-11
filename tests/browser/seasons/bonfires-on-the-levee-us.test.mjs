// Bonfires on the Levee on the mock dashboard: the 23rd's morning (a cone
// topped off, the date remembers it), Christmas Eve's evening (the cones
// lit one by one, their glow held steady), the lighting held in pouring
// rain, lit all the same on a hot, dry evening, the evening in snow, a
// phone, and the real date with the show switched on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bonfires-on-the-levee-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 9, ...wx } });
const EVE = { condition: "clear-night", phase: "night", rising: false };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the cones: their boxes, how many glow (a lit frame), the diary's marks
  window.__stacks = () => [0, 1, 2, 3, 4].flatMap((i) => T.decor(`stack${i}`));
  window.__lit = () => __stacks().filter((b) => { const g = b.querySelector(".ember-g"); return g && +getComputedStyle(g).opacity > 0.9; }).length;
  window.__marks = () => { const r = sfTest.SHOW.run, d = r && r.owner && r.owner.blDate; return d ? d.st : {}; };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // the frame a frame box shows (its strip's offset over the box's width)
  window.__frame = (el) => { const img = el && el.querySelector("img"); return img ? Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / parseFloat(el.style.width)) : -1; };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Bonfires on the Levee", () => {
  h.test("23 December, morning: a log carried up and tossed on, a cone topped off, the date remembers it", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => __stacks().length >= 1, null, 15000);
    await until(p, () => __seen("adult").length === 1, null, 15000);
    await until(p, () => (__marks().done || 0) >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __lit()), 0, "nothing burns by day");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("Christmas Eve, evening: the adult kneels at each cone and they catch one by one; the glow is held still", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __stacks().length >= 2, null, 15000);
    assert.equal(await p.evaluate(() => __lit()), 0, "dark at first");
    await until(p, () => __lit() >= 1, null, 30000);
    const r = await p.evaluate(async () => {
      const seen = [];
      for (let t = 0; t < 14000; t += 200) { seen.push(__lit()); await __sleep(200); }
      return { seen, n: __stacks().length, lit: !!__marks().lit };
    });
    assert.ok(r.lit, "the date remembers the lighting");
    assert.ok(r.seen.some((n, i) => i && n > r.seen[0]), `one after another: ${r.seen.join(",")}`);
    assert.ok(r.seen.every((n, i) => !i || n >= r.seen[i - 1]), "a lit cone stays lit");
    const still = await p.evaluate(() => __stacks().every((b) => { const g = b.querySelector(".ember-g .glow"); return !g || getComputedStyle(g).animationName === "none"; }));
    assert.ok(still, "no pulse on the fires' glow");
  }, { mode: "window", cfg: cfg("day", EVE), timeout: 90000 });

  h.test("Christmas Eve, evening, pouring: the row stays dark; an adult and the child come and go", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length === 1, null, 20000);
    const r = await p.evaluate(async () => { let most = 0; for (let t = 0; t < 12000; t += 250) { most = Math.max(most, __lit()); await __sleep(250); } return most; });
    assert.equal(r, 0);
  }, { mode: "window", cfg: cfg("day", { ...EVE, condition: "pouring" }), timeout: 90000 });

  h.test("Christmas Eve, evening, hot and dry: lit all the same", async (p) => {
    await install(p);
    await until(p, () => __lit() >= 1, null, 30000);
  }, { mode: "window", cfg: cfg("day", { ...EVE, temperature: 33 }), timeout: 90000 });

  h.test("Christmas Eve, evening, snow: the unlit cones snowy, snow on the chairs and on a figure, then the cones burn bare", async (p) => {
    await install(p);
    await until(p, () => __stacks().length >= 2, null, 15000);
    const cones = await p.evaluate(() => __stacks().map((b) => __frame(b.querySelector(".ember-f"))));
    assert.ok(cones.every((f) => f === 4), `the snowy frame before the lighting: ${cones}`);
    // the chairs (on the levee card, once its box is drawn): the snowy frame
    await until(p, () => { const c = [...document.querySelectorAll("[data-chair]")].map((el) => __frame(el)); return c.length >= 1 && c.every((f) => f === 2); }, null, 15000);
    await until(p, () => __seen().some((a) => a.querySelector('[data-look="snow"]')), null, 20000);
    await until(p, () => __lit() >= 1, null, 40000);
    await until(p, () => __stacks().some((b) => { const f = __frame([...b.querySelectorAll(".ember-f")].pop()); return f >= 6 && f <= 8; }), null, 20000);
  }, { mode: "window", cfg: cfg("day", { ...EVE, condition: "snowy", temperature: -4 }), timeout: 120000 });

  h.test("phone: two small cones at most, lit on the levee card", async (p) => {
    await install(p);
    await until(p, () => __lit() >= 1, null, 30000);
    assert.ok(await p.evaluate(() => __stacks().length <= 2));
  }, { mode: "window", cfg: cfg("day", EVE), viewport: PHONE, timeout: 90000 });

  h.test("on its real dates, with the show switched on: the 23rd and Christmas Eve", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => __seen("child").length === 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-23", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
});
