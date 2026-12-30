// Schieweschlawe on the mock dashboard: one test per review line.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "schieweschlawe-fr";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 5, preview: { date: "2027-02-14", condition, phase, temperature: 4, rising: false, ...o } });
const opts = (condition, phase, o, more = {}) => ({ mode: "window", cfg: cfg(condition, phase, o), viewport: PHONE, query: { demo: "home" }, timeout: 180000, ...more });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `^="${name}"` : ""}]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__disc = () => __seen("disc");
  window.__fire = () => (document.querySelector('#skyfolk-decor [data-sf-decor="fire"] .sw-fire') || document.querySelector('#skyfolk-show [data-sw-bottom="fire"] .sw-fire') || {}).dataset?.state || null;
  window.__mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
  // the most discs ever in the air at once, and whether one was over a figure
  window.__most = 0; window.__over = 0;
  setInterval(() => {
    const d = __disc();
    __most = Math.max(__most, d.length);
    for (const a of d) for (const f of [...__seen("thrower"), ...__seen("mother"), ...__seen("child")]) {
      const x = a.getBoundingClientRect(), y = f.getBoundingClientRect();
      if (x.left < y.right - 4 && x.right > y.left + 4 && x.top < y.bottom - 4 && x.bottom > y.top + 4) __over++;
    }
  }, 100);
});
const ready = async (p, fn, ms = 90000) => { await install(p); await until(p, fn, null, ms); };
// the scene ends, everybody gone, and the next one starts
const next = async (p) => {
  await until(p, () => __seen("thrower").length === 0, null, 120000);
  await until(p, () => __seen("thrower").length >= 1, null, 120000);
};
const calm = (p) => p.evaluate(() => [__most, __over]);

describe(ID, () => {
  h.test("night: a glowing disc in an arc, a rod stretched out at the plank, the fire low", async (p) => {
    await ready(p, () => __disc().length === 1);
    assert.equal(await p.evaluate(() => __fire()), "low");
    await p.waitForTimeout(700);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-decor="plank"]') && !!document.querySelector('[data-sf-decor="village"]')));
    assert.equal(await p.evaluate(() => __seen("thrower").length), 3);
    const [most, over] = await calm(p);
    assert.equal(most, 1);
    assert.equal(over, 0);
    await next(p);
  }, opts("clear-night", "night", {}, { timeout: 300000 }));

  h.test("night: a ring of orange at the thrower's side", async (p) => {
    await ready(p, () => !!document.querySelector("#skyfolk-show [data-sw-ring]") && !!document.querySelector('#skyfolk-show [data-sw-disc="2"]'));
    // the old man begins at night
    assert.ok(await p.evaluate(() => document.querySelector("#skyfolk-show [data-sw-ring]").closest('[data-sf-actor="thrower-old"]') !== null));
    // while the ring shows, the disc on the rod never meets an onlooker
    const met = await p.evaluate(async () => {
      let n = 0;
      while (document.querySelector("#skyfolk-show [data-sw-ring]")) {
        const d = document.querySelector('#skyfolk-show [data-sw-rod] [data-sw-disc] [data-g="0"]').getBoundingClientRect();
        for (const f of [...__seen("mother"), ...__seen("child")]) {
          const y = f.getBoundingClientRect();
          if (d.left < y.right - 2 && d.right > y.left + 2 && d.top < y.bottom && d.bottom > y.top) n++;
        }
        await new Promise((r) => setTimeout(r, 40));
      }
      return n;
    });
    assert.equal(met, 0);
    await next(p);
  }, opts("clear-night", "night", {}, { timeout: 300000 }));

  h.test("dusk: the burning stick at the unlit stack, then the glowing rim as she blows, then the throw at a full fire", async (p) => {
    await ready(p, () => __seen("thrower-beard").some((a) => a.querySelector('[data-look="stick"]')) && __fire() === "unlit");
    await until(p, () => __fire() === "full", null, 40000);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="thrower-woman"] [data-sw-arm] [data-k="held"]'), null, 90000);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="thrower-woman"] [data-sw-rod] [data-sw-disc="2"]'), null, 90000);
    await until(p, () => __disc().length === 1, null, 120000);
    assert.equal(await p.evaluate(() => __fire()), "full");
    await next(p);
  }, opts("partlycloudy", "dusk", {}, { timeout: 300000 }));

  h.test("small hours: the stack unlit, a lantern, the old man with a disc at his eye", async (p) => {
    await ready(p, () => !!document.querySelector("#skyfolk-show [data-sw-eye]"));
    assert.equal(await p.evaluate(() => __fire()), "unlit");
    assert.equal(await p.evaluate(() => __seen("thrower").length), 1);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sw-cord="lap"] [data-bead]').length), 5);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-decor="seat"] [data-k="lantern"]')));
    await next(p);
  }, opts("clear-night", "night", { rising: true }, { timeout: 300000 }));

  h.test("dusk, rain: hoods, a lower fire, a disc in the air, no umbrella", async (p) => {
    await ready(p, () => __disc().length === 1, 200000);
    assert.equal(await p.evaluate(() => __fire()), "wet");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    await next(p);
  }, opts("rainy", "dusk", {}, { timeout: 300000 }));

  h.test("night, storm: nobody throws, they stand at the fire", async (p) => {
    await ready(p, () => !!document.querySelector('#skyfolk-show [data-sw-disc="2"]'));
    assert.equal(await p.evaluate(() => __disc().length + __most), 0);
    assert.ok(await p.evaluate(() => Math.max(...__seen("thrower").map(__mid)) - Math.min(...__seen("thrower").map(__mid)) < 90));
    await next(p);
  }, opts("lightning-rainy", "night", {}, { timeout: 300000 }));

  h.test("night, wind: flames and scarves to one side", async (p) => {
    await ready(p, () => __seen("thrower").length === 3);
    assert.equal(await p.evaluate(() => __seen("thrower").filter((a) => a.querySelector('[data-look="scarf"]')).length), 3);
    await next(p);
  }, opts("windy", "night", {}, { timeout: 300000 }));

  h.test("dusk, snow: snow on the plank and caps, breath", async (p) => {
    await ready(p, () => __seen("thrower").length >= 1);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-decor="fire"] [data-k="ring"]')));
    assert.ok(await p.evaluate(() => __seen("thrower").every((a) => a.querySelector('[data-look="snow"]'))));
    await next(p);
  }, opts("snowy", "dusk", { temperature: -4 }, { timeout: 300000 }));

  h.test("night, fog: a soft disc of fire, a blurred disc", async (p) => {
    await ready(p, () => __disc().length === 1);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-decor="fire"] [data-k="soft"]') && /blur/.test(__disc()[0].querySelector(".sq").style.filter)));
    await next(p);
  }, opts("fog", "night", {}, { timeout: 300000 }));

  h.test("night, no card wide enough: the clearing at the bottom of the screen", async (p) => {
    await ready(p, () => __fire() === "low" && __seen("thrower").length >= 1);
    assert.ok(await p.evaluate(() => document.querySelector('[data-sw-bottom="fire"]').getBoundingClientRect().bottom > innerHeight - 20));
    // the whirl's circle stays on the screen
    await until(p, () => !!document.querySelector("#skyfolk-show [data-sw-ring]"), null, 90000);
    assert.ok(await p.evaluate(() => document.querySelector("#skyfolk-show [data-sw-ring]").getBoundingClientRect().bottom <= innerHeight));
    await next(p);
  }, opts("clear-night", "night", {}, { query: { cols: "4", stack: "0" }, timeout: 300000 }));
});
