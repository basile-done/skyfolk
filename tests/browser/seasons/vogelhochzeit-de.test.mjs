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
    // Sample the whole visit: from its first appearance until it is gone
    // after the set-down, the child must stay over the sill's own card
    // (centre within its span), and stand on its top from the set-down
    // until its exit hop (the hop lifts its body, the box stays).
    const visit = await p.evaluate(async () => {
      const t0 = performance.now();
      let bad = null, setDown = false, sawChild = false, goneAfter = false, absentRun = 0;
      while (performance.now() - t0 < 75000 && !bad) {
        const d = sfTest.DECOR.list.find((x) => x.id === "sill" && !x.dead), bx = d && [...d.boxes.values()][0];
        const child = document.querySelector('#skyfolk-show [data-sf-actor="child"]');
        const vis = child && +getComputedStyle(child).opacity > 0.5;
        if (vis && bx) {
          sawChild = true;
          const r = __rect(child), c = __rect(bx.card.el), cx = (r.left + r.right) / 2;
          if (cx < c.left || cx > c.right) bad = "the child left the sill's card sideways";
          if (setDown && Math.abs(r.bottom - c.top) > 16) bad = "the child left the sill's card after the set-down";
          const plate = T.decor("sill")[0]?.querySelector(".plate img");
          if (!setDown && !child.querySelector('img[data-look="plate"]') && plate && plate.getAttribute("src") === sfTest.season("vogelhochzeit-de").internals.sprites().plateEmpty.url && Math.abs(r.bottom - c.top) <= 10) setDown = true;
        }
        if (setDown && !vis) { if (++absentRun >= 2) { goneAfter = true; break; } } else absentRun = 0;
        await new Promise((r) => setTimeout(r, 80));
      }
      return { bad, setDown, sawChild, goneAfter };
    });
    assert.equal(visit.bad, null, visit.bad || "the child stayed on the sill's card");
    assert.ok(visit.sawChild, "the child came to the sill");
    assert.ok(visit.setDown, "the child set the empty plate down standing on the sill's card");
    assert.ok(visit.goneAfter, "the child left from the sill's card");
    assert.ok(await plateIs(p, "plateEmpty"), "the empty plate inside on the sill once set down");
  }, { mode: "window", cfg: cfg("lead", "sunny", "dusk"), timeout: 90000 });

  h.test("the day in the morning: the filled plate found; the child hops at the sill", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "clear", "morning"]);
    assert.ok(await plateIs(p, "plateFilled"), "the filled plate: pastry magpie, nests and sweets");
    // Watch for the joy hop itself: the child's body (its .sq layer, or
    // the frame box) rises well clear of the sill card while it stands
    // there — and stays, opaque, well after the hop. The exit hop at the
    // end of the visit also lifts the body, but it is followed at once by
    // the fade-out, so a hop only counts when the child is still fully
    // there 1.2 s later; without the joy hop this test must fail.
    const hop = await p.evaluate(async () => {
      const t0 = performance.now();
      let sawChild = false, sawJoy = false, atSill = false, hopT = 0, hopAtSill = false;
      const lift = (el) => { if (!el || !el.isConnected) return 0; const t = getComputedStyle(el).transform; return t && t !== "none" ? -new DOMMatrixReadOnly(t).m42 : 0; };
      const atFilledSill = (child) => {
        const d = sfTest.DECOR.list.find((x) => x.id === "sill" && !x.dead), bx = d && [...d.boxes.values()][0];
        const plate = T.decor("sill")[0]?.querySelector(".plate img");
        if (!bx || !plate || plate.getAttribute("src") !== sfTest.season("vogelhochzeit-de").internals.sprites().plateFilled.url) return false;
        const r = __rect(child), c = __rect(bx.card.el), cx = (r.left + r.right) / 2;
        return Math.abs(r.bottom - c.top) <= 16 && cx >= c.left && cx <= c.right;
      };
      while (performance.now() - t0 < 60000 && !sawJoy) {
        const child = document.querySelector('#skyfolk-show [data-sf-actor="child"]');
        if (child && +getComputedStyle(child).opacity > 0.5) {
          sawChild = true;
          const sill = atFilledSill(child);
          if (!hopT && Math.max(lift(child.sq), lift(child.fr)) > 5) { hopT = performance.now(); hopAtSill = sill; }
          if (hopT && sill && performance.now() - hopT > 1200) { sawJoy = true; atSill = hopAtSill; }
        } else hopT = 0;
        await new Promise((r) => setTimeout(r, 40));
      }
      return { sawChild, sawJoy, atSill };
    });
    assert.ok(hop.sawChild, "the child comes to the sill");
    assert.ok(hop.sawJoy, "the child hops for joy and stays at the sill after it (not only the exit hop)");
    assert.ok(hop.atSill, "the hop is at the sill, plate filled");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("the day in the afternoon: the magpie and the raven lead the parade past the sill, which keeps its filled plate", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.ok(await plateIs(p, "plateFilled"), "the sill stands filled through the parade");
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="magpie"]')].some((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }), null, 30000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="raven"]')].some((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }), null, 30000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="garden-bird"]')].filter((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }).length >= 2, null, 40000);
    assert.ok(await visibleCount(p, "garden-bird") >= 2, "the guests follow");
    // Sample until the whole party has left: no parade actor may cross
    // the sill box on the way (hops and the exit jump included), and the
    // plate must still be filled once the last bird is gone.
    const party = await p.evaluate(async () => {
      const t0 = performance.now();
      let bad = false, sawPair = false, left = false;
      const vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; });
      while (performance.now() - t0 < 90000) {
        const box = T.decor("sill")[0], br = box && __rect(box);
        const all = ["magpie", "raven", "garden-bird"].flatMap((n) => vis(n).map((e) => __rect(e)));
        if (all.some((r) => vis("magpie").length)) sawPair = true;
        if (br) for (const r of all) if (r.left < br.right - 2 && r.right > br.left + 2 && r.top < br.bottom - 2 && r.bottom > br.top + 2) bad = true;
        if (sawPair && !all.length) { left = true; break; }
        await new Promise((r) => setTimeout(r, 80));
      }
      const plate = T.decor("sill")[0]?.querySelector(".plate img");
      return { bad, sawPair, left, filled: !!plate && plate.getAttribute("src") === sfTest.season("vogelhochzeit-de").internals.sprites().plateFilled.url };
    });
    assert.ok(party.sawPair, "the pair walked");
    assert.equal(party.bad, false, "no member of the party crosses the sill");
    assert.ok(party.left, "the whole party left");
    assert.ok(party.filled, "still filled once the party has left");
    assert.ok(await plateIs(p, "plateFilled"), "still filled after the party has passed");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 120000 });

  h.test("lead-up in snow: snow on the ledge and the birds, none on the indoor child", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.ok(await p.evaluate(() => {
      const box = T.decor("sill")[0], s = box.querySelector(".sillsnow").getBoundingClientRect(), b = box.querySelector(".bird").getBoundingClientRect();
      return s.bottom >= b.bottom - 4 && s.top <= b.bottom;
    }), "snow on the outer ledge, at the birds' feet");
    assert.ok(await p.evaluate(() => T.decor("sill")[0].querySelectorAll(".birdsnow").length >= 2), "snow on the birds");
    // Each snow box stands exactly on its bird's box (both grids pad by
    // one cell), and the frame overlay is drawn after the birds, their
    // snow and the crumbs, before the bars.
    const snow = await p.evaluate(() => {
      const box = T.decor("sill")[0];
      const birds = [...box.querySelectorAll(".bird")], snows = [...box.querySelectorAll(".birdsnow")];
      const kids = [...box.children].map((e) => e.className);
      const at = (cls) => kids.findIndex((c) => c.split(" ").includes(cls));
      return {
        pairs: snows.map((s, i) => { const b = birds[i], sr = __rect(s), br = b && __rect(b); return b ? { dx: sr.left - br.left, dy: sr.top - br.top } : null; }),
        frameAfterBirds: at("frame") > at("bird") && at("frame") > at("crumbs") && at("frame") < at("bars") && at("frame") > at("sillsnow"),
      };
    });
    assert.ok(snow.pairs.length >= 2 && snow.pairs.every((q) => q && Math.abs(q.dx) <= 1 && Math.abs(q.dy) <= 1), "the snow sits on each bird, not a cell off");
    assert.ok(snow.frameAfterBirds, "the whole frame is drawn after everything outside");
    await until(p, (sel) => document.querySelector(sel), actor("child"), 25000);
    assert.equal(await p.evaluate((sel) => document.querySelectorAll(sel + ' img[data-look="umbrella"], ' + sel + ' img[data-look="snow"]').length, actor("child")), 0, "indoors: no umbrella, no snow on the head");
  }, { mode: "window", cfg: cfg("lead", "snowy", "morning", -3), timeout: 90000 });

  h.test("lead-up morning dry: the feeding birds peck at the crumbs, the watching child fully visible throughout its beat", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    await until(p, () => T.decor("sill")[0]?.querySelector(".bird.peck img"), null, 25000);
    const peck = await p.evaluate(async () => {
      const n = T.decor("sill")[0].querySelectorAll(".bird.peck").length;
      const img = T.decor("sill")[0].querySelector(".bird.peck img");
      const vals = new Set();
      // The watch beat: once the child stands at the window fully
      // visible, its opacity must stay above 0.9 until it walks back
      // (the step-in fade and the exit fade are outside the beat).
      let sawBeat = false, beatMin = 1, maxCx = -Infinity, walkedBack = false, beatT = 0, beatMs = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 25000 && !(vals.size >= 2 && walkedBack)) {
        vals.add(getComputedStyle(img).transform);
        const d = sfTest.DECOR.list.find((x) => x.id === "sill" && !x.dead), bx = d && [...d.boxes.values()][0];
        const child = document.querySelector('#skyfolk-show [data-sf-actor="child"]');
        if (child && bx) {
          const r = __rect(child), c = __rect(bx.card.el), cx = (r.left + r.right) / 2, op = +getComputedStyle(child).opacity;
          const atWindow = Math.abs(r.bottom - c.top) <= 16 && cx >= c.left && cx <= c.right;
          if (atWindow && op > 0.9) { if (!sawBeat) beatT = performance.now(); sawBeat = true; maxCx = Math.max(maxCx, cx); }
          if (sawBeat && atWindow && cx >= maxCx - 6) beatMin = Math.min(beatMin, op);
          if (sawBeat && atWindow && cx < maxCx - 12 && !walkedBack) { walkedBack = true; beatMs = performance.now() - beatT; }
        }
        await new Promise((r) => setTimeout(r, 60));
      }
      return { n, steps: vals.size, sawBeat, beatMin, walkedBack, beatMs };
    });
    assert.ok(peck.n >= 2, "the feeding birds are in the peck pose");
    assert.ok(peck.steps >= 2, "the peck loop steps the birds' frames");
    assert.ok(peck.sawBeat, "the child stands at the window watching");
    assert.ok(peck.beatMin > 0.9, `the child stays above 0.9 opacity for the whole watch beat (lowest ${peck.beatMin})`);
    assert.ok(peck.beatMs > 3000, `the child is fully there for seconds, not only at the end (${Math.round(peck.beatMs)} ms)`);
    assert.ok(peck.walkedBack, "the beat ends with the child walking back");
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning"), timeout: 90000 });

  h.test("lead-up in snow at dusk: the snow mirrors with the mirrored bird", async (p) => {
    await until(p, () => T.decor("sill")[0]?.querySelectorAll(".birdsnow").length >= 2, null, 25000);
    const mir = await p.evaluate(() => {
      const box = T.decor("sill")[0];
      const birds = [...box.querySelectorAll(".bird")], snows = [...box.querySelectorAll(".birdsnow")];
      const flip = (el) => ((el && el.firstElementChild && el.firstElementChild.style.transform) || "").includes("scaleX(-1)");
      return birds.map((b, i) => ({ bird: flip(b), snow: flip(snows[i]) }));
    });
    assert.ok(mir.some((q) => q.bird), "one ledge bird is mirrored");
    assert.ok(mir.every((q) => q.bird === q.snow), "the snow mirrors with its bird");
  }, { mode: "window", cfg: cfg("lead", "snowy", "dusk", -2), timeout: 90000 });

  h.test("the day at dusk: the child takes the empty plate in and the sill ends bare", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "cloudy", "dusk"]);
    const take = await p.evaluate(async () => {
      const t0 = performance.now();
      let sawEmpty = false, sawCarry = false, bare = false;
      while (performance.now() - t0 < 75000) {
        const box = T.decor("sill")[0];
        const plate = box && box.querySelector(".plate img");
        if (!sawCarry && plate && plate.getAttribute("src") === sfTest.season("vogelhochzeit-de").internals.sprites().plateEmpty.url) sawEmpty = true;
        const child = document.querySelector('#skyfolk-show [data-sf-actor="child"]');
        if (child && +getComputedStyle(child).opacity > 0.5 && child.querySelector('img[data-look="plate"]')) sawCarry = true;
        if (sawCarry && box && !box.querySelector(".plate")) { bare = true; break; }
        await new Promise((r) => setTimeout(r, 80));
      }
      return { sawEmpty, sawCarry, bare };
    });
    assert.ok(take.sawEmpty, "the sill stood empty before the take-in");
    assert.ok(take.sawCarry, "the child carried the plate away");
    assert.ok(take.bare, "the sill ends bare");
  }, { mode: "window", cfg: cfg("day", "cloudy", "dusk"), timeout: 90000 });

  h.test("the day in rain: the groom keeps clear of the bride's tail and the pair bow face to face", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    const rain = await p.evaluate(async () => {
      const t0 = performance.now();
      let overlap = false, faced = false, saw = false, first = null;
      const one = (name) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${name}"]`); if (!e || +getComputedStyle(e).opacity <= 0.5) return null; const r = __rect(e); return r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight ? e : null; };
      const mirrored = (e) => ((e.fl && e.fl.style.transform) || "").includes("scaleX(-1)");
      while (performance.now() - t0 < 75000) {
        const m = one("magpie"), r = one("raven");
        if (m && r) {
          saw = true;
          const a = __rect(m), b = __rect(r);
          if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) { if (!first) first = { t: Math.round(performance.now() - t0), m: [a.left, a.right, a.top, a.bottom], r: [b.left, b.right, b.top, b.bottom], mf: mirrored(m), rf: mirrored(r) }; overlap = true; }
          // First parade (left to right): at the bow the bride, ahead,
          // faces back and the groom, behind her, faces her.
          if (mirrored(m) && !mirrored(r) && b.left < a.left) faced = true;
        }
        if (saw && !m && !r) break;
        await new Promise((res) => setTimeout(res, 50));
      }
      return { overlap, faced, saw, first };
    });
    assert.ok(rain.saw, "the pair walked in the rain");
    assert.equal(rain.overlap, false, `the groom never overlaps the bride in the rain (first: ${JSON.stringify(rain.first)})`);
    assert.ok(rain.faced, "on the left-to-right leg the pair bow face to face");
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon"), timeout: 120000 });

  h.test("one row of cards under the strip: the plate stands empty and the child still comes, out of doors under an umbrella in the rain", async (p) => {
    await until(p, () => T.decor("sill").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", "rain", "dusk"]);
    await until(p, () => {
      const plate = T.decor("sill")[0]?.querySelector(".plate img");
      return plate && plate.getAttribute("src") === sfTest.season("vogelhochzeit-de").internals.sprites().plateEmpty.url;
    }, null, 25000);
    assert.ok(await plateIs(p, "plateEmpty"), "the empty plate stands on the eve with no platform for the visit");
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]')].some((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.5 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }), null, 25000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]')].some((e) => e.querySelector('img[data-look="umbrella"]')), null, 25000);
    assert.ok(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]')].some((e) => e.querySelector('img[data-look="umbrella"]'))), "the strolling child is out of doors: umbrella up in the rain");
  }, { mode: "window", cfg: cfg("lead", "rainy", "dusk"), viewport: { width: 1280, height: 220 }, timeout: 120000 });

  h.test("on its real dates (25 Jan 2027 is the day, 24 Jan the lead-up)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-25" } } });

  h.test("on its real lead-up date (24 Jan 2027 is the lead-up)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "lead", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-24" } } });
});
