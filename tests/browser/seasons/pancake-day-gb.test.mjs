// Pancake Day on the mock dashboard: the eggs and the whisk at dawn, the bell
// and then the batter, the race at noon, the race and then the long rope in the
// afternoon, the toss at dusk, the empty pan in the small hours, a phone, a
// dashboard with no quiet card top, the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pancake-day-gb";
const cfg = (preview) => ({ ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, preview: { date: "2027-02-09", condition: "sunny", temperature: 9, ...preview } });
const opts = (preview, extra = {}) => ({ mode: "window", cfg: cfg(preview), timeout: 150000, ...extra });
const decor = (p, id, timeout = 60000) => until(p, (id) => T.decor(id).length === 1, id, timeout);

describe("Pancake Day", () => {
  h.test("at dusk the pancake leaves the pan, climbs high over it and comes down", async (p) => {
    await decor(p, "toss");
    await until(p, () => {
      const box = T.decor("toss")[0], cake = box.querySelector('[data-p="cake"]'), pan = box.querySelector('[data-p="pan"]');
      return cake.dataset.air === "1" && pan.getBoundingClientRect().top - cake.getBoundingClientRect().bottom > 12;
    }, null, 40000);
    await until(p, () => {
      const box = T.decor("toss")[0], cake = box.querySelector('[data-p="cake"]'), pan = box.querySelector('[data-p="pan"]');
      return cake.dataset.air === "" && Math.abs(cake.getBoundingClientRect().top - pan.getBoundingClientRect().top) < 12;
    }, null, 20000);
  }, opts({ phase: "dusk" }));

  h.test("at dawn the eggs go into the jug and the batter rises in it", async (p) => {
    await decor(p, "batter");
    const level = () => { const el = T.decor("batter")[0].querySelector('[data-p="jug"] img'), m = new DOMMatrixReadOnly(getComputedStyle(el).transform); return Math.round(-m.m41 / el.parentNode.offsetWidth); };
    await until(p, `(${level})() === 0`, null, 20000);
    await until(p, `(${level})() === 3`, null, 60000);
  }, opts({ phase: "dawn" }));

  h.test("in the morning the bell swings in its tower, and the batter follows", async (p) => {
    await decor(p, "bell");
    await until(p, () => T.decor("bell")[0]?.dataset.swing === "0", null, 30000);
    await until(p, () => T.decor("bell")[0]?.dataset.swing === "4", null, 30000);
    await decor(p, "batter", 90000);
  }, opts({ phase: "morning" }));

  h.test("at noon several runners cross, each with a pancake that goes up from the pan", async (p) => {
    await until(p, () => {
      const r = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="runner"]')];
      return r.length >= 3 && r.every((a) => a.querySelector('[data-look="cake"]')) && r.some((a) => a.querySelector('[data-look="cake"]').dataset.up === "1");
    }, null, 40000);
    assert.equal(await p.evaluate(() => T.decor("rope").length), 0);
  }, opts({ phase: "afternoon", noon: true }));

  h.test("in the afternoon the race is run, then ten jump the rope with their feet off the ground as it passes under", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="runner"]').length >= 3, null, 40000);
    await decor(p, "rope", 90000);
    const read = (lift) => until(p, (lift) => {
      const box = T.decor("rope")[0];
      if (!box || box.dataset.lift !== lift) return false;
      const ground = box.querySelector('[data-p="left"]').getBoundingClientRect().bottom;
      const feet = [...box.querySelectorAll('[data-p^="j"]')].map((j) => ground - j.getBoundingClientRect().bottom);
      const rope = box.querySelector('[data-p="front"]');
      return { feet, k: box.dataset.k, front: +getComputedStyle(rope).opacity };
    }, lift, 30000).then((r) => r.jsonValue());
    assert.equal(await p.evaluate(() => +getComputedStyle(T.decor("rope")[0].querySelector('[data-p="shine0"]')).opacity), 0, "no lamp is lit on a sunny afternoon");
    const up = await read("5");
    assert.equal(up.k, "0", "the rope is at its lowest");
    assert.equal(up.front, 1);
    assert.equal(up.feet.length, 10);
    assert.ok(up.feet.every((f) => f > 6), `all off the ground: ${up.feet}`);
    const down = await read("0");
    assert.ok(down.feet.every((f) => Math.abs(f) < 3), `all landed: ${down.feet}`);
    const over = await until(p, () => {
      const box = T.decor("rope")[0], on = (n) => +getComputedStyle(box.querySelector(`[data-p="${n}"]`)).opacity;
      return box.dataset.k === "4" && { front: on("front"), back: on("back") };
    }, null, 30000).then((r) => r.jsonValue());
    assert.deepEqual(over, { front: 0, back: 1 }, "raised, the rope is behind the row, never across a face");
  }, opts({ phase: "afternoon" }));

  h.test("in the small hours someone sleeps at the table, little marks rising", async (p) => {
    await decor(p, "empty");
    await until(p, () => [...T.decor("empty")[0].querySelectorAll('[data-p^="z"]')].some((z) => +getComputedStyle(z).opacity === 1), null, 30000);
  }, opts({ phase: "night", condition: "clear-night", rising: true }));

  h.test("in an afternoon fog the lamps on the seafront are lit", async (p) => {
    await decor(p, "rope", 90000);
    await until(p, () => +getComputedStyle(T.decor("rope")[0].querySelector('[data-p="shine0"]')).opacity > 0.4, null, 20000);
  }, opts({ phase: "afternoon", condition: "fog" }));

  h.test("on a phone the toss stands inside the screen", async (p) => {
    await decor(p, "toss");
    const r = await p.evaluate(() => { const r = T.decor("toss")[0].getBoundingClientRect(); return { l: r.left, r: r.right, w: innerWidth }; });
    assert.ok(r.l >= 0 && r.r <= r.w, JSON.stringify(r));
  }, opts({ phase: "dusk" }, { viewport: PHONE }));

  h.test("where every card top would put the kitchen over words, the runners come instead", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="runner"]').length >= 3, null, 60000);
    assert.equal(await p.evaluate(() => T.decor("toss").length), 0);
  }, opts({ phase: "dusk" }, { viewport: PHONE, query: { demo: "outside" } }));

  h.test("on Shrove Tuesday 2027 the show plays by the date alone", async (p) => {
    await until(p, () => window.sfTest && sfTest.SHOW.run && sfTest.SHOW.run.ctx().part === "day" && document.querySelector('[data-sf-decor], #skyfolk-show [data-sf-actor="runner"]'), null, 60000);
  }, { mode: "window", clock: "2027-02-09T17:00:00", cfg: { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } }, timeout: 120000 });
});
