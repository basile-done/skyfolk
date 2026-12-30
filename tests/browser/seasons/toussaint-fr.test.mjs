// La Toussaint on the mock dashboard: each scene of the two days, what stands
// at the wall, the weather's changes, a halt, and the walk along the bottom of
// a screen with no wide card. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "toussaint-fr";
const cfg = (wx = {}, day = 1) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day - 1}`, preview: { date: `2027-11-0${day}`, temperature: 9, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// Every 60 ms: who is on screen (name, pose, dress, place) and what stands at the wall.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    const wall = document.querySelector('[data-sf-decor="tf-wall"]');
    const who = root ? [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, op: +getComputedStyle(a).opacity, pose: a.dataset.pose, v: a.dataset.variant, x: r.left + r.width / 2, y: r.bottom, watered: a.dataset.watered || "" };
    }) : [];
    const candle = wall && wall.querySelector("[data-candle]");
    __rec.push({
      t: performance.now(), who,
      wall: !!(wall && wall.querySelector("[data-wall]")), gate: !!(wall && wall.querySelector("[data-gate]")), tree: !!(wall && wall.querySelector("[data-tree]")),
      pots: wall ? [...wall.querySelectorAll("[data-pot]")].map((e) => e.dataset.pot) : [],
      brown: !!(wall && wall.querySelector("[data-brown]")), candle: candle ? candle.dataset.candle : null, lid: !!(candle && candle.dataset.lid), disc: !!(wall && wall.querySelector("[data-disc]")), glow: !!(wall && wall.querySelector("[data-glow]")),
      look: (wall && wall.querySelector("[data-wall]")?.getAttribute("style")) || "",
      half: !!root && [...root.querySelectorAll("[data-sf-actor]:not([data-sf-actor=leaf])")].some((a) => +a.style.opacity > 0 && +a.style.opacity < 1),
      fallen: !!(wall && wall.querySelector("[data-fallen]")), leaf: who.some((a) => a.n === "leaf"),
      umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'), breath: !!document.querySelector("#skyfolk-show [data-breath]"),
    });
  }, 60);
});
const rec = (p) => p.evaluate(() => __rec);
const wait = async (p, fn, arg, ms = 60000) => { await until(p, fn, arg, ms); return rec(p); };
const posed = (p, name, pose, ms) => wait(p, ([name, pose]) => __rec.some((s) => s.who.some((a) => a.n === name && a.pose === pose)), [name, pose], ms);
// The scene is over and the next one has begun: somebody, nobody, somebody again.
const next = (p) => wait(p, () => {
  let seen = false, gone = false;
  for (const s of __rec) { if (s.who.length) { if (gone) return true; seen = true; } else if (seen) gone = true; }
  return false;
}, null, 100000);
// With nobody to see (still): the next pass draws the wall again.
const redrawn = async (p) => {
  await p.evaluate(() => { document.querySelector('[data-sf-decor="tf-wall"] [data-wall]').dataset.seen = "1"; });
  await until(p, () => !!document.querySelector('[data-sf-decor="tf-wall"] [data-wall]:not([data-seen])'), null, 100000);
};
const names = (s) => s.who.map((a) => a.n).sort().join();
const find = (s, n) => s.who.find((a) => a.n === n);

describe("La Toussaint", () => {
  h.test("morning: pots in the arms, the old woman first through the gate with a nod, nothing at the wall", async (p) => {
    await install(p);
    await posed(p, "granny", "nod");
    const r = await wait(p, () => { const i = __rec.findIndex((s) => s.who.length === 4); return i >= 0 && __rec.slice(i).some((s) => !s.who.length); });
    assert.ok(r.every((s) => !s.pots.length && !s.candle && !s.umbrella));
    assert.ok(r.some((s) => s.gate && s.tree && names(s) === "gf,girl,granny,mother"));
    const nod = r.find((s) => find(s, "granny")?.pose === "nod");
    assert.ok(find(nod, "gf").pose === "hold" && find(nod, "girl").pose === "hold" && find(nod, "mother").pose === "hold");
    const gone = (n) => r.map((s) => !!find(s, n)).lastIndexOf(true);
    assert.ok(gone("granny") < gone("gf"), "she goes in first");
    assert.ok(r.every((s) => !s.half), "nobody fades in or out in the open");
    assert.ok(r.some((s) => find(s, "granny")?.pose === "cwalk"), "she walks in and on through the gate");
    await next(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }) });

  h.test("afternoon: he sets the gold pot, she sets and turns the pink one, up by the hand, hat in hand; then the white one", async (p) => {
    await install(p);
    await posed(p, "girl", "turn2");
    await posed(p, "gf", "hatHeld");
    const r = await wait(p, () => __rec.some((s) => s.pots.includes("white")), null, 100000);
    const first = (fn) => { const i = r.findIndex(fn); assert.ok(i >= 0, fn.toString()); return i; };
    const gold = first((s) => s.pots.join() === "gold"), pink = first((s) => s.pots.join() === "gold,pink");
    assert.ok(first((s) => find(s, "gf")?.pose === "set3") < gold && gold < first((s) => find(s, "girl")?.pose === "turn0"));
    assert.ok(first((s) => find(s, "girl")?.pose === "turn2") < pink);
    assert.ok(pink < first((s) => find(s, "gf")?.pose === "kneelNod"));
    const up = first((s) => find(s, "girl")?.pose === "pull");
    assert.ok(up < first((s) => find(s, "gf")?.pose === "hatHeld" && find(s, "mother")?.pose === "shoulder"));
    assert.ok(first((s) => s.pots.join() === "gold,pink,white") > pink, "the mother's pot the second time");
    assert.ok(r.every((s) => !s.candle && !s.half));
    const hands = r[up];
    assert.ok(Math.abs(find(hands, "gf").x - find(hands, "girl").x - 35) < 3, "hand in hand");
    assert.ok(r.every((s) => find(s, "mother")?.pose !== "walk"), "she walks with her pot in both arms");
    await next(p);
  }, { ...view, cfg: cfg() });

  h.test("dusk: the candle set down, a long match, her two hands round the glass, his arm round her", async (p) => {
    await install(p);
    await posed(p, "man", "arm");
    const r = await rec(p);
    const first = (fn) => r.findIndex(fn);
    assert.ok(r[first((s) => s.wall)].candle === null && r[first((s) => s.wall)].pots.length === 4);
    assert.ok(first((s) => s.candle === "unlit") < first((s) => find(s, "man")?.pose === "match3"));
    assert.ok(first((s) => find(s, "man")?.pose === "match3") <= first((s) => s.candle === "lit"));
    assert.ok(r.some((s) => find(s, "girl")?.pose === "cup" && s.candle === "lit"));
    assert.ok(r.some((s) => find(s, "man")?.pose === "arm" && find(s, "girl")?.pose === "held"), "his hand on her far shoulder");
    assert.ok(r.some((s) => s.glow && s.candle === "lit") && r.every((s) => !s.half));
    await next(p);
  }, { ...view, cfg: cfg({ phase: "dusk" }) });

  h.test("night: hand in hand before the flowers, her head on his arm, they go and the light stays", async (p) => {
    await install(p);
    await posed(p, "girl", "lean");
    const r = await wait(p, () => { const i = __rec.findIndex((s) => s.who.some((a) => a.pose === "lean")); return __rec.slice(i).some((s) => !s.who.length); });
    assert.ok(r.filter((s) => s.wall).every((s) => s.candle === "lit" && s.pots.length === 4));
    const x = r.find((s) => find(s, "girl")?.pose === "lean");
    assert.equal(find(x, "gf").pose, "join");
    assert.ok(Math.abs(find(x, "girl").x - find(x, "gf").x - 28) < 3);
    assert.ok(x.glow && x.look.includes("brightness") && !x.half);
    await next(p);
  }, { ...view, cfg: cfg({ phase: "night", condition: "clear-night" }) });

  h.test("2 November by day: the four pots watered one after another, a brown leaf taken off, a burned-down candle", async (p) => {
    await install(p);
    await posed(p, "granny", "lay");
    const r = await rec(p);
    assert.ok(r.some((s) => find(s, "granny")?.watered.trim() === "gold pink white rust"));
    assert.ok(r.some((s) => s.brown) && r.some((s) => find(s, "granny")?.pose === "lay" && !s.brown));
    assert.ok(r.some((s) => find(s, "granny")?.pose === "pocket"));
    assert.ok(r.filter((s) => s.wall).every((s) => s.candle === "stub" && s.pots.length === 4 && !s.half));
    await next(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }, 2) });

  h.test("small hours of the 1st: the wall and the gate, no flower, nobody; a leaf comes down and lies", async (p) => {
    await install(p);
    const r = await wait(p, () => __rec.some((s) => s.fallen && !s.leaf));
    assert.ok(r.some((s) => s.leaf && s.wall));
    assert.ok(r.every((s) => !s.pots.length && !s.candle && s.who.every((a) => a.n === "leaf")));
    await redrawn(p);
  }, { ...view, cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }) });

  h.test("small hours of the 2nd: four pots and one light, nobody", async (p) => {
    await install(p);
    const r = await wait(p, () => __rec.some((s) => s.fallen));
    assert.ok(r.filter((s) => s.wall).every((s) => s.pots.length === 4 && s.candle === "lit" && s.who.every((a) => a.n === "leaf")));
    await redrawn(p);
  }, { ...view, cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }, 2) });

  h.test("rain: hoods, no umbrella, a lid on the glass", async (p) => {
    await install(p);
    const r = await wait(p, () => __rec.some((s) => s.who.some((a) => a.n === "girl" && a.pose === "cup") && s.candle === "lit"));
    assert.ok(r.every((s) => !s.umbrella && s.who.every((a) => a.n === "leaf" || a.v === "Rain")));
    assert.ok(r.filter((s) => s.candle).every((s) => s.lid));
    await next(p);
  }, { ...view, cfg: cfg({ condition: "rainy", phase: "dusk" }) });

  h.test("snow and frost: a finger brushes the pink bloom, breath shows", async (p) => {
    await install(p);
    const r = await posed(p, "girl", "brush2");
    assert.ok(r.some((s) => s.breath));
    assert.ok(r.every((s) => s.who.every((a) => a.v === "SnowCold")));
    await next(p);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });

  h.test("fog: no treetops, a soft disc of light", async (p) => {
    await install(p);
    const r = await wait(p, () => __rec.some((s) => s.disc));
    assert.ok(r.every((s) => !s.tree));
    assert.ok(r.at(-1).look.includes("contrast") && !r.at(-1).look.includes("opacity"), "solid and paler");
    await next(p);
  }, { ...view, cfg: cfg({ condition: "fog", phase: "night" }) });

  h.test("27 degrees: light clothes, no coats", async (p) => {
    await install(p);
    const r = await wait(p, () => __rec.some((s) => s.who.length >= 3));
    assert.ok(r.every((s) => s.who.every((a) => a.v === "Hot")));
    await next(p);
  }, { ...view, cfg: cfg({ temperature: 27 }) });

  h.test("a dialog: the figures fade where they stand, without a hop", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.who.length === 3));
    const before = await p.evaluate(() => {
      const bottoms = () => [...document.querySelectorAll("#skyfolk-show [data-tf-ghost]")].map((a) => a.getBoundingClientRect().bottom);
      window.__low = [];
      setInterval(() => __low.push(...bottoms()), 40);
      return Math.min(...__rec.at(-1).who.map((a) => a.y));
    });
    await p.evaluate(() => window.dispatchEvent(new Event("scroll")));
    await p.evaluate(() => window.scrollBy(0, 1));
    await until(p, () => __low.length > 0, null, 5000);
    const low = await p.evaluate(() => __low);
    assert.ok(Math.min(...low) > before - 8, `${before} ${Math.min(...low)}`);
    await p.evaluate(() => { __rec.length = 0; });
    await wait(p, () => __rec.some((s) => s.who.length), null, 100000);
  }, { ...view, cfg: cfg() });

  h.test("no card wide enough: two with pots walk along the bottom, slowly", async (p) => {
    await install(p);
    const r = await wait(p, () => __rec.some((s) => s.who.length === 2 && s.who.every((a) => a.x > 150)));
    assert.ok(r.every((s) => !s.wall && s.who.every((a) => ["gf", "mother"].includes(a.n))));
    const a = r.filter((s) => find(s, "gf") && find(s, "gf").x > 20 && find(s, "gf").x < 300);
    const speed = (find(a.at(-1), "gf").x - find(a[0], "gf").x) / ((a.at(-1).t - a[0].t) / 1000);
    assert.ok(speed > 20 && speed < 60, `${speed}`);
    await next(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }), query: { cols: "4", stack: "0" } });
});
