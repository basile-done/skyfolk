// Fèt Kaf on the mock dashboard, one assertion per review link: the kabar, the
// gathering, the moringue, the pots, the parade, the hush, each weather's
// change, a phone with no wide card, and a scene stopped halfway. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fet-kaf-fr";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-12-20", temperature: 24, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: cfg(wx), ...o });
// A recorder, ten times a second: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, v: a.dataset.v || "", pose: a.dataset.pose || "", x: Math.round(r.left + r.width / 2), y: Math.round(r.bottom) };
    });
    const d = document.querySelector('[data-sf-decor="kaf-place"]'), count = (k) => (d ? d.querySelectorAll(`[data-kaf="${k}"]`).length : 0);
    __rec.push({
      actors, place: !!d, lit: count("lamp-lit"), unlit: count("lamp"), canvas: count("canvas"), snow: count("snow"),
      notes: [...root.children].filter((e) => !e.dataset.sfActor && e.querySelector("img")).length,
      breath: root.querySelectorAll("[data-kaf-breath]").length, umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const seenBy = (p, fn, ms = 120000) => until(p, `__rec.some(${fn})`, null, ms);
// The scene ends (nobody left) and the next one starts, without an error.
const nextStarts = async (p) => {
  await until(p, "(() => { const a = __rec.findIndex((s) => s.actors.length), g = __rec.findIndex((s, i) => i > a && !s.actors.length); return a >= 0 && g >= 0 && __rec.some((s, i) => i > g && s.actors.length); })()", null, 150000);
  assert.deepEqual(p.errs, []);
};
const rec = (p) => p.evaluate(() => __rec);
const of = (s, n) => s.actors.filter((a) => a.n === n);
const has = (n, pose) => `(s) => s.actors.some((a) => a.n === "${n}" && a.pose === "${pose}")`;
const clean = (r) => assert.ok(r.every((s) => !s.umbrella), "link 16: no umbrella");
const RING = ["singer", "drummer", "shaker", "boy", "youthm", "youthw", "girl", "mother", "grandpa"];

describe("Fèt Kaf", () => {
  h.test("links 1-3, the night: a line, the answer, the grandfather's three steps, a line from the ring", async (p) => {
    await install(p);
    await seenBy(p, has("singer", "sing"));
    await seenBy(p, '(s) => s.actors.filter((a) => a.pose === "clapA" || a.pose === "momClap").length >= 3 && s.notes > 3');
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "grandpa" && a.pose.startsWith("sitClap"))');
    await seenBy(p, has("grandpa", "stepA"));
    await seenBy(p, has("grandpa", "stepB"));
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "youthw" && a.pose.startsWith("sing"))');
    const r = await rec(p), first = r.find((s) => of(s, "singer").some((a) => a.pose === "sing"));
    assert.deepEqual(RING.filter((n) => !of(first, n).length), [], "link 1: the ring stands");
    assert.ok(first.lit >= 6 && !first.unlit, "link 1: warm bulbs");
    const x = (n) => of(first, n)[0].x;
    assert.ok(x("singer") > x("drummer") && x("singer") < x("grandpa"), "link 1: the singer inside");
    clean(r);
    await nextStarts(p);
  }, view({}));

  h.test("link 4, dusk: the bulbs come on, the chair is carried in", async (p) => {
    await install(p);
    await seenBy(p, has("grandpa", "carryA"));
    await seenBy(p, has("grandpa", "sit"));
    const r = await rec(p);
    assert.ok(r.findIndex((s) => s.unlit) >= 0 && r.findIndex((s) => s.unlit) < r.findIndex((s) => s.lit), "unlit, then lit");
    assert.ok(r.some((s) => of(s, "chair").length && of(s, "grandpa").some((a) => a.pose.startsWith("carry"))), "the chair with him");
    assert.ok(r.some((s) => of(s, "drummer").some((a) => a.pose.startsWith("beat"))), "two strikes");
    await nextStarts(p);
  }, view({ phase: "dusk" }));

  h.test("links 5, 6, the afternoon: a leg over a dipping partner without a touch, then the pots", async (p) => {
    await install(p);
    await seenBy(p, has("dancerw", "kick2"));
    await seenBy(p, has("mother", "momPlateRound"), 150000);
    const r = await rec(p), kick = r.filter((s) => of(s, "dancerw").some((a) => a.pose === "kick2") && of(s, "dancerm").some((a) => a.pose === "dip"));
    assert.ok(kick.length, "link 5: she kicks, he dips");
    const swung = r.filter((s) => of(s, "dancerw").some((a) => /^(kick|back)/.test(a.pose)) && of(s, "dancerm").length);
    assert.ok(swung.length && swung.every((s) => Math.abs(of(s, "dancerw")[0].x - of(s, "dancerm")[0].x) >= 28), "they never touch");
    assert.ok(r.some((s) => of(s, "cook").some((a) => a.pose === "spoon") && of(s, "table").length), "link 6");
    await nextStarts(p);
  }, view({ phase: "afternoon", condition: "sunny" }));

  h.test("link 7, the morning: the drum on its strap, the grandfather stands, a hand on his heart, and walks on", async (p) => {
    await install(p);
    await seenBy(p, has("grandpa", "walkHeartA"));
    const r = await rec(p);
    assert.ok(r.some((s) => of(s, "drummer").some((a) => a.pose.startsWith("strap"))));
    assert.ok(r.some((s) => of(s, "grandpa").some((a) => a.pose === "heart")), "stands with a hand on his heart");
    assert.ok(r.some((s) => of(s, "grandpa").some((a) => a.pose === "heartOut") && of(s, "girl").some((a) => a.pose === "hand")), "she takes his hand");
    await nextStarts(p);
  }, view({ phase: "morning", rising: true, condition: "sunny" }));

  h.test("link 8, the small hours: a woman alone, a hand on the covered drum, unlit bulbs", async (p) => {
    await install(p);
    await seenBy(p, has("singer", "reach3"), 60000);
    const r = await rec(p), s = r.find((s) => of(s, "singer").some((a) => a.pose === "bowed"));
    assert.ok(s && of(s, "drum").length, "bowed, by the drum");
    assert.deepEqual(s.actors.map((a) => a.n).sort(), ["drum", "singer"]);
    assert.ok(r.every((x) => !x.lit));
    await nextStarts(p);
  }, view({ rising: true }));

  h.test("links 9, 12: rain brings a canvas roof; snow and frost bring snow, shawls and breath", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.canvas && s.actors.length > 8", 40000);
    clean(await rec(p));
  }, view({ condition: "rainy" }));

  h.test("link 10, a storm: the pots under the canvas, no moringue", async (p) => {
    await install(p);
    await seenBy(p, has("cook", "spoon"), 40000);
    const r = await rec(p);
    assert.ok(r.every((s) => !of(s, "dancerw").length) && r.some((s) => s.canvas && of(s, "table").length));
    clean(r);
    await nextStarts(p);
  }, view({ condition: "lightning-rainy", phase: "afternoon" }));

  h.test("link 11, strong wind: the sheets that lean", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "singer" && a.v.includes("W"))', 40000);
  }, view({ condition: "windy" }));

  h.test("link 12, snow at minus 2: snow, shawls, breath with the answer", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.breath && s.snow && s.canvas", 60000);
    assert.ok((await rec(p)).some((s) => of(s, "singer").some((a) => a.v.includes("C") && a.v.includes("S"))));
  }, view({ condition: "snowy", temperature: -2 }));

  h.test("link 13, fog: lit soft discs, the far side pale", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.lit && s.actors.length > 8", 40000);
    assert.ok(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="youthm"] .sq')].some((e) => +e.style.opacity < 0.8)));
  }, view({ condition: "fog" }));

  h.test("link 14, 28 degrees: hand fans and a jug of water going round", async (p) => {
    await install(p);
    for (const n of ["youthw", "girl", "youthm", "grandpa"]) await seenBy(p, `(s) => s.actors.some((a) => a.n === "${n}" && /^(jug|drink|sip)/.test(a.pose) && a.v.includes("F") === ${n === "youthw" || n === "grandpa"})`, 40000);
  }, view({ temperature: 28 }));

  h.test("link 15, no wide card: two players and the girl along the bottom", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.actors.length === 3", 40000);
    const s = (await rec(p)).find((s) => s.actors.length === 3);
    assert.deepEqual(s.actors.map((a) => a.n).sort(), ["drummer", "girl", "shaker"]);
    assert.ok(!s.place);
  }, view({}, { query: { cols: 4, stack: "0" } }));

  h.test("a scene stopped halfway leaves no error and no figure", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.actors.length > 3", 40000);
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(1500);
    assert.deepEqual(p.errs, []);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, view({ phase: "morning", rising: true }));
});
