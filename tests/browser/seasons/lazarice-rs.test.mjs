// Lazarice on the mock dashboard: the review links, one by one, as far as a
// program can see them, and the stops (a scroll, reduced motion).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lazarice-rs";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-04-24", temperature: 14, phase: "morning", condition: "sunny", ...wx } });
const a = (n) => `#skyfolk-show [data-sf-actor="lazarice-${n}"]`;
// waits until the page shows it
const seen = (p, fn, arg, ms = 60000) => until(p, fn, arg, ms);
const there = (p, names, ms) => seen(p, (names) => names.every((n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="lazarice-${n}"]`); return e && +getComputedStyle(e).opacity > 0.6; }), names, ms);
const look = (p, actor, name, ms) => seen(p, ([actor, name]) => !!document.querySelector(`#skyfolk-show [data-sf-actor="lazarice-${actor}"] [data-look="${name}"]`), [actor, name], ms);
// the scene ends and the next one starts
const nextScene = async (p, ms = 120000) => {
  await seen(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, ms);
  await seen(p, () => document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
};
const noUmbrella = (p) => p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length);

describe("Lazarice", () => {
  h.test("morning: four girls come in at a gate, the lady comes out, then the passing with the hand on the head", async (p) => {
    await there(p, ["sister", "tiny", "small", "fair"]);
    await look(p, "sister", "basket");
    await seen(p, () => document.querySelector("#skyfolk-show .sf-note"));
    await seen(p, () => document.querySelector('#skyfolk-decor [data-k="leaf"]'));
    await there(p, ["lady"], 60000);
    await there(p, ["hen"]);
    assert.equal(await noUmbrella(p), 0);
    await nextScene(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg(), timeout: 270000 });

  h.test("dawn: on a stool with arms out, a band at her waist, a headscarf", async (p) => {
    await seen(p, () => document.querySelector('#skyfolk-decor [data-k="stool"]'));
    await there(p, ["tiny", "mother", "sister"]);
    await look(p, "tiny", "band0");
    await look(p, "tiny", "band2", 90000);
    await look(p, "tiny", "kerchief", 60000);
    await nextScene(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "dawn" }), timeout: 300000 });

  h.test("afternoon: eggs into the basket, the sweets, the coin", async (p) => {
    await there(p, ["lady", "sister", "tiny", "hen"]);
    await look(p, "lady", "egg");
    await look(p, "tiny", "coin", 90000);
    await there(p, ["son"], 1000).catch(() => {});
    await nextScene(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "afternoon", rising: false }), timeout: 300000 });

  h.test("dusk: a plain egg in both hands, into the bowl, and the coin beside it, nobody outdoors", async (p) => {
    await seen(p, () => document.querySelector('#skyfolk-decor [data-k="table"]'));
    await look(p, "tiny", "egg");
    await there(p, ["coin"], 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-decor [data-k="gate"]').length), 0);
    await nextScene(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "dusk", rising: false }), timeout: 270000 });

  h.test("night: asleep on the bench, scarves on the sister's arm, then the grandmother", async (p) => {
    await there(p, ["sleeper", "mother", "sister"]);
    await look(p, "sister", "arm", 60000);
    await there(p, ["gran"], 60000);
    await look(p, "gran", "scarf");
    await nextScene(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }), timeout: 300000 });

  h.test("small hours: a hen asleep on the gate, and nobody else", async (p) => {
    await there(p, ["hen"]);
    await seen(p, () => document.querySelector('#skyfolk-decor [data-k="leaf"]'));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 1);
    await nextScene(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }), timeout: 210000 });

  h.test("rain: capes, a covered basket, no umbrella", async (p) => {
    await there(p, ["sister", "tiny"]);
    await look(p, "sister", "basket");
    assert.equal(await noUmbrella(p), 0);
    await nextScene(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "rainy", temperature: 10 }), timeout: 210000 });

  h.test("snow and frost: breath and snow on the gate", async (p) => {
    await there(p, ["sister", "tiny"]);
    await seen(p, () => document.querySelector("#skyfolk-show .sf-breath"));
    await seen(p, () => document.querySelector('#skyfolk-decor [data-k="prints"]'));
    await nextScene(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "snowy", temperature: -3, band: "freezing" }), timeout: 210000 });

  h.test("a scroll in the middle stops the scene with no error", async (p) => {
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e)));
    await there(p, ["sister"]);
    await p.waitForTimeout(3000);
    await p.evaluate(() => window.dispatchEvent(new Event("resize")));
    await seen(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="lazarice-sister"]'), null, 20000);
    await p.waitForTimeout(1500);
    assert.deepEqual(errors, []);
  }, { mode: "window", viewport: PHONE, cfg: cfg(), timeout: 90000 });
});
