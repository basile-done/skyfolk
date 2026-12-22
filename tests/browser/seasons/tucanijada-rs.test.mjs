// Tucanijada on the mock dashboard: the day before (tapping eggs on the teeth,
// the one egg in the evening), the contest (two eggs end to end, the judge
// close, one cracks), players walking in, the cup, the porch in rain, the hen
// at night, and the real date. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "tucanijada-rs";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: wx });
// Records, in the page, every pose and thing the yard has shown.
const watch = (p) => p.evaluate(() => {
  window.__tc = { poses: new Set(), judge: new Set(), broke: false, met: false, parts: new Set() };
  const tick = () => {
    const box = T.decor("table")[0];
    if (box) {
      for (const el of box.querySelectorAll("[data-k]")) __tc.parts.add(el.dataset.k);
      for (const el of box.querySelectorAll("[data-who]")) __tc.poses.add(+el.dataset.pose);
      const j = box.querySelector('[data-k="judge"]');
      if (j) __tc.judge.add(+j.dataset.pose);
      const l = box.querySelector('[data-k="eggL"]'), r = box.querySelector('[data-k="eggR"]');
      if (l && r && Math.abs(l.getBoundingClientRect().right - r.getBoundingClientRect().left) <= 8) __tc.met = true;
      if (box.querySelector('[data-egg="1"]')) __tc.broke = true;
    }
    requestAnimationFrame(tick);
  };
  tick();
});
const seen = (p) => p.evaluate(() => ({ poses: [...__tc.poses], judge: [...__tc.judge], broke: __tc.broke, met: __tc.met, parts: [...__tc.parts] }));
const start = async (p) => { await until(p, () => T.decor("table").length === 1, null, 12000); await watch(p); };

describe("tucanijada-rs", () => {
  h.test("the day before: a player taps an egg on his teeth, the hen looks on, no judge", async (p) => {
    await start(p);
    await until(p, () => __tc.poses.has(13) && __tc.parts.has("aside"), null, 30000);
    const s = await seen(p);
    assert.ok(s.parts.includes("hen") && s.parts.includes("basket"));
    assert.ok(!s.parts.includes("judge"));
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: 60000 });

  h.test("the evening before: the one egg goes into its box", async (p) => {
    await start(p);
    await until(p, () => __tc.parts.has("pbox") && __tc.parts.has("lantern"), null, 20000);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night" }), timeout: 40000 });

  h.test("the contest: two eggs end to end, the judge bends close, one cracks", async (p) => {
    await start(p);
    await until(p, () => __tc.met && __tc.broke && __tc.judge.has(1), null, 20000);
    const s = await seen(p);
    assert.ok(s.parts.includes("left") && s.parts.includes("right") && s.parts.includes("cup"));
    assert.ok(!s.parts.includes("porch"));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("rain: the contest under a porch", async (p) => {
    await start(p);
    await until(p, () => __tc.parts.has("porch") && __tc.broke, null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("wind: the judge holds his hat", async (p) => {
    await start(p);
    await until(p, () => __tc.judge.has(2), null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon" }), timeout: 60000 });

  h.test("the morning: players walk in with their eggs", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="player"] [data-look="egg"]'), null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 40000 });

  h.test("dusk: the cup lifted, then the egg in two halves", async (p) => {
    await start(p);
    await until(p, () => __tc.parts.has("knife") && __tc.parts.has("half0") && __tc.parts.has("half1") && __tc.judge.has(5), null, 25000);
    assert.ok((await seen(p)).parts.includes("cup"));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 60000 });

  h.test("the evening: shells in a bowl, the hen asleep", async (p) => {
    await start(p);
    await until(p, () => __tc.parts.has("bowl") && __tc.parts.has("hen"), null, 10000);
    assert.equal(await p.evaluate(() => T.decor("table")[0].querySelector('[data-k="hen"]').dataset.pose), "2");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night" }), timeout: 40000 });

  h.test("on its real dates", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-02" } } });
});
