// The Feux de la Saint-Jean on the mock dashboard: one assertion for each
// review link, and a scene stopped halfway. Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-jean-fr";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { temperature: 16, condition: "partlycloudy", phase: "night", rising: false, ...wx } });
const view = (part, wx, more) => ({ mode: "window", viewport: PHONE, timeout: 420000, cfg: cfg(part, wx), ...more });
const D22 = { date: "2027-06-22" }, D23 = { date: "2027-06-23" }, D24 = { date: "2027-06-24" };
// A recorder, every 100 ms: the figures and things, what they hold, the fire.
const install = (p) => p.evaluate(() => {
  // the helpers a wait in the page uses too
  window.has = (s, ...names) => names.every((n) => s.figs.some((a) => a.n === n));
  window.who = (s, n) => s.figs.find((a) => a.n === n);
  window.__rec = [];
  setInterval(() => {
    const figs = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, z: +getComputedStyle(a).zIndex || 0, x: r.left + r.width / 2, y: r.bottom, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) };
    });
    const green = document.querySelector('[data-sf-decor="sj-green"]'), wrap = green && green.querySelector(".ember-w");
    const fr = wrap ? [...wrap.querySelectorAll(".ember-f")] : [];
    const state = fr.length ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(fr[fr.length - 1].querySelector("img")).transform).m41 / wrap.offsetWidth) : -1;
    const g = (k) => (green ? green.querySelectorAll(`[data-sj="${k}"]`).length : 0);
    const arms = [...document.querySelectorAll('#skyfolk-show [data-sj="arms"]')].length;
    window.__rec.push({ figs, arms, state, fire: wrap ? wrap.getBoundingClientRect().left + wrap.offsetWidth / 2 : null, door: g("door"), cabbage: g("cabbage"), hung: g("hung"), fog: g("fog"), umbrella: !!document.querySelector('[data-look="umbrella"]') });
  }, 100);
});
// → the record up to the moment fn holds; then the scene must end (the stage
// empties) and the next one start (next: false to leave that out).
const run = async (p, fn, t = 300000, next = true) => {
  await install(p);
  await until(p, fn, null, t);
  const r = await p.evaluate(() => window.__rec);
  if (next) await until(p, (from) => { const l = window.__rec.slice(from), end = l.findIndex((s) => !s.figs.length); return end >= 0 && l.slice(end).some((s) => s.figs.length); }, r.length, t);
  return r;
};
const has = (s, ...names) => names.every((n) => s.figs.some((a) => a.n === n));
const who = (s, n) => s.figs.find((a) => a.n === n);
// frames: 0-4 the pile p1..p5, 10-39 flames, 40 41 embers, 42 43 last, 44 45 ash
const FLAMES = (f) => f >= 10 && f <= 39;
const PEOPLE = ["yw", "ym", "gf", "mo", "bo", "gi", "st"];
// nobody is in the air (well above the card) over flames: only over embers
const noJumpOverFlames = (r) => {
  const ground = Math.max(...r.flatMap((s) => s.figs.filter((a) => PEOPLE.includes(a.n)).map((a) => a.y)));
  for (const s of r) if (s.fire !== null && !has(s, "sj-flames")) for (const a of s.figs.filter((f) => (f.n === "yw" || f.n === "ym") && Math.abs(f.x - s.fire) < 24)) if (a.y < ground - 18) assert.ok(!FLAMES(s.state), `${a.n} over flames`);
  assert.ok(r.every((s) => !s.umbrella));
};

describe("Feux de la Saint-Jean", () => {
  h.test("23 June, night: a ring round a knee-high fire, then a jump over embers in the air", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.state >= 40 && s.figs.some((a) => a.n === "yw" && a.x > s.fire + 40)), 300000);
    assert.ok(r.some((s) => (s.state === 16 || s.state === 17) && PEOPLE.every((n) => has(s, n)) && has(s, "sj-flames")), "the ring");
    const ring = r.filter((s) => s.arms === 2 && PEOPLE.every((n) => has(s, n)));
    // as the hands are first joined, nobody stands in the flames: a gap behind and before
    for (const a of ring[0].figs.filter((f) => PEOPLE.includes(f.n))) assert.ok(Math.abs(a.x - ring[0].fire) >= 28, `${a.n} beside the fire`);
    // a real ring: everybody comes by behind the flames, higher, and in front of them, lower
    for (const n of PEOPLE) {
      const me = ring.map((s) => who(s, n));
      assert.ok(me.some((a) => a.z < 3) && me.some((a) => a.z > 3), `${n} behind and in front`);
      assert.ok(Math.max(...me.map((a) => a.y)) - Math.min(...me.map((a) => a.y)) > 24, `${n} higher behind`);
    }
    const air = r.find((s) => s.state >= 40 && s.state <= 41 && has(s, "yw", "ym") && Math.abs(who(s, "yw").x - s.fire) < 30 && who(s, "yw").y < Math.max(...s.figs.map((a) => a.y)) - 18);
    assert.ok(air, "in the air over the embers");
    assert.ok(Math.abs(who(air, "yw").x - who(air, "ym").x) <= 34, "hand in hand");
    noJumpOverFlames(r);
  }, view("day:0", { ...D23, condition: "clear-night" }));
  h.test("23 June, dusk: a stick at the pile's foot, the fire, golden faces", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => (s.state === 12 || s.state === 13) && s.figs.some((a) => a.looks.includes("warm"))));
    assert.ok(r.some((s) => s.state === 4 && s.figs.some((a) => a.n === "yw" && a.looks.includes("stick") && Math.abs(a.x - s.fire) < 56)), "the stick at the foot");
    assert.ok(r.some((s) => s.figs.some((a) => a.n === "gf" && a.looks.includes("stick")) && s.figs.some((a) => a.n === "yw")), "from the grandfather");
    // the catching fire, step by step (frames 46 and up), before the full one
    assert.ok(new Set(r.map((s) => s.state).filter((f) => f >= 46).map((f) => (f - 46) >> 1)).size >= 5, "the flames climb");
  }, view("day:0", { ...D23, phase: "dusk" }));
  h.test("22 June, morning: a bundle, one twig, a pile a third high", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => has(s, "bo", "branch", "ym")));
    assert.ok(r.some((s) => s.state === 0 && s.figs.some((a) => a.n === "yw" && a.looks.includes("bundle"))));
    assert.ok(r.some((s) => s.figs.some((a) => a.n === "gf" && a.looks.includes("twig"))));
  }, view("lead", { ...D22, condition: "sunny", phase: "morning", rising: true }));
  h.test("23 June, afternoon: a man on a ladder sets the last bundle on the pile", async (p) => {
    const r = await run(p, () => window.__rec.some((s, i, l) => has(s, "bundle") && !has(s, "ladder") && l.slice(0, i).some((q) => has(q, "ladder"))));
    assert.ok(r.some((s) => has(s, "ladder", "st", "ym") && who(s, "ym").y < who(s, "st").y - 18 && who(s, "ym").looks.includes("bundle")), "up the ladder with it");
    assert.ok(r.some((s) => has(s, "bundle") && s.state === 3 && !who(s, "ym")?.looks.includes("bundle")), "laid on top");
  }, view("day:0", { ...D23, condition: "sunny", phase: "afternoon" }));
  h.test("24 June, dawn: herbs picked and tied with a thread", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.looks.includes("thread"))));
    assert.ok(r.some((s) => has(s, "plant", "yw")));
    assert.ok(r.every((s) => s.state < 0 || s.state >= 44), "no fire at dawn");
  }, view("day:1", { ...D24, condition: "sunny", phase: "dawn", rising: true }));
  h.test("24 June, morning: the girl's pail, ash between six cabbages", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.filter((a) => a.n === "mo").length && s.state === 45 && s.figs.some((a) => a.n === "gi" && a.looks.includes("pail") && a.x > s.fire + 40)));
    assert.ok(r.some((s) => s.cabbage === 6 && s.figs.some((a) => a.n === "mo" && a.looks.includes("shovel"))));
  }, view("day:1", { ...D24, condition: "sunny", phase: "morning", rising: true }));
  h.test("24 June, afternoon: ashes, then the bunch hung on the door and a boy at it", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.hung === 1 && has(s, "bo")), 300000);
    assert.ok(r.some((s) => s.door === 1 && s.hung === 0 && s.figs.some((a) => a.n === "yw" && a.looks.includes("herb"))));
  }, view("day:1", { ...D24, condition: "sunny", phase: "afternoon" }));
  h.test("24 June, small hours: the couple beside the last embers", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => (s.state === 42 || s.state === 43) && has(s, "yw", "ym")));
    assert.ok(r.length);
  }, view("day:1", { ...D24, condition: "clear-night", rising: true }));
  h.test("22 June, small hours: a hedgehog makes off with a twig", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => has(s, "hedgehog", "twig") && who(s, "twig").x < s.fire - 80));
    assert.ok(r.every((s) => !s.figs.some((a) => PEOPLE.includes(a.n))));
  }, view("lead", { ...D22, condition: "clear-night", rising: true }));
  h.test("rain at night: capes, no umbrella, the jump", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.state >= 40 && s.state <= 41 && s.figs.some((a) => a.n === "yw" && a.x > s.fire + 40)));
    assert.ok(r.every((s) => !s.umbrella));
  }, view("day:0", { ...D23, condition: "rainy" }));
  h.test("a storm: nobody dances, everybody close to the fire", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.filter((a) => /^(yw|ym|gf|mo|bo|gi|st)$/.test(a.n)).length === 7));
    assert.ok(r.every((s) => !has(s, "sj-flames") && !(s.state >= 40 && s.state <= 41) && !s.umbrella));
    const s = r[r.length - 1];
    assert.ok(Math.abs(who(s, "yw").x - s.fire) < 80);
  }, view("day:0", { ...D23, condition: "lightning-rainy" }));
  h.test("strong wind at dusk: the flames lean", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.state === 22 || s.state === 23));
    assert.ok(r.length);
  }, view("day:0", { ...D23, condition: "windy", phase: "dusk" }));
  h.test("snow and frost: snow on hats, a ring", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.looks.includes("snow")) && has(s, "sj-flames")));
    assert.ok(r.every((s) => !s.umbrella));
  }, view("day:0", { ...D23, condition: "snowy", temperature: -3 }));
  h.test("fog: a soft disc behind the fire", async (p) => {
    await run(p, () => window.__rec.some((s) => s.fog === 1 && has(s, "sj-flames")));
  }, view("day:0", { ...D23, condition: "fog" }));
  h.test("no wide card: the couple dances along the bottom, no fire", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => has(s, "yw", "ym")));
    assert.ok(r.every((s) => s.fire === null));
  }, view("day:0", { ...D23, condition: "clear-night" }, { query: { cols: 4, stack: "0" } }));
  h.test("cards of 230 px: the couple and two others, no full ring", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.arms === 1 && has(s, "yw", "ym", "mo", "gi")));
    assert.ok(r.every((s) => !has(s, "st") && !has(s, "bo")));
    assert.ok(r.some((s) => s.arms === 1 && has(s, "yw", "ym", "mo", "gi")), "hands joined, pair by pair");
  }, view("day:0", { ...D23, condition: "clear-night" }, { viewport: { width: 500, height: 844 }, query: { cols: 2, stack: "0" } }));
  h.test("a scene stopped halfway leaves no error and nothing behind", async (p) => {
    await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "gf" && a.looks.includes("stick"))), 300000, false);
    await p.evaluate(() => window.scrollBy(0, 200));
    await p.waitForTimeout(2000);
    await p.evaluate(() => window.dispatchEvent(new Event("resize")));
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForTimeout(2500);
    assert.deepEqual(p.errs, []);
  }, view("day:0", { ...D23, phase: "dusk" }));
});
