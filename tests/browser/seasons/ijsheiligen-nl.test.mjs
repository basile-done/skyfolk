// IJsheiligen on the mock dashboard: at a freezing dusk the gardener reads
// the thermometer and the pots end up covered; at a mild dusk they never
// are; rime on the cover at a freezing dawn; the day after, seedlings go
// into the bed on a mild morning and none on a freezing one, the pots
// staying covered; the window lit at night with a steady glow; a phone; no
// text anywhere in the show. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ijsheiligen-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the frame a decoration shows: its newest box (a cross-fade puts the new one on top)
  window.__f = (id, attr) => { const bs = T.decor(id), b = bs[bs.length - 1], el = b && b.querySelector(`[data-${attr || id}]`); return el ? +el.getAttribute(`data-${attr || id}`) : null; };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__watch = async (ms, id, attr) => {
    const o = [];
    for (let t = 0; t < ms; t += 100) { const f = __f(id, attr); if (f != null && o[o.length - 1] !== f) o.push(f); await __sleep(100); }
    return o;
  };
  window.__noText = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor]'), ...["ijs-gevel", "potten", "bed"].flatMap((id) => T.decor(id))]
    .map((el) => el.textContent.trim()).filter(Boolean);
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.show, c.part]; });
};
const COVERED = [2, 3, 4, 5];

describe("IJsheiligen", () => {
  h.test("a freezing dusk: the gardener comes out and reads the thermometer, the cover goes over the pots, the window lit", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day"]);
    await until(p, () => __f("ijs-gevel", "meter") === 0 && __f("potten") === 0, null, 15000);
    await until(p, () => __seen("tuinier").length === 1, null, 20000);
    await until(p, () => [2, 3, 4, 5].includes(__f("potten")), null, 45000);
    assert.equal(await p.evaluate(() => __seen().length), 1, "one actor");
    assert.ok(await p.evaluate(() => T.decor("ijs-gevel")[0].querySelector("[data-lamp]") !== null), "the window lit from dusk");
    assert.deepEqual(await p.evaluate(() => __noText()), [], "no text in the show");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "dusk", rising: false, temperature: -2 }), timeout: 90000 });

  h.test("a mild dusk: the pots are watered and never covered", async (p) => {
    await install(p);
    await until(p, () => __seen("tuinier").length === 1, null, 20000);
    const f = await p.evaluate(() => __watch(25000, "potten"));
    assert.ok(f.length && f.every((x) => x === 0 || x === 6), JSON.stringify(f));
    assert.equal(await p.evaluate(() => __f("ijs-gevel", "meter")), 3);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk", rising: false, temperature: 18 }), timeout: 90000 });

  h.test("a freezing dawn: rime on the cover, a corner lifted", async (p) => {
    await install(p);
    await until(p, () => __f("potten") === 3, null, 15000);
    await until(p, () => __seen("tuinier").length === 1, null, 20000);
    await until(p, () => __f("potten") === 5, null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn", rising: true, temperature: -2 }), timeout: 90000 });

  h.test("the day after, a mild morning: the tray out of the window, seedlings set in the bed", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "after"]);
    await until(p, () => __f("bed") === 2 && __f("ijs-gevel", "gevel") % 6 < 3, null, 15000);
    await until(p, () => __f("bed") > 2, null, 60000);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning", rising: true, temperature: 16 }), timeout: 90000 });

  h.test("the day after, a freezing morning: nothing planted, the pots stay covered, the tray carried back in", async (p) => {
    await install(p);
    await until(p, () => __f("bed") === 7 && __f("potten") === 3, null, 15000);
    await until(p, () => __seen("tuinier").length === 1, null, 20000);
    const f = await p.evaluate(() => __watch(20000, "bed"));
    assert.deepEqual(f, [7]);
    assert.ok([2, 3, 4, 5].includes(await p.evaluate(() => __f("potten"))));
    await until(p, () => __f("ijs-gevel", "gevel") % 6 >= 3, null, 30000);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning", rising: true, temperature: -1 }), timeout: 90000 });

  h.test("night: the window's lit frame and a steady glow (no animation on it)", async (p) => {
    await install(p);
    await until(p, () => __f("ijs-gevel", "gevel") >= 6, null, 15000);
    assert.equal(await p.evaluate(() => getComputedStyle(T.decor("ijs-gevel")[0].querySelector("[data-lamp]")).animationName), "none");
    await until(p, () => __seen("tuinier").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false, temperature: 9 }), timeout: 60000 });

  h.test("a phone: one actor at most, the house and the pots inside their card", async (p) => {
    await install(p);
    await until(p, () => __seen("tuinier").length === 1, null, 25000);
    for (let i = 0; i < 20; i++) {
      const r = await p.evaluate(() => {
        const inside = ["ijs-gevel", "potten", "bed"].every((id) => T.decor(id).every((b) => { const k = __rect(b); return k.left >= -1 && k.right <= innerWidth + 1; }));
        return { n: __seen().length, inside };
      });
      assert.ok(r.n <= 1, `actors: ${r.n}`);
      assert.ok(r.inside);
      await p.evaluate(() => __sleep(500));
    }
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "clear-night", phase: "dusk", rising: false, temperature: -2 }), timeout: 90000 });

  h.test("the day after on a phone: the bed beside the house", async (p) => {
    await install(p);
    await until(p, () => T.decor("bed").length > 0 && T.decor("ijs-gevel").length > 0, null, 15000);
    await until(p, () => __f("bed") > 4, null, 60000);
  }, { mode: "window", viewport: PHONE, cfg: cfg("after", { condition: "partlycloudy", phase: "afternoon", rising: false, temperature: 15 }), timeout: 90000 });
});
