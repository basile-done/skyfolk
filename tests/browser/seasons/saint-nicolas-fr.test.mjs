// saint-nicolas-fr on the mock dashboard: on the eve the baker's window by
// day, the things set out at dusk, the donkey and the carrot at night; on the
// 6th the gingerbread and the orange where the carrot was and the brioche men,
// the visit, the shoes back on their rack; rain and snow by the door.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-nicolas-fr";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature: 4, ...o } });
const seen = (p, name, timeout = 30000) => until(p, (n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return e && +getComputedStyle(e).opacity > 0.5; }, name, timeout);
const lies = (p, name, timeout = 30000) => until(p, (n) => !!document.querySelector(`[data-sf-decor="door"] [data-sn="${n}"]`), name, timeout);
const items = (p) => p.evaluate(() => [...new Set([...document.querySelectorAll('[data-sf-decor="door"] [data-sn]')].map((e) => e.dataset.sn))].sort());

describe(ID, () => {
  h.test("the eve by day: the baker sets gingerbread out in the window; no door yet", async (p) => {
    await until(p, () => !!document.querySelector('[data-sf-decor="shop"] [data-n="3"][data-brioche="0"]'), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("door").length), 0);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("the eve at dusk: a child sets out the shoes, the milk, the oats and the carrot", async (p) => {
    await seen(p, "kid");
    await lies(p, "shoes");
    await lies(p, "carrot", 40000);
    for (const n of ["milk", "oats", "shoes", "carrot"]) assert.ok((await items(p)).includes(n), n);
  }, { mode: "window", cfg: cfg("lead", "cloudy", "dusk", { rising: false }), timeout: 120000 });

  h.test("the eve's night: the donkey comes, the bishop behind it; the carrot goes, then the oats", async (p) => {
    await lies(p, "carrot");
    await seen(p, "donkey");
    await seen(p, "bishop", 40000);
    await until(p, () => !document.querySelector('[data-sf-decor="door"] [data-sn="carrot"]'), null, 40000);
    await until(p, () => !!document.querySelector('[data-sf-decor="door"] [data-sn="oats"][data-full="0"]'), null, 40000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="kid"]').length), 0, "no child at night");
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", { rising: false }), timeout: 120000 });

  h.test("the morning of the 6th: a gingerbread and an orange, the bowl empty, then the brioche men", async (p) => {
    await lies(p, "ginger");
    const at = await items(p);
    assert.ok(at.includes("orange") && !at.includes("carrot"), `${at}`);
    assert.equal(await p.evaluate(() => document.querySelector('[data-sf-decor="door"] [data-sn="oats"]').dataset.full), "0");
    await seen(p, "kid");
    await until(p, () => !!document.querySelector('[data-sf-decor="shop"] [data-n="3"][data-brioche="1"]'), null, 60000);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", { rising: true }), timeout: 120000 });

  h.test("the afternoon of the 6th: the bishop and his donkey at the door; no umbrella or dark glasses on him", async (p) => {
    await seen(p, "kid");
    await seen(p, "bishop");
    await seen(p, "donkey");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="bishop"] [data-look="umbrella"], #skyfolk-show [data-sf-actor="bishop"] [data-look="shades"]').length), 0);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon", { rising: false, band: "hot", temperature: 31 }), timeout: 90000 });

  h.test("the evening of the 6th: the rack, the peel and the hoof prints; the child looks", async (p) => {
    await lies(p, "rack");
    const at = await items(p);
    for (const n of ["peel", "print"]) assert.ok(at.includes(n), n);
    assert.ok(!at.includes("carrot"));
    await seen(p, "kid");
  }, { mode: "window", cfg: cfg("day", "cloudy", "dusk", { rising: false }), timeout: 90000 });

  h.test("rain at night: the shoes just inside the open door", async (p) => {
    await until(p, () => !!document.querySelector('[data-sf-decor="door"] [data-sn="shoes"][data-inside="1"]') && !!document.querySelector('[data-sf-decor="door"] [data-sn="house"][data-open="1"]'), null, 30000);
    await seen(p, "donkey");
  }, { mode: "window", cfg: cfg("lead", "rainy", "night", { rising: false }), timeout: 90000 });

  h.test("snow before dawn on the 6th: hoof prints to the door, snow on the donkey", async (p) => {
    await lies(p, "print");
    await seen(p, "donkey");
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="donkey"] [data-look="snow"]'), null, 15000);
  }, { mode: "window", cfg: cfg("day", "snowy", "night", { rising: true, temperature: -4 }), timeout: 90000 });
});
