// Midsommar on the mock dashboard, one check for each review line: the ring
// and the frog hop, the pole dressed and raised, the table, the flowers, the
// birch, Midsummer Day, the weather and the narrow and cardless dashboards.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "midsommar-se";
const cfg = (wx, day = 0) => ({ ...only(ID), shows: { cultures: ["sweden"] }, seasonal_preview: `${ID}:day:${day}`, preview: { date: `2027-06-${25 + day}`, temperature: 18, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const MORNING = { phase: "morning", rising: true };
const run = (name, wx, fn, day = 0, o = {}) => h.test(name, async (p) => { await install(p); await fn(p); }, { mode: "window", cfg: cfg(wx, day), timeout: 420000, ...o });
const install = (p) => p.evaluate(() => {
  window.__who = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor]')].filter((a) => +getComputedStyle(a).opacity > 0.6)
    .map((a) => ({ who: a.dataset.sfActor, pose: a.dataset.msPose, look: a.dataset.msLook, z: +a.style.zIndex, x: a.getBoundingClientRect().left + 25, bottom: a.getBoundingClientRect().bottom }));
  window.__is = (who, pose) => __who().some((a) => a.who === who && a.pose === pose);
  window.__frame = (name) => {
    const img = document.querySelector(`#skyfolk-decor [data-ms="${name}"] img`);
    if (!img) return null;
    const m = /translateX\((-?[\d.]+)px\)/.exec(img.style.transform), w = parseFloat(img.parentElement.parentElement.style.width);
    return m ? Math.round(-m[1] / w) : 0;
  };
  // every pole frame shown from now on
  window.__poles = new Set();
  setInterval(() => { const f = __frame("pole"); if (f != null) __poles.add(f); }, 100);
});
// the scene ends and the next one starts
const again = async (p) => {
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 150000);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 120000);
};
const ringOf = (n) => `__who().filter((a) => a.pose === "ring").length === ${n}`;

describe("Midsommar", () => {
  run("eve, afternoon: the table and a small hand; then the ring, the hop, the pull", {}, async (p) => {
    await until(p, () => !!document.querySelector('[data-ms="table"]') && !!document.querySelector('[data-ms="hand"]'), null, 60000);
    await until(p, () => __who().length === 6 && __who().every((a) => a.pose === "ring") && !!document.querySelector('[data-ms="pole-over"]') && __who().filter((a) => a.z === 3).length === 3, null, 90000);
    assert.equal(await p.evaluate(() => __frame("pole")), 10);
    await until(p, () => __is("grandpa", "air") && __who().filter((a) => a.pose === "squat").length >= 4, null, 30000);
    await until(p, () => __is("grandpa", "squatUp") && __is("father", "reachR") && __is("aunt", "reachL"), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="umbrella"]').length), 0);
  });

  run("eve, morning: the pole turns green on its trestles, then goes up with the boy at a leaf", MORNING, async (p) => {
    await until(p, () => __is("mother", "bind") && __is("grandpa", "bindB"), null, 60000);
    await until(p, () => __poles.has(2), null, 30000);
    await until(p, () => __poles.has(8) && __is("boy", "h30_-28"), null, 90000);
    await until(p, () => __poles.has(9) && __frame("pole") === 10, null, 30000);
    await again(p);
  });

  run("eve, night: a finger on her lips, a boy with both hands on his mouth", { phase: "night", condition: "clear-night" }, async (p) => {
    await until(p, () => __is("girl", "hush") && __is("boy", "cover"), null, 60000);
    await until(p, () => document.querySelector('[data-look="bunch"]')?.dataset.n === "7", null, 60000);
    await again(p);
  });

  run("eve, dawn: a load of birch on two legs, then the boy in it", { phase: "dawn", rising: true }, async (p) => {
    await until(p, () => !!document.querySelector('[data-sf-actor="father"] [data-look="heap"]'), null, 60000);
    await until(p, () => !!document.querySelector('[data-ms="pile"]') && __is("boy", "sit"), null, 60000);
    await again(p);
  });

  run("Midsummer Day, morning: flag and pole, the boy hops alone", MORNING, async (p) => {
    await until(p, () => __who().length === 1 && __is("boy", "air"), null, 60000);
    assert.notEqual(await p.evaluate(() => __frame("flag")), null);
    await again(p);
  }, 1);

  run("eve, dusk as the last light: the ring, then the flowers", { phase: "dusk", last_phase: "dusk" }, async (p) => {
    await until(p, ringOf(6), null, 60000);
    await until(p, () => document.querySelectorAll('[data-ms="bloom"]').length > 0, null, 90000);
  });

  run("rain: hooded coats in a ring, no umbrella", { phase: "dusk", condition: "rainy" }, async (p) => {
    await until(p, ringOf(6), null, 60000);
    assert.ok(await p.evaluate(() => __who().every((a) => a.look[0] === "r")));
    await until(p, () => __is("mother", "air"), null, 40000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="umbrella"]').length), 0);
    await again(p);
  });

  run("storm: a closer ring", { phase: "dusk", condition: "lightning-rainy" }, async (p) => {
    // six in the ring, once it has formed: no wider than three storm steps
    await until(p, `(${ringOf(6)}) && Math.max(...__who().map((a) => a.x)) - Math.min(...__who().map((a) => a.x)) <= 32 * 3`, null, 90000);
    await again(p);
  });

  run("Midsummer Day, strong wind: the flag streams and the wreaths lean with it", { condition: "windy" }, async (p) => {
    await until(p, () => __who().some((a) => a.look === "d-w"), null, 60000);
    assert.ok(await p.evaluate(() => __frame("flag") >= 2));
    await again(p);
  }, 1);

  run("27 degrees: the grandfather in a knotted handkerchief", { phase: "dusk", temperature: 27 }, async (p) => {
    await until(p, ringOf(6), null, 60000);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-actor="grandpa"][data-ms-hot]')));
    await again(p);
  });

  run("cards under 260 px: four dancers", { phase: "dusk" }, async (p) => {
    await until(p, ringOf(4), null, 60000);
    await again(p);
  }, 0, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } });

  run("a phone with no wide card: three hop along the bottom", {}, async (p) => {
    await until(p, () => __who().length === 3 && __who().every((a) => a.pose === "air"), null, 60000);
    assert.ok(await p.evaluate(() => __who().every((a) => a.bottom > innerHeight - 40)));
    await again(p);
  }, 0, { viewport: PHONE, query: { cols: "4", stack: "0" } });
});
