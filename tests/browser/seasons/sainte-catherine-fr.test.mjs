// Sainte-Catherine on the mock dashboard: the hat set on her head, the young
// tree planted, the tree left by the door in a freeze and in snow, the hat's
// umbrella in rain, the lamplit evening, the table the day before, the cat in
// the small hours, the walk without cards and the real dates.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sainte-catherine-fr";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-12-01", temperature: 11, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__has = (id, sel) => T.decor(`sainte-catherine-${id}`).some((b) => !!b.querySelector(sel));
  // the frame of the bed (0 the hole, 1 the tree just in, 2 trodden): 26 art px + 2 ring, ×2
  window.__bed = () => {
    const b = T.decor("sainte-catherine-bed")[0], i = b && b.querySelector("img"), m = i && /translateX\((-?[\d.]+)px\)/.exec(i.style.transform);
    return m ? Math.round(-m[1] / 56) + 0 : null;
  };
});
const sapling = () => __has("porch", '[data-k="sapling"]');

describe("Sainte-Catherine", () => {
  h.test("morning: a young woman and her friends, the hat set on her head; the young tree waits by the door", async (p) => {
    await install(p);
    await until(p, () => T.decor("sainte-catherine-porch").length === 1, null, 15000);
    await until(p, () => __seen("catherinette").length === 1, null, 20000);
    await until(p, () => __seen("friend").length === 2, null, 20000);
    await until(p, () => __seen("hat").length === 1, null, 20000);
    await until(p, () => __seen("hat").length === 0 && __seen("catherinette").length === 1, null, 20000);
    assert.equal(await p.evaluate(sapling), true);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("a grey afternoon: the tree goes in, she in her hat treads the earth with the others", async (p) => {
    await install(p);
    await until(p, () => __bed() === 0, null, 15000);
    await until(p, () => __seen("gardener").length === 1 && __seen("young-tree").length === 1, null, 40000);
    await until(p, () => __has("bed", '[data-k="tree"]'), null, 30000);
    await until(p, () => __seen("catherinette").length === 1, null, 20000);
    await until(p, () => __bed() === 2, null, 30000);
    assert.equal(await p.evaluate(sapling), false, "no longer by the door");
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), timeout: 120000 });

  for (const [name, wx] of [["a freeze without snow", { condition: "sunny", temperature: -4 }], ["snow", { condition: "snowy", temperature: -2 }]]) {
    h.test(`${name}: nothing is planted, the tree waits by the door`, async (p) => {
      await install(p);
      await until(p, () => __seen("catherinette").length === 1 && __seen("gardener").length === 1, null, 25000);
      for (let i = 0; i < 6; i++) {
        assert.deepEqual(await p.evaluate(() => [__has("porch", '[data-k="sapling"]'), T.decor("sainte-catherine-bed").length]), [true, 0]);
        await p.waitForTimeout(1000);
      }
    }, { mode: "window", cfg: cfg("day", { ...wx, phase: "afternoon" }), timeout: 90000 });
  }

  h.test("rain: the planting goes ahead, the hat has its umbrella", async (p) => {
    await install(p);
    await until(p, () => __bed() === 0, null, 15000);
    // the rain sheet is 40 rows and the ring, twice over
    await until(p, () => __seen("catherinette").some((a) => parseFloat(a.style.height) === 84), null, 50000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: the hat on its stand by the window, the new tree outside by a lantern", async (p) => {
    await install(p);
    await until(p, () => T.decor("sainte-catherine-stand").length === 1 && T.decor("sainte-catherine-bed").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __has("bed", '[data-k="tree"]') && __has("bed", ".glow")), true);
    await until(p, () => __seen("catherinette").length === 1 && __seen("friend").length === 1, null, 25000);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), timeout: 90000 });

  h.test("small hours: the cat by the hat stand, the tree wrapped by the door", async (p) => {
    await install(p);
    await until(p, () => __has("stand", '[data-k="cat"]') && __has("porch", '[data-k="sapling"]'), null, 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("dawn: a friend looks in on the young tree", async (p) => {
    await install(p);
    await until(p, () => __seen("gardener").length === 1 && __has("porch", '[data-k="sapling"]'), null, 25000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn" }), timeout: 60000 });

  h.test("the day before: the table with two friends and the hat, ribbons brought to it", async (p) => {
    await install(p);
    await until(p, () => __has("table", '[data-k="a"]') && __has("table", '[data-k="c"]') && __has("table", '[data-k="hat"]'), null, 15000);
    await until(p, () => __seen("friend").length === 1, null, 25000);
  }, { mode: "window", cfg: cfg("lead", { condition: "cloudy", phase: "morning" }), timeout: 60000 });

  h.test("390 px: the hat set on her head, inside the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("catherinette").length === 1, null, 20000);
    await until(p, () => __seen("hat").length === 1, null, 20000);
    await until(p, () => __seen("hat").length === 0, null, 20000);
    const r = await p.evaluate(() => { const b = __rect(__seen("catherinette")[0]); return [b.left, b.right, innerWidth]; });
    assert.ok(r[0] >= -1 && r[1] <= r[2] + 1, r.join(" "));
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("no cards: she and a friend walk along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("catherinette").length === 1 && __seen("friend").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, part] of [["2027-11-24", "lead"], ["2027-11-25", "day"]]) {
    h.test(`on its real date ${date} (this show alone): the ${part} plays`, async (p) => {
      await until(p, () => T.stage(), null, 10000);
      assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, part]);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 60000 });
  }

  for (const date of ["2027-11-23", "2027-11-26"]) {
    h.test(`not on ${date}`, async (p) => {
      await p.waitForTimeout(4000);
      assert.equal(await p.evaluate(() => { const r = sfTest.SHOW.run; return r && r.ctx ? r.ctx().season : null; }), null);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 30000 });
  }
});
