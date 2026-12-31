// Cortègen on the mock dashboard: one test for each line of the show's review
// links. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "cortegen-se";
const cfg = (phase, rising, wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-04-30", phase, rising, condition: "sunny", temperature: 9, ...wx } });
const view = (c, o) => ({ mode: "window", viewport: PHONE, timeout: 400000, cfg: c, ...o });
const AFTERNOON = cfg("afternoon", false);
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate((FR) => {
  window.__FR = FR;
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    const seen = (e) => { const r = e.getBoundingClientRect(); return +getComputedStyle(e).opacity > 0.5 && r.right > 0 && r.left < innerWidth; };
    const frame = (e) => { const i = e.querySelector("img.st"); return i ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / e.offsetWidth) : 0; };
    const actors = root ? [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => { const r = a.getBoundingClientRect(); return {
      n: a.dataset.sfActor, x: r.left + r.width / 2, y: r.bottom, w: r.width, f: frame(a), looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), fixed: "sfFixed" in a.dataset }; }) : [];
    __rec.push({ actors, scene: root && root.dataset.cgScene, rings: root ? [...root.querySelectorAll("[data-ring]")].map((e) => ({ ...e.dataset })) : [],
      tracks: root ? root.querySelectorAll("[data-track]").length : 0, umbrella: !!document.querySelector('[data-look="umbrella"]') });
  }, 100);
}, FR);
const FR = Object.fromEntries(["w0", "w1", "w2", "w3", "stand", "clapOut", "clapIn", "up", "high", "push", "push2", "bent", "pocket", "fanA", "fanB", "spanA", "spanB", "wheel", "fit", "point", "discLow", "discUp", "discBoth", "capTouch", "capUp", "call", "row0", "row1", "row2", "bail0", "bail1", "sleep", "sleep2", "peek", "screw", "bentScrew", "bow"].map((n, i) => [n, i]));
// Wait until a sample satisfies fn (source of a function of the sample); → it.
const seenWhen = async (p, fn, ms = 150000) => {
  await until(p, (src) => { const f = (0, eval)(`(${src})`); return window.__rec.some(f); }, fn.toString(), ms);
  return p.evaluate((src) => window.__rec.find((0, eval)(`(${src})`)), fn.toString());
};
const get = (s, n) => s.actors.find((a) => a.n === n);
const names = (s) => s.actors.map((a) => a.n);
const noUmbrella = async (p) => assert.ok((await p.evaluate(() => __rec)).every((s) => !s.umbrella), "no umbrella");

describe("Cortègen", () => {
  h.test("1, 2, 3, 4: the parade: pot with white rings and its driver, the boat rowed, the tub at a stand, the screw", async (p) => {
    await install(p);
    const s1 = await seenWhen(p, (s) => s.actors.some((a) => a.n === "pot") && s.rings.length > 0);
    assert.ok(names(s1).includes("driver"));
    const s2 = await seenWhen(p, (s) => ["boat", "bigman", "smallwoman", "oars"].every((n) => s.actors.some((a) => a.n === n)));
    assert.ok(get(s2, "bigman").x > get(s2, "smallwoman").x);
    const s3 = await seenWhen(p, (s) => s.actors.some((a) => a.n === "thinman" && a.f === __FR.peek));
    assert.ok(names(s3).includes("tub") && !names(s3).includes("pot"));
    const s4 = await seenWhen(p, (s) => s.actors.some((a) => a.n === "builder-short" && (a.f === __FR.spanA || a.f === __FR.spanB)));
    assert.ok(names(s4).includes("thinman") && names(s4).includes("tub"));
    await seenWhen(p, (s) => ["builder-short", "builder-tall"].every((n) => s.actors.some((a) => a.n === n && (a.f === __FR.push || a.f === __FR.push2))));
    await noUmbrella(p);
  }, view(AFTERNOON));
  h.test("5: build: a screw lies on the ground and arms go up", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "screw") && s.actors.some((a) => a.n === "builder-tall" && a.f === __FR.up));
    assert.ok(["workshop", "tub", "builder-short", "thinman"].every((n) => names(s).includes(n)), names(s).join());
  }, view(cfg("dawn", true)));
  h.test("6: vote, the second sequence: three discs and a barking dog", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.scene === "vote" && s.actors.some((a) => a.n === "boy" && a.f === __FR.discBoth) && s.actors.some((a) => a.n === "dog" && a.f === 1), 300000);
    assert.ok(s.actors.some((a) => a.n === "grandfather" && a.f === FR.discUp));
    assert.ok(s.actors.some((a) => a.n === "mother" && a.f === FR.discUp));
    assert.ok(names(s).includes("tub"));
  }, view(cfg("dusk", false)));
  h.test("7: home: a sleeping man in a tub pushed by two", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "thinman" && (a.f === __FR.sleep || a.f === __FR.sleep2)) && s.actors.filter((a) => a.f === __FR.push || a.f === __FR.push2).length >= 2);
    assert.ok(names(s).includes("tub"));
  }, view(cfg("night", false, { condition: "clear-night" })));
  h.test("8: small hours: the workshop alone", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "workshop"));
    assert.deepEqual(names(s), ["workshop"]);
  }, view(cfg("night", true, { condition: "clear-night" })));
  h.test("9: rain: rain coats, the thin man dry and pointing up", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "thinman" && a.f === __FR.point));
    assert.ok(names(s).includes("sunshade"));
    await noUmbrella(p);
  }, view(cfg("afternoon", false, { condition: "rainy" })));
  h.test("10: storm: a cap used to bail", async (p) => {
    await install(p);
    await seenWhen(p, (s) => s.actors.some((a) => a.n === "smallwoman" && (a.f === __FR.bail0 || a.f === __FR.bail1)));
    await noUmbrella(p);
  }, view(cfg("afternoon", false, { condition: "lightning-rainy" })));
  h.test("11: wind: the rings go sideways", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.rings.some((r) => r.drift === "170"));
    assert.ok(s);
  }, view(cfg("afternoon", false, { condition: "windy" })));
  h.test("12: snow and frost: tracks, snow on the pot, larger rings", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.tracks > 0 && s.rings.some((r) => r.ring === "big"));
    assert.ok(s);
    const pot = await seenWhen(p, (s) => s.actors.some((a) => a.n === "pot" && a.looks.includes("snow")));
    assert.ok(pot);
  }, view(cfg("afternoon", false, { condition: "snowy", temperature: -3 })));
  h.test("13: heat: the dog lies in the tub's shade", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "shadow") && s.actors.some((a) => a.n === "dog" && a.f === 2));
    assert.ok(Math.abs(get(s, "dog").x - get(s, "shadow").x) < 30);
    assert.ok(Math.abs(get(s, "dog").y - get(s, "tub").y) < 12);
  }, view(cfg("afternoon", false, { temperature: 27 })));
  h.test("14: a single 230 px card: pot and tub, no boat", async (p) => {
    await install(p);
    await seenWhen(p, (s) => s.actors.some((a) => a.n === "pot"));
    await seenWhen(p, (s) => s.actors.some((a) => a.n === "tub"));
    const r = await p.evaluate(() => __rec);
    assert.ok(r.every((s) => !s.actors.some((a) => a.n === "boat" || a.n === "mother" || a.n === "dog")));
  }, view(AFTERNOON, { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } }));
  h.test("15: no wide card: the pot along the bottom of the screen", async (p) => {
    await install(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "pot" && a.fixed) && s.actors.some((a) => a.n === "builder-short"));
    assert.ok(get(s, "pot").y > 780);
  }, view(AFTERNOON, { query: { cols: 4, stack: "0" } }));
});
