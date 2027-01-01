// Sveti Trifun on the mock dashboard: one assertion for each moment of the
// review links: the wine and the listening, the choosing and the one cut, the
// bread, the glasses, the low door, the cloth, the cellar tale, the lantern,
// music, the fox, the weathers and the narrow cards. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sveti-trifun-rs";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-02-14", temperature: 5, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 260000 };
// One state every 100 ms: who is seen, in which pose and where; what the card holds.
const install = (p) => p.evaluate(() => {
  if (window.sfTest) window.sfTest.SHOW.MINUTE = 900000;
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const a = {};
    for (const e of root.querySelectorAll("[data-sf-actor]")) {
      if (+getComputedStyle(e).opacity < 0.5) continue;
      const r = e.getBoundingClientRect();
      if (r.right < 0 || r.left > innerWidth) continue;
      a[e.dataset.sfActor] = { pose: e.dataset.pose || "", held: e.dataset.held || "", x: r.left + r.width / 2, y: r.bottom, op: +getComputedStyle(e).opacity,
        looks: [...e.querySelectorAll("[data-look]")].map((w) => w.dataset.look) };
    }
    const d = document.querySelector('[data-sf-decor="trifun-vineyard"]');
    const n = (s) => (d ? d.querySelectorAll(s).length : 0);
    const first = d && d.querySelector('[data-vine="first"]');
    __rec.push({ t: performance.now(), a, cut: first ? first.dataset.cut : null, bread: n("[data-bread]"), cover: n("[data-cover]"), glasses: n("[data-glass]"),
      cloth: n("[data-cloth]"), patch: n("[data-patch]"), room: n("[data-room]"), door: n("[data-door]"), fog: n("[data-fog]"), vines: n('[data-vine="first"], [data-vine="row"]'),
      huff: root.querySelectorAll("[data-huff]").length, umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 100);
});
const is = (s, name, pose) => s.a[name] && s.a[name].pose === pose;
const seen = async (p, fn, ms = 200000) => until(p, `(() => window.__rec.some(${fn.toString()}))()`, null, ms);
const rec = (p) => p.evaluate(() => window.__rec);
const run = async (p, fn) => { await install(p); await until(p, fn, null, 240000); return rec(p); };
const has = (r, ok, what) => assert.ok(r.some(ok), what || ok.toString());

describe("Sveti Trifun", () => {
  h.test("morning: the bread, then the cut, then the wine", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.a.girl && s.a.girl.pose === "point"));
    // the bread: carried on two hands, set down whole, a cap in a hand, no goat
    has(r, (s) => s.a.host && s.a.grower && s.a.host.pose === "bread" && s.a.grower.pose === "cap" && !s.a.goat);
    has(r, (s) => s.bread === 1 && !s.a.goat);
    assert.ok(r.every((s) => !s.bread || !s.a.goat), "the goat is never near the bread");
    // the file along the row
    has(r, (s) => ["grower", "girl", "host", "next"].every((k) => s.a[k]) && s.a.grower.pose === "shearsBend" && Math.abs(s.a.grower.x - s.a.next.x) < 170);
    // one cut, the cane falling
    has(r, (s) => is(s, "grower", "cutShut") && s.a.cane && s.cut === "1");
    has(r, (s) => s.a.cane && s.a.cane.held === "both" && s.a.goat && is(s, "grower", "handLow"));
    // the wine and the listening
    has(r, (s) => s.a.stream && s.a.jug && s.cut === "1");
    has(r, (s) => is(s, "girl", "listen"));
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg() });

  h.test("afternoon: four glasses held up and set down, then the low door", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.a.arm) && window.__rec.some((s) => s.a.goat && s.a.goat.pose === "back"));
    has(r, (s) => ["grower", "host", "next", "fiddler"].every((k) => is(s, k, "glassUp")) && is(s, "girl", "spy"));
    has(r, (s) => s.glasses === 4);
    has(r, (s) => s.door && s.a.hat && s.a.arm);
    assert.ok(r.every((s) => !s.bread));
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });

  h.test("dusk: the cloth handed on with both hands, the table bare", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.a.next && s.a.next.pose === "cloth"));
    has(r, (s) => is(s, "host", "give") && is(s, "next", "reach2"));
    has(r, (s) => is(s, "next", "cloth") && !s.cloth && !s.bread);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false }) });

  h.test("night: the tale at the table, then the lantern and the girl behind the last vine", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.a.grower && s.a.grower.pose === "lantPat"));
    has(r, (s) => s.room && is(s, "grower", "apart2"));
    has(r, (s) => s.room && is(s, "girl", "push2") && is(s, "grower", "apart1"));
    has(r, (s) => !s.room && is(s, "grower", "lantPat") && s.a.girl && s.a["screen-vine"] && s.a.girl.x > s.a.grower.x + 80);
  }, { ...view, cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }) });

  h.test("dawn: the fiddler and the open shears before the stone front", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.a.grower && s.a.grower.pose === "sitOpen"));
    has(r, (s) => s.door && is(s, "grower", "sitOpen") && s.a.fiddler);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });

  h.test("dawn in the rain: the whole goat on the card, right of the girl", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.a.grower && s.a.grower.pose === "sitOpen"));
    has(r, (s) => s.a.girl && s.a.goat && s.a.goat.x > s.a.girl.x && s.a.goat.x + 30 <= PHONE.width - 8);
  }, { ...view, cfg: cfg({ phase: "dawn", condition: "rainy", temperature: 6 }) });

  h.test("small hours: a fox sits before a vine", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.a.fox && s.a.fox.pose === "sit"));
    has(r, (s) => s.a.fox && s.a.fox.pose === "sit" && s.cut === "0" && Object.keys(s.a).length === 1);
  }, { ...view, cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }) });

  for (const [name, wx, check] of [
    ["rain: bareheaded, both arms wide, a second cloth, no umbrella", { condition: "rainy", temperature: 6 }, (r) => { has(r, (s) => s.cover === 1); has(r, (s) => is(s, "grower", "wide")); assert.ok(r.every((s) => !s.umbrella)); }],
    ["snow and frost: breath, both arms wide", { condition: "snowy", temperature: -3 }, (r) => { has(r, (s) => s.huff > 0); has(r, (s) => is(s, "grower", "brush")); has(r, (s) => is(s, "grower", "wide")); }],
    ["heat and a clear sky: the cap pulled over the eyes", { temperature: 26 }, (r) => { has(r, (s) => is(s, "grower", "capEyes")); assert.ok(r.every((s) => !s.huff)); }],
  ]) {
    h.test(name, async (p) => {
      const r = await run(p, () => window.__rec.some((s) => s.a.grower && (s.a.grower.pose === "wide" || s.a.grower.pose === "capEyes")));
      check(r);
    }, { ...view, cfg: cfg(wx) });
  }
  h.test("cards of 230 px: two vines, the girl keeps the cane, no goat", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.a.cane && s.a.cane.held === "girl"));
    has(r, (s) => s.vines === 2 && is(s, "grower", "cutShut"));
    assert.ok(r.every((s) => !s.a.goat && !s.a.next && !(s.a.cane && s.a.host)));
  }, { ...view, viewport: { ...PHONE, width: 500 }, query: { cols: "2", stack: "0" }, cfg: cfg() });
});
