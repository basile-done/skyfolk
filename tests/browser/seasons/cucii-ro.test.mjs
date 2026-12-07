// Cucii on the mock dashboard: the lead-up (the mask made flower by flower,
// the bell belts; the rehearsal and, at dusk, the fire with two neighbours,
// which the troupe's routes keep off; the fire unlit in a storm), the day
// (the troupe, the wisps scattered, the wish at a neighbour by a tap or a
// handshake, each read from the poses; the mask put on at dawn; the drummer
// in the afternoon, on a card of its own; the visit at dusk; the mask at rest
// at night, back on the cuc for the next run; snow, rain), its real dates,
// and the stroll along the bottom edge without cards. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "cucii-ro";
const SUNNY = { condition: "sunny", phase: "morning" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });
// Before the card starts: page helpers, and the show's test switch
// (internals.FORCE.greet) when given.
const INIT = (force) => {
  // actors of that name that can be seen now: shown (opacity > 0.5) and on the screen
  window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the frame a picture shows now (its running transform, loops included)
  window.__fr = (img) => {
    if (!img) return null;
    const t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / img.parentNode.offsetWidth) + 0;
  };
  window.__af = (a) => __fr(a.querySelector("img.st"));
  window.__face = (a) => (/scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1);
  window.__boxes = (id) => T.decor(id).map((b) => { const img = b.querySelector("img"); return { f: __fr(img), r: __rect(img.parentNode) }; });
  window.__cx = (r) => (r.left + r.right) / 2;
  if (!force) return;
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("cucii-ro");
    if (s && s.internals) { Object.assign(s.internals.FORCE, force); clearInterval(t); }
  }, 5);
};
const opts = (pv, wx, force, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, initArg: force || null, ...extra });
const frames = (p, id) => p.evaluate((id) => __boxes(id).map((b) => b.f), id);
const seen = (p, name, n = 1, timeout = 30000) => until(p, ({ name, n }) => __vis(name).length >= n, { name, n }, timeout);
// The wish, read from the page at the moment it is made: the greeter in its
// act pose (6) on the neighbour's baseline, turned to him. → how near the
// nearest of the troupe stands to him (centres, px), his frame, and whether
// the cuc stands past him.
const wishAt = (p, who, timeout) => until(p, (who) => {
  for (const n of __boxes("neighbour")) {
    const nx = __cx(n.r), on = (a) => Math.abs(__rect(a).bottom - n.r.bottom) < 6;
    const g = __vis(who).find((a) => on(a) && __af(a) === 6 && Math.sign(nx - __cx(__rect(a))) === __face(a) && Math.abs(nx - __cx(__rect(a))) < 44);
    if (!g) continue;
    const troupe = [...__vis("cuc"), ...__vis("cucoaica"), ...__vis("baba")].filter(on).map((a) => Math.round(Math.abs(__cx(__rect(a)) - nx)));
    return { near: Math.min(...troupe), neighbour: n.f, cucPast: __vis("cuc").some((a) => on(a) && Math.sign(__cx(__rect(a)) - nx) === __face(g)) };
  }
  return false;
}, who, timeout);

describe("Cucii", () => {
  h.test("lead-up, Saturday: the bare mask on a card gains flowers as the young man brings them; bell belts on the corners", async (p) => {
    await until(p, () => T.decor("chip").length === 1, null, 20000);
    assert.deepEqual(await part(p), ["lead", 0]);
    const [first] = await frames(p, "chip");
    assert.ok(first <= 1, `starts bare or nearly (${first})`);
    await seen(p, "maker");
    await until(p, (f) => __boxes("chip").some((b) => b.f > f), first, 45000);
    assert.ok((await p.evaluate(() => T.decor("belts").length)) >= 1, "belts hang on the corners");
  }, opts(`${ID}:lead`, SUNNY, null, { timeout: 90000 }));

  h.test("lead-up, Sunday morning: the rehearsal at the finished mask, no fire", async (p) => {
    await until(p, () => T.decor("chip").length === 1, null, 20000);
    assert.deepEqual(await frames(p, "chip"), [3]);
    await seen(p, "maker");
    await seen(p, "cucoaica");
    assert.equal(await p.evaluate(() => T.decor("fire").length), 0);
  }, opts(`${ID}:lead:1`, SUNNY, null, { timeout: 90000 }));

  h.test("lead-up, Sunday at dusk: after the rehearsal a small fire on a card, two neighbours warming their hands; the next rehearsal keeps off its card", async (p) => {
    await until(p, () => T.decor("fire").length === 1, null, 60000);
    const r = await p.evaluate(() => {
      const b = T.decor("fire")[0];
      return { neighbours: b.querySelectorAll('[data-cu="neighbour"]').length, glow: !!b.querySelector(".glow"), flame: !!b.querySelector(".cu-fire") };
    });
    assert.deepEqual(r, { neighbours: 2, glow: true, flame: true });
    // the next pass: nobody of it on the fire's card
    await p.evaluate(() => {
      window.__on = [];
      window.__t = setInterval(() => {
        const f = T.decor("fire")[0];
        if (!f) return;
        const fr = __rect(f);
        for (const a of [...__vis("maker"), ...__vis("cucoaica")]) {
          const r = __rect(a);
          if (Math.abs(r.bottom - fr.bottom) < 6 && __cx(r) > fr.left - 30 && __cx(r) < fr.right + 30) __on.push(Math.round(__cx(r)));
        }
      }, 60);
    });
    await seen(p, "maker", 1, 40000);
    await until(p, () => !__vis("maker").length && !__vis("cucoaica").length, null, 40000);
    assert.deepEqual(await p.evaluate(() => { clearInterval(__t); return __on; }), []);
  }, opts(`${ID}:lead:1`, { condition: "clear-night", phase: "dusk" }, null, { timeout: 150000 }));

  h.test("lead-up, Sunday at dusk in a storm: the fire unlit, the two neighbours under umbrellas", async (p) => {
    await until(p, () => T.decor("fire").length === 1, null, 60000);
    const r = await p.evaluate(() => {
      const b = T.decor("fire")[0], S = sfTest.season("cucii-ro").internals.sprites();
      return { glow: !!b.querySelector(".glow"), logs: b.querySelector(".cu-fire img").getAttribute("src") === S.logs.url, imgs: b.querySelectorAll("img").length };
    });
    assert.deepEqual(r, { glow: false, logs: true, imgs: 5 }, "the logs, two neighbours, two umbrellas");
  }, opts(`${ID}:lead:1`, { condition: "lightning-rainy", phase: "dusk" }, null, { timeout: 90000 }));

  h.test("the day, morning: the cuc leads three cucoaice (a wide screen) and the baba; a wisp scatters; the neighbour gets the wish (a sprig, a hop)", async (p) => {
    await until(p, () => T.decor("neighbour").length >= 1 && T.decor("wisps").length >= 1, null, 20000);
    const wisps0 = await p.evaluate(() => T.capsEl().querySelectorAll('[data-sf-decor="wisps"] [data-w]').length);
    await seen(p, "cuc");
    await seen(p, "cucoaica", 2);
    await seen(p, "baba", 1, 40000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("cucoaica")), 3, "three cucoaice on a screen 1000 px wide or more");
    await until(p, () => T.capsEl().querySelector(".cu-sprig"), null, 40000);
    await until(p, () => __boxes("neighbour").some((b) => b.f === 1), null, 5000);
    const wisps1 = await p.evaluate(() => [...T.capsEl().querySelectorAll('[data-sf-decor="wisps"] [data-w]')].filter((w) => +getComputedStyle(w).opacity > 0.5).length);
    assert.ok(wisps1 < wisps0, `a wisp scattered (${wisps0} → ${wisps1})`);
  }, opts(`${ID}:day`, { condition: "partlycloudy", phase: "morning" }, null, { timeout: 120000 }));

  h.test("the day, the wish by a tap: a cucoaică turns to the neighbour and taps him, the cuc past him, nobody standing on him", async (p) => {
    const w = await (await wishAt(p, "cucoaica", 60000)).jsonValue();
    assert.ok(w.near >= 26, `the troupe keeps a body's width from the neighbour (${JSON.stringify(w)})`);
    assert.equal(w.cucPast, true, "the cuc stands past him");
  }, opts(`${ID}:day`, { condition: "cloudy", phase: "morning" }, { greet: "tap" }, { timeout: 90000 }));

  h.test("the day, the wish by a handshake: the cuc turns to the neighbour, who holds out his hand", async (p) => {
    const w = await (await wishAt(p, "cuc", 60000)).jsonValue();
    assert.equal(w.neighbour, 2, "the neighbour's hand held out");
    assert.ok(w.near >= 26, JSON.stringify(w));
  }, opts(`${ID}:day`, { condition: "cloudy", phase: "morning" }, { greet: "handshake" }, { timeout: 90000 }));

  h.test("the day, dawn: the young man walks to the mask on its peg and puts it on; then the troupe runs", async (p) => {
    await until(p, () => T.decor("chip").length === 1, null, 20000);
    assert.deepEqual(await frames(p, "chip"), [3], "the finished mask");
    await seen(p, "maker");
    await until(p, () => T.decor("chip").length === 0, null, 40000);
    await seen(p, "cuc", 1, 40000);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "dawn" }, null, { timeout: 120000 }));

  h.test("the day, afternoon: a drummer plays on a card (the neighbour gone by then) and the cuc leaps to the drum", async (p) => {
    await until(p, () => T.decor("drummer").length === 1, null, 90000);
    assert.equal(await p.evaluate(() => T.decor("neighbour").length), 0, "no bystander in the dance");
    await until(p, () => __vis("cuc").some((a) => __af(a) === 4), null, 30000);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "afternoon" }, null, { timeout: 150000 }));

  h.test("the day, dusk: after the run the cuc and one cucoaică come back slowly and shake the neighbour's hand", async (p) => {
    await until(p, () => __vis("baba").length, null, 40000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="baba"]'), null, 60000);
    const w = await (await wishAt(p, "cuc", 60000)).jsonValue();
    assert.equal(w.neighbour, 2);
    const r = await p.evaluate(() => ["cuc", "cucoaica", "baba"].map((k) => document.querySelectorAll(`#skyfolk-show [data-sf-actor="${k}"]`).length));
    assert.deepEqual(r, [1, 1, 0]);
  }, opts(`${ID}:day`, { condition: "cloudy", phase: "dusk" }, null, { timeout: 150000 }));

  h.test("the day, night: after the run the mask rests on its peg, its maker sitting beside it; the next run takes it off the peg", async (p) => {
    await until(p, () => T.decor("chip").length === 1 && T.decor("maker").length === 1, null, 90000);
    assert.deepEqual(await frames(p, "maker"), [7], "sitting");
    assert.deepEqual(await frames(p, "chip"), [3]);
    await until(p, () => __vis("cuc").length, null, 60000);
    assert.equal(await p.evaluate(() => T.decor("chip").length), 0, "no mask on the peg while the cuc runs wearing it");
  }, opts(`${ID}:day`, { condition: "clear-night", phase: "night" }, null, { timeout: 180000 }));

  h.test("the day in snow: snow drifts instead of wisps, caps on the cards, snow on the dome", async (p) => {
    await until(p, () => T.decor("drifts").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("wisps").length), 0);
    assert.ok((await p.evaluate(() => T.decor("snow-caps").length)) >= 2);
    await seen(p, "cuc");
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="snow"]`), actor("cuc")));
  }, opts(`${ID}:day`, { condition: "snowy", phase: "morning" }, null, { timeout: 90000 }));

  h.test("the day in rain: umbrellas for the cucoaice, none for the cuc, whose paper flowers are dulled", async (p) => {
    await seen(p, "cuc");
    await seen(p, "cucoaica");
    const r = await p.evaluate(() => {
      const S = sfTest.season("cucii-ro").internals.sprites(), q = (s) => document.querySelector(`#skyfolk-show [data-sf-actor="${s}"]`);
      return { wet: q("cuc").querySelector("img.st").getAttribute("src") === S.cucWet.url, cuc: !!q("cuc").querySelector('[data-look="umbrella"]'), coa: !!q("cucoaica").querySelector('[data-look="umbrella"]') };
    });
    assert.deepEqual(r, { wet: true, cuc: false, coa: true });
  }, opts(`${ID}:day`, { condition: "rainy", phase: "morning" }, null, { timeout: 90000 }));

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
  }, { ...opts(`${ID}:day`), viewport: PHONE, query: { tiles: "0" }, timeout: 90000 });
});
