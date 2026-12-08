// Sveti Sava on the mock dashboard: in the morning the slava table and its
// host on a card, the teacher and three pupils who come in, sing (notes
// rise over them) and bow; in the evening the same by lamplight; in the
// afternoon the village: the fold on one card, the firs on another, the
// wolf that stays on its own card by the trees and the herder with his
// closed razor at the gate; in the small hours the flock lies down; in the
// rain the pupils and the host hold umbrellas; without cards the pupils sing
// along the bottom edge; on its real date. (Scrolling, dialogs, keep-clear,
// teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sveti-sava-rs";
const ONLY = only(ID); // independent of the other seasons
const cfg = (wx) => ({ ...ONLY, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 6, ...wx } });
const T_OUT = 120000;
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// How many actors of a name are shown now (opacity 0.5 or more, on the screen).
const shownCount = (p, name) => p.evaluate((sel) => [...document.querySelectorAll(sel)].filter((a) => {
  const r = __rect(a);
  return +getComputedStyle(a).opacity >= 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
}).length, actor(name));
// The frame a decoration's picture shows (its image's translateX over the frame's width).
const decorFrame = (p, id, sel, w) => p.evaluate(([id, sel, w]) => {
  const b = T.decor(id)[0], img = b && b.querySelector(`${sel} img`);
  const m = img && /translateX\((-?[\d.]+)px/.exec(img.style.transform);
  return img ? (m ? Math.round(-parseFloat(m[1]) / w) : 0) : null;
}, [id, sel, w]);
// The card (its rectangle) under a decoration's box.
const cardUnder = (p, id) => p.evaluate((id) => {
  const b = T.decor(id)[0];
  if (!b) return null;
  const r = __rect(b), x = r.left + r.width / 2;
  return T.cards().find((c) => Math.abs(c.t + 2 - r.bottom) < 4 && x >= c.l && x <= c.r) || null;
}, id);

describe(ID, () => {
  h.test("a sunny morning: the slava table on a card, the teacher and three pupils come in, sing (notes rise) and bow; no village", async (p) => {
    await until(p, () => T.decor("slava").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => !!T.decor("slava")[0].querySelector("[data-table]") && !!T.decor("slava")[0].querySelector("[data-host]")), "the table and the host");
    await until(p, (sel) => document.querySelector(sel), actor("teacher"), 15000);
    let most = 0;
    for (let i = 0; i < 60 && most < 3; i++) { most = Math.max(most, await shownCount(p, "pupil")); await p.waitForTimeout(200); }
    assert.equal(most, 3, "three pupils");
    await until(p, () => document.querySelector('#skyfolk-decor [data-sf-decor="slava"] .sv-note'), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("fold").length + T.decor("forest").length), 0, "no village in the morning");
    assert.equal(await p.evaluate(() => T.decor("slava")[0].querySelector(".glow")), null, "no lamp by day");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("the evening: the school again, by lamplight (a steady glow, no pulse)", async (p) => {
    await until(p, () => { const b = T.decor("slava")[0]; return b && b.querySelector(".glow"); }, null, 15000);
    assert.equal(await p.evaluate(() => getComputedStyle(T.decor("slava")[0].querySelector(".glow")).animationName), "none");
    await until(p, (sel) => document.querySelector(sel), actor("pupil"), 15000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false, temperature: 0 }), timeout: T_OUT });

  h.test("a sunny afternoon: the fold and the firs on two cards; the wolf stays on the firs' card; the herder holds up his closed razor at the gate", async (p) => {
    await until(p, () => T.decor("fold").length === 1 && T.decor("forest").length === 1, null, 15000);
    const fold = await cardUnder(p, "fold"), forest = await cardUnder(p, "forest");
    assert.ok(fold && forest, "both on cards");
    assert.notDeepEqual([fold.l, fold.t], [forest.l, forest.t], "two cards");
    assert.equal(await p.evaluate(() => T.decor("slava").length), 0, "no school in the afternoon");
    await until(p, (sel) => document.querySelector(sel), actor("wolf"), 15000);
    const seen = await p.evaluate(async (sel) => {
      const out = [], t0 = performance.now();
      let razor = false;
      while (performance.now() - t0 < 16000) {
        const w = document.querySelector(sel);
        if (w && +getComputedStyle(w).opacity > 0.3) { const r = __rect(w); out.push({ x: r.left + r.width / 2, y: r.bottom }); }
        if (document.querySelector('#skyfolk-show [data-sf-actor="herder"] [data-look="razor"]')) razor = true;
        await new Promise((r) => setTimeout(r, 100));
      }
      return { out, razor };
    }, actor("wolf"));
    assert.ok(seen.out.length > 10, "the wolf was seen");
    assert.ok(seen.out.every((s) => s.x >= forest.l - 2 && s.x <= forest.r + 2 && Math.abs(s.y - forest.t) < 12), "the wolf keeps to the firs' card");
    assert.ok(seen.razor, "the razor, closed, in the herder's hand");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("the small hours: the village, the flock lying in the fold", async (p) => {
    await until(p, () => T.decor("fold").length === 1, null, 15000);
    assert.equal(await decorFrame(p, "fold", "[data-fold]", 92), 3);
    await until(p, (sel) => document.querySelector(sel), actor("herder"), 15000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true, temperature: 0 }), timeout: T_OUT });

  h.test("rain in the morning: the pupils sing under umbrellas, the host holds one too", async (p) => {
    await until(p, () => { const b = T.decor("slava")[0]; return b && b.querySelector('[data-look="umbrella"]'); }, null, 15000);
    await until(p, (sel) => document.querySelector(`${sel} [data-look="umbrella"]`), actor("pupil"), 20000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("no cards: no table; the teacher and the pupils sing along the bottom edge", async (p) => {
    await until(p, (sel) => document.querySelector(sel), actor("pupil"), 20000);
    await until(p, () => document.querySelector("#skyfolk-show .sv-note"), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("slava").length), 0);
    const ys = await p.evaluate((sel) => [...document.querySelectorAll(sel)].map((a) => __rect(a).bottom), actor("pupil"));
    const vh = await p.evaluate(() => innerHeight);
    assert.ok(ys.every((y) => Math.abs(y - vh) < 8), JSON.stringify(ys));
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("on its real date (this show alone): 27 January 2027 plays the day", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await until(p, () => T.decor("slava").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-01-27", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });
});
