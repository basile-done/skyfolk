// Fête de la musique on the mock dashboard: the first notes at dusk (the band
// on the stage, the violinist at the café, strollers on the cards), the rain
// (the stage under its tarp, the band squeezed under the awning, a drop on
// the drum that plays a note, umbrellas), the soundcheck (crooked notes, then
// the first tune), the morning's music stand, the dawn's barriers and the
// accordionist on her case, the small hours by the lamp, snow off the drum,
// the stroll along the bottom edge without cards, a note in every scene, the
// keep-clear line on stand-in cards and on a phone, a scroll while an actor's
// note rises, the sheet in the wind, the guitarist busking when no card holds
// the stage or the café, and its real date.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fete-de-la-musique-fr";
const wx = (o) => ({ date: "2026-12-01", temperature: 16, ...o });
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
// Before the card starts: page helpers, and a count of every note that rises from now on.
const INIT = () => {
  window.__fr = (img) => {
    if (!img) return null;
    const t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / img.parentNode.offsetWidth) + 0;
  };
  window.__vis = (sel) => [...document.querySelectorAll(sel)].filter((a) => { const r = __rect(a); return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0; });
  window.figs = (id) => (T.decor(id)[0] ? [...T.decor(id)[0].querySelectorAll("[data-fig]")].map((e) => e.dataset.fig) : []);
  window.__notes = [];
  window.__drips = 0;
  window.__sheets = 0;
  window.__from = new Set(); // where notes rise: a decoration's id, "show" (the overlay), "actor"
  new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.dataset) {
    if (n.dataset.fmNote) { __notes.push(n.dataset.fmNote); const d = n.closest("[data-sf-decor]"); __from.add(d ? d.dataset.sfDecor : n.closest(".a") ? "actor" : "show"); }
    if ("fmDrip" in n.dataset) __drips++;
    if ("fmSheet" in n.dataset) __sheets++;
  } })
    .observe(document, { subtree: true, childList: true });
};
const opts = (o, extra = {}) => ({ mode: "window", cfg: cfg(o), init: INIT, timeout: 90000, ...extra });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// Everything of the show in the strip or above the line, sampled every 100 ms for ms.
const hits = (p, ms) => p.evaluate(async (ms) => {
  const out = new Set();
  for (let t = 0; t < ms; t += 100) {
    for (const x of sfTest.zoneHits(sfTest.showRects(__rect), sfTest.keepClear(wb), innerWidth)) out.add(`${x.why}:${x.kind}:${x.name}`);
    await T.sleep(100);
  }
  return [...out];
}, ms);
const STAND_INS = { sections: "4", tiles: "2", stack: "0" };

describe("Fête de la musique", () => {
  h.test("dusk: the band on the stage, the violinist at the café, notes within 5 s, strollers on the cards", async (p) => {
    await until(p, () => T.decor("stage").length === 1 && T.decor("cafe").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => figs("stage")), ["guitarist", "accordionist", "drummer"]);
    assert.deepEqual(await p.evaluate(() => figs("cafe")), ["violinist"]);
    const n0 = await p.evaluate(() => __notes.length);
    await until(p, (n) => __notes.length > n, n0, 5000);
    await until(p, (s) => __vis(s).length >= 1, actor("stroller"), 30000);
    const r = await p.evaluate((s) => { const a = __vis(s)[0]; return { tied: "sfTied" in a.dataset }; }, actor("stroller"));
    assert.ok(r.tied, "on the cards");
  }, opts({ condition: "sunny", phase: "dusk" }));

  h.test("rain at dusk: the stage under its tarp, the band squeezed under the awning, a drop on the drum plays a note, umbrellas", async (p) => {
    await until(p, () => T.decor("stage").length === 1 && T.decor("cafe").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __fr(T.decor("stage")[0].querySelector("img"))), 2, "the tarp");
    assert.deepEqual(await p.evaluate(() => figs("stage")), []);
    assert.deepEqual((await p.evaluate(() => figs("cafe"))).sort(), ["accordionist", "drummer", "guitarist", "violinist"]);
    await until(p, () => __drips > 0, null, 5000);
    await until(p, () => __notes.includes("rain"), null, 15000);
    await until(p, (s) => __vis(s).length >= 1, actor("stroller"), 30000);
    assert.ok(await p.evaluate((s) => __vis(s).every((a) => a.querySelector('[data-look="umbrella"]')), actor("stroller")));
  }, opts({ condition: "rainy", phase: "dusk" }));

  h.test("the afternoon: crooked notes while they tune, then the first tune", async (p) => {
    await until(p, () => __notes.length > 0, null, 15000);
    assert.equal(await p.evaluate(() => __notes[0]), "g", "a crooked note first");
    await until(p, () => __notes.filter((k) => k === "y" || k === "w").length >= 6, null, 30000);
  }, opts({ condition: "sunny", phase: "afternoon" }));

  h.test("the morning: the three carry their instruments in; the music stand goes up on the stage during the stop", async (p) => {
    await until(p, (s) => ["guitarist", "accordionist", "drummer"].every((k) => document.querySelector(s.replace("X", k))), actor("X"), 15000);
    assert.equal(await p.evaluate(() => __fr(T.decor("stage")[0].querySelector("img"))), 0, "bare at first");
    await until(p, () => T.decor("stage")[0] && __fr(T.decor("stage")[0].querySelector("img")) === 1, null, 45000);
    await until(p, () => __notes.length > 0, null, 15000);
  }, opts({ condition: "sunny", phase: "morning" }));

  h.test("a scroll while an actor's note rises: the note is on the show's overlay (not in the actor) and nothing reaches the line", async (p) => {
    await until(p, () => [...document.querySelectorAll("#skyfolk-show > [data-fm-note]")].some((n) => +getComputedStyle(n).opacity > 0.1), null, 60000);
    assert.equal(await p.evaluate(() => __from.has("actor")), false, "no note inside an actor");
    await p.evaluate(() => T.scrollBy(120));
    assert.deepEqual(await hits(p, 1500), []);
  }, opts({ condition: "sunny", phase: "morning" }));

  h.test("dawn: two barriers; the accordionist sits on her case", async (p) => {
    await until(p, () => T.decor("barriers").length === 2, null, 15000);
    await until(p, (s) => { const a = document.querySelector(s); return a && __fr(a.querySelector("img.st")) === 8; }, actor("accordionist"), 45000);
    assert.equal(await p.evaluate(() => T.decor("cases").length), 1, "her case on the card");
    await until(p, () => __notes.length > 0, null, 45000); // the drummer's greeting
  }, opts({ condition: "sunny", phase: "dawn" }));

  h.test("the small hours: no stage; a guitarist tunes under the lit lamp", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("guitarist"), 15000);
    assert.equal(await p.evaluate(() => T.decor("stage").length), 0);
    assert.equal(await p.evaluate(() => __fr(T.decor("lamp")[0].querySelector("img"))), 1, "lit");
    await until(p, () => __notes.includes("g"), null, 30000);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("snow: caps on the cards, snow on the stage, a white puff off the drum", async (p) => {
    await until(p, () => T.decor("snow-caps").length > 0 && T.decor("stage").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("stage")[0].querySelectorAll("img").length > 3), true);
    await until(p, () => [...document.querySelectorAll('[data-sf-decor="stage"] .pt')].some((e) => e.style.background), null, 30000);
  }, opts({ condition: "snowy", phase: "dusk", temperature: -1 }));

  h.test("one row of cards under the strip (stand-ins) at dusk: notes rise from the stage; no picture, note or lamp glow above the line", async (p) => {
    await until(p, () => T.decor("stage").length === 1 && T.decor("lamp").length === 1 && sfTest.DECOR.cards.standIn, null, 15000);
    assert.equal(await p.evaluate(() => __fr(T.decor("lamp")[0].querySelector("img"))), 1, "the lamp lit");
    assert.deepEqual(await hits(p, 8000), []);
    assert.ok(await p.evaluate(() => __from.has("stage")), "a note from the stage");
  }, opts({ condition: "sunny", phase: "dusk" }, { query: STAND_INS }));

  h.test("a 390 px phone with cards, the concert at night: the band on the stage, notes, strollers; nothing above the line", async (p) => {
    await until(p, () => T.decor("stage").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => figs("stage")), ["guitarist", "accordionist", "drummer"]);
    await until(p, (s) => __vis(s).length >= 1, actor("stroller"), 30000);
    assert.deepEqual(await hits(p, 4000), []);
    assert.ok(await p.evaluate(() => __notes.length > 0));
  }, opts({ condition: "clear-night", phase: "night" }, { viewport: PHONE }));

  h.test("no card wide enough for the stage or the café: the guitarist walks with the strollers and plays at a stop", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("guitarist"), 15000);
    assert.equal(await p.evaluate(() => T.decor("stage").length + T.decor("cafe").length), 0);
    assert.equal(await p.evaluate((s) => "sfTied" in document.querySelector(s).dataset, actor("guitarist")), true, "on the cards");
    await until(p, () => __from.has("show"), null, 45000);
  }, opts({ condition: "sunny", phase: "dusk" }, { viewport: PHONE, query: { cols: "3", stack: "0" } }));

  h.test("wind in the afternoon: a sheet blows off a music stand", async (p) => {
    await until(p, () => __sheets > 0, null, 15000);
  }, opts({ condition: "windy", phase: "afternoon" }));

  h.test("without cards: the guitarist plays along the bottom edge", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("guitarist"), 15000);
    assert.equal(await p.evaluate((s) => "sfFixed" in document.querySelector(s).dataset, actor("guitarist")), true);
    await until(p, (s) => document.querySelector(s).querySelector("[data-fm-note]"), actor("guitarist"), 30000);
  }, opts({ condition: "cloudy", phase: "afternoon" }, { viewport: PHONE, query: { tiles: "0" } }));

  h.test("on its real date (this show alone): 21 June 2027 plays, 20 and 22 June nothing", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-06-20", condition: "cloudy", phase: "morning" }));
    await until(p, () => !sfTest.seasonFor(wb), null, 10000);
    await p.evaluate(() => wb.setPreview({ date: "2027-06-22", condition: "cloudy", phase: "morning" }));
    await until(p, () => !sfTest.seasonFor(wb), null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-06-21", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
