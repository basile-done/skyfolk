// Pițărăi on the mock dashboard: one assertion for each review link (the gate,
// the shout, the bag, the oven, the scarf, the embers, the poles, the bench,
// the door, the weather, a narrow card and the walk along the bottom).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pitarai-ro";
const wx = (o) => ({ date: "2027-12-24", temperature: 2, condition: "sunny", phase: "dawn", rising: true, ...o });
const SMALL = { condition: "clear-night", phase: "night", rising: true }, MORNING = { phase: "morning" };
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 300000, cfg: cfg(o), ...more });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
    const who = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, pose: +(a.dataset.pose ?? -1), x: r.left + r.width / 2, bottom: r.bottom, tilt: a.querySelector('[data-look="pole"]')?.dataset.tilt ?? null };
    });
    const things = [...root.querySelectorAll("[data-thing]")].filter(seen).map((e) => e.dataset.thing);
    const q = (s) => document.querySelectorAll(s).length;
    __rec.push({
      scene: root.dataset.piScene || null, who, things, h: innerHeight,
      shouts: root.querySelectorAll(".pi-shout").length, gates: q('[data-sf-decor="pi-gate"] [data-house]'), hearth: q("[data-hearth]"), leans: q("[data-leans]"),
      umbrella: q('[data-look="umbrella"]'), note: q('[data-sf-actor="note"], .sf-note'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, arg, ms = 120000) => until(p, fn, arg, ms);
const K = { shout: 6, shoutUp: 7, bag: 10, wind1: 18, stir1: 26, sit: 28, finger: 16 };

describe("Pițărăi", () => {
  h.test("dawn: three at a gate shout, the host hangs a ring, the apple goes into the open bag", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "round" && s.shouts >= 3 && s.who.filter((a) => a.pose === 6 || a.pose === 7).length === 3));
    await seen(p, () => __rec.some((s) => s.things.includes("ring") && s.who.some((a) => a.n === "woman" && a.pose === 5)));
    await seen(p, () => __rec.some((s) => s.things.includes("apple") && s.who.some((a) => a.n === "big-boy" && a.pose === 10)));
    const r = await rec(p);
    assert.ok(r.some((s) => s.who.filter((a) => /boy|girl/.test(a.n)).length === 3 && s.gates >= 1));
    assert.ok(r.every((s) => !s.umbrella && !s.note));
  }, view({}));
  h.test("small hours: the oven's rings, the cat and the finger; then the scarf", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "bake" && s.things.includes("board") && s.things.includes("cat")));
    await seen(p, () => __rec.some((s) => s.scene === "bake" && s.who.some((a) => a.pose === 16)));
    await seen(p, () => __rec.some((s) => s.scene === "gather" && s.things.includes("scarfend") && s.who.some((a) => a.n === "girl" && a.pose === 18)), null, 200000);
    const r = await rec(p);
    assert.equal(r.find((s) => s.scene).scene, "bake");
  }, view(SMALL));
  h.test("morning: the embers, then three tall poles with the village behind", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "embers" && s.hearth && s.who.some((a) => a.n === "big-boy" && a.pose === 26)), null, 200000);
    await seen(p, () => __rec.some((s) => s.scene === "poles" && s.who.filter((a) => a.tilt === "0").length === 3), null, 250000);
    await seen(p, () => __rec.some((s) => s.scene === "poles" && s.who.some((a) => a.n === "old-woman")), null, 200000);
    const r = await rec(p), e = r.filter((s) => s.scene === "embers").pop();
    const x = (n) => r.filter((s) => s.scene === "embers").flatMap((s) => s.who).find((a) => a.n === n).x;
    assert.ok(e && x("girl") < x("old-man") - 30 && x("small-boy") < x("old-man") - 30 && x("old-man") < x("big-boy"), "the two stand back behind the old man");
  }, view(MORNING, { timeout: 480000 }));
  h.test("afternoon: three on the bench, things laid out, a ring broken", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "share" && s.things.filter((t) => t === "laid").length >= 3));
    await seen(p, () => __rec.some((s) => s.scene === "share" && s.things.filter((t) => t === "half").length === 2));
    const r = await rec(p);
    assert.ok(r.some((s) => s.who.length === 3 && s.leans === 3));
  }, view({ phase: "afternoon", rising: false }));
  h.test("night: three sticks, the ring, the cat", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.things.filter((t) => t === "leaning").length === 3 && s.things.includes("hung") && s.who.some((a) => a.n === "cat")));
    assert.ok((await rec(p)).every((s) => s.who.every((a) => a.n === "cat")));
  }, view({ condition: "clear-night", phase: "night", rising: false }));
  h.test("snow: round holes beside the footprints", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.things.filter((t) => t === "hole").length >= 3));
  }, view({ condition: "snowy", temperature: -3 }));
  h.test("rain: no umbrella", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.things.includes("ring")));
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({ condition: "rainy", temperature: 4 }));
  h.test("storm: the poles upright, clear of every face", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.filter((a) => a.tilt === "0").length >= 2), null, 300000);
    assert.ok((await rec(p)).every((s) => !s.umbrella && s.who.every((a) => a.tilt !== "1")));
  }, view({ ...MORNING, condition: "lightning-rainy", temperature: 4 }, { timeout: 480000 }));
  h.test("cards of 180 px: one gate, two children and the host", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "round" && s.who.some((a) => a.n === "woman")));
    assert.ok((await rec(p)).every((s) => s.who.every((a) => a.n !== "girl")));
  }, view({}, { viewport: { width: 400, height: 844 }, query: { cols: "2", stack: "0" } }));
  h.test("no wide card: the walk along the bottom, and the woman with her basket", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk" && s.who.some((a) => a.n === "woman") && s.things.includes("ring")));
    const r = await rec(p);
    assert.ok(r.every((s) => s.who.every((a) => a.bottom > s.h - 12)) && r.some((s) => s.shouts >= 3) && r.every((s) => !s.gates));
  }, view({}, { query: { cols: "4", stack: "0" } }));
});
