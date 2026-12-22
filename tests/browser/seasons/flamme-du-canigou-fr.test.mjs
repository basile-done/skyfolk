// Flama del Canigó on the mock dashboard: bundles to the mountain, the
// lantern from the tower to the path, the hand-over between runners, the
// village fire and its ring, the herbs on a door, and a phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness(), ID = "flamme-du-canigou-fr";
// (the preview names the beat: lead:0 two days before, day:1 the 24th)
const BEAT = { "2027-06-21": "lead:0", "2027-06-22": "lead:1", "2027-06-23": "day:0", "2027-06-24": "day:1" };
const cfg = (date, condition, phase, rising) => ({ ...only(ID), seasonal_preview: `${ID}:${BEAT[date]}`,
  preview: { date, condition, phase, rising, temperature: 18 } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__holding = (name, what) => __seen(name).filter((a) => a.querySelector(`[data-look="${what}"]`));
  window.__decor = (kind) => T.decor(`fdc-${kind}`)[0] || null;
  window.__in = (kind, sel) => !!(__decor(kind) && __decor(kind).querySelector(sel));
});

describe(ID, () => {
  h.test("21 June: walkers bring ribboned bundles to the mountain and the heap grows", async (p) => {
    await install(p);
    await until(p, () => __decor("mountain") && __holding("walker", "bundle").length >= 1, null, 40000);
    await until(p, () => __in("mountain", ".fdc-mini"), null, 40000);
    await until(p, () => __in("mountain", "[data-heap]") && !__in("mountain", "[data-peakfire]"), null, 40000);
  }, { mode: "window", cfg: cfg("2027-06-21", "sunny", "morning", true), timeout: 120000 });

  h.test("22 June: the lantern leaves the gate and climbs to the summit, still unlit", async (p) => {
    await install(p);
    await until(p, () => __decor("tower") && __holding("keeper", "lantern").length === 1, null, 40000);
    await until(p, () => __in("mountain", ".fdc-mini"), null, 60000);
    assert.equal(await p.evaluate(() => __in("mountain", "[data-peakfire]")), false);
  }, { mode: "window", cfg: cfg("2027-06-22", "sunny", "morning", true), timeout: 150000 });

  h.test("23 June: the flame passes from hand to hand and is never set down", async (p) => {
    await install(p);
    await until(p, () => __decor("mountain") && __holding("runner", "lantern").length === 1, null, 40000);
    // two runners side by side, one lantern between them, then the other holds it
    const r = await p.evaluate(async () => {
      let first = null, handed = false, most = 0;
      const start = performance.now();
      while (performance.now() - start < 40000 && !handed) {
        const all = __seen("runner"), held = __holding("runner", "lantern");
        most = Math.max(most, held.length);
        if (held.length === 1) {
          if (!first) first = held[0];
          else if (held[0] !== first && all.includes(first)) {
            const a = first.getBoundingClientRect(), b = held[0].getBoundingClientRect();
            handed = Math.abs(a.left + a.width / 2 - b.left - b.width / 2) < 48;
          }
        }
        await T.sleep(40);
      }
      return { handed, most };
    });
    assert.deepEqual(r, { handed: true, most: 1 });
  }, { mode: "window", cfg: cfg("2027-06-23", "sunny", "morning", true), timeout: 150000 });

  h.test("23 June night: a runner lights the fire from the lantern, then the ring turns round it", async (p) => {
    await install(p);
    await until(p, () => __decor("fire") && __holding("runner", "lantern").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __in("fire", "[data-ring]")), false);
    await until(p, () => __in("fire", "[data-ring]") && __in("fire", "[data-fireglow]"), null, 60000);
    assert.equal(await p.evaluate(() => __seen("runner").length), 0, "nobody is left by the fire");
  }, { mode: "window", cfg: cfg("2027-06-23", "clear-night", "night", false), timeout: 150000 });

  h.test("24 June morning: embers, and the bunch of herbs is hung on the door", async (p) => {
    await install(p);
    await until(p, () => __in("door", "[data-door]") && __holding("walker", "herbs").length === 1, null, 40000);
    await until(p, () => __in("door", "[data-herbs]") && __in("fire", "[data-fire]"), null, 40000);
    assert.equal(await p.evaluate(() => __in("fire", "[data-ring]")), false);
  }, { mode: "window", cfg: cfg("2027-06-24", "sunny", "morning", true), timeout: 120000 });

  h.test("390 px, rain: the lantern is carried under a cape", async (p) => {
    await install(p);
    await until(p, () => __holding("runner", "lantern").length === 1 && __holding("runner", "cape").length === 1, null, 60000);
  }, { mode: "window", viewport: PHONE, cfg: cfg("2027-06-23", "rainy", "morning", true), timeout: 120000 });
});
