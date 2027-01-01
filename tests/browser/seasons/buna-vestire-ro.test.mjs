// Buna Vestire on the mock dashboard: the first call and the count with its
// coin, the lad who asks, the fish, the door at dawn, the hawk, the sleeping
// bird, the weather, a narrow card and the walk along the bottom of the screen.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "buna-vestire-ro";
const wx = (o) => ({ date: "2027-03-25", temperature: 10, condition: "sunny", phase: "morning", rising: true, ...o });
const PM = { phase: "afternoon", rising: false }, NIGHT = { condition: "clear-night", phase: "night", rising: false };
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 240000, cfg: cfg(o), ...more });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
    const who = (n) => {
      const a = [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].find(seen);
      if (!a) return null;
      const r = a.getBoundingClientRect();
      return { pose: +(a.dataset.pose ?? -1), left: r.left, right: r.right, bottom: r.bottom, d: /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1 };
    };
    const tree = document.querySelector('[data-sf-decor="bv-tree"] [data-tree]'), bird = document.querySelector('[data-sf-decor="bv-tree"] [data-bird]');
    const thing = (n) => { const e = root.querySelector(`[data-thing="${n}"]`); return e && +getComputedStyle(e).opacity > 0.5 ? Math.round(e.getBoundingClientRect().left) : null; };
    __rec.push({
      scene: root.dataset.bvScene || null, girl: who("walker"), lad: who("lad"), gran: who("grandmother"),
      flyer: !!(who("cuckoo") || who("hawk")), tree: tree ? tree.dataset.tree : null, frame: tree ? +tree.dataset.frame : null,
      treeRight: tree ? tree.getBoundingClientRect().right : null, bird: bird ? bird.dataset.bird : null, birdX: bird ? +bird.dataset.x : null,
      lies: !!document.querySelector('[data-sf-decor="bv-tree"] [data-coin]'), door: !!document.querySelector('[data-sf-decor="bv-door"] [data-door]'),
      window: !!document.querySelector('[data-sf-decor="bv-room"] [data-window]'), coin: thing("coin"), bread: thing("bread"),
      fish: root.querySelector('[data-thing="fish"] img')?.src ?? null, h: innerHeight,
      marks: root.querySelectorAll(".bv-call").length, umbrella: !!document.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, arg, ms = 90000) => until(p, fn, arg, ms);
const P = { pocket: 5, chest: 6, f1: 7, f3: 9, f4: 10, up: 11, back: 13, shy: 14, laugh: 15, coin: 18, toss: 20, fork: 27, carry: 29, ask: 31 };

describe("Buna Vestire", () => {
  h.test("clear morning: the hawk turns into the cuckoo, she counts three, then four and tosses a coin", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "first-call" && s.girl?.pose === 7 + 2 && s.marks > 0));
    await seen(p, () => __rec.some((s) => s.girl?.pose === 11));
    await seen(p, () => __rec.some((s) => s.scene === "count" && s.girl?.pose === 20 && s.coin !== null), null, 120000);
    await seen(p, () => __rec.some((s) => s.scene === "count" && s.lies));
    const r = await rec(p), first = r.filter((s) => s.scene === "first-call");
    assert.equal(first.find((s) => s.bird).bird, "hawk", "the hawk first");
    assert.ok(first.some((s) => s.bird === "cuckoo" && !s.girl) && first.some((s) => s.girl?.pose === P.chest));
    assert.ok(first.every((s) => !s.girl || (s.girl.d === -1 && (s.girl.pose < P.pocket || s.girl.left > s.treeRight - 24))), "she faces the tree from the right");
    assert.ok(first.some((s) => s.girl && s.girl.left < s.treeRight - 40), "she leaves on foot, past the tree");
    assert.ok(r.some((s) => s.scene === "count" && s.girl?.pose === P.f4));
    assert.ok(r.every((s) => !s.umbrella));
  }, view({}));
  h.test("afternoon: count, ask, fish in turn; the coin lies there and nobody tosses", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "ask" && s.girl?.pose === 15), null, 120000);
    await seen(p, () => __rec.some((s) => s.scene === "fish" && s.fish && s.gran?.pose === 29), null, 120000);
    await seen(p, () => __rec.some((s) => s.scene === "fish" && s.girl?.pose === 27 && s.window));
    await seen(p, () => new Set(__rec.filter((s) => s.scene === "fish" && s.fish).map((s) => s.fish)).size === 3);
    const r = await rec(p);
    assert.deepEqual([...new Set(r.map((s) => s.scene).filter(Boolean))], ["count", "ask", "fish"]);
    assert.ok(r.every((s) => s.coin === null) && r.some((s) => s.scene === "count" && s.lies));
    const ask = r.filter((s) => s.scene === "ask" && s.lad);
    assert.ok(ask.some((s) => s.lad.pose === P.ask && s.marks === 0) && ask.some((s) => s.girl?.pose === P.shy && s.lad.d === 1), "they look away");
    assert.ok(ask.every((s) => !s.girl || s.girl.d === -1), "she never turns her back to the bird");
    assert.ok(r.every((s) => [s.tree, s.window, s.door].filter(Boolean).length <= 1), "the room comes only when the tree is gone");
      }, view(PM));
  h.test("dawn: at the door, the coin between two fingers, the bread", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "ready" && s.girl?.pose === 18 && s.coin !== null && s.door));
    await seen(p, () => __rec.some((s) => s.gran && s.bread !== null));
    await seen(p, () => __rec.some((s) => s.girl && s.gran === null && s.girl.d === 1 && s.girl.left > innerWidth * 0.75), null, 120000);
    const n = (await rec(p)).length;
    await seen(p, (n) => __rec.slice(n).some((s) => s.scene === "ready" && s.girl?.pose === 18), n, 150000);
    assert.ok((await rec(p)).every((s) => !s.tree));
  }, view({ phase: "dawn" }, { timeout: 480000 }));
  h.test("small hours: a hawk alone", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.bird === "ruffle"));
    await seen(p, () => __rec.filter((s, i) => s.bird === "ruffle" && __rec[i - 1]?.bird !== "ruffle").length > 1, null, 150000);
    assert.ok((await rec(p)).every((s) => !s.girl && (!s.bird || ["hawk", "ruffle", "cuckoo"].includes(s.bird))));
  }, view({ ...NIGHT, rising: true }));
  h.test("night: the fish, then the sleeping bird and the coin", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "perch" && s.bird === "asleep" && s.lies && s.marks > 0), null, 150000);
    const r = await rec(p);
    assert.equal(r.find((s) => s.scene).scene, "fish");
    assert.ok(r.every((s) => s.scene !== "perch" || !s.girl));
  }, view(NIGHT));
  h.test("rain: the bird close to the trunk, no umbrella", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "count" && s.girl?.pose === 10), null, 150000);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella) && r.some((s) => s.birdX === 17), `${r.at(-1).birdX}`);
  }, view({ condition: "rainy" }));
  h.test("storm: the dipped branch", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.girl && s.marks > 0 && s.frame === 2));
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({ condition: "lightning-rainy" }));
  h.test("snow and frost: snow on the branch, the bird calls all the same", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.girl?.pose === 9 && s.frame === 3));
  }, view({ condition: "snowy", temperature: -3 }));
  h.test("cards of 180 px: the smaller tree", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.girl && s.tree));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.tree || s.tree === "small"));
  }, view({}, { viewport: { width: 400, height: 844 }, query: { cols: "2", stack: "0" } }));
  h.test("no wide card: along the bottom edge, three fingers up", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk" && s.girl?.pose === 9));
    const r = await rec(p), girl = r.filter((s) => s.girl);
    assert.ok(girl.every((s) => s.girl.bottom > s.h - 12) && r.some((s) => s.marks > 0) && r.every((s) => !s.tree));
  }, view({}, { query: { cols: "4", stack: "0" } }));
});
