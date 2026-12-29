// Pinksterbruidjes on the mock dashboard: each scene as its picture states
// it (the stage actor carries what it has just painted), each weather's
// change, and the row along the bottom of a screen with no wide card.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pinksterbruidjes-nl";
const cfg = (date, wx = {}, part = "day") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 17, condition: "sunny", phase: "morning", rising: true, ...wx } });
const sun = (wx) => cfg("2027-05-16", wx);
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
const NOON = { phase: "afternoon", rising: false, noon: true };
// A recorder, every 100 ms: what the stage has painted.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const a = document.querySelector('#skyfolk-show [data-sf-actor="whit"]');
    const s = a && a.sfState;
    if (!s) return;
    __rec.push(JSON.parse(JSON.stringify({ ...s, P: s.P, umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'), bottom: a.getBoundingClientRect().bottom })));
  }, 100);
});
const seen = (p, fn, ms = 60000) => until(p, `__rec.some(${fn})`, null, ms);
const rec = (p) => p.evaluate(() => __rec);
// Every link of a closed ring joins two neighbours at one point: n figures, n links, each figure in two.
const closed = (s, n) => s.links.length === n && new Set(s.links.map((l) => l.a)).size === n && new Set(s.links.map((l) => l.b)).size === n;

describe("Pinksterbruidjes", () => {
  h.test("noon: the row first (the Rosa under her arch, a row hand in hand), then the square under the crown, the grown-ups joining the ring", async (p) => {
    await install(p);
    await seen(p, `(s) => s.scene === "row" && s.links.length >= 3 && s.archAt.carried`);
    await seen(p, `(s) => s.scene === "square" && s.beat === 2 && s.dancing`);
    await seen(p, `(s) => s.scene === "square" && s.handsUp && s.adults === 2`, 90000);
    const r = await rec(p), dance = r.filter((s) => s.scene === "square" && s.beat === 2);
    assert.ok(dance.every((s) => closed(s, 6) && s.crown.eggs === 7 && s.crown.flowers === 9 && s.accordion));
    assert.ok(dance.every((s) => s.figs.some((f) => f.id === "rosa") && !s.links.some((l) => l.a === "rosa" || l.b === "rosa")), "the Rosa inside the ring");
    const up = r.find((s) => s.scene === "square" && s.handsUp);
    assert.ok(closed(up, 8));
    assert.ok(["woman", "old"].every((id) => up.links.some((l) => l.a === id) && up.links.some((l) => l.b === id)), "both grown-ups hold two hands");
    const x = (id) => up.figs.find((f) => f.id === id).x;
    for (const l of up.links) if ([l.a, l.b].some((id) => id === "woman" || id === "old")) assert.ok(Math.abs(x(l.a) - x(l.b)) >= 10, `${l.a} and ${l.b} side by side, not one behind the other`);
    const row = r.filter((s) => s.scene === "row");
    assert.ok(row.every((s) => s.links.length === 3 && s.figs.some((f) => f.id === "old")));
  }, { ...view, cfg: sun(NOON) });
  h.test("morning: the arch carried in both hands, the door rung, the ring round the Rosa, sweets by hand", async (p) => {
    await install(p);
    await seen(p, `(s) => s.beat === 1 && s.archAt.carried && s.archAt.hands === 4`);
    await seen(p, `(s) => s.ring`);
    await seen(p, `(s) => s.beat === 3 && s.dancing && s.door === "open" && s.archAt.leaning`);
    await seen(p, `(s) => s.gave === 2`);
    await seen(p, `(s) => s.beat === 5 && s.archAt.carried`);
    const r = await rec(p);
    assert.ok(r.filter((s) => s.dancing).every((s) => closed(s, 6)), "no gap in the ring");
    assert.ok(r.some((s) => s.beat === 3 && s.archAt.right >= s.wallAt), "the leaning arch reaches the house wall");
    assert.ok(r.some((s) => s.beat === 4 && s.bowl));
    const under = r.filter((s) => s.beat === 1 && s.archAt);
    assert.ok(under.every((s) => s.figs.filter((f) => f.id === 0 || f.id === 1).every((f) => s.archAt.alpha >= f.alpha)), "the arch is there as long as a carrier is");
  }, { ...view, cfg: sun() });
  h.test("dawn: flowers into the arch one by one, eggs onto the hoop", async (p) => {
    await install(p);
    await seen(p, `(s) => s.flowers === 9 && s.eggs === 7`);
    const r = await rec(p);
    assert.ok(r[0].flowers < 6 && r[0].eggs < 3);
  }, { ...view, cfg: sun({ phase: "dawn" }) });
  h.test("dusk: the crown over the empty square, a blackbird sings", async (p) => {
    await install(p);
    await seen(p, `(s) => s.bird === "sings"`);
    const r = await rec(p);
    assert.ok(r.every((s) => s.scene === "crown" && s.crown.eggs === 7 && !s.figs.length));
  }, { ...view, cfg: sun({ phase: "dusk", rising: false }) });
  h.test("Friday afternoon: bare arches, the branches, a cat that sits down", async (p) => {
    await install(p);
    await seen(p, `(s) => s.cat === "sits"`);
    assert.ok((await rec(p)).every((s) => s.arches === "bare" && s.heap && s.hall));
  }, { ...view, cfg: cfg("2027-05-14", { phase: "afternoon", rising: false }, "lead:0") });
  h.test("Friday night: the green grows round the arch", async (p) => {
    await install(p);
    await seen(p, `(s) => s.green > 0.2 && s.green < 0.35`);
    await seen(p, `(s) => s.green === 0.5`);
    assert.ok((await rec(p)).every((s) => s.scene === "bind" && s.figs.length === 2 && s.green <= 0.5 && s.pane === "N"), "half way round, the window dark");
  }, { ...view, cfg: cfg("2027-05-14", { condition: "clear-night", phase: "night", rising: false }, "lead:0") });
  h.test("Saturday morning: a ring in everyday clothes in the hall, then a dress held up", async (p) => {
    await install(p);
    await seen(p, `(s) => s.links.length === 4`);
    await seen(p, `(s) => s.clap && s.dressHeld`);
    const r = await rec(p), ring = r.filter((s) => s.links.length === 4);
    assert.ok(r.every((s) => s.hall && s.figs.every((f) => f.sleeve !== "w")));
    for (const s of [ring[0], ring.at(-1)]) {
      const x = s.figs.filter((f) => f.id < 4).map((f) => f.x).sort((a, c) => a - c);
      assert.ok(x.every((v, i) => !i || v - x[i - 1] >= 8), `four girls side by side where the turn starts and ends: ${x}`);
    }
  }, { ...view, cfg: cfg("2027-05-15", {}, "lead:1") });
  h.test("Saturday afternoon: green arch and hoop, white dresses, the woman", async (p) => {
    await install(p);
    await seen(p, `(s) => s.figs.length === 1 && s.dresses === 3`);
    assert.ok((await rec(p)).every((s) => s.scene === "ready" && s.arches === "green"));
  }, { ...view, cfg: cfg("2027-05-15", { phase: "afternoon", rising: false }, "lead:1") });
  h.test("rain: ponchos, a canvas roof, no umbrella", async (p) => {
    await install(p);
    await seen(p, `(s) => s.dancing && s.roof`);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella && s.roof));
    assert.ok(r.some((s) => s.figs.filter((f) => f.sleeve === "P").length >= 7));
  }, { ...view, cfg: sun({ condition: "rainy", temperature: 12 }) });
  h.test("storm: the ring stands close under the roof and sings", async (p) => {
    await install(p);
    await seen(p, `(s) => s.beat === 3 && s.links.length === 6 && s.figs.some((f) => f.sing)`);
    assert.ok((await rec(p)).every((s) => !s.dancing && s.roof && !s.umbrella));
  }, { ...view, cfg: sun({ condition: "lightning-rainy", temperature: 13 }) });
  h.test("4 degrees: warm capes", async (p) => {
    await install(p);
    await seen(p, `(s) => s.figs.filter((f) => f.sleeve === "c").length >= 7`);
  }, { ...view, cfg: sun({ condition: "cloudy", temperature: 4 }) });
  h.test("snow and -3 at noon: capes and snow, breath with the singing", async (p) => {
    await install(p);
    await seen(p, `(s) => s.scene === "square" && s.dancing && s.P.snow && s.P.breath && s.breaths >= 7 && s.figs.filter((f) => f.sleeve === "n").length >= 7`, 90000);
  }, { ...view, cfg: sun({ ...NOON, condition: "snowy", temperature: -3 }) });
  h.test("strong wind: the wind's dresses, the crown swings at noon", async (p) => {
    await install(p);
    await seen(p, `(s) => s.P.wind && s.figs.length >= 7`);
  }, { ...view, cfg: sun({ condition: "windy" }) });
  h.test("33 degrees at noon: a tree's shade on the ring", async (p) => {
    await install(p);
    await seen(p, `(s) => s.scene === "square" && s.dancing && s.shade`, 90000);
  }, { ...view, cfg: sun({ ...NOON, temperature: 33 }) });
  h.test("no wide card: a row hand in hand along the bottom, the Rosa first under her arch", async (p) => {
    await install(p);
    await seen(p, `(s) => s.scene === "row" && s.links.length === 3 && s.archAt.carried`);
    const s = (await rec(p)).at(-1), x = (id) => s.figs.find((f) => f.id === id).x;
    assert.ok(x("rosa") > x(5) && x(5) > x(3), "the Rosa first, the others behind her");
    assert.ok(s.bottom > 780);
  }, { ...view, cfg: sun(), query: { cols: "4", stack: "0" } });
});
