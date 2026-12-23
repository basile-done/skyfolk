// Notting Hill Carnival on the mock dashboard: the two processions, what
// stands on the cards in the quiet hours, rain, and no cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "notting-hill-carnival-gb";
const ON = { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const SUN = "2027-08-29", MON = "2027-08-30";
const cfg = (date, wx) => ({ ...ON, seasonal_preview: date === MON ? `${ID}:day:1` : `${ID}:day`, preview: { date, temperature: 22, condition: "sunny", ...wx } });
const AM = { phase: "morning", rising: true };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__kerb = () => T.decor("nhc-kerb").flatMap((b) => [...b.querySelectorAll("[data-kerb]")].map((e) => e.dataset.kerb));
});
const win = (date, wx, extra = {}) => ({ mode: "window", cfg: cfg(date, wx), timeout: 120000, ...extra });

describe(ID, () => {
  h.test("Sunday morning: a grown-up and a child at the kerb; the rack with its pusher, the iron, the children", async (p) => {
    await install(p);
    await until(p, () => __kerb().join() === "grown,child", null, 30000);
    await until(p, () => __seen("rack").length === 1 && __seen("pusher").length === 1, null, 40000);
    await until(p, () => __seen("iron").length === 1, null, 40000);
    await until(p, () => __seen("kid").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="tee"]').length), 0);
  }, win(SUN, AM));

  h.test("Monday morning: two grown-ups at the kerb; the cowbell and the T-shirt band, clear of the onlookers and of each other", async (p) => {
    await install(p);
    await until(p, () => __kerb().join() === "grown,grown", null, 30000);
    await until(p, () => __seen("bell").length === 1, null, 40000);
    await until(p, () => __seen("tee").length >= 2, null, 40000);
    const hits = await p.evaluate(() => {
      const names = ["rack", "pusher", "iron", "bell", "tee"], list = names.flatMap((n) => __seen(n)).map((a) => [a.dataset.sfActor, a.getBoundingClientRect()]);
      const kerb = T.decor("nhc-kerb").map((b) => b.getBoundingClientRect()), out = [];
      const over = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 4 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4;
      list.forEach(([n, r], i) => {
        if (kerb.some((k) => over(r, k))) out.push(`${n}/kerb`);
        list.slice(i + 1).forEach(([m, s]) => { if (over(r, s)) out.push(`${n}/${m}`); });
      });
      return out;
    });
    assert.deepEqual(hits, []);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="kid"]').length), 0);
  }, win(MON, AM));

  h.test("small hours: the parked rack and its player; a grown-up walks up and is nodded to; no child", async (p) => {
    await install(p);
    await until(p, () => T.decor("nhc-rest").some((b) => b.querySelector('[data-rest="open"]')), null, 30000);
    await until(p, () => __seen("grown").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="kid"], #skyfolk-show [data-sf-actor="child"], [data-kerb="child"]').length), 0);
  }, win(SUN, { condition: "clear-night", phase: "night", rising: true }));

  h.test("dawn: a second player walks up with sticks and notes rise", async (p) => {
    await install(p);
    await until(p, () => __seen("tuner").some((a) => a.querySelector('[data-look="sticks"]')), null, 30000);
    await until(p, () => T.decor("nhc-rest").length === 1, null, 5000);
  }, win(SUN, { phase: "dawn", rising: true }));

  h.test("evening: the pans under a cloth", async (p) => {
    await until(p, () => T.decor("nhc-rest").some((b) => b.querySelector('[data-rest="covered"]')), null, 30000);
  }, win(MON, { condition: "clear-night", phase: "night", rising: false }));

  h.test("rain: umbrellas for the children and the onlookers, none for the pusher", async (p) => {
    await install(p);
    await until(p, () => T.decor("nhc-kerb").some((b) => b.querySelector("[data-umbrella]")), null, 30000);
    await until(p, () => __seen("kid").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
    assert.equal(await p.evaluate(() => __seen("pusher").some((a) => a.querySelector('[data-look="umbrella"]'))), false);
  }, win(SUN, { condition: "rainy", ...AM }));

  h.test("snow: snow on the rack", async (p) => {
    await install(p);
    await until(p, () => __seen("rack").some((a) => a.querySelector('[data-look="snow"]')), null, 40000);
  }, win(MON, { condition: "snowy", temperature: -2, ...AM }));

  h.test("no cards: the procession crosses the bottom of the screen; nothing stands on a card", async (p) => {
    await install(p);
    await until(p, () => __seen("rack").some((a) => a.getBoundingClientRect().bottom > innerHeight - 8), null, 40000);
    await until(p, () => __seen("tee").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => T.decor("nhc-kerb").length), 0);
  }, win(MON, AM, { query: { tiles: "0", stack: "0" } }));
});
