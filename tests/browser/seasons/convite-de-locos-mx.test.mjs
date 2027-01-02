// Convite de Locos on the mock dashboard: one assertion for each line of the
// review links. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "convite-de-locos-mx";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:0`, preview: { date: "2027-06-13", temperature: 22, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: cfg(wx), ...o });

// what is on the screen, every 80 ms
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const stage = document.querySelector("[data-cl-scene]");
    if (!stage) return;
    const seen = (e) => { const r = e.getBoundingClientRect(); return r.right > 0 && r.left < innerWidth; };
    const actors = [...stage.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a.querySelector(".sq")).opacity > 0.5 && seen(a))
      .map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, p: a.dataset.pose, x: r.left + r.width / 2, y: r.bottom, fill: a.dataset.fill, held: a.dataset.held, up: a.dataset.up }; });
    const bits = [...stage.querySelectorAll("[data-cl]")].map((e) => { const r = e.getBoundingClientRect(); return { k: e.dataset.cl, pile: e.dataset.pile, into: e.dataset.into, x: r.left + r.width / 2, y: r.bottom }; });
    const sets = [...document.querySelectorAll('[data-sf-decor="convite"]')];
    __rec.push({ h: innerHeight, scene: stage.dataset.clScene, wx: stage.dataset.clWx, actors, bits, set: sets.map((d) => d.innerHTML).join(""), text: sets.map((d) => d.textContent).join("").trim(), fixed: sets.some((d) => "sfFixed" in d.dataset) });
  }, 80);
});
const rec = (p) => p.evaluate(() => __rec);
const seenAll = async (p, fn, ms = 90000) => { await until(p, fn, undefined, ms); return rec(p); };
const act = (s, n) => s.actors.find((a) => a.n === n);
const has = (r, n, pose) => r.some((s) => act(s, n) && act(s, n).p === pose);
// a sweet of the throwing right over somebody's face (the heads' heights above the feet)
const overFace = (b, a) => { const up = a.y - b.y + 5, [lo, hi] = /^kid|scarecrow2/.test(a.n) ? [20, 36] : [30, 46]; return a.n !== "float" && Math.abs(b.x - a.x) < 11 && up > lo && up < hi; };
const onFace = (r) => r.flatMap((s) => s.bits.filter((b) => b.k === "sweet").flatMap((b) => s.actors.filter((a) => overFace(b, a)).map((a) => `${a.n} ${a.p} ${Math.round(a.x)},${Math.round(a.y)}: ${Math.round(b.x)},${Math.round(b.y)}`)));
const LOCOS = ["clown1", "clown2", "clown3", "scarecrow1", "scarecrow2"];
const count = (s, k) => s.bits.filter((b) => b.k === k).length;

describe("Convite de Locos", () => {
  h.test("morning: setting out, then the sweets beat by beat, then two pulled into the dance", async (p) => {
    await install(p);
    await p.evaluate(() => { const T = window.sfTest; if (T && T.SHOW) T.SHOW.MINUTE = 900000; }); // one window long enough for a third scene
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "pulled-in" && s.actors.some((a) => a.n === "grandma" && (a.p === "d1" || a.p === "d2"))), 150000);
    const out = r.filter((s) => s.scene === "setting-out"), sw = r.filter((s) => s.scene === "sweets"), pi = r.filter((s) => s.scene === "pulled-in");
    // line 5: the church front, the cart, the whistle, five locos starting off
    assert.ok(out.some((s) => s.set.includes("M2 ") && act(s, "float") && act(s, "drummer") && LOCOS.every((n) => act(s, n))));
    assert.ok(has(out, "captain", "whistle"));
    // the captain stands ahead of the two who pull
    const ready = out.find((s) => act(s, "captain")?.p === "whistle");
    assert.ok(ready.actors.filter((a) => a.n === "puller").every((a) => act(ready, "captain").x - a.x > 28));
    assert.ok(has(out, "drummer", "beat") && has(sw, "drummer", "beatW"), "the drum is beaten, standing and on the way");
    assert.deepEqual(onFace(sw), [], "no sweet over a face");
    // line 1: the spray from the first clown's flung arm; bags, apron, umbrella
    assert.ok(sw.some((s) => act(s, "clown1") && act(s, "clown1").p === "fling" && count(s, "sweet") >= 5), "a spray in the air");
    assert.ok(sw.some((s) => LOCOS.filter((n) => act(s, n)).length >= 4 && act(s, "kid1")?.p === "bagUp" && act(s, "kid2")?.p === "bagUp" && act(s, "grandma")?.p === "apron" && act(s, "man")?.p === "umbUp"));
    // line 2: both children down on the cobbles, the umbrella filling
    assert.ok(sw.some((s) => act(s, "kid1")?.p === "crouch" && act(s, "kid2")?.p === "crouch"));
    assert.ok(sw.some((s) => act(s, "man")?.fill === "1" && count(s, "sweet") > 0));
    // line 3: the toddler with a handful, then astonished
    assert.ok(sw.some((s) => act(s, "father")?.held === "got") && sw.some((s) => act(s, "father")?.held === "ast"));
    // line 4: the hat tipped, one more sweet into the umbrella
    assert.ok(has(sw, "clown2", "peer") && has(sw, "clown2", "tip") && has(sw, "clown2", "pinch"));
    const two = sw.find((s) => act(s, "clown2")?.p === "pinch");
    assert.ok(Math.abs(act(two, "clown2").x - act(two, "man").x) < 100);
    assert.ok(sw.some((s) => act(s, "man")?.fill === "2"));
    // lines 6 and 7: each dances with a loco, up in the street beside him
    for (const [who, loco] of [["teen", "clown1"], ["grandma", "scarecrow1"]]) assert.ok(pi.some((s) => /^d[12]$/.test(act(s, who)?.p) && act(s, loco) && Math.abs(act(s, who).x - act(s, loco).x) < 80 && Math.abs(act(s, who).y - act(s, loco).y) < 4), who);
    assert.ok(has(pi, "teen", "no1") && has(pi, "kid2", "push") && has(pi, "kid1", "push"));
    // the float leaves as one, solid: once it rolls, all four keep their distance
    const roll = sw.filter((s) => act(s, "float") && act(s, "drummer") && act(s, "drummer").p !== "stand");
    assert.ok(roll.length > 20 && roll.every((s) => Math.abs(act(s, "float").x - act(s, "drummer").x - 70) < 3));
    // line 14: nothing written, only the show's own people
    const known = new Set([...LOCOS, "float", "drummer", "puller", "captain", "kid1", "kid2", "grandma", "man", "teen", "father"]);
    assert.ok(r.every((s) => s.text === "" && s.actors.every((a) => known.has(a.n))));
    assert.ok(r.every((s) => s.bits.every((b) => b.y <= s.h)));
  }, view());

  h.test("afternoon, third sequence: two on the step with masks pushed up, a child staring", async (p) => {
    await install(p);
    await p.evaluate(() => { const T = window.sfTest; if (T && T.SHOW) T.SHOW.MINUTE = 900000; }); // one window long enough for a third scene
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "rest" && s.actors.some((a) => a.p === "pull")), 170000);
    const rest = r.filter((s) => s.scene === "rest");
    // line 8
    assert.ok(rest.some((s) => act(s, "clown1")?.up === "1" && act(s, "scarecrow1")?.up === "1" && act(s, "kid1")));
    assert.ok(has(rest, "kid1", "lookUp") && has(rest, "kid1", "lookDn"));
    assert.ok(rest.some((s) => count(s, "jug") && count(s, "water")), "water from the jug");
    assert.ok(has(rest, "scarecrow1", "pull"));
    assert.ok(rest.some((s) => count(s, "hat") === 2), "both hats lie beside them");
  }, view({ phase: "afternoon", rising: false }, { timeout: 240000 }));

  h.test("dawn: the collar, the straw, the sweet into the apron pocket", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "grandma" && a.p === "pocket")), 60000);
    // line 9
    assert.ok(has(r, "daughter", "button") && has(r, "scarecrow2", "cuff") && has(r, "grandma", "bend"));
    assert.ok(r.some((s) => count(s, "straw")) && ["bend3", "palm", "pick", "pocket"].every((p) => has(r, "grandma", p)));
  }, view({ phase: "dawn" }));

  h.test("dusk: the sweets sorted by colour, the umbrella shaken out", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "umbPour")) && __rec[__rec.length - 1].bits.filter((b) => b.pile != null).length >= 15, 60000);
    // line 10
    const last = r[r.length - 1], piles = new Set(last.bits.filter((b) => b.pile != null).map((b) => b.pile));
    assert.equal(piles.size, 5);
    assert.ok(has(r, "man", "umbPour") && has(r, "kid1", "tipBag") && has(r, "grandma", "empty"));
    assert.equal(act(last, "father").held, "held");
    assert.ok(r.filter((s) => act(s, "man")).every((s) => /^umb/.test(act(s, "man").p)), "the umbrella stays in his hand");
  }, view({ phase: "dusk", rising: false, condition: "partlycloudy" }));

  h.test("night: the suit on the chair, the dog comes to the flat bag and lies down", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.filter((s) => s.actors.some((a) => a.n === "dog")).length > 90, 60000);
    // line 11
    assert.ok(r.some((s) => count(s, "chair") && act(s, "dog")));
    assert.ok(r.every((s) => s.scene === "costume-on-chair" && !s.actors.some((a) => a.n !== "dog")));
  }, view({ phase: "night", rising: false, condition: "clear-night" }));

  h.test("rain: the umbrella turned over under the flying sweets, then back; hoods", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "man" && a.p === "umbDown")), 120000);
    // line 12
    assert.deepEqual(onFace(r.filter((s) => s.scene === "sweets")), [], "no sweet over a face");
    assert.ok(r.some((s) => s.wx === "rain" && act(s, "man")?.p === "umbUp" && count(s, "sweet") > 3));
    // what the umbrella caught goes into a child's bag before it is turned back
    const pour = r.find((s) => s.bits.some((b) => b.into === "bag")), down = r.find((s) => act(s, "man")?.p === "umbDown");
    assert.ok(pour && Math.abs(act(pour, "kid2").x - act(pour, "man").x) < 90 && act(pour, "kid2").p === "bagUp");
    assert.equal(act(down, "man").fill, "0");
  }, view({ condition: "rainy" }));

  h.test("storm: under the arcade, a child darting", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "sweets" && s.actors.some((a) => a.n === "kid1" && a.fill === "1")), 120000);
    // line 13
    const sw = r.filter((s) => s.scene === "sweets");
    assert.ok(sw.some((s) => count(s, "arcade") === 1 && LOCOS.filter((n) => act(s, n)).length >= 3));
    assert.ok(sw.some((s) => act(s, "kid1") && act(s, "man") && act(s, "man").y - act(s, "kid1").y > 15), "up under the arches");
  }, view({ condition: "lightning-rainy" }));

  h.test("no wide card: the cart and three locos along the bottom, four catchers", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "sweets" && s.actors.some((a) => a.n === "man" && a.p === "umbUp") && s.bits.filter((b) => b.k === "sweet").length > 4), 120000);
    // line 15
    const out = r.filter((s) => s.scene === "setting-out"), last = r[r.length - 1];
    assert.ok(out.some((s) => s.fixed && act(s, "float") && ["clown1", "scarecrow1", "clown2"].every((n) => act(s, n))));
    assert.deepEqual(["kid1", "kid2", "grandma", "man"].filter((n) => act(last, n)).length, 4);
    assert.ok(r.every((s) => s.actors.every((a) => a.y > s.h - 110) && s.bits.every((b) => b.y > s.h - 160)), "inside the bottom band");
  }, view({}, { query: { cols: "4", stack: "0" } }));
});
