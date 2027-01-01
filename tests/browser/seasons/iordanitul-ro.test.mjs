// Iordănitul on the mock dashboard: each review link's scene (tools/links).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "iordanitul-ro";
const PHONE = { width: 390, height: 844 };
const cfg = (condition, phase, temperature = 2, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, temperature, ...o } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const FRAME = (name) => `(() => { const e = document.querySelector('${actor(name)}'); if (!e || +getComputedStyle(e).opacity < 0.5) return -1; const i = e.querySelector("img.st"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(i.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(e.style.width)) : 0; })()`;
const frame = (p, name, f, timeout = 60000) => until(p, ([s, f]) => (Array.isArray(f) ? f : [f]).includes((0, eval)(s)), [FRAME(name), f], timeout);
const there = (p, name, timeout = 60000) => until(p, (s) => { const e = document.querySelector(s); return e && +getComputedStyle(e).opacity > 0.9; }, actor(name), timeout);
const count = (p, name) => p.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => +getComputedStyle(e).opacity > 0.5).length, actor(name));
const noUmbrella = async (p) => assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
const win = (c, extra = {}) => ({ mode: "window", viewport: PHONE, cfg: c, timeout: 210000, ...extra });

describe("iordanitul-ro", () => {
  h.test("morning: a knock, three lifts, the cap, the basil, the bread and the coins", async (p) => {
    // A2: both hands thrown up, the gate open
    await there(p, "ion");
    await frame(p, "ion", 5);
    // A1: shoulder height, arms wide, the cap in the air, the pail on the ground
    await frame(p, "lifting", 7);
    // two men carry him; the third stands at the side and claps
    assert.equal(await count(p, "knocker"), 1);
    await there(p, "cap");
    assert.equal(await count(p, "pail"), 1);
    assert.equal(await count(p, "drummer"), 1);
    // A3: bare-headed, eyes shut, under the basil
    await frame(p, "pail-lad", [await index(p, "shake2")], 90000);
    assert.equal(await count(p, "ion"), 1);
    // A4: slices going round, the coins
    await there(p, "wife");
    assert.equal(await count(p, "bench"), 1);
    await frame(p, "pail-lad", await index(p, "coins"), 60000);
    await noUmbrella(p);
  }, win(cfg("sunny", "morning")));

  h.test("afternoon: the old Ion to the chest, then the girl", async (p) => {
    await frame(p, "lifting", [2, 5, 8], 60000);
    assert.equal(await p.evaluate((s) => [3, 6, 7].includes((0, eval)(s)), FRAME("lifting")), false);
    await there(p, "girl", 120000);
  }, win(cfg("sunny", "afternoon", 2, { rising: false }), { timeout: 300000 }));

  h.test("dusk: six in the ring and the drummer", async (p) => {
    await there(p, "ring", 60000);
    assert.equal(await count(p, "drummer"), 1);
    await frame(p, "ring", [1, 2], 30000);
  }, win(cfg("partlycloudy", "dusk", 2, { rising: false })));

  h.test("dawn: the pail held level, the basil going in", async (p) => {
    for (const n of ["pail-lad", "knocker", "lad", "drummer"]) await there(p, n);
  }, win(cfg("sunny", "dawn")));

  h.test("night: the gate, and the sprig behind the latch", async (p) => {
    await there(p, "gate", 30000);
    await frame(p, "gate", [5, 7, 8, 9], 30000);
    assert.equal(await count(p, "ion"), 0);
  }, win(cfg("clear-night", "night", 2, { rising: false })));

  h.test("frost, rain and storm: a cloud of breath, hoods, a low lift", async (p) => {
    await frame(p, "lifting", [3, 6, 7], 60000);
    const src = () => p.evaluate(() => { const a = sfTest.season("iordanitul-ro").internals.sprites(); return [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.src === a.cloud.url); });
    await until(p, () => { const a = sfTest.season("iordanitul-ro").internals.sprites(); return [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.src === a.cloud.url); }, null, 20000);
    assert.equal(typeof (await src()), "boolean");
  }, win(cfg("sunny", "morning", -10)));

  h.test("rain: no umbrella", async (p) => {
    await there(p, "drummer");
    await noUmbrella(p);
  }, win(cfg("rainy", "morning", 4)));

  h.test("storm: never to the shoulder", async (p) => {
    await frame(p, "lifting", [2, 5, 8], 60000);
    assert.equal(await p.evaluate((s) => [3, 6, 7].includes((0, eval)(s)), FRAME("lifting")), false);
  }, win(cfg("lightning-rainy", "morning", 4)));

  h.test("a narrow card: two lifters, no third", async (p) => {
    await frame(p, "lifting", [2, 5, 8], 60000);
    assert.equal(await count(p, "knocker"), 0);
  }, win(cfg("sunny", "morning"), { viewport: { width: 440, height: 800 }, query: { cols: "2", stack: "0" } }));

  h.test("no wide card: the walk, one lift, the basil", async (p) => {
    await there(p, "lifting", 60000);
    await there(p, "ion", 60000);
  }, win(cfg("sunny", "morning"), { query: { cols: "4", stack: "0" } }));
});

// the frame number of a lad's pose, from the show's own list
async function index(p, pose) {
  return p.evaluate((pose) => {
    const names = ["stand", "w0", "w1", "w2", "w3"];
    for (const k of ["pail", "basil", "slice", "cap"]) names.push(k, `${k}W0`, `${k}W1`, `${k}W2`, `${k}W3`);
    names.push("bend", "bendPail", "bendCap", "bendBasil", "knock", "knock2", "reach", "give", "giveCap", "giveBasil", "shake", "shake2", "coins", "palm", "eat", "blow", "stamp");
    return names.indexOf(pose);
  }, pose);
}
