// La Saint-Médard on the mock dashboard: the house door on a card and the
// watcher who holds out a hand to the sky: drops and the umbrella in rain, a
// dry palm and a shut umbrella in sun, the umbrella stood by the door on 9
// June, carried indoors or left out on 11 June, the doorway in a storm, a
// sky that changes while it plays, and the bottom edge without cards.
// (Scrolling, dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-medard-fr";
const ONLY = only(ID); // independent of the other seasons
const cfg = (pick, wx) => ({ ...ONLY, seasonal_preview: `${ID}:${pick}`, preview: { date: "2026-12-01", temperature: 15, ...wx } });
const T_OUT = 120000;
const WHO = '#skyfolk-show [data-sf-actor="watcher"]';

// Every 100 ms while the watcher is on the stage (from when it first is,
// until it is gone, or ms pass): what it wears, where it is, the house.
const watch = (p, ms = 45000) => p.evaluate(async (ms) => {
  const out = [], t0 = performance.now();
  let seen = false;
  while (performance.now() - t0 < ms) {
    const a = document.querySelector('#skyfolk-show [data-sf-actor="watcher"]');
    if (a) {
      seen = true;
      const r = __rect(a), box = T.decor("maison")[0];
      out.push({ op: +getComputedStyle(a).opacity, x: r.left + r.width / 2, y: r.bottom, sky: a.dataset.sky || null,
        umbrella: !!a.querySelector('[data-look="umbrella"]'), drops: !!a.querySelector('[data-look="drops"]'), fan: !!a.querySelector('[data-look="fan"]'),
        lean: box ? !!box.querySelector("[data-lean]") : null, coat: box ? !!box.querySelector("[data-coat]") : null, door: box ? __rect(box) : null });
    } else if (seen) break;
    await T.sleep(100);
  }
  return out;
}, ms);
const first = async (p) => { await until(p, (sel) => document.querySelector(sel), WHO, 20000); return watch(p); };

describe("saint-medard-fr", () => {
  h.test("8 June in rain: the hand out, drops on it, the umbrella from the door goes up", async (p) => {
    await until(p, () => T.decor("maison").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    const list = await first(p);
    assert.ok(list.some((s) => s.drops && s.sky === "wet" && !s.umbrella), "drops on the open hand, no umbrella yet");
    const up = list.filter((s) => s.umbrella);
    assert.ok(up.length > 10, "the umbrella stays up a while");
    assert.ok(up.every((s) => !s.lean), "it is the one that stood by the door");
    assert.ok(up.every((s) => !s.drops));
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("8 June in sun: a dry hand; the umbrella stays shut by the door", async (p) => {
    const list = await first(p);
    assert.ok(list.some((s) => s.sky === "fine"));
    assert.ok(list.every((s) => !s.umbrella && !s.drops && !s.fan), "nothing on the hand, nothing up");
    assert.ok(list.every((s) => s.lean), "the umbrella leans by the door all along");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("8 June hot and dry: a fan, then the umbrella as a sunshade", async (p) => {
    const list = await first(p);
    const fan = list.findIndex((s) => s.fan), shade = list.findIndex((s) => s.umbrella);
    assert.ok(fan >= 0 && shade > fan, `fan ${fan}, sunshade ${shade}`);
    assert.ok(list.every((s) => !s.drops));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", temperature: 33 }), timeout: T_OUT });

  h.test("a sky that turns to rain while it plays: the verdict follows it", async (p) => {
    await until(p, (sel) => document.querySelector(sel), WHO, 20000);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: 15, condition: "rainy", phase: "morning" }));
    const list = await watch(p);
    assert.ok(list.some((s) => s.sky === "wet" && s.drops), "drops");
    assert.ok(list.some((s) => s.umbrella), "and the umbrella");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("a storm: the watcher stays at the doorway, the umbrella goes up there", async (p) => {
    const list = await first(p);
    const seen = list.filter((s) => s.op > 0.5), box = seen[0].door;
    assert.ok(seen.length > 20 && seen.every((s) => s.x > box.left - 6 && s.x < box.right + 6), "never leaves the door");
    assert.ok(list.some((s) => s.umbrella));
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon" }), timeout: T_OUT });

  h.test("fog: the hand out, no drops and no umbrella", async (p) => {
    const list = await first(p);
    assert.ok(list.some((s) => s.sky === "blind"));
    assert.ok(list.every((s) => !s.umbrella && !s.drops));
  }, { mode: "window", cfg: cfg("day", { condition: "fog", phase: "morning" }), timeout: T_OUT });

  h.test("9 June: the folded umbrella is brought out and stood by the door; no hand out", async (p) => {
    const list = await first(p);
    assert.equal(list[0].lean, false, "not there at first");
    assert.equal(list[list.length - 1].lean, true, "stood by the door");
    assert.ok(list.every((s) => !s.sky && !s.umbrella && !s.coat));
  }, { mode: "window", cfg: cfg("after", { condition: "partlycloudy", phase: "morning" }), timeout: T_OUT });

  h.test("10 June in the cold: the coat is hung up by the door too", async (p) => {
    const list = await first(p);
    assert.equal(list[list.length - 1].coat, true);
  }, { mode: "window", cfg: cfg("after:1", { condition: "cloudy", phase: "morning", temperature: 4 }), timeout: T_OUT });

  h.test("11 June, fine: the same look, then the umbrella is carried indoors", async (p) => {
    const list = await first(p);
    assert.equal(list[0].lean, true, "by the door at first");
    assert.ok(list.some((s) => s.sky === "fine"));
    assert.equal(list[list.length - 1].lean, false, "gone indoors");
    assert.ok(list.every((s) => !s.umbrella && !s.drops));
  }, { mode: "window", cfg: cfg("after:2", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("11 June, rain: the umbrella goes up and stays by the door", async (p) => {
    const list = await first(p);
    assert.ok(list.some((s) => s.drops));
    assert.ok(list.some((s) => s.umbrella));
    assert.equal(list[list.length - 1].lean, true, "left out");
  }, { mode: "window", cfg: cfg("after:2", { condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("11 June, cloudy: a shrug, the umbrella stays", async (p) => {
    const list = await first(p);
    assert.equal(list[list.length - 1].lean, true);
    assert.ok(list.every((s) => !s.umbrella));
  }, { mode: "window", cfg: cfg("after:2", { condition: "cloudy", phase: "afternoon" }), timeout: T_OUT });

  h.test("no cards, rain: along the bottom edge, the umbrella goes up", async (p) => {
    const list = await first(p), vh = await p.evaluate(() => innerHeight);
    assert.equal(await p.evaluate(() => T.decor("maison").length), 0, "no house");
    assert.ok(list.every((s) => Math.abs(s.y - vh) < 8), "along the bottom edge");
    assert.ok(list.some((s) => s.umbrella));
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("on its real dates (this show alone): 8 June is the day, 11 June the third after it", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await p.evaluate(() => wb.setPreview({ date: "2027-06-11", condition: "cloudy", phase: "morning" }));
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().part === "after" && sfTest.SHOW.run.ctx().daysFromDay === 3, null, 30000);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-06-08", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });
});
