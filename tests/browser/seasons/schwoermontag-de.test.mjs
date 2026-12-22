// Schwörmontag on the mock dashboard: the scene on a card at every time of
// day, the river of rafts in the afternoon, the storm, the heat, scrolling,
// a phone and no cards. Dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "schwoermontag-de";
const ON = { ...only(ID), shows: { cultures: ["germany"], holidays: { [ID]: true } } };
const cfg = (phase, x = {}) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 18, condition: "sunny", phase, rising: phase === "dawn" || phase === "morning", ...x } });
const q = (p, sel) => p.evaluate((s) => document.querySelectorAll(`${s}`).length, sel);
const has = (p, sel, n = 1, ms = 20000) => until(p, ([s, n]) => document.querySelectorAll(`${s}`).length >= n, [sel, n], ms);
const CRAFT = ["barrel", "dinghy", "tub", "band"];
const walking = () => [...document.querySelectorAll('[data-sf-actor="walker"], [data-sf-actor="latecomer"]')].some((a) => +getComputedStyle(a).opacity > 0.5);
const FLOAT = CRAFT.map((k) => `[data-sm="${k}"]`).join(",");
// The walker and the figures of a scene on a card (either front) never
// overlap: watched for ms. → [overlaps, samples of a walker seen].
const clash = (p, ms) => p.evaluate(async (ms) => {
  let n = 0, seen = 0;
  for (let t = 0; t < ms; t += 80) {
    const root = "";
    const men = [...document.querySelectorAll(root + "[data-man], " + root + '[data-sm="hull"], ' + root + '[data-sm^="front"]')].map((e) => e.getBoundingClientRect());
    for (const a of document.querySelectorAll(root + '[data-sf-actor="walker"], ' + root + '[data-sf-actor="latecomer"]')) {
      if (+getComputedStyle(a).opacity < 0.5) continue;
      seen++;
      const r = a.getBoundingClientRect();
      if (men.some((m) => r.left < m.right - 4 && r.right > m.left + 4 && r.top < m.bottom - 8 && r.bottom > m.top + 8)) n++;
    }
    await new Promise((r) => setTimeout(r, 80));
  }
  return [n, seen];
}, ms);

describe("Schwörmontag", () => {
  const SCENES = [["dawn", "hull", 2], ["morning", "front", 3], ["dusk", "hull", 2], ["night", "hull", 2]];
  for (const [phase, thing, men] of SCENES) {
    h.test(`${phase}: the ${thing} on a card with ${men} people or more, a walker apart from them, no river`, async (p) => {
      await has(p, `[data-sm^="${thing}"]`);
      await has(p, "[data-man]", men);
      await until(p, walking, null, 30000);
      assert.equal(await q(p, FLOAT), 0);
      const [n, seen] = await clash(p, 6000);
      assert.ok(seen > 10, `a walker seen ${seen} times`);
      assert.equal(n, 0, "walker over the scene");
    }, { mode: "window", cfg: cfg(phase), timeout: 90000 });
  }

  h.test("afternoon: the four craft float at the bottom, splash, and stay put through a scroll", async (p) => {
    for (const k of CRAFT) await has(p, `[data-sm="${k}"]`);
    await has(p, "[data-man]", 2);
    await has(p, '[data-sm="drop"]');
    const where = () => p.evaluate((s) => [...document.querySelectorAll(s)].map((e) => e.getBoundingClientRect()).map((r) => [r.top, r.bottom, innerHeight]), "[data-sm=barrel]");
    const before = await where();
    assert.ok(before.every(([t, b, vh]) => b <= vh && t > vh - 90), JSON.stringify(before));
    await p.evaluate(() => { window.scrollBy(0, 200); document.dispatchEvent(new Event("scroll")); });
    await until(p, () => window.scrollY > 0, null, 5000);
    assert.ok((await where()).every(([, b, vh]) => b <= vh && b > vh - 20), "still at the bottom");
    assert.equal(await q(p, '[data-sm="moored"]'), 0);
    // nothing of the river reaches the weather strip
    const clear = await p.evaluate(() => {
      const strip = wb.shadowRoot.querySelector("ha-card").getBoundingClientRect();
      return [...document.querySelectorAll("#skyfolk-show .sm-river, #skyfolk-show [data-sm]")].every((e) => e.getBoundingClientRect().top > strip.bottom);
    });
    assert.ok(clear);
  }, { mode: "window", cfg: cfg("afternoon"), timeout: 90000 });

  h.test("a storm: the river empty, the rafts on the bank with their crews", async (p) => {
    await has(p, '[data-sm="moored"]', 2);
    await has(p, '[data-sm="moored"] [data-man]', 2);
    assert.equal(await q(p, FLOAT), 0);
    assert.equal(await q(p, '[data-sm="swimmer"]'), 0);
  }, { mode: "window", cfg: cfg("afternoon", { condition: "lightning-rainy" }), timeout: 90000 });

  h.test("heat: more swimmers than craft slots alone, and the crews jump in beside their craft", async (p) => {
    await has(p, '[data-sm="barrel"]');
    assert.ok((await q(p, '[data-sm="swimmer"]')) >= 4);
    // every craft with its crew in the water: the crew's frame hidden, the empty hull and the rings shown
    await until(p, () => {
      const craft = [...document.querySelectorAll('[data-sm="barrel"], [data-sm="dinghy"], [data-sm="tub"], [data-sm="band"]')];
      return craft.length > 0 && craft.every((e) => {
        const j = e.querySelector('[data-sm="jumped"]');
        return j && j.style.opacity === "1" && j.querySelectorAll("[data-sw]").length > 0
          && [...j.parentNode.children].filter((c) => c !== j).every((c) => c.style.opacity === "0");
      });
    }, null, 40000);
  }, { mode: "window", cfg: cfg("afternoon", { temperature: 34 }), timeout: 90000 });

  h.test("rain: the rafts go, drips on the crews, the people on the bank under umbrellas", async (p) => {
    await has(p, '[data-sm="barrel"]');
    await has(p, '[data-look="umbrella"]');
    await has(p, '[data-sm="drip"]');
  }, { mode: "window", cfg: cfg("afternoon", { condition: "rainy" }), timeout: 90000 });

  h.test("fog: every crew waves, the craft with a glow too", async (p) => {
    await has(p, FLOAT, 3);
    // each craft with a glow has had its crew out of frame 0 at least once
    await until(p, (sel) => {
      const lit = [...document.querySelectorAll(sel)].filter((e) => e.querySelector(":scope > .glow"));
      for (const e of lit) if ([...e.querySelectorAll(":scope > div:not(.glow) img")].some((i) => !/translateX\(-?0px\)/.test(i.style.transform))) e.dataset.waved = "";
      return lit.length > 0 && lit.every((e) => "waved" in e.dataset);
    }, FLOAT, 40000);
  }, { mode: "window", cfg: cfg("afternoon", { condition: "fog" }), timeout: 90000 });

  h.test("a phone, afternoon: craft on the river", async (p) => {
    await has(p, FLOAT, 3);
  }, { mode: "window", viewport: PHONE, cfg: cfg("afternoon"), timeout: 90000 });

  h.test("a phone, morning: the latecomer keeps off the people and the front", async (p) => {
    await has(p, "[data-man]", 2);
    await has(p, '[data-sm^="front"]');
    await until(p, walking, null, 30000);
    const [n, seen] = await clash(p, 8000);
    assert.ok(seen > 10, `a latecomer seen ${seen} times`);
    assert.equal(n, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg("morning"), timeout: 90000 });

  h.test("no cards, morning: the front and its people at the bottom corner, the latecomer on the edge", async (p) => {
    await has(p, '[data-sf-actor="townsfolk"] [data-man]', 2);
    await has(p, '[data-sf-actor="latecomer"]');
    const [n, seen] = await clash(p, 8000);
    assert.ok(seen > 10, `a latecomer seen ${seen} times`);
    assert.equal(n, 0);
  }, { mode: "window", cfg: cfg("morning"), query: { tiles: "0", stack: "0" }, timeout: 90000 });
});
