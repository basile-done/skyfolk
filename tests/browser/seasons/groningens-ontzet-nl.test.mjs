// groningens-ontzet-nl on the mock dashboard: each review line that a program can see.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "groningens-ontzet-nl";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, rising: phase === "morning", ...o } });
const opts = (c, extra = {}) => ({ mode: "window", cfg: c, timeout: 170000, ...extra });
const count = (p, sel, n, timeout = 40000) => until(p, ([s, k]) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5).length >= k, [sel, n], timeout);
const n = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
// which sprite sheet of the show a figure wears
const wears = (p, sel, name) => p.evaluate(([s, k, id]) => { const url = sfTest.season(id).internals.sprites()[k].url; return [...document.querySelectorAll(s)].some((e) => [...e.querySelectorAll("img")].some((i) => i.src === url)); }, [sel, name, ID]);
const coat = (p, c, timeout) => until(p, (s) => !!document.querySelector(s), `${actor("horse")}[data-coat="${c}"]`, timeout);
const frameOf = (e) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(e).transform).m41 / e.parentElement.getBoundingClientRect().width);

describe(ID, () => {
  h.test("afternoon: a black horse before two judges behind a rope's onlookers, trotted; then the ride; then a grey horse", async (p) => {
    await coat(p, "black", 20000);
    await count(p, actor("judge"), 2);
    await count(p, actor("onlooker"), 3);
    await until(p, () => parseFloat(document.querySelector("[data-lead-rope]")?.style.width) > 2, null, 10000);
    assert.equal(await n(p, "[data-rope]"), 1);
    // the judge with the clipboard writes while the other bends at its hind legs
    await until(p, (s) => { const j = [...document.querySelectorAll(s)]; const f = (e) => { const i = e.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / e.getBoundingClientRect().width); }; return j.some((e) => f(e) === 7) && j.some((e) => [5, 6].includes(f(e))); }, actor("judge"), 25000);
    // trotting: the horse's own trot frames, its handler at its head
    await until(p, ([h_, g]) => {
      const horse = document.querySelector(h_), who = document.querySelector(g);
      if (!horse || !who) return false;
      const f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(horse.querySelector("img.st")).transform).m41 / horse.getBoundingClientRect().width);
      return f >= 6 && Math.abs(horse.getBoundingClientRect().x - who.getBoundingClientRect().x) < 80;
    }, [actor("horse"), actor("handler")], 25000);
    assert.equal(await n(p, '#skyfolk-show [data-look="umbrella"]'), 0);
    // the second sequence: the merry-go-round
    await until(p, () => document.querySelectorAll("#skyfolk-show [data-mount]").length === 4, null, 60000);
    await count(p, actor("parent"), 1);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show [data-mount]")].some((e) => e.dataset.waving === "1"), null, 15000);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-mount]")].filter((e) => "waving" in e.dataset).length), 3);
    // the third: horses again, the grey one first
    await until(p, (s) => !!document.querySelector(s), actor("horse"), 60000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).dataset.coat, actor("horse")), "grey");
  }, opts(cfg("sunny", "afternoon")));

  h.test("morning: two bells swinging in a tall tower; then the ride; then the boat", async (p) => {
    await until(p, () => !!document.querySelector("[data-tower]") && document.querySelectorAll("[data-bell]").length === 2, null, 20000);
    assert.ok(await p.evaluate(() => document.querySelector("[data-tower]").getBoundingClientRect().height >= 5 * 32));
    await count(p, actor("family"), 1);
    await until(p, () => [...document.querySelectorAll("[data-bell] > div")].every((e) => e.getAnimations().length === 1), null, 10000);
    await until(p, (s) => { const e = document.querySelector(s); return e && [5, 6].includes(Math.round(-new DOMMatrixReadOnly(getComputedStyle(e.querySelector("img.st")).transform).m41 / e.getBoundingClientRect().width)); }, actor("family"), 10000);
    await until(p, () => document.querySelectorAll("#skyfolk-show [data-mount]").length === 4, null, 40000);
    assert.equal(await n(p, "[data-tower]"), 0);
    await until(p, () => !!document.querySelector("[data-boat]") && !!document.querySelector("[data-water]"), null, 50000);
    await count(p, actor("onlooker"), 1);
    // and the next sequence starts: the ride again
    await until(p, () => !document.querySelector("[data-boat]") && document.querySelectorAll("#skyfolk-show [data-mount]").length === 4, null, 60000);
  }, opts(cfg("sunny", "morning")));

  h.test("rain: hooded coats, dark wet horses, no umbrella", async (p) => {
    await count(p, actor("horse"), 1);
    await count(p, actor("handler"), 1);
    assert.ok(await wears(p, actor("horse"), "black_1_1"));
    assert.ok(await wears(p, actor("handler"), "hw_rain_1"));
    assert.ok(await wears(p, actor("judge"), "jm_rain_1"));
    assert.equal(await n(p, '#skyfolk-show [data-look="umbrella"]'), 0);
  }, opts(cfg("rainy", "afternoon")));

  h.test("storm: the horse only walks; then an empty merry-go-round stands still", async (p) => {
    await count(p, actor("horse"), 1);
    const trot = await p.evaluate(async (s) => {
      let seen = 0;
      while (document.querySelector(s)) {
        const e = document.querySelector(s), img = e.querySelector("img.st");
        if (Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / e.getBoundingClientRect().width) >= 6) seen++;
        await new Promise((r) => setTimeout(r, 100));
        if (document.querySelector("[data-mount]")) break;
      }
      return seen;
    }, actor("horse"));
    assert.equal(trot, 0);
    await until(p, () => document.querySelectorAll("#skyfolk-show [data-mount]").length === 4, null, 70000);
    const at = () => p.evaluate(() => [...document.querySelectorAll("[data-mount]")].map((e) => Math.round(e.getBoundingClientRect().x)).join());
    const a = await at();
    await p.waitForTimeout(1500);
    assert.equal(await at(), a);
    assert.ok(await p.evaluate(() => [...document.querySelectorAll("[data-mount]")].every((e) => !("waving" in e.dataset))));
    // and the next sequence starts: horses again
    await until(p, (s) => !!document.querySelector(s) && !document.querySelector("[data-mount]"), actor("horse"), 60000);
  }, opts(cfg("lightning-rainy", "afternoon")));

  h.test("strong wind: manes and tails swept one way", async (p) => {
    await count(p, actor("horse"), 1);
    assert.ok(await wears(p, actor("horse"), "black_0_0"));
  }, opts(cfg("windy", "afternoon")));

  h.test("snow at -3: snow on hats and the horse's back, breath", async (p) => {
    await count(p, actor("horse"), 1);
    await until(p, (s) => !!document.querySelector(s), `${actor("horse")} [data-look="snow"]`, 10000);
    assert.ok(await n(p, `${actor("judge")} [data-look="snow"]`) === 2);
    await until(p, () => !!document.querySelector("#skyfolk-show [data-breath]"), null, 20000);
  }, opts(cfg("snowy", "afternoon", { temperature: -3 })));

  h.test("morning fog: lamps on the merry-go-round", async (p) => {
    await until(p, () => !!document.querySelector("[data-mount]") && document.querySelectorAll("[data-lamp]").length >= 4, null, 60000);
  }, opts(cfg("fog", "morning")));

  h.test("31 degrees: straw hats and a bucket", async (p) => {
    await count(p, actor("judge"), 2);
    await until(p, () => !!document.querySelector("[data-bucket]"), null, 10000);
    assert.ok(await wears(p, actor("judge"), "jm_hot_1"));
    assert.ok(await wears(p, actor("judge"), "jw_hot_1"));
  }, opts(cfg("sunny", "afternoon", { temperature: 31 })));

  h.test("390 px with no wide card: horse, handler and judges at the bottom of the screen", async (p) => {
    await count(p, actor("horse"), 1);
    await count(p, actor("handler"), 1);
    await count(p, actor("judge"), 2);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 10), '#skyfolk-show [data-sf-actor]'));
    assert.equal(await n(p, "[data-rope]"), 0);
  }, opts(cfg("sunny", "afternoon"), { query: { cols: "4", stack: "0" } }));

  h.test("the tab hidden halfway through a scene: nothing is left, no error", async (p) => {
    await count(p, actor("horse"), 1);
    await p.waitForTimeout(2500);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(2000);
    assert.equal(await n(p, '#skyfolk-show [data-sf-actor], [data-rope], [data-tower], [data-mount], [data-boat]'), 0);
    assert.deepEqual(p.errs, []);
  }, opts(cfg("sunny", "afternoon")));
});
