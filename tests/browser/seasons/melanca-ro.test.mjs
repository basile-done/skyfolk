// Malanca on the mock dashboard: each review link's scene (tools/links).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "melanca-ro";
const PHONE = { width: 390, height: 844 };
const cfg = (date, condition, phase, temperature = 2, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:${date === 13 ? 0 : 1}`, preview: { condition, phase, temperature, date: `2027-01-${date}`, ...o } });
const opts = (c, viewport = PHONE, o = {}) => ({ mode: "window", viewport, cfg: c, timeout: 300000, ...o });

// what has been on screen, noted in the page: "name" and "name:pose"
const record = (p) => p.evaluate(() => {
  const seen = (window.__seen = new Set());
  const F = Object.entries(window.sfTest.season("melanca-ro").internals.poses);
  setInterval(() => {
    for (const e of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      if (+getComputedStyle(e).opacity < 0.5) continue;
      const n = e.dataset.sfActor, i = e.querySelector("img.st"), m = /translateX\((-?[\d.]+)px\)/.exec((i && i.style.transform) || "");
      const f = m ? Math.round(-parseFloat(m[1]) / parseFloat(e.style.width)) : 0;
      seen.add(n);
      seen.add(`${n}#${f}`);
      const pose = F.find(([, v]) => v === f);
      if (pose) seen.add(`${n}:${pose[0]}`);
    }
  }, 100);
});
const saw = (p, keys, timeout = 150000) => until(p, (keys) => keys.every((k) => window.__seen.has(k)), keys, timeout);
const count = (p, name) => p.evaluate((n) => document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`).length, name);
const none = async (p) => assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);

describe("melanca-ro", () => {
  h.test("14 January morning: the throw, the gathering, the nuts, the hens", async (p) => {
    await record(p);
    await saw(p, ["boy:throw", "host:hips", "girl", "small"]);
    await saw(p, ["grain", "boy:talk", "small:tip"]);
    await saw(p, ["host:stoop", "host:apron"]);
    await saw(p, ["host:give", "boy:got", "girl:got", "small:got"]);
    await saw(p, ["hen", "hen#3"]);
    await none(p);
  }, opts(cfg(14, "sunny", "morning", 2, { rising: true })));

  h.test("14 January dawn: one boy, a lit window, the pat", async (p) => {
    await record(p);
    await saw(p, ["boy:knock", "house#4", "host:nStand", "boy:throw", "host:nPat"]);
    assert.equal(await count(p, "girl"), 0);
  }, opts(cfg(14, "sunny", "dawn", 2, { rising: true })));

  h.test("14 January afternoon: the sowing, then the old man ties the grain", async (p) => {
    await record(p);
    await saw(p, ["host:pour", "host:tie", "host:sill"], 240000);
    await saw(p, ["house#8"], 60000);
  }, opts(cfg(14, "sunny", "afternoon", 2, { rising: false })));

  h.test("14 January dusk: three hens to the perch", async (p) => {
    await record(p);
    await saw(p, ["perch", "hen#1", "hen#4"]);
    assert.equal(await count(p, "hen"), 3);
    assert.equal(await count(p, "boy"), 0);
  }, opts(cfg(14, "partlycloudy", "dusk", 2, { rising: false })));

  h.test("13 January dusk: wishes and a loaf over an arm", async (p) => {
    await record(p);
    await saw(p, ["boy:cup", "girl:cup", "small:cup", "host:twoGive", "boy:arm", "girl:arm", "small:piece"]);
  }, opts(cfg(13, "partlycloudy", "dusk", 2, { rising: false })));

  h.test("13 January night: wishes, then the pie and the coin", async (p) => {
    await record(p);
    await saw(p, ["room#3", "room#4"], 200000);
  }, opts(cfg(13, "clear-night", "night", 2, { rising: false })));

  h.test("13 January morning: the loaves and the hen", async (p) => {
    await record(p);
    await saw(p, ["host:bw0", "bench#1", "host:shooB", "hen"]);
  }, opts(cfg(13, "sunny", "morning", 2, { rising: true })));

  h.test("13 January afternoon: grain into pocket, bag and cap", async (p) => {
    await record(p);
    await saw(p, ["sack", "boy:dip", "boy:pocket", "girl:bag", "small:outFull"]);
  }, opts(cfg(13, "sunny", "afternoon", 2, { rising: false })));

  h.test("snow and wind: the sowing plays, grain and all", async (p) => {
    await record(p);
    await saw(p, ["ground", "boy:throw", "grain"]);
    await none(p);
  }, opts(cfg(14, "snowy", "morning", -3, { rising: true })));

  h.test("rain: hoods, no umbrella", async (p) => {
    await record(p);
    await saw(p, ["boy:throw", "girl", "hen"]);
    await none(p);
  }, opts(cfg(14, "rainy", "morning", 4, { rising: true })));

  h.test("windy: half the grain falls beside the threshold", async (p) => {
    await record(p);
    await saw(p, ["boy:throw", "grain"]);
  }, opts(cfg(14, "windy", "morning", 2, { rising: true })));

  h.test("no wide card: a throw along the bottom edge, one hen", async (p) => {
    await record(p);
    await saw(p, ["boy:throw", "host:hips", "boy:back", "hen"]);
    assert.equal(await count(p, "hen"), 1);
    assert.equal(await count(p, "house"), 0);
  }, opts(cfg(14, "sunny", "morning", 2, { rising: true }), PHONE, { query: { cols: "4", stack: "0" } }));

  h.test("stopped halfway: the page hidden, nothing left behind", async (p) => {
    await record(p);
    await saw(p, ["boy:throw"]);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="boy"]'), null, 20000);
  }, opts(cfg(14, "sunny", "morning", 2, { rising: true })));
});
