// kerst-nl on the mock dashboard: on the 24th by day the tree and the box
// from work carried over the cards, set down and opened; at dusk the tree
// glowing and the pair stopping by it; on the 25th by day the table laid,
// in the evening the candles lit and the pair seated at its ends; on the
// 26th by day the front door opening and the pair going in; on the 28th the
// bare tree carried off its card. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites and the tree family's own tests.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kerst-nl";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Umbrellas on the stage, sampled every 100 ms until the scene ends (every
// actor gone after some came) or ms pass: { actors (the most at once),
// shown (samples with an umbrella in sight), hidden (samples with one put away) }.
const umbrellas = (p, ms = 60000) => p.evaluate(async (ms) => {
  const r = { actors: 0, shown: 0, hidden: 0 }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const n = document.querySelectorAll("#skyfolk-show [data-sf-actor]").length, u = [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')];
    if (r.actors && !n) break;
    r.actors = Math.max(r.actors, n);
    if (u.some((e) => e.style.visibility !== "hidden")) r.shown++;
    if (u.some((e) => e.style.visibility === "hidden")) r.hidden++;
    await T.sleep(100);
  }
  return r;
}, ms);
// The frame a thing of the day shows (-1: drawn empty, or none).
const frameOf = (p, id) => p.evaluate((id) => { const b = T.decor(id)[0], e = b && b.querySelector("[data-frame]"); return e ? +e.dataset.frame : -1; }, id);
const waitFrame = (p, id, f, timeout = 60000) => until(p, ([id, f]) => { const b = T.decor(id)[0], e = b && b.querySelector("[data-frame]"); return e && +e.dataset.frame === f; }, [id, f], timeout);

describe("kerst-nl", () => {
  h.test("24 Dec by day: the tree; the parent carries the box from work, sets it down and opens it", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("work-box").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => !!T.decor("tree")[0].querySelector(".glow")), false, "unlit by day");
    await seen(p, actor("parent"));
    await seen(p, actor("kid"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="box"]'), actor("parent")), "the box in the parent's hands");
    await waitFrame(p, "work-box", 1, 90000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 1]);
  }, { mode: "window", cfg: cfg("lead", "cloudy", "afternoon"), timeout: 120000 });

  h.test("24 Dec at dusk: the tree glows, the box stands opened; the pair walks over the cards", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("work-box").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => !!T.decor("tree")[0].querySelector(".glow")));
    assert.equal(await frameOf(p, "work-box"), 1);
    await seen(p, actor("parent"));
    await seen(p, actor("kid"));
  }, { mode: "window", cfg: cfg("lead", "clear-night", "dusk"), timeout: 60000 });

  h.test("25 Dec by day: the parent with the plates, the child with the candlesticks; the table is laid", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    assert.equal(await frameOf(p, "table"), 0, "the cloth only");
    await seen(p, actor("parent"));
    assert.ok(await p.evaluate(([a, b]) => !!document.querySelector(a + ' img[data-look="plates"]') && !!document.querySelector(b + ' img[data-look="sticks"]'), [actor("parent"), actor("kid")]));
    await waitFrame(p, "table", 1, 90000);
    assert.equal(await p.evaluate(() => T.decor("table")[0].querySelectorAll(".glow").length), 0, "no flames by day");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 120000 });

  h.test("25 Dec in the evening: the candles lit (a still glow), the pair seated at the two ends of the table", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    assert.equal(await frameOf(p, "table"), 2);
    assert.equal(await p.evaluate(() => [...T.decor("table")[0].querySelectorAll(".glow")].every((g) => getComputedStyle(g).animationName === "none")), true, "steady: no breathing");
    // both seated (frame 7: 28 and 24 px wide frames) at once, facing each other
    const seated = await until(p, ([a, b]) => {
      const pose = (s) => { const e = document.querySelector(s), img = e && e.querySelector("img.st"); return img ? [img.style.transform, e.querySelector(".fl").style.transform.includes("-1") ? -1 : 1] : ["", 0]; };
      const [pa, da] = pose(a), [pb, db] = pose(b);
      return pa.includes("-196px") && pb.includes("-168px") && da !== db;
    }, [actor("parent"), actor("kid")], 90000);
    assert.ok(seated);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("25 Dec in the evening rain: under umbrellas on the way, put away while they sit at the table", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    const seated = await until(p, ([a, b]) => {
      const pose = (s) => { const e = document.querySelector(s), img = e && e.querySelector("img.st"); return img ? img.style.transform : ""; };
      return pose(a).includes("-196px") && pose(b).includes("-168px");
    }, [actor("parent"), actor("kid")], 90000);
    assert.ok(seated);
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')].map((e) => e.style.visibility)), ["hidden", "hidden"], "both put away, seated");
    const r = await umbrellas(p);
    assert.ok(r.shown > 0, `out again as they walk on: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: cfg("day", "rainy", "night", { rising: false }), timeout: 150000 });

  h.test("26 Dec by day: the front door opens, the pair goes in, the door closes", async (p) => {
    await until(p, () => T.decor("door").length === 1, null, 15000);
    assert.equal(await frameOf(p, "door"), 0);
    await seen(p, actor("parent"));
    await waitFrame(p, "door", 1, 90000);
    await waitFrame(p, "door", 0, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["day", 1]);
  }, { mode: "window", cfg: cfg("day:1", "rainy", "afternoon"), timeout: 120000 });

  h.test("28 Dec: the bare tree (no lights) is carried off its card on the parent's shoulder; needles stay where it stood", async (p) => {
    await until(p, () => T.decor("tree").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => !!T.decor("tree")[0].querySelector(".glow")), false, "bare: no lights even at night");
    await until(p, (s) => !!document.querySelector(s + ' img[data-look="fir"]'), actor("parent"), 90000);
    await until(p, () => T.decor("tree").length === 0 && T.decor("needles").length === 1, null, 10000);
  }, { mode: "window", cfg: cfg("after:1", "clear-night", "night"), timeout: 120000 });

  h.test("on its real dates (26 Dec 2026 is the second day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-12-26" } } });
});
