// Trifonul viilor on the mock dashboard: the review links of the scenario, as
// far as a program can see them. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "trifonul-viilor-ro";
const wx = (o) => ({ date: "2027-02-01", temperature: 3, condition: "sunny", phase: "morning", rising: true, ...o });
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 180000, cfg: cfg(o), ...more });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const live = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].find((a) => +getComputedStyle(a).opacity > 0.5);
    const a = live("grower"), b = live("neighbour"), k = live("boy"), hare = live("hare");
    const row = document.querySelector('[data-sf-decor="tv-row"]');
    const at = (el) => (el ? el.getBoundingClientRect().left : null);
    __rec.push({
      scene: root.dataset.tvScene || null, f: a ? frame(a) : -1, b: b ? frame(b) : -1, k: k ? frame(k) : -1, x: at(a), kx: at(k), bx: at(b),
      coat: a ? a.dataset.coat : null, kcoat: k ? k.dataset.coat : null, wreath: !!(a && a.querySelector('[data-look="wreath"]')), bwreath: !!(b && b.querySelector('[data-look="wreath"]')),
      tuck: !!(a && a.querySelector('[data-look="tuck"]')), hare: !!hare,
      cut: row ? +(row.querySelector('[data-vine="0"]')?.dataset.cut ?? -1) : -1, vines: row ? row.querySelectorAll("[data-vine]").length : 0,
      patch: !!row?.querySelector("[data-patch]"), planted: !!row?.querySelector("[data-planted]"),
      stream: !!root.querySelector('[data-tv="stream"]'), sap: !!root.querySelector('[data-tv="sap"]'),
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
      names: [...root.querySelectorAll("[data-sf-actor]")].map((e) => e.dataset.sfActor),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, ms = 90000) => until(p, fn, null, ms);

describe("Trifonul viilor", () => {
  h.test("morning: shears at a cane, four cuts, the flask poured, the wreath onto the cap", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.f >= 8 && s.f <= 17 && s.cut >= 1));
    await seen(p, () => __rec.some((s) => s.stream && s.f === 22 && s.patch && s.k === 7));
    await seen(p, () => __rec.some((s) => s.f === 32));
    await seen(p, () => __rec.some((s) => s.wreath));
    const r = await rec(p);
    assert.ok(r.some((s) => s.cut === 4));
    assert.ok(r.findIndex((s) => s.stream) < r.findIndex((s) => s.f >= 27 && s.f <= 30));
    assert.ok(r.every((s) => !s.umbrella && !s.sap && s.names.every((n) => ["grower", "boy"].includes(n))));
  }, view({}));
  h.test("afternoon: the neighbour cuts three on his row, then the two wreaths and a hand at the lopsided one", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "wreaths" && s.f === 33 && s.wreath && s.bwreath), 150000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.scene === "cut-and-pour" && s.b === 22));
    assert.ok(r.filter((s) => s.scene === "cut-and-pour").every((s) => s.k === -1));
    assert.ok(r.some((s) => s.cut === 4 && s.patch), "his own row keeps the cut");
  }, view({ phase: "afternoon", rising: false }, { timeout: 240000 }));
  h.test("dusk: a boy pushes a cane in and it stays", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.k === 10));
    await seen(p, () => __rec.some((s) => s.planted));
    assert.ok((await rec(p)).some((s) => s.wreath));
  }, view({ phase: "dusk", rising: false }));
  h.test("dawn: man and boy walk out, a hand on a stump", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.f === 23 && s.kx != null && s.scene === "walk-out"));
    assert.ok((await rec(p)).every((s) => !s.patch && s.cut <= 0));
  }, view({ phase: "dawn" }));
  h.test("night: bare rows, a hare, a patch and the cut vine", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.hare && s.cut === 4 && s.patch && s.planted));
    assert.ok((await rec(p)).every((s) => s.f === -1 && s.k === -1));
  }, view({ condition: "clear-night", phase: "night", rising: false }));
  h.test("rain: collars up and a hood, no umbrella", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.stream && s.coat === "collar" && s.kcoat === "hood" && s.k === 7));
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({ condition: "rainy" }));
  h.test("storm: his back to the wind, the boy close", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.stream));
    const s = (await rec(p)).find((q) => q.stream);
    assert.ok(s.kx > s.x && s.kx - s.x <= 40, `${s.kx - s.x}`);
    assert.equal(s.coat, "gale");
  }, view({ condition: "lightning-rainy" }));
  h.test("snow: the patch in the snow", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.patch && s.f === 23));
  }, view({ condition: "snowy", temperature: -3 }));
  h.test("10 degrees: a fingertip at a cut end, one drop", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.sap && s.f === 25));
  }, view({ temperature: 10 }));
  h.test("a narrow card: one vine, no boy, the canes under his arm", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.stream && s.tuck && s.vines === 1));
    assert.ok((await rec(p)).every((s) => s.k === -1));
  }, view({}, { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: 0 } }));
  h.test("no card wide enough: along the bottom, twisting, then the wreath; a boy with a cane", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk" && s.f >= 42 && s.f <= 45));
    await seen(p, () => __rec.some((s) => s.scene === "walk" && s.wreath && s.k >= 0));
    assert.equal((await rec(p)).filter((s) => s.vines).length, 0);
  }, view({}, { query: { cols: 4, stack: 0 } }));
});
