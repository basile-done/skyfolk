// Driekoningen zingen on the mock dashboard: the round at dusk (doors with
// lit panes, three crowned children with the star, the rommelpot and the
// tin, a door opening, a note and a growl, a gift tossed), the evening's
// hall (the jury table, an egg cake each, the bean and the prize), the
// crowns before dawn (one child, bare-headed, takes a crown), getting ready
// in the morning (the table emptied, the props taken), rain (one umbrella,
// on the child with the tin), the heat (doors ajar) and the real date.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "driekoningen-nl";
const cfg = (wx, date = "2026-12-01") => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date, temperature: 5, ...wx } });
const FORCE = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("driekoningen-nl");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
};
const forced = (f) => ({ init: FORCE, initArg: f });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__doors = () => T.decor("deuren").map((b) => __frame(b.querySelector("[data-spot]")));
  window.__deco = (id, attr) => { const b = T.decor(id)[0], c = b && b.querySelector(`[${attr}]`); return c ? __frame(c) : null; };
  window.__look = (name, look) => __seen(name).flatMap((a) => [...a.querySelectorAll(`[data-look="${look}"]`)]);
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 4 && r.bottom <= c.t + 6); };
  window.__pics = (sel) => document.querySelectorAll(`#skyfolk-show ${sel}`).length;
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; });

describe("Driekoningen zingen", () => {
  h.test("dusk: doors with lit panes; three crowned children with the star, the pot and the tin; a door opens, notes and a growl rise, a gift is handed", async (p) => {
    await install(p);
    await until(p, () => T.decor("deuren").length >= 1 && T.decor("deuren").every((b) => b.querySelector("[data-pane]")), null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "dusk"]);
    await until(p, () => ["ster", "rommel", "bus"].every((n) => __seen(n).some(__onCard)), null, 30000);
    assert.deepEqual(await p.evaluate(() => [["ster", "star"], ["rommel", "pot"], ["bus", "tin"], ["ster", "crown"], ["rommel", "crown"], ["bus", "crown"]].map(([n, l]) => __look(n, l).length)), [1, 1, 1, 1, 1, 1]);
    await until(p, () => __doors().some((f) => f >= 2), null, 40000);
    await until(p, () => __pics(".dk-note") > 0 && __pics(".dk-growl") > 0, null, 10000);
    await until(p, () => __pics("[data-dk-gift]") > 0, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk" }), timeout: 120000 });

  h.test("the evening: after one round, the jury table; an egg cake for each, the bean and the prize rise", async (p) => {
    await install(p);
    await until(p, () => __deco("zaal", "data-zaal") === 0, null, 90000);
    await until(p, () => __pics("[data-dk-koek]") > 0, null, 60000);
    await until(p, () => __look("bus", "koek").length === 1, null, 15000);
    await until(p, () => __pics(".dk-bean") > 0, null, 20000);
    await until(p, () => __pics(".dk-prize") > 0, null, 10000);
    assert.equal(await p.evaluate(() => __deco("zaal", "data-zaal")), 4, "the plate is empty");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), ...forced({ finder: "bus" }), timeout: 180000 });

  h.test("before dawn: one child, bare-headed, takes a crown from the table and wears it", async (p) => {
    await install(p);
    await until(p, () => __deco("tafel", "data-tafel") === 0, null, 15000);
    await until(p, () => __seen("ster").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __look("ster", "crown").length), 0);
    const others = await p.evaluate(() => ["rommel", "bus"].some((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)));
    assert.equal(others, false);
    await until(p, () => __deco("tafel", "data-tafel") === 1 && __look("ster", "crown").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the morning: the three take the star, the pot and the tin; the table is left bare", async (p) => {
    await install(p);
    await until(p, () => __deco("tafel", "data-tafel") === 3, null, 15000);
    await until(p, () => ["ster", "rommel", "bus"].every((n) => __seen(n).length === 1), null, 30000);
    assert.equal(await p.evaluate(() => __look("ster", "star").length), 0);
    await until(p, () => __deco("tafel", "data-tafel") === 6, null, 40000);
    assert.deepEqual(await p.evaluate(() => [__look("ster", "star").length, __look("rommel", "pot").length, __look("bus", "tin").length]), [1, 1, 1]);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("rain: one umbrella, held by the child with the tin", async (p) => {
    await install(p);
    await until(p, () => ["ster", "rommel", "bus"].every((n) => __seen(n).length), null, 40000);
    assert.deepEqual(await p.evaluate(() => ["ster", "rommel", "bus"].map((n) => __look(n, "umbrella").length)), [0, 0, 1]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("the heat: the doors stand ajar before the first song", async (p) => {
    await install(p);
    await until(p, () => T.decor("deuren").length >= 1, null, 15000);
    assert.ok((await p.evaluate(() => __doors())).every((f) => f === 1));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", temperature: 33, band: "hot" }), timeout: 60000 });

  h.test("on its real date, 6 January 2027, the show plays without a preview part", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "driekoningen-nl", null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-06", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
