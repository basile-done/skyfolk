// Vogelhochzeit's story on the mock dashboard: the sill seen from inside
// (birds behind the bars on the outer ledge, the plate in front), the
// child indoors on the sill's card only, the filled plate found in the
// morning, and the afternoon parade led by the magpie and the raven past
// the sill, which stays with its filled plate. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vogelhochzeit-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 4) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature } });
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.family, c.phase]; });
// The sill box and what it holds: plate sprite (empty or filled), the
// ledge birds and the bars, with the box's rect and its card's rect.
const sillNow = (p) => p.evaluate(() => {
  const box = T.decor("sill")[0];
  if (!box) return null;
  const d = sfTest.DECOR.list.find((x) => x.id === "sill" && !x.dead), bx = d && [...d.boxes.values()][0];
  const plate = box.querySelector(".plate img");
  return {
    birds: box.querySelectorAll(".bird").length,
    bars: !!box.querySelector(".bars"),
    plateSrc: plate ? plate.getAttribute("src") : null,
    box: __rect(box), card: bx ? __rect(bx.card.el) : null,
  };
});
const plateIs = (p, which) => p.evaluate((w) => {
  const s = sfTest.season("vogelhochzeit-de").internals.sprites();
  const plate = T.decor("sill")[0]?.querySelector(".plate img");
  return !!plate && plate.getAttribute("src") === s[w].url;
}, which);
// Actors of a name that can be seen: opacity above 0.5 and on the screen.
const visibleCount = (p, name) => p.evaluate((n) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)].filter((e) => {
  const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
}).length, name);

describe("vogelhochzeit-de", () => {
  h.test("lead-up evening: the child sets the empty plate on the sill, on that card only; birds behind the bars outside", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", "clear", "dusk"]);
    const s = await sillNow(p);
    assert.ok(s.bars, "the window bars stand");
    assert.ok(s.birds >= 2, "birds on the outer ledge");
    // Wait for the set-down itself: the child standing on the sill's own
    // card (feet on its top, within its span), the carried plate gone and
    // the empty plate on the sill.
    await until(p, () => {
      const child = document.querySelector('#skyfolk-show [data-sf-actor="child"]');
      const d = sfTest.DECOR.list.find((x) => x.id === "sill" && !x.dead), bx = d && [...d.boxes.values()][0];
      const plate = T.decor("sill")[0]?.querySelector(".plate img");
      if (!child || !bx || !plate || child.querySelector('img[data-look="plate"]')) return false;
      if (plate.getAttribute("src") !== sfTest.season("vogelhochzeit-de").internals.sprites().plateEmpty.url) return false;
      const r = __rect(child), c = __rect(bx.card.el), bw = __rect(bx.el);
      return Math.abs(r.bottom - c.top) <= 10 && r.left >= c.left - 4 && r.right <= c.right + 4 && r.left < bw.right && r.right > bw.left;
    }, null, 60000);
    assert.ok(await plateIs(p, "plateEmpty"), "the empty plate inside on the sill once set down");
  }, { mode: "window", cfg: cfg("lead", "sunny", "dusk"), timeout: 90000 });

  h.test("the day in the morning: the filled plate found; the child hops at the sill", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "clear", "morning"]);
    assert.ok(await plateIs(p, "plateFilled"), "the filled plate: pastry magpie, nests and sweets");
    await until(p, (sel) => document.querySelector(sel), actor("child"), 25000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]')].some((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }), null, 25000);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("the day in the afternoon: the magpie and the raven lead the parade past the sill, which keeps its filled plate", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.ok(await plateIs(p, "plateFilled"), "the sill stands filled through the parade");
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="magpie"]')].some((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }), null, 30000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="raven"]')].some((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }), null, 30000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="garden-bird"]')].filter((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }).length >= 2, null, 40000);
    assert.ok(await visibleCount(p, "garden-bird") >= 2, "the guests follow");
    // The party keeps off the sill: no parade actor crosses the sill box.
    const overlap = await p.evaluate(async () => {
      const t0 = performance.now();
      let bad = false;
      while (performance.now() - t0 < 6000 && !bad) {
        const box = T.decor("sill")[0], br = box && __rect(box);
        if (br) for (const name of ["magpie", "raven", "garden-bird"]) for (const e of document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)) {
          if (+getComputedStyle(e).opacity <= 0.5) continue;
          const r = __rect(e);
          if (r.left < br.right - 2 && r.right > br.left + 2 && r.top < br.bottom - 2 && r.bottom > br.top + 2) bad = true;
        }
        await new Promise((r) => setTimeout(r, 100));
      }
      return bad;
    });
    assert.equal(overlap, false, "no member of the party crosses the sill");
    assert.ok(await plateIs(p, "plateFilled"), "still filled after the party has passed");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 120000 });

  h.test("lead-up in snow: snow on the ledge and the birds, none on the indoor child", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.ok(await p.evaluate(() => !!T.decor("sill")[0].querySelector(".sillsnow")), "snow on the outer ledge");
    assert.ok(await p.evaluate(() => T.decor("sill")[0].querySelectorAll(".birdsnow").length >= 2), "snow on the birds");
    await until(p, (sel) => document.querySelector(sel), actor("child"), 25000);
    assert.equal(await p.evaluate((sel) => document.querySelectorAll(sel + ' img[data-look="umbrella"], ' + sel + ' img[data-look="snow"]').length, actor("child")), 0, "indoors: no umbrella, no snow on the head");
  }, { mode: "window", cfg: cfg("lead", "snowy", "morning", -3), timeout: 90000 });

  h.test("on its real dates (25 Jan 2027 is the day, 24 Jan the lead-up)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-25" } } });
});
