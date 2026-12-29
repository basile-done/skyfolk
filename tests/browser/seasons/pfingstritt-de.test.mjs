// pfingstritt-de on the mock dashboard: each review line that a program can see.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pfingstritt-de";
const A = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const FILE = ["cross-bearer", "lantern-bearer", "trumpeter", "rider"].map(A).join(",");
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const opts = (c, extra = {}) => ({ mode: "window", cfg: c, timeout: 240000, ...extra });
const count = (p, sel, n, timeout = 60000) => until(p, ([s, k]) => document.querySelectorAll(s).length >= k, [sel, n], timeout);
const seen = (p, sel, timeout = 60000) => until(p, (s) => [...document.querySelectorAll(s)].some((e) => +getComputedStyle(e).opacity > 0.5), sel, timeout);
const there = (p, sel, timeout = 60000) => until(p, (s) => !!document.querySelector(s), sel, timeout);
const none = async (p, sel) => assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, sel), 0, sel);
const worn = (sel, look) => sel.split(",").map((s) => `${s} [data-look="${look}"]`).join(",");
const morning = (condition, o = {}) => cfg(condition, "morning", { rising: true, ...o });
const afternoon = (condition, o = {}) => cfg(condition, "afternoon", { rising: false, ...o });

describe("pfingstritt-de", () => {
  h.test("morning: cross, lantern, trumpet and five riders, ribbons on every bridle, a grass road, the call, then the way back", async (p) => {
    await count(p, FILE, 6);
    await there(p, '[data-road="grass"]');
    const k = await p.evaluate((s) => [...document.querySelectorAll(s)].map((a) => [a.dataset.sfActor, [...a.querySelectorAll("[data-look]")].map((i) => i.dataset.look).join(" ")]), FILE);
    assert.ok([3, 5].includes(k.filter(([n]) => n === "rider").length), "three riders on a narrow row, else five");
    for (const [n, looks] of k) { assert.match(looks, /ribbons/); assert.match(looks, /man/); assert.doesNotMatch(looks, /umbrella/); if (n === "cross-bearer") assert.match(looks, /cross/); if (n === "lantern-bearer") assert.match(looks, /lantern/); if (n === "trumpeter") assert.match(looks, /trumpet/); }
    await none(p, A("priest"));
    await there(p, worn(A("trumpeter"), "trumpetUp"));
    await there(p, worn(A("trumpeter"), "notes"));
    // the second sequence: paving, houses, pennants, a woman and a child, leftwards
    await there(p, '[data-road="paving"]', 150000);
    await seen(p, A("woman"));
    await seen(p, A("child"));
    await there(p, "[data-town] [data-pennant]");
    const dx = await p.evaluate(async (s) => { const e = document.querySelector(s), a = e.getBoundingClientRect().x; await new Promise((r) => setTimeout(r, 1000)); return e.getBoundingClientRect().x - a; }, A("cross-bearer"));
    assert.ok(dx < 0, `${dx}`);
    await none(p, worn(A("trumpeter"), "trumpetUp"));
  }, opts(morning("sunny")));

  h.test("afternoon: the wreath in two hands under a close view, then pinned; the walk under the garland", async (p) => {
    await there(p, worn(A("priest"), "wreath"));
    await there(p, "[data-view]");
    await there(p, worn(A("groom"), "wreath"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, A("lad")), 2);
    await there(p, worn(A("groom"), "pinned"));
    await until(p, () => !document.querySelector("[data-view]"), null, 30000);
    await there(p, "[data-garland]", 90000);
    await seen(p, A("bride"));
    await there(p, worn(A("groom"), "pinned"));
    await none(p, A("priest"));
  }, opts(afternoon("sunny")));

  h.test("dawn: the man ties, the ribbons come one by one; then he brushes", async (p) => {
    await seen(p, A("man"));
    await there(p, "[data-horse]");
    for (const n of [1, 2, 3]) await there(p, `[data-ribbons="${n}"]`);
    await there(p, worn(A("man"), "brush"), 90000);
  }, opts(cfg("sunny", "dawn", { rising: true })));

  h.test("small hours: a horse asleep by the post, its bridle bare", async (p) => {
    await there(p, '[data-horse][data-frame="5"]');
    await there(p, "[data-post]");
    await none(p, "[data-ribbons]");
  }, opts(cfg("clear-night", "night", { rising: true })));

  for (const [phase, sky] of [["dusk", "partlycloudy"], ["night", "clear-night"]]) {
    h.test(`${phase}: the lit window and the young man with his hat off`, async (p) => {
      await there(p, "[data-window] ~ [data-light]");
      await seen(p, A("groom"));
      await until(p, (s) => { const h2 = document.querySelector(s); return h2 && parseFloat(h2.style.top) > 12; }, worn(A("groom"), "hat"), 40000);
    }, opts(cfg(sky, phase, { rising: false })));
  }

  h.test("rain: capes, no umbrella", async (p) => {
    await count(p, FILE, 4);
    await none(p, '#skyfolk-show [data-look="umbrella"]');
    await there(p, worn(A("rider"), "man"));
  }, opts(morning("rainy")));

  h.test("snow and frost: snow on the riders and the cross, a white road", async (p) => {
    await there(p, worn(A("cross-bearer"), "snowman"));
    await there(p, worn(A("cross-bearer"), "cross"));
    await there(p, '[data-road]');
    await there(p, `${A("cross-bearer")} [data-breath="horse"]`);
    await there(p, `${A("cross-bearer")} [data-breath="man"]`);
    await there(p, `${A("trumpeter")} [data-breath="man"]`);
    // the way back: the people at the door breathe too
    await there(p, `${A("woman")} [data-breath="man"]`, 150000);
    await there(p, `${A("child")} [data-breath="child"]`);
  }, opts(morning("snowy", { temperature: -3 })));

  h.test("fog: a wide glow round the lantern", async (p) => {
    await there(p, '[data-lantern-glow="wide"]');
  }, opts(morning("fog")));

  h.test("hot: a horse under a tree with a bucket", async (p) => {
    await there(p, "[data-shade-horse]");
    await there(p, "[data-bucket]");
  }, opts(morning("sunny", { temperature: 32 })));

  h.test("storm: capes and streaming pennants in the walk", async (p) => {
    await there(p, '[data-town] [data-pennant="stream"]', 150000);
    await seen(p, A("bride"), 90000);
  }, opts(afternoon("lightning-rainy")));

  h.test("stopped halfway by a scroll, in the file and at the wreath: no error, nothing left over", async (p) => {
    await there(p, "[data-view]");
    await p.evaluate(() => { document.documentElement.style.minHeight = "3000px"; window.scrollTo(0, 60); window.dispatchEvent(new Event("scroll")); });
    await until(p, () => !document.querySelector("[data-view]") && !document.querySelector('[data-sf-actor="priest"]'), null, 15000);
    await p.waitForTimeout(2500);
  }, opts(afternoon("sunny")));

  h.test("no card wide enough: two riders behind cross and lantern along the bottom", async (p) => {
    await count(p, FILE, 4);
    await none(p, A("trumpeter"));
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), FILE));
  }, opts(morning("sunny"), { query: { tiles: "0", stack: "0" } }));
});
