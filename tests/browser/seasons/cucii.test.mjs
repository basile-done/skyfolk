// Cucii on the mock dashboard: the lead-up (the mask made flower by flower,
// the bell belts; the rehearsal and, at dusk, the fire with two neighbours),
// the day (the troupe, the wisps scattered, the wish at a neighbour; the
// drummer in the afternoon, the mask at rest at night; snow, rain), its real
// dates, and the stroll along the bottom edge without cards. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "cucii";
const SUNNY = { condition: "sunny", phase: "morning" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// actors of that name that can be seen now: shown (opacity > 0.5) and on the screen
const seen = (p, name, n = 1, timeout = 30000) => until(p, ({ sel, n }) => [...document.querySelectorAll(sel)].filter((a) => {
  const r = __rect(a);
  return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
}).length >= n, { sel: actor(name), n }, timeout);
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });
const frames = (p, id) => p.evaluate((id) => T.decor(id).map((b) => +b.dataset.frame), id);

describe("Cucii", () => {
  h.test("lead-up, Saturday: the bare mask on a card gains flowers as the young man brings them; bell belts on the corners", async (p) => {
    await until(p, () => T.decor("chip").length === 1, null, 20000);
    assert.deepEqual(await part(p), ["lead", 0]);
    const [first] = await frames(p, "chip");
    assert.ok(first <= 1, `starts bare or nearly (${first})`);
    await seen(p, "maker");
    await until(p, (f) => T.decor("chip").some((b) => +b.dataset.frame > f), first, 45000);
    assert.ok((await p.evaluate(() => T.decor("belts").length)) >= 1, "belts hang on the corners");
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("lead-up, Sunday morning: the rehearsal at the finished mask, no fire", async (p) => {
    await until(p, () => T.decor("chip").length === 1, null, 20000);
    assert.deepEqual(await frames(p, "chip"), [3]);
    await seen(p, "maker");
    await seen(p, "cucoaica");
    assert.equal(await p.evaluate(() => T.decor("fire").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 90000 });

  h.test("lead-up, Sunday at dusk: after the rehearsal a small fire on a card, two neighbours warming their hands", async (p) => {
    await until(p, () => T.decor("fire").length === 1, null, 60000);
    const r = await p.evaluate(() => {
      const b = T.decor("fire")[0];
      return { neighbours: b.querySelectorAll('[data-cu="neighbour"]').length, glow: !!b.querySelector(".glow"), flame: !!b.querySelector(".cu-fire") };
    });
    assert.deepEqual(r, { neighbours: 2, glow: true, flame: true });
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("the day, morning: the cuc leads three cucoaice (a wide screen) and the baba; a wisp scatters; the neighbour gets the wish (a sprig, a hop)", async (p) => {
    await until(p, () => T.decor("neighbour").length >= 1 && T.decor("wisps").length >= 1, null, 20000);
    const wisps0 = await p.evaluate(() => T.capsEl().querySelectorAll('[data-sf-decor="wisps"] [data-w]').length);
    await seen(p, "cuc");
    await seen(p, "cucoaica", 2);
    await seen(p, "baba", 1, 40000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("cucoaica")), 3, "three cucoaice on a screen 1000 px wide or more");
    await until(p, () => T.capsEl().querySelector(".cu-sprig"), null, 40000);
    await until(p, () => T.decor("neighbour").some((b) => b.dataset.frame === "1"), null, 5000);
    const wisps1 = await p.evaluate(() => [...T.capsEl().querySelectorAll('[data-sf-decor="wisps"] [data-w]')].filter((w) => +getComputedStyle(w).opacity > 0.5).length);
    assert.ok(wisps1 < wisps0, `a wisp scattered (${wisps0} → ${wisps1})`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "partlycloudy", phase: "morning" }), timeout: 120000 });

  h.test("the day, afternoon: a drummer plays on a card and the cuc leaps to the drum", async (p) => {
    await until(p, () => T.decor("drummer").length === 1, null, 90000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="cuc"] img.st')].some((i) => i.style.transform === `translateX(${-4 * i.parentNode.offsetWidth}px)`), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 150000 });

  h.test("the day, night: after the run the mask rests on its peg, its maker sitting beside it", async (p) => {
    await until(p, () => T.decor("chip").length === 1 && T.decor("maker").length === 1, null, 90000);
    assert.deepEqual(await frames(p, "maker"), [7], "sitting");
    assert.deepEqual(await frames(p, "chip"), [3]);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 150000 });

  h.test("the day in snow: snow drifts instead of wisps, caps on the cards, snow on the dome", async (p) => {
    await until(p, () => T.decor("drifts").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("wisps").length), 0);
    assert.ok((await p.evaluate(() => T.decor("snow-caps").length)) >= 2);
    await seen(p, "cuc");
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="snow"]`), actor("cuc")));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "morning" }), timeout: 90000 });

  h.test("the day in rain: umbrellas for the cucoaice, none for the cuc, whose paper flowers are dulled", async (p) => {
    await seen(p, "cuc");
    await seen(p, "cucoaica");
    const r = await p.evaluate(() => {
      const S = sfTest.season("cucii").internals.sprites(), q = (s) => document.querySelector(`#skyfolk-show [data-sf-actor="${s}"]`);
      return { wet: q("cuc").querySelector("img.st").getAttribute("src") === S.cucWet.url, cuc: !!q("cuc").querySelector('[data-look="umbrella"]'), coa: !!q("cucoaica").querySelector('[data-look="umbrella"]') };
    });
    assert.deepEqual(r, { wet: true, cuc: false, coa: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "morning" }), timeout: 90000 });

  h.test("on its real dates (this show alone): 15 March 2027 plays the day; 16 March plays nothing of Cucii", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-03-16", condition: "cloudy", phase: "morning" }));
    await until(p, () => !sfTest.seasonFor(wb), null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-15", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  h.test("on a phone with no cards: the troupe strolls along the bottom edge and a cucoaică waves with a sprig", async (p) => {
    await seen(p, "cuc");
    await until(p, () => document.querySelector("#skyfolk-show .cu-sprig"), null, 40000);
    assert.equal(await p.evaluate(() => T.decor("neighbour").length), 0);
  }, { mode: "window", viewport: PHONE, query: { tiles: "0" }, cfg: cfg(`${ID}:day`), timeout: 90000 });
});
