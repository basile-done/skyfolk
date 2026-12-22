// Le carnaval de Martinique on the mock dashboard: the giant king over
// dancers and drummers on the Sunday; pyjamas before sunrise and the small
// wedding on the Monday; red on the Tuesday, in the street and on the cards;
// black and white behind the king on the Wednesday and an empty street at
// night; one row of cards; the real date. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vaval-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (day, wx) => ({ ...ON, seasonal_preview: `${ID}:day${day ? `:${day}` : ""}`, preview: { date: "2027-06-01", temperature: 22, ...wx } });
const AFTERNOON = { condition: "cloudy", phase: "afternoon", rising: false };
const opts = (day, wx, extra = {}) => ({ mode: "window", cfg: cfg(day, wx), timeout: 120000, ...extra });
const install = (p) => p.evaluate(() => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__box = (el) => el.getBoundingClientRect();
  window.__glows = () => document.querySelectorAll("#skyfolk-show .glow, #skyfolk-decor .glow").length;
});

describe("vaval-fr", () => {
  h.test("Sunday: the king stands several people high above the dancers and drummers, onlookers on the cards, no glow", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("dancer").length >= 2 && __seen("drummer").length >= 1, null, 40000);
    const r = await p.evaluate(() => {
      const king = __seen("vaval")[0], top = __box(king.querySelector('[data-look="king"]')).top, d = __box(__seen("dancer")[0]);
      return { kings: __all("vaval").length, height: __box(king).bottom - top, person: d.height, above: d.top - top, fixed: "sfFixed" in king.dataset, others: __all("mourner").length + __all("bride").length };
    });
    assert.equal(r.kings, 1);
    assert.ok(r.height >= 2.7 * r.person, `${r.height} beside ${r.person}`);
    assert.ok(r.above > r.person, "his head is well over theirs");
    assert.equal(r.others, 0);
    assert.equal(r.fixed, false, "on a card");
    await until(p, () => T.decor("vv-crowd").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __glows()), 0);
  }, opts(0, AFTERNOON));

  h.test("Monday before sunrise: neighbours in pyjamas and one asleep who wakes; no king, no wedding", async (p) => {
    await install(p);
    await until(p, () => __seen("sleeper").length === 1 && __seen("neighbour").length >= 2, null, 40000);
    assert.ok(await p.evaluate(() => [...__all("sleeper"), ...__all("neighbour")].every((a) => a.dataset.dress === "pj")));
    assert.equal(await p.evaluate(() => __all("vaval").length + __all("bride").length + __glows()), 0);
  }, opts(1, { condition: "clear-night", phase: "night", rising: true }));

  h.test("Monday afternoon: the bride with a bouquet beside the groom, small", async (p) => {
    await install(p);
    await until(p, () => __seen("bride").length === 1 && __seen("groom").length === 1, null, 40000);
    const r = await p.evaluate(() => {
      const b = __seen("bride")[0], g = __seen("groom")[0];
      return { bouquet: !!b.querySelector('[data-look="bouquet"]'), same: __box(b).height === __box(g).height, apart: Math.abs(__box(b).left - __box(g).left), kings: __all("vaval").length };
    });
    assert.deepEqual([r.bouquet, r.same, r.kings], [true, true, 0]);
    assert.ok(r.apart < 60, `${r.apart}px apart`);
  }, opts(1, AFTERNOON));

  h.test("Tuesday: everyone in red, in the street and standing on several cards", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length >= 3 && T.decor("vv-crowd").length >= 4, null, 40000);
    const r = await p.evaluate(() => ({
      street: [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.dress),
      cards: [...document.querySelectorAll('[data-sf-decor^="vv-crowd"] [data-spot]')].map((e) => e.dataset.dress),
    }));
    assert.ok(r.street.every((d) => d === "red"), r.street.join());
    assert.ok(r.cards.length >= 4 && r.cards.every((d) => d === "red"), r.cards.join());
    assert.equal(await p.evaluate(() => __all("vaval").length), 0);
  }, opts(2, AFTERNOON));

  h.test("Wednesday: the king ahead, black and white behind him", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("mourner").length >= 3, null, 40000);
    const r = await p.evaluate(() => {
      const k = __seen("vaval")[0], d = /scaleX\(-1\)/.test(k.querySelector(".fl").style.transform) ? -1 : 1, x = (e) => __box(e).left + __box(e).width / 2;
      return { behind: __seen("mourner").every((m) => (x(k) - x(m)) * d > 0), dress: [k, ...__all("mourner")].map((e) => e.dataset.dress), dancers: __all("dancer").length };
    });
    assert.equal(r.behind, true);
    assert.ok(r.dress.every((x) => x === "mourn"), r.dress.join());
    assert.equal(r.dancers, 0);
  }, opts(3, AFTERNOON));

  h.test("Wednesday evening: an empty street, scraps of paper on the cards", async (p) => {
    await install(p);
    await until(p, () => T.decor("vv-scraps").length >= 2, null, 20000);
    const n = await p.evaluate(async () => { let n = 0; for (let t = 0; t < 8000; t += 200) { n += document.querySelectorAll("#skyfolk-show [data-sf-actor]").length + T.decor("vv-crowd").length; await new Promise((r) => setTimeout(r, 200)); } return n; });
    assert.equal(n, 0);
  }, opts(3, { condition: "clear-night", phase: "night", rising: false }));

  h.test("one row of cards under the strip: the whole street along the bottom, no onlookers left on the cards", async (p) => {
    await install(p);
    await until(p, () => __seen("vaval").length === 1 && __seen("dancer").length >= 1, null, 60000);
    const r = await p.evaluate(() => ({
      fixed: [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].every((a) => "sfFixed" in a.dataset),
      feet: Math.round(innerHeight - __box(__seen("dancer")[0]).bottom),
      crowd: T.decor("vv-crowd").length, standIn: sfTest.DECOR.forDecor(sfTest.SHOW.run.owner).standIn,
    }));
    assert.deepEqual([r.standIn, r.fixed, r.crowd], [true, true, 0]);
    assert.ok(r.feet < 40, `${r.feet}px over the bottom edge`);
  }, opts(0, AFTERNOON, { query: { sections: "4", tiles: "2", stack: "0" } }));

  h.test("on its real date: Ash Wednesday 2027 is 10 February", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 3]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-10", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
