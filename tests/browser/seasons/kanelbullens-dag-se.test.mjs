// Kanelbullens dag on the mock dashboard: the kitchen on a card, one test or
// more for each part of the day and for each review link: the bake with its
// crouching pair, gloves, smell and the face at the pane; rolling and slicing;
// the fika; the last bun; the dough under its cloth; the weather in the
// window; a narrower card and no card at all.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kanelbullens-dag-se";
const ON = { ...only(ID), shows: { cultures: ["sweden"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-10-04", temperature: 10, ...wx } });
const AFTERNOON = { condition: "sunny", phase: "afternoon", rising: false };
const install = (p) => p.evaluate(() => {
  window.__box = () => T.decor("kitchen").pop() || null;
  window.__el = (k) => { const b = __box(); return b && b.querySelector(`[data-k="${k}"]`); };
  window.__f = (k) => { const e = __el(k); return e ? +e.dataset.f : null; };
  window.__n = (prefix) => (__box() ? __box().querySelectorAll(`[data-k^="${prefix}"]`).length : 0);
});
const wait = (p, fn, arg, ms = 45000) => until(p, fn, arg, ms);
const run = (name, wx, body, o = {}) => h.test(name, async (p) => { await install(p); await body(p); }, { mode: "window", cfg: cfg(wx), timeout: 120000, ...o });

describe("Kanelbullens dag", () => {
  run("the afternoon: pale tray in, two before the window, gloves and golden coils, the smell, a face at the pane", AFTERNOON, async (p) => {
    await wait(p, () => __f("tray") === 8 && __el("frame"));
    await wait(p, () => __el("body-girl")?.dataset.sp === "girlCrouch" && __el("body-baker")?.dataset.sp === "bakerCrouch" && __el("baked"));
    await wait(p, () => __f("tray") === 17 && __n("smell-") > 0);
    await wait(p, () => __el("nbwin") && __f("nbwin") === 3);
    assert.equal(await p.evaluate(() => __n("cup-") + __box().querySelectorAll('[data-look="umbrella"]').length), 0);
  });
  run("the morning: rolled from both ends, then sliced and sugared", { condition: "sunny", phase: "morning", rising: true }, async (p) => {
    await wait(p, () => __el("dough")?.dataset.sp === "roll" && __f("dough") === 24, null, 60000);
    await wait(p, () => __el("beardsugar") && __f("tray") === 8, null, 60000);
  }, { timeout: 180000 });
  run("dusk: the cup set down, the strip unrolled, the middle given to her", { condition: "partlycloudy", phase: "dusk", rising: false }, async (p) => {
    await wait(p, () => __el("cup") && __f("tray") === 17);
    await wait(p, () => __el("strip"));
    await wait(p, () => __el("bun") && __f("bun") === 4 && !__el("strip"));
    await wait(p, () => __f("tray") === 16);
  });
  run("night: after three fikas, three hands at the last bun", { condition: "clear-night", phase: "night", rising: false }, async (p) => {
    // as if the date had seen its three fikas of the night
    await wait(p, () => wb.kbDate && __el("head-nb"));
    await p.evaluate(() => { wb.kbDate.turns.night = 3; });
    await wait(p, () => __el("head-night") && __el("head-nb") && __el("piece2"), null, 90000);
  }, { timeout: 150000 });
  run("small hours: the girl in her nightshirt whispers under the cloth", { condition: "clear-night", phase: "night", rising: true }, async (p) => {
    await wait(p, () => __el("head-night") && __f("cloth") === 2);
    await wait(p, () => __f("cloth") === 1);
  });
  for (const [name, wx, check] of [
    ["rain: a dripping coat at the pane, no umbrella", { condition: "rainy" }, () => __el("nbwin") && Math.floor(__f("nbwin") / 4) === 2 && __f("weather") > 0],
    ["storm: a branch behind the panes", { condition: "lightning-rainy" }, () => __f("weather") >= 6],
    ["snow and frost: the flowers with a hole, snow on his hat", { condition: "snowy", temperature: -4 }, () => __el("frost") && __el("nbwin") && Math.floor(__f("nbwin") / 4) === 1],
    ["fog: he comes out of the grey", { condition: "fog" }, () => __f("weather") === 5 && __el("nbwin")],
    ["heat: the window wide open", { condition: "sunny", temperature: 27 }, () => __f("frame") === 2 && __f("body-baker") >= 0],
  ]) run(`afternoon, ${name}`, { ...AFTERNOON, ...wx }, async (p) => { await wait(p, check); });

  run("a card of 230 px: worktop and oven, four buns, no window", AFTERNOON, async (p) => {
    await wait(p, () => __el("tray") && __el("tray").dataset.sp === "tray4" && __f("tray") === 4);
    assert.equal(await p.evaluate(() => __el("frame")), null);
  }, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } });
  run("no wide card on a phone: the three walk along the bottom with the tray and the cup", AFTERNOON, async (p) => {
    await wait(p, () => document.querySelector('[data-sf-actor="stroll"] [data-k="tray"]'));
    const r = await p.evaluate(() => {
      const el = document.querySelector('[data-sf-actor="stroll"]');
      return { keys: ["head-girl", "head-nb", "head-baker", "cup"].every((k) => el.querySelector(`[data-k="${k}"]`)), bottom: el.querySelector('[data-k="body-baker"]').getBoundingClientRect().bottom, h: innerHeight };
    });
    assert.ok(r.keys);
    assert.ok(Math.abs(r.bottom - r.h) <= 8, JSON.stringify(r));
  }, { viewport: PHONE, query: { cols: "4", stack: "0" } });
});
