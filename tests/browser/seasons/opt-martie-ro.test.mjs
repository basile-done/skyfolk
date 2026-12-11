// 8 Martie (id opt-martie-ro) on the mock dashboard: the lead-up (the child
// drawing the card on a card top, the bouquet hidden behind a card), the day
// (a flower on every card, the meeting with a hug and one heart, the child on
// the cards with the bouquet, bees) and its weather (snow hats, umbrella and
// droplets, the paper wrap in frost, drooping and watering in the heat, the
// waiting card at night, petals in the wind), the afterglow (the vase, fallen
// petals). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, decodePng } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "opt-martie-ro";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 12) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature } });
// In the page: the frame shown by a sprite window (outer div with the frame width, img strip inside).
const FRAME = `(el) => { const img = el.querySelector("img"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(img.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(el.style.width)) : 0; }`;
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.family, c.phase]; });
const sprite = (p, name) => p.evaluate(([id, n]) => sfTest.season(id).internals.sprites()[n].url, [ID, name]);
const flowerFrames = (p) => p.evaluate(() => T.decor("flowers").flatMap((b) => [...b.querySelectorAll(".fl")].map((e) => +e.dataset.frame)));

describe("opt-martie-ro", () => {
  h.test("lead-up, 6 Mar: the child sits drawing the card on a card top (it gets the 8), then walks the cards; nothing hidden yet", async (p) => {
    await until(p, () => T.decor("drawing").length === 1 && !!T.decor("drawing")[0].querySelector(".sitter"), null, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", "cloudy", "morning"]);
    await p.waitForFunction((f) => { const s = T.decor("drawing")[0]?.querySelector(".sheet"); return s && (0, eval)(f)(s) >= 1; }, FRAME, { timeout: 15000, polling: 50 });
    await until(p, (s) => document.querySelector(s), actor("child"), 30000);
    assert.equal(await p.evaluate(() => !T.decor("drawing")[0].querySelector(".sitter")), true, "the child left the drawing to walk");
    assert.equal(await p.evaluate(() => T.decor("hidden").length), 0);
  }, { mode: "window", cfg: cfg("lead", "cloudy", "morning", 8), timeout: 90000 });

  h.test("lead-up, 7 Mar, rain: the card is finished; the child carries the bouquet under an umbrella and hides it behind a card (only the heads show)", async (p) => {
    await until(p, () => T.decor("drawing").length === 1, null, 15000);
    await p.waitForFunction((f) => { const s = T.decor("drawing")[0]?.querySelector(".sheet"); return s && (0, eval)(f)(s) === 3; }, FRAME, { timeout: 20000, polling: 50 });
    await until(p, (s) => document.querySelector(s + ' img[data-look="bouquet"]') && document.querySelector(s + ' img[data-look="umbrella"]'), actor("child"), 30000);
    await until(p, () => T.decor("hidden").length === 1, null, 40000);
    const r = await p.evaluate(() => { const b = T.decor("hidden")[0], img = b.querySelector("img"); return [getComputedStyle(b).overflow, img.height > b.offsetHeight]; });
    assert.deepEqual(r, ["hidden", true], "the stems are behind the card");
  }, { mode: "window", cfg: cfg("lead:1", "rainy", "afternoon", 8), timeout: 120000 });

  h.test("the day: a flower on every card, opening; a woman waits, the child brings the flower and the card, one hug and one heart; the bee; then the child with the bouquet on the cards", async (p) => {
    await until(p, () => T.decor("flowers").length >= 4 && T.decor("meeting").length === 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "clear", "afternoon"]);
    assert.equal(await p.evaluate(() => T.decor("flowers").length === T.decor("flowers").filter((b) => b.querySelector(".fl")).length), true);
    const f0 = await flowerFrames(p);
    assert.ok(f0.some((f) => f === 2), "some already open by the afternoon");
    assert.ok(await p.evaluate(() => !!T.decor("meeting")[0].querySelector(".woman")));
    await until(p, () => !!T.decor("meeting")[0]?.querySelector(".kid"), null, 15000);
    await until(p, (s) => document.querySelector(s), actor("bee"), 20000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("bee")), true, "fixed to the screen");
    await until(p, () => !!T.decor("meeting")[0]?.querySelector(".hug"), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("meeting")[0].querySelectorAll(".heart").length), 1, "one heart");
    await until(p, () => !!T.decor("meeting")[0]?.querySelector(".card"), null, 15000);
    assert.equal(await p.evaluate((f) => (0, eval)(f)(T.decor("meeting")[0].querySelector(".woman")), FRAME), 1, "she holds the tulip");
    await until(p, (s) => document.querySelector(s + ' img[data-look="bouquet"]'), actor("child"), 30000);
    // The next sequence: the flowers have come on and someone else waits.
    await until(p, () => sfTest.SHOW.run.wm.seq >= 2 && T.decor("meeting").length >= 1, null, 45000);
    const f1 = await flowerFrames(p);
    assert.ok(f1.filter((f) => f === 2).length > f0.filter((f) => f === 2).length, "more flowers open");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.wm.meet.data.who), "mum");
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon", 15), timeout: 150000 });

  h.test("the day in snow: the flowers come up through the snow caps wearing snow hats", async (p) => {
    await until(p, () => T.decor("flowers").length >= 2 && T.decor("snow-caps").length >= 2, null, 15000);
    const urls = await p.evaluate((id) => { const S = sfTest.season(id).internals.sprites(); return Object.keys(S).filter((k) => k.startsWith("flowerSnow")).map((k) => S[k].url); }, ID);
    assert.equal(await p.evaluate((u) => T.decor("flowers").every((b) => [...b.querySelectorAll(".fl img")].every((i) => u.includes(i.getAttribute("src")))), urls), true);
    // On the screen: white on top of each flower past the sprout, once all are up out of the card. In a
    // screenshot of each head's top rows, the snow-white pixels inside the flower's dark outline (outline
    // to the left, to the right and above) are the hat: 3 art pixels or more at scale 2, 12 screen pixels.
    await until(p, () => T.decor("flowers").every((b) => [...b.querySelectorAll(".fl")].every((e) => e.getAnimations().every((a) => a.playState === "finished"))), null, 15000);
    const hats = await p.evaluate(() => T.decor("flowers").flatMap((b) => [...b.querySelectorAll(".fl")]).filter((e) => +e.dataset.frame > 0)
      .map((e) => e.getBoundingClientRect()).map((r) => ({ x: Math.max(0, Math.floor(r.left)), y: Math.max(0, Math.floor(r.top)), width: Math.ceil(r.width), height: 14 })));
    assert.ok(hats.length >= 2, "flowers past the sprout");
    const img = decodePng(await p.screenshot());
    const snow = ([r, g, b]) => r >= 250 && g >= 250 && b >= 250, dark = ([r, g, b]) => r < 90 && g < 90 && b < 90;
    const counts = hats.map((c) => {
      let n = 0;
      for (let y = c.y; y < c.y + c.height; y++) for (let x = c.x; x < c.x + c.width; x++) {
        if (!snow(img.px(x, y))) continue;
        const left = [...Array(x - c.x).keys()].some((d) => dark(img.px(x - 1 - d, y))), right = [...Array(c.x + c.width - 1 - x).keys()].some((d) => dark(img.px(x + 1 + d, y)));
        const above = [...Array(y - c.y + 1).keys()].some((d) => y - 1 - d >= 0 && dark(img.px(x, y - 1 - d)));
        if (left && right && above) n++;
      }
      return n;
    });
    assert.ok(counts.every((n) => n >= 12), `snow on each head, on the screen (${counts} white px)`);
  }, { mode: "window", cfg: cfg("day", "snowy", "morning", -1), timeout: 60000 });

  h.test("the day in rain: droplets sparkle on the flowers; the child comes under an umbrella", async (p) => {
    await until(p, () => T.decor("flowers").length >= 2 && T.decor("meeting").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => T.decor("flowers").some((b) => b.querySelector(".drop"))), "droplets");
    await until(p, () => !!T.decor("meeting")[0]?.querySelector('.kid img[data-look="umbrella"]'), null, 20000);
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon", 9), timeout: 60000 });

  h.test("the day in the heat: open flowers droop; the child comes round with the can and they stand up again", async (p) => {
    await until(p, () => T.decor("flowers").length >= 2, null, 15000);
    const droop0 = (await flowerFrames(p)).filter((f) => f === 4).length;
    assert.ok(droop0 > 0, "drooping");
    await until(p, (s) => document.querySelector(s + ' img[data-look="can"]'), actor("child"), 20000);
    await p.waitForFunction((n) => T.decor("flowers").flatMap((b) => [...b.querySelectorAll(".fl")]).filter((e) => e.dataset.frame === "4").length < n, droop0, { timeout: 40000, polling: 100 });
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon", 34), timeout: 90000 });

  h.test("the day at night: the flowers closed; the card and the bouquet wait on a card in a lantern glow; the child passes with a light", async (p) => {
    await until(p, () => T.decor("flowers").length >= 2 && T.decor("waiting").length === 1, null, 15000);
    const f = await flowerFrames(p);
    assert.ok(f.includes(3) && f.every((x) => x === 3 || x === 0), "closed (or still sprouts)");
    assert.ok(await p.evaluate(() => !!T.decor("waiting")[0].querySelector(".glow") && !!T.decor("waiting")[0].querySelector(".card")));
    assert.equal(await p.evaluate(() => T.decor("meeting").length), 0, "nobody waits at night");
    await until(p, (s) => document.querySelector(s + " .glow"), actor("child"), 25000);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", 3), timeout: 60000 });

  h.test("the day in the wind: petals blow across the screen, big enough and enough of them to see", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("petal"), 15000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("petal")), true);
    // At one moment at least six on the screen, each 12 px wide or more (were five specks of 8 × 6 px).
    await until(p, (s) => [...document.querySelectorAll(s)].filter((e) => { const r = __rect(e); return r.right > 0 && r.left < innerWidth && r.width >= 12; }).length >= 6, actor("petal"), 6000);
  }, { mode: "window", cfg: cfg("day", "windy", "afternoon", 12), timeout: 60000 });

  h.test("the day in frost: the bouquet wrapped in paper, breath puffs", async (p) => {
    const wrap = await sprite(p, "bouquetWrap");
    await until(p, (s) => document.querySelector(s + ' img[data-look="bouquet"]'), actor("child"), 40000);
    assert.equal(await p.evaluate((s) => document.querySelector(s + ' img[data-look="bouquet"]').getAttribute("src"), actor("child")), wrap);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show > .pt")].some((e) => e.style.background), null, 10000);
  }, { mode: "window", cfg: cfg("day", "cloudy", "morning", -7), timeout: 90000 });

  h.test("afterglow, 10 Mar: the bouquet in a vase beside the card, the mother admires it, petals fall and lie on the card", async (p) => {
    await until(p, () => T.decor("vase").length === 1, null, 15000);
    const r = await p.evaluate((f) => { const b = T.decor("vase")[0]; return [(0, eval)(f)(b.querySelector(".vs")), !!b.querySelector(".card"), !!b.querySelector(".woman")]; }, FRAME);
    assert.deepEqual(r, [1, true, true]);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.wm.vase.data.who), "mum");
    await until(p, () => T.decor("vase")[0]?.querySelectorAll(".lying").length >= 1, null, 25000);
    await until(p, (s) => document.querySelector(s), actor("child"), 30000);
  }, { mode: "window", cfg: cfg("after:1", "cloudy", "morning", 6), timeout: 90000 });

  h.test("on its real date (8 Mar: the day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-08" } } });
});
