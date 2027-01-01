// Probejenia on the mock dashboard: the review moments (the first grape, the
// picking, the gate, the river, the porch, the night window, rain, storm,
// heat, a narrow card and the walk along the bottom of the screen).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "probejenia-ro";
const wx = (o) => ({ date: "2027-08-06", temperature: 22, condition: "sunny", phase: "morning", rising: true, ...o });
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: { width: 1000, height: 800 }, timeout: 360000, cfg: cfg(o), ...more });
const PM = { phase: "afternoon", rising: false };
// A recorder, every 100 ms: who is seen, in which frame, what the decorations hold.
const install = (p) => p.evaluate(() => {
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000; // one window long enough for a later sequence
  window.__rec = [];
  window.__starts = 0; // every sequence that begins sets the scene's name
  new MutationObserver((m) => { __starts += m.length; }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-pb-scene"] });
  // frames by the order of the poses in the sheets
  window.G = { give: 6, shade: 8, finger: 17 };
  window.N = { takeB: 6, offer: 19 };
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
    const frame = (a) => { const img = a.querySelector("img.st:not([data-sf-leaving])"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const who = {}, birds = [];
    for (const a of root.querySelectorAll("[data-sf-actor]")) {
      if (!seen(a)) continue;
      const n = a.dataset.sfActor, r = a.getBoundingClientRect();
      if (n === "stork-flying") birds.push([r.left, r.top]);
      who[n] = { f: frame(a), x: r.left, bottom: r.bottom, basket: !!a.querySelector('[data-look="basket"]:not([data-sf-leaving])'), talk: !!a.querySelector('[data-look="talk"]:not([data-sf-leaving])'), umbrella: !!a.querySelector('[data-look="umbrella"]'), src: a.querySelector("img.st").src.length };
    }
    const q = (s) => document.querySelector(`#skyfolk-decor ${s}`);
    __rec.push({
      scene: root.dataset.pbScene || null, who, birds, shake: !!root.dataset.pbShake,
      storks: document.querySelectorAll('#skyfolk-decor [data-pb="stork"]').length, lying: document.querySelectorAll('#skyfolk-decor [data-pb="lying"]').length,
      cut: q('[data-pb="vine"]') ? +q('[data-pb="vine"]').dataset.cut : null, gate: !!q('[data-pb="gate"]'), water: !!q('[data-pb="water"]'), roof: !!q('[data-pb="roof"]'),
      door: q('[data-pb="door"]') ? q('[data-pb="door"]').dataset.open : null, lit: q('[data-pb="window"]') ? q('[data-pb="window"]').dataset.lit : null,
      pillow: !!q('[data-pb="pillow"]'), bed: !!q('[data-pb="bed"]'), child: q('[data-pb="atwindow"]') ? q('[data-pb="atwindow"]').dataset.wave : null,
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, ms = 90000) => until(p, fn, null, ms);
// the sequence on screen is followed by the next one
const next = async (p) => until(p, (n) => __starts > n, await p.evaluate(() => __starts), 150000);
const noUmbrella = (r) => r.every((s) => Object.values(s.who).every((w) => !w.umbrella));

describe("Probejenia", () => {
  h.test("morning: carry through the gate, then the first grape, the shaded eyes, the bunch, the half bunch and the handshake, a third stork", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "carry" && s.gate && s.who.grandmother?.basket && s.who.mother && s.who.child));
    await seen(p, () => __rec.some((s) => s.scene === "share" && s.who.grandmother?.f === G.give && s.who.grandmother.talk && s.who.child && s.storks === 2));
    await seen(p, () => __rec.some((s) => s.who.grandmother?.f === G.shade));
    await seen(p, () => __rec.some((s) => s.who["old-man"] && s.who["young-woman"] && s.who["old-man"].f === N.offer));
    await seen(p, () => __rec.some((s) => s.shake));
    await seen(p, () => __rec.some((s) => s.who.stork));
    const r = await rec(p);
    assert.ok(noUmbrella(r));
    assert.ok(!r.some((s) => s.scene === "carry" && s.who["old-man"]), "no neighbours on the way");
    await next(p);
  }, view({}));
  h.test("dawn: three bunches cut into the basket, then the child is refused", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.cut === 3));
    await seen(p, () => __rec.some((s) => s.who.grandmother?.f === G.finger && s.who.child));
    const r = await rec(p);
    assert.ok([1, 2, 3].every((n) => r.some((s) => s.cut === n)));
    assert.ok(r.every((s) => !s.storks || s.storks === 2));
    await next(p);
  }, view({ phase: "dawn" }));
  h.test("afternoon: the sharing and the river in turn, five storks", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "river" && s.water && s.birds.length >= 4 && s.who.child && s.who.mother), 150000);
    await next(p);
  }, view(PM, { timeout: 420000 }));
  h.test("31 degrees: the river", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "river" && s.who.mother), 150000);
    await next(p);
  }, view({ ...PM, temperature: 31 }, { timeout: 420000 }));
  h.test("dusk: the pillow goes in, the door shuts, a window lights; the nest is empty", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.door === "0" && s.lit === "1"));
    const r = await rec(p);
    assert.ok(r.some((s) => s.bed && !s.pillow && s.who.child));
    assert.ok(r.every((s) => !s.storks));
    await next(p);
  }, view({ phase: "dusk", rising: false }));
  h.test("night: an empty nest, six leaves, the child waves at the window", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.child === "2" && s.lying === 6 && !s.storks));
    await next(p);
  }, view({ phase: "night", rising: false, condition: "clear-night" }));
  h.test("rain: hoods, storks stay and none flies", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "share" && s.who.grandmother?.f === G.give), 150000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.storks === 2) && r.every((s) => !s.birds.length && !s.who.stork) && noUmbrella(r));
    await next(p);
  }, view({ condition: "rainy" }, { timeout: 420000 }));
  h.test("storm: the sharing under a porch roof", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "share" && s.roof && !s.gate && s.who["old-man"]?.f === N.takeB), 150000);
    await next(p);
  }, view({ condition: "lightning-rainy" }, { timeout: 420000 }));
  h.test("a narrow card: grandmother, child and one neighbour", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "share" && s.who.grandmother?.f === G.give && s.who.child && s.who["old-man"]), 150000);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.who["young-woman"] && !s.who.mother));
    await next(p);
  }, view({}, { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" }, timeout: 420000 }));
  h.test("a phone with nothing wide enough: the walk along the bottom, refused in the first, shared with three storks later", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk-notyet" && s.who.grandmother?.f === G.finger));
    await seen(p, () => __rec.some((s) => s.scene === "walk-share" && s.birds.length >= 2), 150000);
    await next(p);
  }, view({}, { viewport: PHONE, query: { cols: 4, stack: "0" }, timeout: 420000 }));
});
