// Sânziene's story on the mock dashboard: the flowers on the card tops, the
// girl gathering and weaving, the wreaths tossed onto the roofs (and drying
// after), the fairies' ring dance among fireflies at night, and what the
// weather changes. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const ID = "sanziene-ro";
const cfg = (part, condition, phase, band) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...(band ? { band } : {}) } });
const actors = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
// The wreaths on the roofs: their frame (0 fresh, 1 drying, 2 dry) and whether they sit on a card top.
const wreaths = (p) => p.evaluate(() => T.decor("wreaths").flatMap((box) => [...box.querySelectorAll("[data-k]")].map((win) => {
  const img = win.querySelector("img"), r = __rect(win), x = r.left + r.width / 2;
  const frame = Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform)[1]) / parseFloat(win.style.width));
  return { frame, onCard: T.cards().some((c) => Math.abs(r.bottom - (c.t + 3)) <= 2 && x >= c.l && x <= c.r) };
})));
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase, c.family]; });

describe("sanziene-ro", () => {
  h.test("the day by daylight: she stands on a roof among the flowers and tosses wreaths that land on other roofs", async (p) => {
    await until(p, () => T.decor("sanziene").length >= 2 && T.decor("girl").length === 1, null, 15000);
    assert.deepEqual(await part(p), ["day", "morning", "clear"]);
    assert.equal(await p.evaluate(() => !!T.decor("girl")[0].querySelector("img")), true);
    await until(p, (s) => document.querySelector(s), actors("wreath"), 20000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-tied"), actors("wreath")), true, "a wreath in flight is tied to the cards");
    await until(p, () => T.decor("wreaths").some((b) => b.querySelector("[data-k]")), null, 30000);
    const w = await wreaths(p);
    assert.ok(w.length >= 1 && w.every((x) => x.frame === 0 && x.onCard), `fresh wreaths on card tops: ${JSON.stringify(w)}`);
    assert.equal(await count(p, actors("fairy")), 0, "no fairies by day");
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("the night of the day, clear: the fairies dance on the roofs among fireflies, the flowers glow, a shooting star", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length >= 10, actors("firefly"), 15000);
    assert.equal(await p.evaluate((s) => [...document.querySelectorAll(s)].every((e) => e.hasAttribute("data-sf-fixed")), actors("firefly")), true, "fireflies are fixed to the screen");
    assert.ok(await p.evaluate(() => T.decor("sanziene").some((b) => b.querySelector(".glow"))), "the flowers glow");
    await until(p, (s) => document.querySelectorAll(s).length === 3, actors("fairy"), 15000);
    // the dancers come down onto a card top and stay near it
    await until(p, (s) => {
      const fs = [...document.querySelectorAll(s)].filter((e) => +getComputedStyle(e).opacity > 0.7);
      return fs.length === 3 && fs.every((e) => { const r = __rect(e); return T.cards().some((c) => r.bottom >= c.t - 22 && r.bottom <= c.t + 6 && r.left + r.width / 2 >= c.l - 50 && r.left + r.width / 2 <= c.r + 50); });
    }, actors("fairy"), 15000);
    assert.equal(await p.evaluate((s) => [...document.querySelectorAll(s)].every((e) => e.hasAttribute("data-sf-tied") && e.querySelector(".glow")), actors("fairy")), true, "card-tied and glowing");
    await until(p, (s) => document.querySelector(s), actors("shooting-star"), 25000);
    assert.ok((await wreaths(p)).length >= 2, "the day's wreaths are still on the roofs");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night"), timeout: 90000 });

  h.test("the night of the day in rain: the fireflies shelter under the cards; two fairies dance", async (p) => {
    await until(p, () => T.decor("fireflies-shelter").length >= 2, null, 15000);
    assert.equal(await count(p, actors("firefly")), 0, "none over the screen");
    await until(p, (s) => document.querySelectorAll(s).length === 2, actors("fairy"), 15000);
    assert.deepEqual(await part(p), ["day", "night", "rain"]);
  }, { mode: "window", cfg: cfg("day", "rainy", "night"), timeout: 60000 });

  h.test("the night of the day in a storm: no dance, a few lights peek from behind the cards", async (p) => {
    await until(p, () => T.decor("peeking-lights").length >= 2, null, 15000);
    await p.waitForTimeout(4000);
    assert.equal(await count(p, actors("fairy")), 0);
  }, { mode: "window", cfg: cfg("day", "lightning-rainy", "night"), timeout: 60000 });

  h.test("lead-up, 22 Jun: flowers sprout on the top roofs and the girl in her ia walks the cards to gather them", async (p) => {
    await until(p, () => T.decor("sanziene").length >= 2, null, 12000);
    await until(p, (s) => document.querySelector(s), actors("girl"), 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
    assert.equal(await count(p, "#skyfolk-decor [data-sf-decor=\"girl\"] .db"), 0, "no tossing yet");
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning"), timeout: 60000 });

  h.test("lead-up, 23 Jun: she sits on a roof weaving; a finished wreath is set beside her", async (p) => {
    await until(p, () => T.decor("weaver").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => T.decor("weaver")[0].querySelector("img").getAnimations().length > 0), "weaving");
    await until(p, () => T.decor("wreaths").some((b) => b.querySelector("[data-k]")), null, 20000);
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "afternoon"), timeout: 60000 });

  h.test("lead-up, 23 Jun in the rain: she weaves under her shawl, the wreath stays hidden", async (p) => {
    await until(p, () => T.decor("weaver").length === 1, null, 15000);
    await p.waitForTimeout(9000);
    assert.equal((await wreaths(p)).length, 0);
  }, { mode: "window", cfg: cfg("lead:1", "rainy", "afternoon"), timeout: 60000 });

  h.test("the day in the heat: she fans herself between tosses, the flowers droop in the afternoon", async (p) => {
    await until(p, () => T.decor("girl").length === 1 && T.decor("sanziene").length >= 2, null, 15000);
    const droop = await p.evaluate(() => T.decor("sanziene").flatMap((b) => [...b.querySelectorAll("[data-k] img")]).every((img) => /translateX\(-36px\)/.test(img.style.transform)));
    assert.equal(droop, true, "every tuft on its drooping frame");
    // the fan frames (3, 4) of the standing girl show between tosses
    await until(p, () => { const img = T.decor("girl")[0] && T.decor("girl")[0].querySelector("img"); return img && /translateX\(-(96|128)px\)/.test(img.style.transform); }, null, 40000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon", "hot"), timeout: 90000 });

  h.test("afterglow, 25 Jun: the wreaths that stayed are drying on the roofs; the girl walks past them", async (p) => {
    await until(p, () => T.decor("wreaths").some((b) => b.querySelector("[data-k]")), null, 12000);
    const w = await wreaths(p);
    assert.ok(w.length === 3 && w.every((x) => x.frame === 1 && x.onCard), JSON.stringify(w));
    await until(p, (s) => document.querySelector(s), actors("girl"), 15000);
  }, { mode: "window", cfg: cfg("after", "sunny", "afternoon"), timeout: 60000 });

  h.test("afterglow, 26 Jun at night: dry wreaths, herbs drying on a card corner, a few fireflies", async (p) => {
    await until(p, () => T.decor("herbs").length === 1 && T.decor("wreaths").some((b) => b.querySelector("[data-k]")), null, 12000);
    const w = await wreaths(p);
    assert.ok(w.length === 2 && w.every((x) => x.frame === 2), JSON.stringify(w));
    const n = await count(p, actors("firefly"));
    assert.ok(n > 0 && n <= 3, `${n} fireflies`);
  }, { mode: "window", cfg: cfg("after:1", "clear-night", "night"), timeout: 60000 });

  h.test("the night of the day: the shared swarm, at most 10 fireflies; the window ends with every one faded out", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 10, actors("firefly"), 15000);
    const r = await p.evaluate(async (s) => {
      const last = new Map();
      let most = 0;
      while (T.stage()) {
        const all = document.querySelectorAll(s);
        most = Math.max(most, all.length);
        for (const e of all) last.set(e, +getComputedStyle(e).opacity);
        await T.sleep(50);
      }
      return { most, last: [...last.values()] };
    }, actors("firefly"));
    assert.equal(r.most, 10, "capped at 10");
    assert.ok(r.last.length >= 10 && r.last.every((o) => o <= 0.1), `never removed lit: ${r.last.map((o) => o.toFixed(2))}`);
  }, { mode: "window", cfg: { ...cfg("day", "clear-night", "night"), ...rhythm(0.25) }, timeout: 90000 });

  h.test("a phone: at most 6 fireflies", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 6, actors("firefly"), 15000);
    await p.waitForTimeout(3000);
    assert.equal(await count(p, actors("firefly")), 6);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "night"), timeout: 60000 });

  h.test("on its real dates (24 Jun is the day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-06-24", condition: "sunny" } } });
});
