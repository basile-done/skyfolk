// Sternsinger on the mock dashboard: the 6th's beat at a door (the three
// children with their crowns, the star and the tin; a song; the door opens;
// the chalk line written glyph by glyph with the year of the date; a coin in
// the tin; the householder's wave), the chalk again in the third visit and
// later, the 5th's walk with a song and a coin but no new chalk, the 7th's
// chalk standing with a neighbour and a child of the house, the small hours
// with no child, the evening's walk home, the weather (umbrellas, snow, the
// door ajar in the heat), no cards (the doorway on the screen's edge) and the
// real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sternsinger-de";
const cfg = (part, wx = {}, date = "2027-01-06") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 5, ...wx } });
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
  window.__walls = () => T.decor("tueren").map((b) => ({ frame: __frame(b.querySelector("[data-spot]")), glyphs: [...b.querySelectorAll("[data-glyph]")].map((g) => __frame(g)) }));
  window.__chalked = () => __walls().filter((w) => w.glyphs.length === 11).length;
  window.__look = (name, look) => __seen(name).flatMap((a) => [...a.querySelectorAll(`[data-look="${look}"]`)]);
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 4 && r.bottom <= c.t + 6); };
  window.__kids = ["kreide", "dose", "ster"];
  window.__pics = (sel) => document.querySelectorAll(`#skyfolk-show ${sel}`).length;
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; });

describe("Sternsinger", () => {
  h.test("the 6th, morning: three crowned children with the star and the tin; the door opens, notes rise, the chalk line is written with the year, a coin drops in the tin", async (p) => {
    await install(p);
    await until(p, () => T.decor("tueren").length >= 1, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "morning"]);
    const before = await p.evaluate(() => __chalked());
    await until(p, () => __kids.every((n) => __seen(n).some(__onCard)), null, 30000);
    assert.deepEqual(await p.evaluate(() => [["ster", "star"], ["dose", "tin"], ["kreide", "crown"], ["dose", "crown"], ["ster", "crown"]].map(([n, l]) => __look(n, l).length)), [1, 1, 1, 1, 1]);
    await until(p, () => __pics(".sf-note") > 0, null, 15000);
    // each note rises over a singer: over a child's width, its foot at least 20 px above the child's feet
    const off = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show .sf-note")].filter((n) => {
      const r = __rect(n);
      return !__kids.some((k) => __seen(k).some((a) => { const q = __rect(a); return r.right > q.left && r.left < q.right && r.bottom <= q.bottom - 20; }));
    }).length);
    assert.equal(off, 0, "every note over a singing child");
    await until(p, () => __walls().some((w) => w.frame >= 2), null, 40000);
    await until(p, () => __walls().some((w) => w.glyphs.length > 0 && w.glyphs.length < 11), null, 40000);
    await until(p, (b) => __chalked() > b, before, 40000);
    const line = await p.evaluate(() => __walls().find((w) => w.glyphs.length === 11 && w.frame != null).glyphs);
    assert.deepEqual(line, [2, 0, 10, 12, 11, 13, 11, 14, 11, 2, 7], "20*C+M+B+27");
    await until(p, () => __pics("[data-sf-coin]") > 0, null, 20000);
    await until(p, () => __look("dose", "tin").some((t) => __frame(t) === 1), null, 20000);
    await until(p, () => __walls().some((w) => w.frame === 5), null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 150000 });

  h.test("the 6th, morning: the chalk is written again in the third visit and later, not only in the first two (a new bare house comes once every door is chalked)", async (p) => {
    await install(p);
    await until(p, () => T.decor("tueren").length >= 1, null, 15000);
    await until(p, () => {
      const s = window.__seq || (window.__seq = { coins: 0, air: false });
      const air = __pics("[data-sf-coin]") > 0;
      if (air && !s.air) s.coins++;
      s.air = air;
      return s.coins >= 2 && __walls().some((w) => w.glyphs.length > 0 && w.glyphs.length < 11);
    }, null, 170000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 200000 });

  h.test("the year is the year of the date played: 2029 gives 29", async (p) => {
    await install(p);
    await until(p, () => __walls().some((w) => w.glyphs.length === 11), null, 20000);
    const line = await p.evaluate(() => __walls().find((w) => w.glyphs.length === 11).glyphs);
    assert.deepEqual(line.slice(0, 2).concat(line.slice(9)), [2, 0, 2, 9]);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "afternoon" }, "2029-01-07"), timeout: 60000 });

  h.test("the 5th, afternoon: on the way, the three at a door with a song and a coin, and no door gets chalk", async (p) => {
    await install(p);
    await until(p, () => T.decor("tueren").length >= 1, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", "afternoon"]);
    const before = await p.evaluate(() => __chalked());
    await until(p, () => __kids.every((n) => __seen(n).some(__onCard)), null, 30000);
    await until(p, () => __pics("[data-sf-coin]") > 0, null, 60000);
    assert.equal(await p.evaluate(() => __chalked()), before);
  }, { mode: "window", cfg: cfg("lead", { condition: "cloudy", phase: "afternoon" }, "2027-01-05"), timeout: 120000 });

  h.test("the 7th, morning: every door chalked; a neighbour and a child of the house at a door, no crowned child", async (p) => {
    await install(p);
    await until(p, () => T.decor("tueren").length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => __chalked() === __walls().length), true);
    await until(p, () => ["haus", "neighbour"].every((n) => __seen(n).some(__onCard)), null, 40000);
    assert.equal(await p.evaluate(() => __kids.some((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`))), false);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning" }, "2027-01-07"), timeout: 90000 });

  h.test("the small hours: only a grown-up with a lantern looks at the chalk; no child", async (p) => {
    await install(p);
    await until(p, () => __seen("neighbour").some(__onCard), null, 40000);
    assert.equal(await p.evaluate(() => __look("neighbour", "lantern").length), 1);
    assert.equal(await p.evaluate(() => __kids.concat(["haus"]).some((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`))), false);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the evening: the three and a grown-up with a lantern walk home past doors that all carry chalk", async (p) => {
    await install(p);
    await until(p, () => [...__kids, "neighbour"].every((n) => __seen(n).length), null, 40000);
    assert.equal(await p.evaluate(() => __chalked() === __walls().length), true);
    assert.equal(await p.evaluate(() => __look("neighbour", "lantern").length), 1);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("rain: umbrellas on the star and the tin, none on the child who writes", async (p) => {
    await install(p);
    await until(p, () => __kids.every((n) => __seen(n).length), null, 40000);
    assert.deepEqual(await p.evaluate(() => __kids.map((n) => __look(n, "umbrella").length)), [0, 1, 1]);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("snow: snow lies on the crowns", async (p) => {
    await install(p);
    await until(p, () => __kids.every((n) => __seen(n).length), null, 40000);
    assert.deepEqual(await p.evaluate(() => __kids.map((n) => __frame(__look(n, "crown")[0]))), [1, 1, 1]);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "morning", temperature: -3, band: "freezing" }), timeout: 90000 });

  h.test("the heat: the doors stand ajar", async (p) => {
    await install(p);
    await until(p, () => T.decor("tueren").length >= 1, null, 15000);
    await until(p, () => __walls().every((w) => w.frame === 1), null, 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", temperature: 33, band: "hot" }), timeout: 60000 });

  h.test("no cards: the doorway stands on the bottom edge for the beat and the children stand before it", async (p) => {
    await install(p);
    await until(p, () => document.querySelector("#skyfolk-show [data-sf-stage-wall]"), null, 40000);
    await until(p, () => __kids.every((n) => __seen(n).some((a) => Math.abs(__rect(a).bottom - innerHeight) <= 4)), null, 40000);
    assert.equal(await p.evaluate(() => T.decor("tueren").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real dates, 5, 6 and 7 January 2027, the show plays its part", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "sternsinger-de", null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-05", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  h.test("6 January 2027 is the day", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "sternsinger-de", null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-06", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  h.test("7 January 2027 is the afterglow", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "sternsinger-de", null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "after");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-07", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
