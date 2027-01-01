// Ziua Ursului on the mock dashboard: the shadow on a clear day, the fallen
// den on a grey one, the turns after it, the sun after the den is down, the
// dark, the narrow card and the walk along the bottom of the screen.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ziua-ursului-ro";
const wx = (o) => ({ date: "2027-02-02", temperature: 2, condition: "sunny", phase: "morning", rising: true, ...o });
const GREY = { condition: "cloudy" }, PM = { phase: "afternoon", rising: false };
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 180000, cfg: cfg(o), ...more });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
    const one = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].find(seen);
    const bear = one("bear"), man = one("watcher"), shade = one("shadow");
    const den = document.querySelector('[data-sf-decor="zu-den"] [data-spot]'), water = document.querySelector('[data-sf-decor="zu-water"] [data-water]');
    const r = bear && bear.getBoundingClientRect();
    __rec.push({
      t: performance.now(), scene: root.dataset.zuScene || null, f: bear ? frame(bear) : -1, x: r ? r.left : null, bottom: r ? r.bottom : null, h: innerHeight,
      clip: bear ? getComputedStyle(bear.querySelector(".sq")).clipPath.replace(/^none$/, "") : "", man: man ? frame(man) : -1, shade: !!shade, manShade: !!one("watchershadow"),
      den: den ? +den.dataset.state : null, denShade: !!document.querySelector('[data-sf-decor="zu-den"] [data-shadow]'),
      ice: water ? water.dataset.ice : null, rings: root.querySelectorAll('[data-zu="ring"]').length,
      snow: !!root.querySelector('[data-look="backsnow"]'), umbrella: !!root.querySelector('[data-look="umbrella"]'),
      names: [...new Set([...root.querySelectorAll("[data-sf-actor]")].map((a) => a.dataset.sfActor))],
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, arg, ms = 60000) => until(p, fn, arg, ms);
const setWx = (p, o) => p.evaluate((w) => wb.setPreview(w), wx(o));
const F = { paw: 9, back: 14, up: 20 };

describe("Ziua Ursului", () => {
  h.test("clear morning: out with a shadow, the paw, the scratch, the sigh, in rump last; the man pulls his cap down and leaves", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "shadow" && s.f === 8 && s.shade && s.den === 0));
    await seen(p, () => __rec.some((s) => s.f === 10));
    await seen(p, () => { const i = __rec.findIndex((s) => s.f === 10); return __rec.slice(i).some((s) => s.clip && s.f >= 0 && s.f < 4); });
    await seen(p, () => __rec.some((s) => s.man === 8));
    await seen(p, () => { const i = __rec.findIndex((s) => s.man === 8); return __rec.slice(i).some((s) => s.man === -1); });
    const r = await rec(p), low = r.findIndex((s) => s.man === 8);
    assert.ok(r.slice(low).every((s) => [8, 10, 11, -1].includes(s.man)), "the cap stays down as he goes");
    assert.ok(r.some((s) => s.f === 9) && r.some((s) => s.manShade) && r.some((s) => s.denShade));
    assert.ok(r.every((s) => !s.umbrella && s.names.every((n) => ["bear", "shadow", "watcher", "watchershadow"].includes(n))), `${r.at(-1).names}`);
  }, view({}));
  h.test("overcast morning: no shadow; he looks behind, swipes the den flat, rises, the man lifts his cap", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.man === 9 && s.f >= 20));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.shade && !s.manShade && !s.denShade), "no shadow anywhere");
    const back = r.findIndex((s) => s.f === F.back), paw = r.findIndex((s) => s.f === F.paw), flat = r.findIndex((s) => s.den === 2), up = r.findIndex((s) => s.f === F.up);
    assert.ok(back >= 0 && paw > back && flat > paw && up > flat, `${[back, paw, flat, up]}`);
  }, view(GREY));
  h.test("overcast afternoon: out, then the dance with each hind foot up, then the drink with rings", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dance" && s.f === 21), null, 60000);
    await seen(p, () => __rec.some((s) => s.scene === "dance" && s.f === 22));
    await seen(p, () => __rec.some((s) => s.scene === "drink" && s.f === 15 && s.rings > 0 && s.ice === "0"), null, 60000);
    const r = await rec(p);
    assert.deepEqual([...new Set(r.map((s) => s.scene).filter(Boolean))], ["out", "dance", "drink"]);
    assert.ok(r.filter((s) => s.scene === "dance" && s.f >= 20).every((s) => !s.clip), "from behind the heap he is never cut");
  }, view({ ...GREY, ...PM, temperature: 7 }, { timeout: 240000 }));
  h.test("dawn: a nose first, then the head, blinking, looking both ways and up", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.f === 13));
    const r = (await rec(p)).filter((s) => s.scene === "peek");
    assert.ok([32, 35, 13].every((f) => r.some((s) => s.f === f)));
    assert.ok(r.every((s) => s.f < 0 || s.clip), "the body stays in the den");
  }, view({ phase: "dawn" }));
  h.test("fog: a darker bear comes out first, no shadow", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "out" && s.f >= 0 && s.clip));
    assert.ok((await rec(p)).every((s) => !s.shade && !s.denShade));
  }, view({ condition: "fog" }));
  h.test("snow, second sequence: snow on his back in the dance, then shaken off", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dance" && s.snow), null, 90000);
    await seen(p, () => { const i = __rec.findIndex((s) => s.snow); return __rec.slice(i).some((s) => s.scene === "dance" && !s.snow && s.f >= 0); });
  }, view({ condition: "snowy", temperature: -3, ...PM }, { timeout: 240000 }));
  h.test("frost, clear: the shadow, and ice on the water once the den is down", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.f === 8 && s.shade));
    await setWx(p, { condition: "cloudy", temperature: -8, ...PM });
    await seen(p, () => __rec.some((s) => s.ice === "1"), null, 120000);
  }, view({ temperature: -8 }, { timeout: 240000 }));
  h.test("sun after the den is down: the bear beside his shadow shrugs and lies down", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.den === 2));
    await setWx(p, PM);
    await seen(p, () => __rec.some((s) => s.scene === "shrug" && s.f === 25 && s.shade && s.den === 2), null, 90000);
    await p.screenshot({ path: "tests/artifacts/zu-shrug.png" });
    await seen(p, () => __rec.some((s) => s.scene === "shrug" && s.f === 19 && s.shade));
    await p.screenshot({ path: "tests/artifacts/zu-shrug-lie.png" });
  }, view(GREY, { timeout: 240000 }));
  h.test("night: asleep at the standing den; after a grey day, about the cards", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "snore" && s.f === 33 && s.den === 0));
    await setWx(p, GREY);
    await seen(p, () => __rec.some((s) => s.den === 2), null, 90000);
    await setWx(p, { condition: "clear-night", phase: "night", rising: false });
    await seen(p, () => __rec.some((s) => s.scene === "roam" && s.f === 13), null, 90000);
  }, view({ condition: "clear-night", phase: "night", rising: false }, { timeout: 240000 }));
  h.test("a 200 px card: head and shoulders out of the den's mouth, a shadow from there", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "shadow" && s.f === 7 && s.shade && s.clip));
    const r = await rec(p);
    assert.ok(r.every((s) => s.f < 0 || s.clip), "never wholly out");
  }, view({}, { viewport: { width: 440, height: 800 }, query: { cols: "2", stack: "0" } }));
  h.test("no wide card: along the bottom edge, upright, three dance steps", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.f === 21) && __rec.some((s) => s.f === 22));
    await seen(p, () => { const i = __rec.findIndex((s) => s.f === 22); return __rec.slice(i).some((s) => s.f >= 0 && s.f < 4); });
    const r = await rec(p);
    assert.ok(r.filter((s) => s.f >= 0).every((s) => s.bottom > s.h - 60 && s.den === null && s.man === -1));
  }, view(GREY, { query: { cols: "4", stack: "0" } }));
});
