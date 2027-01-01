// Târgul de la Negreni on the mock dashboard: each review link's scene
// (tools/links).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "targul-de-la-negreni-ro";
const PHONE = { width: 390, height: 844 };
const HOME = { demo: "home" }; // a dashboard with a card for the rails
const cfg = (part, condition, phase, o = {}, temperature = 13) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature, ...o } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const seen = (p) => p.evaluate(() => {
  const s = (window.__seen = new Set()), max = (window.__max = {});
  setInterval(() => {
    const now = {};
    for (const e of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      if (+getComputedStyle(e).opacity < 0.5) continue;
      const n = e.dataset.sfActor, i = e.querySelector("img.st"), m = /translateX\((-?[\d.]+)px\)/.exec((i && i.style.transform) || "");
      s.add(n);
      s.add(`${n}:${m ? Math.round(-parseFloat(m[1]) / parseFloat(e.style.width)) : 0}`);
      now[n] = (now[n] || 0) + 1;
      if (e.querySelector('[data-look^="beads"]')) s.add("beads-worn");
    }
    for (const n in now) max[n] = Math.max(max[n] || 0, now[n]);
  }, 100);
});
const saw = (p, keys, timeout = 150000) => until(p, (keys) => keys.every((k) => window.__seen.has(k)), keys, timeout);
const noUmbrella = async (p) => assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
const win = (o) => ({ mode: "window", viewport: PHONE, timeout: 400000, ...o });

describe("targul-de-la-negreni-ro", () => {
  h.test("Saturday morning: the stall, the buyers, the plate, the parcel", async (p) => {
    await seen(p);
    await saw(p, ["seller", "blanket", "plate", "clock", "cloth", "chair", "mill", "wife", "husband", "young", "stall"]);
    await saw(p, ["parcel"]);
    await noUmbrella(p);
    const max = await p.evaluate(() => window.__max);
    assert.equal(max.plate, 6);
  }, win({ cfg: cfg("day", "sunny", "morning") }));

  h.test("Saturday afternoon: the fair, then the train, then the beads", async (p) => {
    await seen(p);
    await saw(p, ["parcel"]);
    await saw(p, ["train", "child", "gran"], 200000);
    // nobody is on or near the rails while the train runs
    const near = await p.evaluate(async () => {
      const bad = new Set();
      for (let k = 0; k < 20; k++) {
        const t = document.querySelector('#skyfolk-show [data-sf-actor="train"]');
        if (t) {
          const a = t.getBoundingClientRect();
          for (const e of document.querySelectorAll('#skyfolk-show :is([data-sf-actor="wife"],[data-sf-actor="husband"],[data-sf-actor="child"],[data-sf-actor="gran"],[data-sf-actor="seller"])')) {
            const b = e.getBoundingClientRect();
            if (b.left < a.right && b.right > a.left && b.top < a.bottom && b.bottom > a.top) bad.add(e.dataset.sfActor);
          }
        }
        await new Promise((r) => setTimeout(r, 200));
      }
      return [...bad];
    });
    assert.deepEqual(near, []);
    await saw(p, ["string", "beads-worn"], 250000);
  }, win({ query: HOME, cfg: cfg("day", "sunny", "afternoon", { rising: false }) }));

  h.test("Thursday dawn: the blanket is shaken out beside the box", async (p) => {
    await seen(p);
    await saw(p, ["seller", "roll", "box", "stool", "billow", "blanket"]);
  }, win({ cfg: cfg("lead", "sunny", "dawn", {}) }));

  h.test("Friday morning: four plates, the clock, the cloth and the chair", async (p) => {
    await seen(p);
    await saw(p, ["cloth", "chair"]);
    assert.equal((await p.evaluate(() => window.__max)).plate, 4);
  }, win({ cfg: { ...cfg("lead", "sunny", "morning"), seasonal_preview: `${ID}:lead:1` } }));

  h.test("Friday night: the tarpaulin with four stones", async (p) => {
    await seen(p);
    await saw(p, ["tarp", "stone", "seller", "stall"]);
    assert.equal((await p.evaluate(() => window.__max)).stone, 4);
  }, win({ cfg: { ...cfg("lead", "clear-night", "night", { rising: false }), seasonal_preview: `${ID}:lead:1` } }));

  h.test("Saturday dawn: uncover", async (p) => {
    await seen(p);
    await saw(p, ["tarp", "stone", "tarp:3"]);
  }, win({ cfg: cfg("day", "sunny", "dawn") }));

  h.test("Sunday dusk: pack", async (p) => {
    await seen(p);
    await saw(p, ["box", "parcel", "folded"]);
    assert.ok(!(await p.evaluate(() => window.__seen.has("clock"))));
  }, win({ cfg: { ...cfg("day", "partlycloudy", "dusk"), seasonal_preview: `${ID}:day:1` } }));

  h.test("Sunday afternoon: the clock is bought and carried off", async (p) => {
    await seen(p);
    await saw(p, ["coin"]);
  }, win({ cfg: { ...cfg("day", "sunny", "afternoon", { rising: false }), seasonal_preview: `${ID}:day:1` } }));

  h.test("rain: a sheet, hoods, two buyers, no umbrella", async (p) => {
    await seen(p);
    await saw(p, ["sheet", "wife", "husband", "parcel"]);
    assert.ok(!(await p.evaluate(() => window.__seen.has("young"))));
    await noUmbrella(p);
  }, win({ cfg: cfg("day", "rainy", "morning") }));

  h.test("fog: a lamp before the train", async (p) => {
    await seen(p);
    await saw(p, ["lamp", "train"], 250000);
  }, win({ query: HOME, cfg: cfg("day", "fog", "afternoon", { rising: false }) }));

  h.test("a 220 px card: two plates, the clock, one buyer", async (p) => {
    await seen(p);
    await saw(p, ["wife", "clock"]);
    const max = await p.evaluate(() => window.__max);
    assert.equal(max.plate, 2);
    for (const n of ["husband", "young", "chair"]) assert.equal(max[n], undefined, n);
  }, win({ viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" }, cfg: cfg("day", "sunny", "morning") }));

  h.test("no wide card: three buyers along the bottom", async (p) => {
    await seen(p);
    await saw(p, ["wife", "husband", "child", "parcel", "chair", "beads-worn"]);
    assert.ok(!(await p.evaluate(() => window.__seen.has("blanket"))));
  }, win({ query: { cols: "4", stack: "0" }, cfg: cfg("day", "sunny", "morning") }));

  h.test("stopped halfway: the tab hidden and back, and a scroll, leave no error", async (p) => {
    const hide = (v) => p.evaluate((v) => { Object.defineProperty(document, "hidden", { configurable: true, get: () => v }); document.dispatchEvent(new Event("visibilitychange")); }, v);
    await p.waitForSelector(actor("wife"), { state: "attached", timeout: 60000 });
    await p.waitForTimeout(2500);
    await hide(true);
    await p.waitForTimeout(1500);
    await hide(false);
    await p.waitForSelector(actor("seller"), { state: "attached", timeout: 90000 });
    await p.waitForTimeout(6000);
    await p.evaluate(() => window.scrollBy(0, 300));
    await p.waitForTimeout(4000);
  }, win({ cfg: cfg("day", "sunny", "morning") }));
});
