// Flama del Canigó on the mock dashboard: each review line of the scenario,
// read from what the scene puts on the page.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until } from "../lib/helpers.mjs";

const h = harness();
const ID = "flamme-du-canigou-fr";
const open = (tokens, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, query: { shows: ID, sf_preview: tokens, demo: "home", ...more } });
// A recorder, every 100 ms: the figures that are seen with their poses and things, and the stage.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const box = (e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, l: r.left, t: r.top, w: r.width, h: r.height }; };
    const seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && +getComputedStyle(e).opacity > 0.5;
    const a = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((e) => ({
      n: e.dataset.sfActor, pose: e.dataset.pose || "", ...box(e),
      things: [...e.querySelectorAll("[data-fc]")].filter((t) => seen(t) && t.style.opacity !== "0").map((t) => ({ n: t.dataset.fc, ...box(t) })),
      looks: [...e.querySelectorAll("[data-look]")].map((t) => t.dataset.look),
    }));
    const dec = (s) => document.querySelector(`#skyfolk-decor ${s}`);
    const f = (s) => { const e = dec(`[data-fc="${s}"]`); return e ? +(e.dataset.f ?? e.dataset.n) : null; };
    __rec.push({ a, tower: f("tower"), cat: f("cat"), bonfire: f("bonfire"), summit: f("summit-fire"), pile: f("pile"), door: f("door"), grass: f("grass"),
      mountain: !!dec('[data-sf-decor="fc-mountain"]'), umbrella: !!document.querySelector('[data-look="umbrella"]'), hands: root.querySelectorAll('[data-fc="hand"]').length });
  }, 100);
});
const of = (s, n) => s.a.find((k) => k.n === n);
const holds = (k, n) => !!k && k.things.some((t) => t.n === n);
const has = async (p, fn, arg, timeout = 60000) => until(p, fn, arg, timeout);
const rec = (p) => p.evaluate(() => __rec);
// The scene ends and the next one starts: the stage empties of figures, then somebody comes again.
const nextCast = async (p) => {
  const n = await p.evaluate(() => __rec.length);
  await has(p, (n) => { const r = __rec.slice(n), e = r.findIndex((s) => !s.a.length); return e >= 0 && r.slice(e).some((s) => s.a.length); }, n, 90000);
};
// The window's scene has no figures: it ends on the flame alone, then the keeper comes again.
const nextWindow = (p) => has(p, () => { const a = __rec.findIndex((s) => s.tower === 6), b = a < 0 ? -1 : __rec.findIndex((s, i) => i > a && s.tower === 3); return b >= 0 && __rec.slice(b).some((s) => s.tower === 4); }, null, 90000);
const flameKept = (r) => assert.ok(r.every((s) => !s.umbrella), "no umbrella");

describe(ID, () => {
  h.test("23 June, morning: the lantern from hand to hand on the path", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.some((k) => k.n === "boy" && k.pose.startsWith("wgaze") && k.things.some((t) => t.n === "lantern"))));
    const r = await rec(p);
    const both = r.find((s) => { const g = of(s, "girl"), m = of(s, "man"); return holds(m, "lantern") && !!g && Math.abs(g.x - m.x) < 45; });
    assert.ok(both, "she lets go beside him");
    assert.ok(r.some((s) => holds(of(s, "girl"), "lantern") && of(s, "man")?.pose.startsWith("wreach")), "he runs beside her, his hands back to the handle");
    assert.ok(r.some((s) => of(s, "girl")?.pose.startsWith("wave")), "she waves");
    assert.ok(r.filter((s) => s.a.length === 3).every((s) => s.a.some((k) => holds(k, "lantern"))), "always in a hand");
    assert.ok(r.some((s) => s.mountain));
    flameKept(r);
    await nextCast(p);
  }, open(`${ID}:day:0,sunny,morning,rising:1,20,2027-06-23`));

  h.test("23 June, dusk: the loaf broken and shared, the window lit, arms lifted", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.tower === 3 && s.a.some((k) => k.pose === "breadup")));
    const r = await rec(p);
    assert.ok(r.some((s) => holds(of(s, "shepherd"), "loaf") && holds(of(s, "boy"), "loaf")), "a half each");
    assert.ok(r.some((s) => of(s, "boy")?.pose === "eatb" && of(s, "shepherd")?.pose === "seat"), "they eat");
    assert.ok(r.every((s) => s.a.reduce((n, k) => n + k.things.filter((t) => t.n === "loaf").length, 0) <= 2), "never three halves");
    const lit = r.findIndex((s) => s.tower === 3);
    assert.ok(r.slice(0, lit).every((s) => s.tower !== 3), "dark until he has reached it");
    assert.ok(r.some((s) => s.tower === 1) && r.some((s) => s.tower === 2), "up the stairs");
    assert.ok(r.slice(lit).some((s) => s.a.some((k) => k.pose === "up")), "arms lifted");
    await nextCast(p);
  }, open(`${ID}:day:0,partlycloudy,dusk,rising:0,19,2027-06-23`));

  h.test("23 June, night: the stick to the pile, then the ring with the shepherd", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.filter((k) => k.n === "dancer" || k.n === "shepherd").length === 7), null, 90000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.bonfire === 0 && of(s, "boy")?.pose === "kindle" && holds(of(s, "boy"), "taper") && holds(of(s, "boy"), "lantern")), "the stick at the foot of the unlit pile");
    assert.ok(r.some((s) => of(s, "boy")?.pose === "face" && s.bonfire >= 4), "he holds the lantern beside his face");
    const ring = r.find((s) => s.a.filter((k) => k.n === "dancer").length === 6);
    assert.equal(ring.hands, 12, "five pairs of joined hands and the two free ones at the opening");
    assert.ok(ring.bonfire >= 4, "round the burning fire");
    const hand = await p.evaluate(() => { const e = document.querySelector('[data-sf-actor="dancer"] [data-fc="hand"]'); if (!e) return null; const a = e.parentNode.getBoundingClientRect(), r = e.getBoundingClientRect(); return (a.bottom - r.bottom + r.height / 2) / a.height; });
    if (hand != null) assert.ok(hand > 0.4 && hand < 0.75, `hands at shoulder height (${hand})`);
    await nextCast(p);
  }, open(`${ID}:day:0,clear-night,night,rising:0,17,2027-06-23`));

  h.test("21 June, morning: the bundles up the path, the child pulled on the stick", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.pile === 3));
    const r = await rec(p);
    assert.ok(r.some((s) => ["father", "oldw", "child"].every((n) => holds(of(s, n), "bundle"))));
    assert.ok(r.some((s) => of(s, "child")?.pose === "sit"), "the child sits");
    assert.ok(r.some((s) => holds(of(s, "oldw"), "pole") && of(s, "child")?.pose.startsWith("wcarry")), "pulled along");
    assert.ok(r.some((s) => of(s, "child")?.pose === "low2"), "the child pats");
    await nextCast(p);
  }, open(`${ID}:lead:0,sunny,morning,rising:1,20,2027-06-21`));

  h.test("22 June, morning: from the keeper's hands into the girl's", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.some((k) => k.n === "girl" && k.pose.startsWith("wcarry"))));
    const r = await rec(p);
    assert.ok(r.some((s) => holds(of(s, "keeper"), "lantern") && of(s, "girl")?.pose === "two"), "she reaches for it");
    assert.ok(r.some((s) => holds(of(s, "girl"), "lantern") && of(s, "keeper")?.pose === "two"), "both have it");
    assert.ok(r.filter((s) => of(s, "keeper")).every((s) => s.a.some((k) => holds(k, "lantern")) || of(s, "keeper").pose === "stand" || of(s, "keeper").pose.startsWith("walk")));
    await nextCast(p);
  }, open(`${ID}:lead:1,sunny,morning,rising:1,20,2027-06-22`));

  h.test("22 June, afternoon: the light up the bends, she shows it to him", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.some((k) => k.n === "girl" && k.pose === "face")));
    await p.waitForTimeout(6000);
    const r = await rec(p);
    const ys = r.filter((s) => holds(of(s, "girl"), "lantern")).map((s) => of(s, "girl").y);
    assert.ok(Math.max(...ys) - Math.min(...ys) > 30, "it climbs");
    assert.ok(r.some((s) => of(s, "man")));
    await nextCast(p);
  }, open(`${ID}:lead:1,sunny,afternoon,rising:0,22,2027-06-22`));

  h.test("22 June, night: the fire on the top, the lantern lit in her lap", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.summit >= 4 && s.a.some((k) => k.n === "girl" && k.pose === "lap")));
    const r = await rec(p);
    assert.ok(r.some((s) => holds(of(s, "girl"), "taper") && holds(of(s, "girl"), "lantern") && of(s, "girl").pose === "lapl"), "the stick into the lantern");
    assert.ok(r.some((s) => holds(of(s, "girl"), "taper") && of(s, "girl").pose === "lapk"), "then to the pile");
    assert.ok(holds(of(r.at(-1), "girl"), "lantern"));
    assert.ok(["oldw", "father", "child"].every((n) => of(r.at(-1), n)?.pose === "wrap"), "in blankets");
    await nextCast(p);
  }, open(`${ID}:lead:1,clear-night,night,rising:0,12,2027-06-22`));

  h.test("24 June, dawn: the bunch tied", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.some((k) => k.n === "girl" && k.pose === "face")));
    const r = await rec(p);
    assert.ok(r.some((s) => holds(of(s, "boy"), "leaf")), "a walnut leaf");
    assert.ok(r.some((s) => holds(of(s, "girl"), "bunch") && holds(of(s, "boy"), "thread")), "tied");
    assert.equal(r.at(-1).grass, 3, "three stems picked");
    await nextCast(p);
  }, open(`${ID}:day:1,sunny,dawn,rising:1,14,2027-06-24`));

  h.test("24 June, afternoon: a bunch given, one over the door", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.door === 1));
    const r = await rec(p);
    assert.ok(r.some((s) => holds(of(s, "boy"), "bunch") && holds(of(s, "oldw"), "bunch")), "given");
    assert.ok(r.some((s) => of(s, "oldw")?.pose === "nose"));
    assert.ok(r.some((s) => of(s, "oldw")?.pose === "high"));
    await nextCast(p);
  }, open(`${ID}:day:1,sunny,afternoon,rising:0,22,2027-06-24`));

  h.test("21 June, small hours: the flame in the high window, a cat below", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.tower === 6));
    const r = await rec(p);
    assert.ok(r.filter((s) => s.tower != null).every((s) => s.tower >= 3), "the flame stays");
    assert.ok(r.some((s) => s.tower === 5) && r.some((s) => s.cat === 2));
    await nextWindow(p);
  }, open(`${ID}:lead:0,clear-night,night,rising:1,15,2027-06-21`));

  h.test("rain: the lantern under a cape, no umbrella", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.some((k) => k.n === "boy" && k.pose.startsWith("wgaze"))));
    const r = await rec(p);
    assert.ok(r.some((s) => s.a.some((k) => holds(k, "lantern"))));
    flameKept(r);
    await nextCast(p);
  }, open(`${ID}:day:0,rainy,morning,rising:1,15,2027-06-23`));

  h.test("storm: the window, nobody on the mountain", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.tower === 6));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.mountain && !s.a.length));
    await nextWindow(p);
  }, open(`${ID}:day:0,lightning-rainy,morning,rising:1,16,2027-06-23`));

  h.test("strong wind: the ring goes on round a leaning fire", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.filter((k) => k.n === "shepherd").length), null, 90000);
    const r = await rec(p);
    const xs = r.map((s) => of(s, "dancer")?.x).filter((x) => x != null);
    assert.ok(Math.max(...xs) - Math.min(...xs) > 10, "they dance");
    assert.ok(r.every((s) => !s.umbrella));
    await nextCast(p);
  }, open(`${ID}:day:0,windy,night,rising:0,16,2027-06-23`));

  h.test("fog: a golden disc comes nearer", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.some((k) => k.n === "boy" && k.pose.startsWith("wgaze"))));
    const size = await p.evaluate(() => Math.max(...[...document.querySelectorAll('[data-fc="lantern"] .glow')].map((e) => parseFloat(e.style.width))));
    assert.ok(size >= 40);
    await nextCast(p);
  }, open(`${ID}:day:0,fog,morning,rising:1,11,2027-06-23`));

  h.test("no wide card: the lantern handed on along the bottom", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.some((k) => k.n === "boy" && k.pose.startsWith("wgaze"))));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.mountain));
    assert.ok(r.some((s) => holds(of(s, "man"), "lantern")));
    const g = r.find((s) => of(s, "boy"));
    assert.ok(of(g, "boy").y > PHONE.height - 80, "along the bottom");
    await nextCast(p);
  }, open(`${ID}:day:0,sunny,morning,rising:1,20,2027-06-23`, { cols: "4", stack: "0", demo: "" }));

  h.test("freezing and hot: breath; water over the head", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.a.some((k) => k.things.some((t) => t.n === "water"))));
    await nextCast(p);
  }, open(`${ID}:day:0,sunny,morning,rising:1,30,2027-06-23`));
});
