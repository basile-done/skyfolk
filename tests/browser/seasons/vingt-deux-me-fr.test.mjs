// 22 mé on the mock dashboard: each scene with its cast, the weather's
// changes, no umbrella, and the walkers along the bottom with no wide card.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vingt-deux-me-fr";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-22", temperature: 24, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
// What is on screen: the figures (who, which pose), the things and the lights.
const state = () => {
  const root = document.querySelector("#skyfolk-show");
  const I = window.__I;
  const all = [...(root ? root.querySelectorAll("[data-sf-actor]") : [])].filter((a) => +getComputedStyle(a).opacity > 0.5);
  const people = all.filter((a) => a.dataset.who).map((a) => {
    const img = a.querySelector("img.st"), f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth);
    return { who: a.dataset.who, pose: Object.keys(I.IX[a.dataset.who])[f], x: a.getBoundingClientRect().x, fixed: "sfFixed" in a.dataset };
  });
  const names = all.map((a) => a.dataset.sfActor);
  return { people, names, t: performance.now(), umbrella: !!(root && root.querySelector('[data-look="umbrella"]')), glow: [...(root ? root.querySelectorAll("[data-glow]") : [])].map((g) => g.dataset.glow) };
};
const start = (p) => p.evaluate(`window.__I = window.sfTest.season("${ID}").internals; window.__state = ${state.toString()}; window.__rec = []; setInterval(() => window.__rec.push(window.__state()), 100);`);
// The sheet a figure wears: its name in the art.
const worn = (p, who) => p.evaluate((who) => { const S = window.__I.sprites(), src = document.querySelector(`#skyfolk-show [data-who="${who}"] img.st`).src; return Object.keys(window.__I.ART).find((k) => k.startsWith(who) && S[k].url === src); }, who);
const some = (p, ok, timeout = 45000) => until(p, `window.__rec.some(${ok})`, null, timeout);
const rec = (p) => p.evaluate(() => window.__rec);
// The scene played to its end and the next one started: figures, none, figures.
const again = (p) => until(p, `(() => { let had = false, gone = false; return window.__rec.some((s) => { const on = s.people.length > 0; if (had && !on) gone = true; had = had || on; return gone && on; }); })()`, null, 100000);
const n = (name) => `(s) => s.names.filter((x) => x === "${name}").length`;

describe("22 mé", () => {
  h.test("morning: five drummers, hands up and down together, then flat with a hand on the boy; then the march", async (p) => {
    await start(p);
    await some(p, `(s) => s.people.length === 5 && s.people.every((a) => a.pose === "up" || a.pose === "lup")`);
    await some(p, `(s) => s.people.some((a) => a.pose === "smile") && s.people.length === 5`);
    await some(p, `(s) => s.names.includes("hill") && s.people.filter((a) => a.who[0] === "w").length === 6`);
    await some(p, `(s) => s.people.some((a) => a.who === "w0" && a.pose === "rest")`);
    await some(p, `(s) => s.people.some((a) => a.who === "w0" && /^a/.test(a.pose)) && s.people.some((a) => a.who === "w1" && /^o/.test(a.pose))`);
    await some(p, `(s) => s.people.length === 6 && s.people.every((a) => a.pose === "look")`);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
    await again(p);
  }, { ...view, cfg: cfg() });
  h.test("dawn: the shell, sound marks, the old man lifts his head", async (p) => {
    await start(p);
    await some(p, `(s) => s.names.includes("wave") && s.people.some((a) => a.who === "conch" && a.pose === "k2") && s.people.some((a) => a.who === "old" && a.pose === "look")`);
    await again(p);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("afternoon: the singer, three answering, two dancers bow to the drum", async (p) => {
    await start(p);
    await some(p, `(s) => s.people.some((a) => a.pose === "sing") && s.names.filter((x) => x === "chorus").length === 3`);
    await some(p, `(s) => s.people.filter((a) => a.pose === "bow2").length === 2 && s.people.some((a) => a.who === "old" && a.pose === "bow")`);
    await again(p);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });
  h.test("dusk: six walkers lift their flames together", async (p) => {
    await start(p);
    await some(p, `(s) => s.people.length === 6 && s.people.every((a) => a.pose === "lift") && s.glow.length === 6`);
    await again(p);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false }) });
  h.test("small hours: empty stools and stars, then the old man sits with his drum and looks up", async (p) => {
    await start(p);
    await some(p, `(s) => s.names.filter((x) => x === "stool").length === 5 && s.names.includes("star") && !s.people.length`);
    await some(p, `(s) => s.people.some((a) => a.pose === "look")`);
    assert.ok((await rec(p)).every((s) => s.people.length <= 1));
    await again(p);
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night" }) });
  h.test("rain: hoods on the drummers, no umbrella", async (p) => {
    await start(p);
    await some(p, `(s) => s.people.length >= 5`);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
    assert.equal(await worn(p, "old"), "oldR");
    await again(p);
  }, { ...view, cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false }) });
  h.test("evening storm: closed lanterns", async (p) => {
    await start(p);
    await some(p, `(s) => s.people.length === 6 && s.people.every((a) => a.pose === "liftL")`);
    await again(p);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy", phase: "dusk", rising: false }) });
  h.test("wind: sheltered flames, the walkers leaning with it, upright when they face the front", async (p) => {
    await start(p);
    const leaning = (to) => `(() => { const all = [...document.querySelectorAll('#skyfolk-show [data-who] .sq')]; return all.length === 6 && all.every((e) => e.style.transform === "${to}"); })()`;
    await until(p, leaning("rotate(7deg)"), null, 45000);
    await some(p, `(s) => s.people.length === 6 && s.people.every((a) => a.pose === "liftS")`);
    await until(p, leaning(""), null, 5000);
    await again(p);
  }, { ...view, cfg: cfg({ condition: "windy", phase: "dusk", rising: false }) });
  h.test("snow and frost: snow on the drummers, coats", async (p) => {
    await start(p);
    await some(p, `(s) => s.people.length === 5`);
    assert.equal(await worn(p, "old"), "oldCN");
    await again(p);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  h.test("fog: wide soft discs", async (p) => {
    await start(p);
    await some(p, `(s) => s.glow.includes("wide")`);
    await again(p);
  }, { ...view, cfg: cfg({ condition: "fog", phase: "dusk", rising: false }) });
  h.test("no wide card: walkers with torches along the bottom", async (p) => {
    await start(p);
    await some(p, `(s) => s.people.length >= 3 && s.people.every((a) => a.fixed) && s.glow.length > 0`);
    await again(p);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false }), query: { cols: "4", stack: "0" } });
});
