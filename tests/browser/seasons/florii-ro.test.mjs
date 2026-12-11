// Florii's story on the mock dashboard: the lead-up (the twigs bud on the
// card corners, the willow leans in at the screen's edge, the grandmother and
// the child gather a sprig and walk the cards with the bundle), the day (in
// the morning two families walk to the church far off and back with the same
// branches, the bell swinging, and the bundle is put up behind the small
// picture on the shelf at home; then the bundles tucked card by card, the
// name-day violet, the swallows), the quiet
// afterglow (only the bundles) and the weather (rain: umbrella and beads;
// snow: caps and snow on heads; night: no greeting, a lantern glow; wind:
// fluff, then swaying). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "florii-ro";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 12) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature } });
// In the page: the frame shown by a sprite window (outer div with the frame width, img strip inside).
const FRAME = `(el) => { const img = el.querySelector("img"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(img.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(el.style.width)) : 0; }`;
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.family, c.phase]; });
const frames = (p, id, cls) => p.evaluate(([f, id, cls]) => T.decor(id).flatMap((b) => [...b.querySelectorAll(`.${cls}`)].map((e) => (0, eval)(f)(e))), [FRAME, id, cls]);

describe("florii-ro", () => {
  h.test("lead-up (Saturday): twigs on card corners swell into catkins; the willow leans in; the two gather a sprig under it and walk the cards with the bundle", async (p) => {
    await until(p, () => T.decor("willow-twigs").length >= 3, null, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", "clear", "afternoon"]);
    const f0 = await frames(p, "willow-twigs", "tw");
    assert.ok(f0.length >= 4 && Math.min(...f0) >= 1, `Saturday's twigs already show silver (${f0})`);
    await until(p, (s) => document.querySelector(s), actor("willow"), 15000);
    await until(p, (s) => document.querySelector(s), actor("gatherers"), 15000);
    const g = await p.evaluate((s) => { const r = __rect(document.querySelector(s)); return { bottom: r.bottom, h: innerHeight }; }, actor("gatherers"));
    assert.ok(Math.abs(g.bottom - g.h) < 6, "they stand at the bottom edge under the willow");
    await until(p, (s) => document.querySelector(s), actor("sprig"), 15000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="carry"]'), actor("pair"), 40000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-tied"), actor("pair")), true, "on the cards");
    await p.waitForFunction(([f]) => T.decor("willow-twigs").some((b) => [...b.querySelectorAll(".tw")].some((e) => (0, eval)(f)(e) === 3)), [FRAME], { timeout: 60000, polling: 100 });
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "afternoon", 15), timeout: 120000 });

  h.test("lead-up (Friday) in snow and frost: bare buds, snow caps, snow on their heads, breath puffs", async (p) => {
    await until(p, () => T.decor("willow-twigs").length >= 2 && T.decor("snow-caps").length >= 2, null, 15000);
    const f0 = await frames(p, "willow-twigs", "tw");
    assert.ok(Math.max(...f0) <= 1, `Friday: buds, the first silver at most (${f0})`);
    await until(p, (s) => document.querySelector(s + ' img[data-look="snow"]'), actor("gatherers"), 20000);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show > .pt")].some((e) => e.style.background), null, 20000);
  }, { mode: "window", cfg: cfg("lead", "snowy", "morning", -3), timeout: 90000 });

  h.test("the day: the first bundle is already on a card; the child gives the grandmother a violet; swallows fly over; the child tucks bundles on more cards", async (p) => {
    await until(p, () => T.decor("willow-bundles").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "clear", "afternoon"]);
    await until(p, () => !!T.decor("name-day")[0]?.querySelector(".gran"), null, 15000);
    await until(p, () => !!T.decor("name-day")[0]?.querySelector(".kid"), null, 15000);
    await p.waitForFunction((f) => { const g = T.decor("name-day")[0]?.querySelector(".gran"); return g && (0, eval)(f)(g) === 2; }, FRAME, { timeout: 20000, polling: 50 }); // the violet held
    assert.ok(await p.evaluate(() => { const v = T.decor("name-day")[0].querySelector('.gran img[data-look="violet"]'); return !!v && __rect(v).width >= 14; }), "the violet at her chest, as big as the ones that rise");
    await until(p, (s) => document.querySelector(s), actor("swallows"), 25000);
    assert.ok(await p.evaluate((s) => __rect(document.querySelector(s)).width >= 120, actor("swallows")), "three swallows, each about 40 px");
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("swallows")), true, "fixed to the screen");
    await until(p, (s) => document.querySelector(s + ' img[data-look="carry"]'), actor("child"), 30000);
    await until(p, () => T.decor("willow-bundles").reduce((n, b) => n + b.querySelectorAll(".bu").length, 0) >= 2, null, 60000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon", 17), timeout: 120000 });

  h.test("the day, morning: the church far off with its bell swinging; two families walk to it with their bundles and back; at home the bundle is put up behind the picture on the shelf", async (p) => {
    await until(p, () => T.decor("church").length === 1 && T.decor("icon-shelf").length === 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "clear", "morning"]);
    assert.ok(await p.evaluate(() => T.decor("church")[0].querySelector(".bell").getAnimations().some((a) => a.playState === "running")), "the bell swings");
    assert.equal((await frames(p, "icon-shelf", "shelf"))[0] || 0, 0, "the shelf bare before they come back");
    await until(p, (s) => document.querySelector(s + ' img[data-look="carry"]'), actor("pair"), 20000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="carry"]'), actor("family"), 20000);
    for (let i = 0; i < 2; i++) { // there, and back
      await until(p, (s) => document.querySelector(s), actor("pair"), 30000);
      await p.waitForFunction((s) => !document.querySelector(s), actor("pair"), { timeout: 40000, polling: 100 });
    }
    await p.waitForFunction(() => sfTest.DECOR.list.find((x) => x.id === "icon-shelf")?.data.stage === 1, null, { timeout: 15000, polling: 100 });
    assert.equal((await frames(p, "icon-shelf", "shelf"))[0], 1, "the dry bundle behind the picture");
    assert.equal(await p.evaluate(() => T.decor("name-day").length), 0, "no greeting in the morning");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", 15), timeout: 150000 });

  h.test("the day in rain: the child under an umbrella, rain beads on the catkins, no swallows", async (p) => {
    await until(p, () => T.decor("willow-bundles").length >= 1, null, 15000);
    assert.deepEqual(await frames(p, "willow-bundles", "bu"), [1], "the beaded bundle");
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("child"), 45000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("swallows")), false, "no swallows in the rain");
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon", 9), timeout: 90000 });

  h.test("the morning in rain: the families walk under umbrellas; the bundle on the shelf carries rain beads", async (p) => {
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("pair"), 20000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("family"), 20000);
    await p.waitForFunction(() => sfTest.DECOR.list.find((x) => x.id === "icon-shelf")?.data.stage === 1, null, { timeout: 60000, polling: 100 });
    assert.equal((await frames(p, "icon-shelf", "shelf"))[0], 2);
  }, { mode: "window", cfg: cfg("day", "rainy", "morning", 9), timeout: 90000 });

  h.test("the day at night: no greeting; the child walks with a lantern glow", async (p) => {
    await until(p, () => T.decor("willow-bundles").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s + " .glow"), actor("child"), 20000);
    assert.equal(await p.evaluate(() => T.decor("name-day").length), 0, "no greeting at night");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", 6), timeout: 60000 });

  h.test("afterglow in the wind: the bundles on several cards sway; nothing else plays (Holy Week)", async (p) => {
    await until(p, () => T.decor("willow-bundles").reduce((n, b) => n + b.querySelectorAll(".bu").length, 0) >= 4, null, 15000);
    assert.equal((await ctxNow(p))[0], "after");
    const swaying = await p.evaluate(() => T.decor("willow-bundles").flatMap((b) => [...b.querySelectorAll(".bu > div")]).filter((e) => e.getAnimations().some((a) => a.playState === "running")).length);
    assert.ok(swaying >= 4, `swaying bundles: ${swaying}`);
    let seen = 0;
    for (let i = 0; i < 40; i++) {
      seen += await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor], #skyfolk-show > .pt").length);
      await p.waitForTimeout(250);
    }
    assert.equal(seen, 0, "no characters, birds or fluff");
  }, { mode: "window", cfg: cfg("after", "windy", "afternoon", 12), timeout: 60000 });

  h.test("afterglow in snow, second day: the bundles carry a pinch of snow, still (no sway)", async (p) => {
    await until(p, () => T.decor("willow-bundles").length >= 4 && T.decor("snow-caps").length >= 2, null, 15000);
    const f = await frames(p, "willow-bundles", "bu");
    assert.ok(f.length >= 4 && f.every((x) => x === 2), `snowy bundles (${f})`);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.daysFromDay]; }), ["after", 1, 2]);
    const swaying = await p.evaluate(() => T.decor("willow-bundles").flatMap((b) => [...b.querySelectorAll(".bu > div")]).filter((e) => e.getAnimations().length).length);
    assert.equal(swaying, 0);
  }, { mode: "window", cfg: cfg("after:1", "snowy", "morning", -1), timeout: 60000 });

  h.test("on its real dates (24 Apr 2027: Saturday, the second lead-up day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-24" } } });
});
