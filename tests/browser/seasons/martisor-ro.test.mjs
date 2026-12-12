// Mărțișor's story on the mock dashboard: the lead-up (the child twisting
// the cord on a card, snowdrops pushing up; on the second day the finished
// mărțișor held up), 1 March (the swallow with the cord, the child pinning
// charms), the days of Baba Dochia (the coat of the day shed and hung on a
// card corner, her reaction to the weather: sun, rain, snow, wind, fog; her
// pass with the sheep following; on the 9th sitting in her blouse with
// mucenici) and the afterglow (the stork's nest, the sheep grazing, fewer
// charms). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "../lib/browser.mjs";
import { until, only, followerFade } from "../lib/helpers.mjs";

const h = harness();
const ID = "martisor-ro";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 8) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature } });
// In the page: the frame shown by a sprite window (outer div with the frame width, img strip inside).
const FRAME = `(el) => { const img = el.querySelector("img"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(img.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(el.style.width)) : 0; }`;
// In the page: how many coats Baba Dochia wears in the scene (which sprite her picture shows).
const COATS = `(el) => { const S = sfTest.season("martisor-ro").internals.sprites(), src = el.querySelector("img").getAttribute("src"); for (let n = 0; n <= 9; n++) if (S["baba" + n].url === src) return n; return -1; }`;
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.family]; });
const babaIn = () => document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba');

describe("martisor-ro", () => {
  h.test("lead-up: a child sits on a card twisting the red-and-white cord, which grows; snowdrops push up through the cards", async (p) => {
    await until(p, () => T.decor("snur").length === 1 && T.decor("ghiocei").length >= 2, null, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", 0, "clear"]);
    const len = () => p.evaluate(() => __rect(T.decor("snur")[0].querySelector(".cord")).width);
    const l0 = await len();
    await until(p, (l) => T.decor("snur")[0] && __rect(T.decor("snur")[0].querySelector(".cord")).width >= l + 8, l0, 20000);
    assert.ok(await p.evaluate(() => !!T.decor("snur")[0].querySelector(".kid")), "the child");
    // The snowdrops' cluster is 11 × 12 art pixels (was 9 × 9, read as green tufts).
    // Measured as drawn, at rest: a cluster coming on by a stage pops (a squash
    // to 0.8 of its height for 520 ms, at the start of every sequence after
    // the first) and the clusters push up as they first come; neither is its size.
    const rest = await until(p, () => {
      const B = T.decor("ghiocei");
      if (B.some((b) => b.getAnimations().length || [...b.querySelectorAll(".fl")].some((f) => f.getAnimations().length))) return false;
      return B.map((b) => { const r = __rect(b.querySelector(".fl")); return [r.width, r.height]; });
    }, null, 10000);
    const sizes = await rest.jsonValue();
    assert.ok(sizes.length >= 2 && sizes.every(([w, h]) => w >= 26 && h >= 28), `snowdrops big enough to read: ${JSON.stringify(sizes)}`);
    assert.equal(await p.evaluate(() => !!T.decor("snur")[0].querySelector(".made")), false, "not finished on the first day");
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 60000 });

  h.test("lead-up, second day in snow: the snowdrops in the snow caps; the cord is finished and the child holds up the mărțișor", async (p) => {
    await until(p, () => T.decor("snur").length === 1 && T.decor("snow-caps").length >= 2, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("ghiocei").every((b) => b.querySelector("img").getAttribute("src") === sfTest.season("martisor-ro").internals.sprites().flowersSnow.url)), true, "the snowy flowers");
    await until(p, () => !!T.decor("snur")[0]?.querySelector(".made"), null, 70000);
    assert.equal(await p.evaluate((f) => (0, eval)(f)(T.decor("snur")[0].querySelector(".kid")), FRAME), 2, "holding it up");
  }, { mode: "window", cfg: cfg("lead:1", "snowy", "morning", -2), timeout: 100000 });

  h.test("1 March: the swallow brings a long cord across the screen; the child walks the cards pinning mărțișoare", async (p) => {
    await until(p, () => T.decor("martisoare").length >= 1, null, 15000);
    const n0 = await p.evaluate(() => T.decor("martisoare").reduce((n, b) => n + b.querySelectorAll(".charm").length, 0));
    assert.equal(n0, 2, "two to start with");
    await until(p, (s) => document.querySelector(s), actor("swallow"), 15000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("swallow")), true, "fixed to the screen");
    await until(p, (s) => document.querySelector(s), actor("child"), 20000);
    await until(p, (n) => T.decor("martisoare").reduce((k, b) => k + b.querySelectorAll(".charm").length, 0) > n, n0, 30000);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", 6), timeout: 90000 });

  h.test("4 March in sun: she fans herself, sheds the day's coat (six → five) and it hangs on the card's corner beside the three before; then she walks the cards and her sheep follow", async (p) => {
    await until(p, () => T.decor("dochia").length === 1 && T.decor("cojoace").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", 3, "clear"]);
    assert.equal(await p.evaluate((f) => (0, eval)(f)(document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba')), COATS), 6);
    assert.equal(await p.evaluate(() => T.decor("cojoace").reduce((n, b) => n + b.querySelectorAll(".coat").length, 0)), 3, "the coats of 1–3 March");
    await p.waitForFunction((f) => { const b = document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba'); return b && [7, 8].includes((0, eval)(f)(b)); }, FRAME, { timeout: 10000, polling: 50 });
    await p.waitForFunction((f) => { const b = document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba'); return b && (0, eval)(f)(b) === 5; }, COATS, { timeout: 15000, polling: 50 });
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-sf-decor="cojoace"] .today'), null, 10000);
    assert.equal(await p.evaluate(() => T.decor("cojoace").reduce((n, b) => n + b.querySelectorAll(".coat").length, 0)), 4);
    await until(p, (s) => document.querySelectorAll(s).length === 2 && document.querySelector('#skyfolk-show [data-sf-actor="dochia"]'), actor("sheep"), 30000);
    assert.equal(await p.evaluate((s) => [...document.querySelectorAll(s)].every((e) => e.hasAttribute("data-sf-tied")), actor("sheep")), true, "the sheep are card-tied");
  }, { mode: "window", cfg: cfg("day:3", "sunny", "afternoon", 12), timeout: 90000 });

  h.test("in rain the coat goes over her head (dripping) and she walks with one held over her head", async (p) => {
    await until(p, () => T.decor("dochia").length === 1, null, 15000);
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .roof'), null, 15000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="roof"]'), actor("dochia"), 40000);
  }, { mode: "window", cfg: cfg("day:2", "rainy", "afternoon", 7), timeout: 80000 });

  h.test("in snow and frost she shivers with her arms round her (snow on her head), reaches after the coat, and it comes off anyway", async (p) => {
    await until(p, () => T.decor("dochia").length === 1 && T.decor("snow-caps").length >= 2, null, 15000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba .snow')));
    await p.waitForFunction((f) => { const b = document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba'); return b && (0, eval)(f)(b) === 9; }, FRAME, { timeout: 10000, polling: 50 });
    await p.waitForFunction((f) => { const b = document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba'); return b && (0, eval)(f)(b) === 10; }, FRAME, { timeout: 15000, polling: 50 });
    assert.equal(await p.evaluate((f) => (0, eval)(f)(document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba')), COATS), 7, "eight coats on 2 March, one comes off");
  }, { mode: "window", cfg: cfg("day:1", "snowy", "morning", -3), timeout: 60000 });

  h.test("in fog she peers about with a lantern on her staff", async (p) => {
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .lantern'), null, 15000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .glow')));
    await until(p, () => { const b = document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba > div:not(.glow)'); return b && b.style.transform.includes("scaleX(-1)"); }, null, 10000);
  }, { mode: "window", cfg: cfg("day:5", "fog", "morning", 5), timeout: 60000 });

  h.test("9 March: the last coat comes off; in her blouse she sits down content with a plate of mucenici, the sheep lying by her", async (p) => {
    await until(p, () => T.decor("dochia").length === 1, null, 15000);
    assert.equal(await p.evaluate((f) => (0, eval)(f)(document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba')), COATS), 1);
    assert.equal(await p.evaluate(() => T.decor("cojoace").reduce((n, b) => n + b.querySelectorAll(".coat").length, 0)), 8, "eight coats hanging");
    await p.waitForFunction((f) => { const b = document.querySelector('#skyfolk-decor [data-sf-decor="dochia"] .baba'); return b && (0, eval)(f)(b) === 11; }, FRAME, { timeout: 25000, polling: 50 });
    const r = await p.evaluate((fs) => { const [f, c] = fs.map((x) => (0, eval)(x)), d = T.decor("dochia")[0]; return { coats: c(d.querySelector(".baba")), plate: !!d.querySelector(".plate"), sheep: [...d.querySelectorAll(".sheep")].map(f) }; }, [FRAME, COATS]);
    assert.deepEqual(r, { coats: 0, plate: true, sheep: [8, 8] });
    await p.waitForTimeout(6000);
    assert.equal(await p.evaluate(() => T.decor("dochia").length), 1, "she stays sitting");
  }, { mode: "window", cfg: cfg("day:8", "sunny", "afternoon", 14), timeout: 80000 });

  h.test("afterglow, 10 March: the stork flies in and stands in its nest on a card corner; the sheep graze along a card; charms and crocuses", async (p) => {
    await until(p, () => T.decor("barza").length === 1 && T.decor("oi").length === 1 && T.decor("martisoare").length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => !!T.decor("barza")[0].querySelector(".stork")), false, "the nest is waiting");
    await until(p, (s) => document.querySelector(s), actor("stork"), 10000);
    await until(p, () => !!T.decor("barza")[0]?.querySelector(".stork"), null, 15000);
    const x0 = await p.evaluate(() => __rect(T.decor("oi")[0].querySelector(".sheep")).left);
    await until(p, (x) => T.decor("oi")[0] && __rect(T.decor("oi")[0].querySelector(".sheep")).left > x + 6, x0, 15000);
    assert.equal(await p.evaluate(() => T.decor("martisoare").reduce((n, b) => n + b.querySelectorAll(".charm").length, 0)), 3);
  }, { mode: "window", cfg: cfg("after", "partlycloudy", "morning", 12), timeout: 60000 });

  h.test("afterglow at night: the stork asleep in the finished nest, the sheep lying down; one charm left", async (p) => {
    await until(p, () => T.decor("barza").length === 1 && T.decor("oi").length === 1, null, 15000);
    const r = await p.evaluate((f) => { const ev = (0, eval)(f), n = T.decor("barza")[0], o = T.decor("oi")[0]; return { stork: ev(n.querySelector(".stork")), nest: ev(n.querySelector(".nst")), sheep: [...o.querySelectorAll(".sheep")].map(ev), charms: T.decor("martisoare").reduce((k, b) => k + b.querySelectorAll(".charm").length, 0) }; }, FRAME);
    assert.deepEqual(r, { stork: 2, nest: 2, sheep: [8, 8], charms: 1 });
  }, { mode: "window", cfg: cfg("after:1", "clear-night", "night", 3), timeout: 60000 });

  h.test("on its real dates (29 Feb 2028: the second lead-up day; 9 Mar 2027: the last of the days)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-02-29" } } });

  h.test("on its real dates (9 March: the ninth day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 8]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-09" } } });

  // #13: the sheep replay her trail, her fade-in where she drops onto the cards included.
  for (const viewport of [DESKTOP, PHONE]) h.test(`Baba Dochia's sheep, ${viewport.width} px: where she fades in, never more opaque than she was there`, async (p) => {
    const r = await followerFade(p, "dochia", ["sheep"], 90000);
    assert.ok(r.lead > 20 && r.fading >= 5, `a sheep was seen where she faded in: ${JSON.stringify(r)}`);
    assert.ok(r.worst <= 0.15, `a sheep more opaque than she was there: ${JSON.stringify(r)}`);
  }, { mode: "window", viewport, cfg: cfg("day:3", "sunny", "afternoon", 12), timeout: 120000 });
});
