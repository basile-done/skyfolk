// St. Urho's Day on the mock dashboard: the morning (people put on purple and
// green; then the hero shouts the grasshoppers away from the vine, and they
// leave without ever being touched), the afternoon's short parade, the soup on
// the long table at dusk, the town at dawn, the scarf and the grasshopper at
// night and in the small hours, snow (hop-marks), rain (umbrellas) and the
// real date. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "st-urhos-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: ID, preview: { date: "2027-03-16", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const count = (p, s) => p.evaluate((s) => document.querySelectorAll(s).length, s);
const seen = (p, name, timeout = 30000) => until(p, (s) => document.querySelector(s), actor(name), timeout);
// Every frame from now: how often a grasshopper's box met the hero's body
// (the middle of his box, the fork aside), whether his mouth opened, the
// rings, the marks, and how many grasshoppers were on screen with him.
const watch = (p) => p.evaluate(() => {
  window.__ur = { touched: 0, shouts: 0, rings: 0, marks: 0, together: 0 };
  const tick = () => {
    const man = document.querySelector('#skyfolk-show [data-sf-actor="urho"]');
    if (man) {
      const m = man.getBoundingClientRect(), bugs = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="grasshopper"]')];
      const img = man.querySelector("img.st"), f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(man.style.width));
      if (f === 8 || f === 9) __ur.shouts++;
      __ur.together = Math.max(__ur.together, bugs.length);
      for (const b of bugs) {
        const r = b.getBoundingClientRect();
        if (+getComputedStyle(b).opacity > 0.5 && r.left < m.right - 10 && r.right > m.left + 10 && r.top < m.bottom && r.bottom > m.top) __ur.touched++;
      }
    }
    __ur.rings = Math.max(__ur.rings, document.querySelectorAll("#skyfolk-show [data-ring]").length);
    __ur.marks = Math.max(__ur.marks, document.querySelectorAll("#skyfolk-show [data-mark]").length);
    requestAnimationFrame(tick);
  };
  tick();
});

describe("st-urhos-day-us", () => {
  h.test("a morning: purple and green on three people, then the shout: the grasshoppers gather, he shouts, they leave untouched", async (p) => {
    await until(p, () => T.decor("vine").length === 1, null, 12000);
    await watch(p);
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("townsperson"), 20000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="townsperson"]')].every((el) => {
      const worn = [...el.querySelectorAll("img[data-look]")].map((i) => i.dataset.look);
      return worn.some((w) => w.includes("P")) && worn.some((w) => w.includes("G"));
    }) && document.querySelectorAll('#skyfolk-show [data-sf-actor="townsperson"]').length === 3, null, 25000);
    await seen(p, "urho", 40000);
    await until(p, () => __ur.together >= 2 && __ur.shouts > 0 && __ur.rings > 0, null, 20000);
    await until(p, (s) => !document.querySelector(s), actor("grasshopper"), 20000);
    const s = await p.evaluate(() => __ur);
    assert.equal(s.touched, 0, "no grasshopper ever meets him");
    assert.equal(s.marks, 0, "no hop-marks on a mild dry morning");
    assert.equal(await count(p, "#skyfolk-show [data-sf-actor=urho]") <= 1, true);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", temperature: 8 }), timeout: 120000 });

  h.test("a snowy morning: hop-marks where the grasshoppers jump, snow on the heads", async (p) => {
    await until(p, () => T.decor("vine").length === 1, null, 12000);
    await watch(p);
    await seen(p, "townsperson");
    assert.ok(await count(p, `${actor("townsperson")} img[data-look="snow"]`) >= 1);
    await until(p, () => __ur.marks > 0, null, 70000);
    assert.equal((await p.evaluate(() => __ur)).touched, 0);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -8 }), timeout: 120000 });

  h.test("an afternoon in rain: the parade on one card (truck, giant grasshopper, children under umbrellas), soon over", async (p) => {
    await seen(p, "truck");
    await seen(p, "giant-grasshopper");
    await seen(p, "kid");
    assert.ok(await count(p, `${actor("kid")} img[data-look="umbrella"]`) >= 1);
    await until(p, (s) => !document.querySelector(s), actor("truck"), 20000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("dusk: the long table stands and townspeople in purple and green come to it", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("townsperson"), 20000);
    assert.ok(await count(p, `${actor("townsperson")} img[data-look$="P"]`) >= 3);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: 60000 });

  h.test("dawn: the town and the vine, an early riser; nobody shouting yet", async (p) => {
    await until(p, () => T.decor("vine").length === 1 && T.decor("town").length === 1, null, 12000);
    await seen(p, "townsperson");
    assert.equal(await count(p, actor("urho")), 0);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dawn" }), timeout: 60000 });

  for (const rising of [false, true]) {
    h.test(`night (${rising ? "small hours" : "evening"}): the scarf on its peg and one grasshopper`, async (p) => {
      await until(p, () => T.decor("peg").length === 1, null, 12000);
      await seen(p, "grasshopper");
      assert.equal(await count(p, actor("grasshopper")), 1);
      assert.equal(await p.evaluate(() => T.decor("vine").length), 0);
    }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising }), timeout: 60000 });
  }

  h.test("on its real date", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-16" } } });
});
