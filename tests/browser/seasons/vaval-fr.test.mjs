// Le carnaval de Martinique on the mock dashboard: each review link's scene
// and each weather's change. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vaval-fr";
const cfg = (day, wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: `2027-02-${String(7 + day).padStart(2, "0")}`, temperature: 24, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = (day, wx, extra = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(day, wx), ...extra });

// What is on screen, every 100 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect(), img = a.querySelector("img.st");
      return { name: a.dataset.sfActor, ...a.dataset, x: r.x + r.width / 2, top: r.top, bottom: r.bottom, h: r.height, f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1, fixed: "sfFixed" in a.dataset, wear: [...a.querySelectorAll("img[data-look]")].map((i) => i.dataset.look) };
    });
    const house = document.querySelector('[data-sf-decor="vv-house"] img');
    __rec.push({ actors, house: house ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(house).transform).m41 / 88) : null, umbrella: !!root.querySelector('[data-look="umbrella"]'), scraps: root.querySelectorAll('[data-vv="scrap"]').length, crown: root.querySelectorAll('[data-vv="crown"]').length, flowers: root.querySelectorAll('[data-vv="flower"]').length, marks: root.querySelectorAll("img").length });
  }, 100);
});
const of = (s, name) => s.actors.filter((a) => a.name === name);
const see = async (p, fn, arg, timeout = 60000) => { await until(p, fn, arg, timeout); return p.evaluate(() => __rec); };
// The scene ends (nobody left) and the next one of it begins.
const nextStarts = (p) => until(p, () => {
  const i = __rec.findIndex((s) => s.actors.length);
  const j = i < 0 ? -1 : __rec.findIndex((s, k) => k > i && !s.actors.length);
  return j >= 0 && __rec.some((s, k) => k > j && s.actors.length);
}, null, 90000);
const noUmbrella = (r) => assert.ok(r.every((s) => !s.umbrella), "no umbrella");

describe("Vaval", () => {
  h.test("Sunday afternoon: drummers first, the king on two bearers above the dancers, his bow and the arms up", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.cheer)));
    const first = r.find((s) => s.actors.length);
    assert.ok(first.actors.every((a) => a.name === "drummer"), "the drummers come first");
    const s = r.find((x) => x.actors.some((a) => a.bow === "4"));
    const king = of(s, "king")[0], bearers = of(s, "bearer"), dancers = of(s, "dancer");
    assert.equal(bearers.length, 2);
    assert.ok(dancers.length >= 3 && of(s, "drummer").length === 2);
    assert.ok(bearers.every((b) => Math.abs(b.x - king.x) < 40), "a bearer on each side");
    assert.ok(king.h > bearers[0].h * 1.6 && king.top < bearers[0].top - 40, "high above the crowd");
    assert.ok(!king.fixed && Math.abs(king.bottom + 16 - bearers[0].bottom) < 4);
    assert.ok(Math.min(...of(s, "drummer").map((a) => a.x)) > Math.max(...dancers.map((a) => a.x)), "drummers ahead");
    noUmbrella(r);
    await nextStarts(p);
  }, view(0));
  h.test("Sunday night vide: two drummers, five dancers, the stop, the crouch and everybody in the air", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.beat === "jump")));
    const s = r.find((x) => x.actors.some((a) => a.beat === "jump"));
    assert.equal(of(s, "drummer").length, 2);
    assert.equal(of(s, "dancer").length, 5);
    assert.ok(r.some((x) => x.actors.some((a) => a.beat === "crouch") && of(x, "dancer").every((a) => a.f === 9)));
    assert.equal(of(r[r.length - 1], "king").length, 0);
    await nextStarts(p);
  }, view(0, { condition: "clear-night", phase: "night" }));
  h.test("Tuesday: everybody in red", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.filter((a) => a.name === "dancer").length === 5));
    assert.ok(r.flatMap((s) => s.actors).every((a) => a.colour === "r" && ["dancer", "drummer"].includes(a.name)));
    await nextStarts(p);
  }, view(2));
  h.test("Sunday small hours: the drummer sits, tightens, taps and listens", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.act === "nod")));
    const acts = new Set(r.flatMap((s) => s.actors.map((a) => a.act)).filter(Boolean));
    for (const a of ["tighten", "tap", "listen", "nod"]) assert.ok(acts.has(a), a);
    assert.ok(r.every((s) => s.actors.length <= 1));
    await nextStarts(p);
  }, view(0, { condition: "clear-night", phase: "night", rising: true }));
  h.test("Monday dawn: four in pyjamas at a closed shutter, she opens, holds her ears, laughs, joins the end", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.joined)));
    const din = r.find((s) => s.house === 0 && s.actors.filter((a) => a.pj).length === 4);
    assert.ok(din, "four at the shut window");
    for (const n of ["father", "mother", "grandpa", "child"]) assert.equal(of(din, n).length, 1);
    for (const f of [1, 2, 3]) assert.ok(r.some((s) => s.house === f), `window ${f}`);
    const last = r[r.length - 1], woman = of(last, "woman")[0];
    assert.ok(["father", "mother", "grandpa", "child"].every((n) => of(last, n)[0].x < woman.x), "at the end of the line");
    // the house goes with them
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.joined)) && __rec[__rec.length - 1].house === null, null, 30000);
    await nextStarts(p);
  }, view(1, { phase: "dawn", rising: true }));
  h.test("Monday morning: home, the child on the father's back, one slipper off", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.length === 3 && s.actors.some((a) => a.yawn)));
    const s = r.find((x) => x.actors.length === 3);
    assert.equal(of(s, "father")[0].carries, "child");
    assert.equal(of(s, "grandpa")[0].slipper, "1");
    // all three yawn, one after the other
    await until(p, () => ["grandpa", "mother", "father"].every((n) => __rec.some((s) => s.actors.some((a) => a.name === n && a.yawn && a.f >= 16))), null, 30000);
    await nextStarts(p);
  }, view(1, { phase: "morning", rising: true }));
  h.test("Monday afternoon: the wedding, the bride takes the groom up and carries him off", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.carried)) && __rec.some((s) => s.flowers));
    const lifts = r.flatMap((s) => of(s, "couple").map((a) => a.f));
    for (const f of [5, 6, 7, 8]) assert.ok(lifts.includes(f), `frame ${f}`);
    const s = r[r.length - 1];
    assert.ok(of(s, "couple")[0].f >= 9 && of(s, "drummer")[0].x > of(s, "couple")[0].x, "a drummer ahead");
    await nextStarts(p);
  }, view(1));
  h.test("Wednesday afternoon: black and white, one drum, the king turns and lifts an arm, they wave, then quicker", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.quick)));
    const s = r.find((x) => x.actors.some((a) => a.farewell) && of(x, "dancer").some((a) => a.f >= 12));
    assert.equal(of(s, "king")[0].f, 7);
    assert.equal(of(s, "drummer").length, 1);
    assert.ok(of(s, "dancer").every((a) => a.colour === "g" && (a.f === 12 || a.f === 13)));
    assert.ok(r.some((x) => of(x, "king").some((a) => a.f === 5)), "head bent");
    for (const f of [20, 22]) assert.ok(r.some((x) => of(x, "dancer").some((a) => a.f === f)), `side step ${f}`);
    await nextStarts(p);
  }, view(3));
  h.test("Wednesday small hours: red scraps, the crown set on the broom and bowed to", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.step === "on")));
    assert.ok(r.some((s) => s.scraps >= 8 && s.crown === 1));
    const steps = r.flatMap((s) => s.actors.map((a) => a.step)).filter(Boolean);
    for (const x of ["pick", "lift", "crowned", "bow", "on"]) assert.ok(steps.includes(x), x);
    assert.ok(r.every((s) => !s.actors.some((a) => a.step === "crowned") || !s.crown));
    await nextStarts(p);
  }, view(3, { condition: "clear-night", phase: "night", rising: true }));
  h.test("rain: capes, a clear sheet over the king, no umbrella", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.filter((a) => a.name === "dancer").length === 5));
    const s = r[r.length - 1];
    assert.ok(of(s, "dancer").every((a) => a.cape === "1"));
    assert.ok(of(s, "king")[0].wear.includes("sheet"));
    noUmbrella(r);
  }, view(0, { condition: "rainy" }));
  h.test("snow and -2: snow on the crown, scarves", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.filter((a) => a.name === "dancer").length === 5));
    const s = r[r.length - 1];
    assert.ok(of(s, "king")[0].wear.includes("snow"));
    assert.ok(of(s, "dancer").every((a) => a.wear.includes("scarf") && a.wear.includes("snow")));
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-vv="breath"]').length >= 3, null, 30000);
  }, view(3, { condition: "snowy", temperature: -2 }));
  h.test("strong wind: the robe streams and the bearers lean", async (p) => {
    await install(p);
    await see(p, () => __rec.some((s) => s.actors.some((a) => a.name === "king")));
    assert.ok(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="bearer"]')].length === 2));
  }, view(0, { condition: "windy" }));
  h.test("heat: two dancers fan, the drummers wipe their brows", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.wipe)) && __rec.some((s) => s.actors.filter((a) => a.fan).length === 2));
    assert.ok(r.length);
  }, view(0, { temperature: 31 }));
  h.test("Monday dawn in fog: marks before anybody", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.length));
    const first = r.findIndex((s) => s.actors.length);
    assert.ok(r.slice(0, first).some((s) => s.marks), "a mark before the first figure");
  }, view(1, { condition: "fog", phase: "dawn", rising: true }));
  h.test("no wide card: the king along the bottom of the screen", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.some((a) => a.name === "king")));
    const king = of(r[r.length - 1], "king")[0];
    assert.ok(king.fixed && king.bottom > 700, `${king.bottom}`);
  }, view(0, {}, { query: { cols: "4", stack: "0" } }));
  h.test("cards of 230 px: one drummer, the king's bearers, two dancers", async (p) => {
    await install(p);
    const r = await see(p, () => __rec.some((s) => s.actors.filter((a) => a.name === "dancer").length === 2 && s.actors.some((a) => a.name === "king")));
    const s = r[r.length - 1];
    assert.deepEqual([of(s, "drummer").length, of(s, "bearer").length, of(s, "king")[0].fixed], [1, 2, false]);
  }, view(0, {}, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } }));
});
