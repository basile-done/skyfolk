// May Day on the mock dashboard, one test per review link: the dance and its
// plait, the tower and its choir, morris, the crown, the Jack, the knot, the
// undoing, the wait, the weathers, the bottom of a narrow screen and the night.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { only } from "../lib/helpers.mjs";

const h = harness();
const ID = "may-day-gb";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-01", temperature: 13, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = (wx, extra = {}) => ({ mode: "window", viewport: PHONE, timeout: 180000, cfg: cfg(wx), ...extra });
const DAWN = { phase: "dawn", rising: true }, MORNING = { phase: "morning", rising: true }, SMALL = { phase: "night", rising: true, condition: "clear-night" };

// A recorder, every 100 ms: who is on screen and in which pose, the pole, the tower, the pictures of the show.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  window.sfTest.SHOW.MINUTE = 900000; // one long window, so that the later sequences come
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    const seen = (e) => +getComputedStyle(e).opacity > 0.5;
    const people = root ? [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, pose: a.dataset.pose || "", x: Math.round(r.left + r.width / 2), looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), slipped: a.dataset.slipped === "1", top: Math.round(r.top) };
    }) : [];
    const pole = document.querySelector("svg[data-pole]"), tower = document.querySelector("svg[data-tower]"), rib = root && root.querySelector("svg[data-ribbons]");
    const n = (s) => (root ? root.querySelectorAll(s).length : 0);
    __rec.push({
      people, plait: pole ? +pole.dataset.plait : null, held: pole ? pole.dataset.held : null, flowers: pole ? pole.dataset.flowers : null, wreath: !!document.querySelector("[data-wreath]"),
      choir: tower ? tower.dataset.choir : null, fog: tower ? tower.dataset.fog : null,
      ribbons: rib ? +rib.dataset.ribbons : 0, knot: !!rib && rib.hasAttribute("data-knot"), pale: !!rib && rib.innerHTML.includes('opacity=".55"'),
      notes: n(".md-note"), bells: n(".md-bell"), drops: n(".md-drop"), umbrella: n('[data-look="umbrella"]'),
    });
  }, 100);
});
const seenIt = async (p, fn, timeout = 60000, arg) => { await p.waitForFunction(fn, arg, { timeout, polling: 100 }); return p.evaluate(() => __rec); };
const play = async (p, fn, timeout) => { await install(p); const r = await seenIt(p, fn, timeout); assert.ok(r.every((s) => !s.umbrella), "no umbrella"); return r; };
// the scene ends (nobody left) and the next one starts (somebody comes)
const next = async (p) => {
  const from = await p.evaluate(() => __rec.length);
  await p.waitForFunction((n) => { const i = __rec.findIndex((s, k) => k >= n && !s.people.length); return i >= 0 && __rec.slice(i).some((s) => s.people.length); }, from, { timeout: 150000, polling: 200 });
};
const has = (s, name, pose) => s.people.some((a) => a.n === name && (!pose || a.pose === pose));
const KIDS = ["tall", "cowlick", "scarf", "small"];

describe("May Day", () => {
  h.test("afternoon: four children with taut ribbons, one ducking under; then the plait, shoulder to shoulder", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.plait === 6 && s.people.filter((a) => a.pose === "laugh").length === 4), 90000);
    assert.ok(r.some((s) => s.ribbons === 4 && s.people.some((a) => a.pose === "duck") && s.people.some((a) => a.pose === "high")), "over and under");
    const levels = [...new Set(r.map((s) => s.plait).filter((v) => v != null))];
    assert.ok(levels.length >= 5, `the plait grows step by step: ${levels}`);
    const close = r.find((s) => s.plait === 6 && s.people.filter((a) => a.pose === "laugh").length === 4);
    const xs = close.people.filter((a) => KIDS.includes(a.n)).map((a) => a.x).sort((a, b) => a - b);
    assert.ok(xs[3] - xs[0] < 90 && xs.every((x, i) => !i || x - xs[i - 1] >= 20), `${xs}`);
    await next(p);
  }, view({}));
  h.test("dawn: heads on the tower, notes coming down, a still crowd; then bells and arms up", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.bells && s.people.filter((a) => a.pose === "arms").length === 3), 90000);
    const i = r.findIndex((s) => s.notes && s.choir === "1");
    assert.ok(i >= 0);
    assert.ok(r[i].people.filter((a) => a.pose === "lookup").length === 3, "everybody looks up and is still");
    assert.ok(r.findIndex((s) => s.bells) > i);
    await next(p);
  }, view(DAWN));
  h.test("dawn, second sequence: handkerchiefs up, the man in the dinner jacket late", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.people.filter((a) => a.n === "morris" && a.pose === "arms").length === 4), 150000);
    assert.ok(r.some((s) => s.people.some((a) => a.n === "gent" && a.pose !== "arms") && s.people.some((a) => a.n === "morris" && a.pose === "arms")));
    await seenIt(p, () => __rec.some((s) => s.people.some((a) => a.n === "gent" && a.pose === "arms") && s.people.some((a) => a.n === "morris" && a.pose !== "arms")), 30000);
    await next(p);
  }, view(DAWN));
  h.test("morning: the crown slips over one eye and a finger pushes it straight", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.people.some((a) => a.n === "small" && a.pose === "tiptoe")) && __rec.at(-1).people.some((a) => a.n === "queen" && a.looks.includes("crown") && !a.slipped), 60000);
    assert.ok(r.some((s) => s.people.some((a) => a.n === "queen" && a.slipped && a.looks.includes("crown") && a.pose === "eyes")));
    await next(p);
  }, view(MORNING));
  h.test("afternoon, second and third sequences: the cone and the boy bow; three ribbons in a knot", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.knot && s.people.some((a) => a.n === "tall" && a.pose === "point")), 170000);
    assert.ok(r.some((s) => s.people.some((a) => a.n === "jack" && a.pose === "bow") && s.people.some((a) => a.n === "small" && a.pose === "bow")));
    assert.ok(r.some((s) => s.people.some((a) => a.n === "small" && a.pose === "peek")), "he looks in between the leaves");
    assert.ok(r.some((s) => s.knot && s.people.filter((a) => a.pose === "lean").length >= 3));
    await seenIt(p, () => { const i = __rec.findIndex((s) => s.knot); return __rec.slice(i).some((s) => !s.knot && s.ribbons === 4 && s.plait === 0); }, 30000);
    await next(p);
  }, view({}));
  h.test("dusk: undone once, the crown laid in the grass, then green with the hedgehog", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.wreath && s.held === "0" && s.plait === 0), 90000);
    assert.ok(r.some((s) => s.plait === 6 && s.people.some((a) => a.n === "queen" && a.looks.includes("crown"))));
    await seenIt(p, () => __rec.some((s) => s.people.some((a) => a.n === "hedgehog" && a.pose === "sniff")), 90000);
    await next(p);
  }, view({ phase: "dusk" }));
  h.test("small hours: blossom behind two ears, shoes in hand", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.people.filter((a) => (a.n === "ladyeve" || a.n === "gent") && a.looks.includes("blossom")).length === 2), 60000);
    assert.ok(r.some((s) => has(s, "oldwoman", "sit")) && r.some((s) => has(s, "twig")) && r.some((s) => has(s, "half")));
    await next(p);
  }, view(SMALL));
  h.test("rain: hooded, ribbons dripping, no umbrella", async (p) => {
    await play(p, () => __rec.some((s) => s.drops && s.ribbons === 4 && s.plait > 1), 60000);
    await next(p);
  }, view({ condition: "rainy", temperature: 10 }));
  h.test("storm: held with both hands, walking, the plait still grows", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.plait >= 3), 60000);
    assert.ok(r.every((s) => s.people.every((a) => a.pose !== "skip")));
    assert.ok(r.some((s) => s.people.filter((a) => a.pose === "grip" || a.pose === "grip2").length === 4));
    await next(p);
  }, view({ condition: "lightning-rainy", temperature: 10 }));
  h.test("dawn, fog: the tower's top gone, notes out of the grey", async (p) => {
    await play(p, () => __rec.some((s) => s.notes && s.fog === "1"), 60000);
    await next(p);
  }, view({ ...DAWN, condition: "fog", temperature: 9 }));
  h.test("390 px with no wide card: a walking bush and two children with ribbons along the bottom", async (p) => {
    await play(p, () => __rec.some((s) => s.ribbons === 2 && s.people.some((a) => a.n === "jack") && s.people.some((a) => a.n === "tall") && s.people.some((a) => a.n === "small")), 60000);
    await next(p);
  }, view({}, { query: { cols: "4", stack: "0" } }));
  h.test("night: loose ribbons, flowers, a hedgehog", async (p) => {
    const r = await play(p, () => __rec.some((s) => s.wreath && s.plait === 0 && s.people.some((a) => a.n === "hedgehog" && a.pose === "sniff")), 60000);
    assert.ok(r.every((s) => s.people.every((a) => a.n === "hedgehog")));
    await next(p);
  }, view({ phase: "night", condition: "clear-night" }));
});
