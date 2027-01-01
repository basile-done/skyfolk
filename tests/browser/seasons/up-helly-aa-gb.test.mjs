// Up Helly Aa on the mock dashboard: each time of day and weather shows what
// the review links name (tools/links/up-helly-aa-gb.txt). Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const ID = "up-helly-aa-gb";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-26", temperature: 3, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: cfg(wx), ...o });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const all = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
    const x = (a) => new DOMMatrixReadOnly(getComputedStyle(a).transform).m41;
    const uha = (k) => !!root.querySelector(`[data-uha="${k}"]`);
    const fire = all("fire")[0], galley = all("galley")[0];
    __rec.push({
      galley: !!galley, prow: !!root.querySelector("[data-sf-prow]"), chief: all("chief").length, squad: all("squad").length, bearer: all("bearer").length,
      dog: all("dog").length, torch: root.querySelectorAll('[data-look="torch"]').length, pole: root.querySelectorAll('[data-look="pole"]').length, rope: uha("rope"), bill: all("bill").length,
      girl: all("girl").length, peerie: all("peerie").length, man: all("man").length, stone: all("stone").length, embers: all("embers").length, hall: all("hall").length + all("school").length,
      river: all("river").length, fire: fire ? new DOMMatrixReadOnly(getComputedStyle(fire.querySelector(".sq")).transform).a : 0,
      lean: uha("lean"), bare: uha("bare"), palm: uha("palm"), open: uha("open"), dance: uha("dance"), beyond: uha("beyond"), looked: uha("looked"), lift: uha("lift"),
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
      bx: all("bearer").map(x), sx: all("squad").map(x), gx: galley ? x(galley) : null, melt: all("melt").length,
      names: [...new Set([...root.querySelectorAll("[data-sf-actor]")].map((a) => a.dataset.sfActor))],
    });
  }, 100);
});
const seen = (p, f, timeout = 120000) => until(p, `__rec.some(${f})`, null, timeout);
const rec = (p) => p.evaluate(() => __rec);
const clean = (r) => assert.ok(r.every((s) => !s.umbrella), "no umbrella");

describe("Up Helly Aa", () => {
  h.test("dawn: a galley on two ropes, four haulers, the chief and the dog", async (p) => {
    await install(p);
    await seen(p, (s) => s.galley && s.chief === 1 && s.squad === 4 && s.rope && s.dog === 1);
    const r = await rec(p);
    clean(r);
    assert.ok(r.every((s) => !s.bill), "no board in the march");
  }, view({ condition: "sunny", phase: "dawn", rising: true }));
  h.test("morning: the march, then the Bill with the squad laughing", async (p) => {
    await install(p);
    await seen(p, (s) => s.galley && s.squad === 4);
    await seen(p, (s) => s.bill === 1 && s.squad === 4 && s.chief === 1);
  }, view({ condition: "sunny", phase: "morning", rising: true }));
  h.test("afternoon: the school, the girl and the squad", async (p) => {
    await install(p);
    await seen(p, (s) => s.hall === 1 && s.girl === 1 && s.chief === 1 && s.squad >= 2);
  }, view({ condition: "sunny", phase: "afternoon" }));
  h.test("dusk: two children with torches behind a small galley", async (p) => {
    await install(p);
    await seen(p, (s) => s.peerie === 1 && s.torch === 2 && s.girl === 1);
    await seen(p, (s) => s.looked);
  }, view({ condition: "partlycloudy", phase: "dusk" }));
  h.test("small hours: the board leans and gets a stone", async (p) => {
    await install(p);
    await seen(p, (s) => s.man === 1 && s.bill === 1 && s.lean);
    await seen(p, (s) => s.stone >= 1);
  }, view({ rising: true }));
  h.test("night: procession, the ring, the burning, then the halls", async (p) => {
    await install(p);
    await seen(p, (s) => s.pole === 2 && !s.torch); // the poles are cold first
    await seen(p, (s) => s.pole === 1 && s.torch === 1);
    await seen(p, (s) => s.galley && s.rope && s.torch >= 2 && s.river > 0);
    await seen(p, (s) => s.palm && s.bearer >= 3);
    await seen(p, (s) => s.fire > 0.55 && s.torch === 0 && s.bare, 150000);
    await seen(p, (s) => s.embers === 1 && s.hall === 1 && s.dance, 150000);
    await seen(p, (s) => s.open, 60000);
    const r = await rec(p);
    clean(r);
    assert.ok(r.filter((s) => s.fire > 0.3).every((s) => !s.bare || s.torch === 0));
  }, view({}, { timeout: 400000, cfg: { ...cfg({}), ...rhythm(3, 3) } }));
  h.test("night, rain: hoods and steam, no umbrella", async (p) => {
    await install(p);
    await seen(p, (s) => s.torch >= 2);
    clean(await rec(p));
  }, view({ condition: "rainy", temperature: 6 }));
  h.test("night, storm: everybody on the windward side of the ring", async (p) => {
    await install(p);
    await seen(p, (s) => s.palm && s.bearer >= 3 && [...s.bx, ...s.sx].every((x) => x < s.gx), 150000);
  }, view({ condition: "lightning-rainy", temperature: 6 }, { timeout: 200000 }));
  h.test("night, snow: a dark round in a white field", async (p) => {
    await install(p);
    await seen(p, (s) => s.melt === 1 && s.fire > 0.5, 160000);
  }, view({ condition: "snowy", temperature: -3 }, { timeout: 220000 }));
  h.test("a 500 px screen, two columns: bearers, the glow, no ship and no flame", async (p) => {
    await install(p);
    await seen(p, (s) => s.prow && s.rope && s.chief === 1 && s.squad === 2, 60000); // the narrow walk
    await seen(p, (s) => s.beyond && !s.prow && s.bearer >= 3, 150000);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.fire), "no flame");
    assert.ok(r.filter((s) => s.beyond && !s.prow).every((s) => !s.galley), "no ship in the ring");
  }, view({ condition: "fog" }, { timeout: 200000, viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } }));
  h.test("390 px with no wide card: three bearers along the bottom, no fire", async (p) => {
    await install(p);
    await seen(p, (s) => s.bearer === 3 && s.torch === 3, 60000);
    assert.ok((await rec(p)).every((s) => !s.fire && !s.galley));
  }, view({ condition: "windy" }, { query: { cols: 4, stack: "0" } }));
});
