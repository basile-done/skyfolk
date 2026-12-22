// Johannistag on the mock dashboard: in the morning the well is dressed and no
// fire stands; in the afternoon nothing is fixed to the screen; at dusk the
// pile is lit and people stand on the hill well clear of the flames, the glow
// inside the fire's box, only transform and opacity animated; late in the
// evening, once it has burned down, a couple jumps over flat embers; in a storm
// the pile stays covered; on a phone at most four walkers. Scrolling, dialogs,
// keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "johannistag-de";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview: { date: "2027-06-24", condition, phase, temperature: 18, rising: false, ...o } });
const install = (p) => p.evaluate(() => {
  window.__box = (id) => T.decor(id)[0] || null;
  // the frame a decoration's picture shows now (the top one while two cross-fade)
  window.__frame = (id, cls) => {
    const b = __box(id), img = b && [...b.querySelectorAll(`.${cls} img`)].pop();
    return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) + 0 : null;
  };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
});

describe("johannistag-de", () => {
  h.test("morning: the well is hung with flowers and ribbons; no fire by day", async (p) => {
    await install(p);
    await until(p, () => __box("brunnen") && __seen("woman").length >= 1, null, 30000);
    await until(p, () => __frame("brunnen", "jt-well") === 1 && __box("brunnen").querySelectorAll(".jt-band").length === 4, null, 40000);
    assert.equal(await p.evaluate(() => T.decor("johannisfeuer").length), 0);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-fixed]").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("dusk: the pile is lit, people on the hill clear of the flames; the glow in the box; only transform and opacity move", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen().length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __frame("johannisfeuer", "ember-f")), 0, "the pile, unlit at first");
    await until(p, () => { const f = __frame("johannisfeuer", "ember-f"); return f >= 2 && f <= 4; }, null, 60000);
    const r = await p.evaluate(() => {
      const box = __box("johannisfeuer"), a = box.getBoundingClientRect(), mid = (a.left + a.right) / 2;
      const g = box.querySelector(".ember-g").getBoundingClientRect();
      // the flames are 18 art px (36 px) wide about the middle
      const near = __seen().map((el) => { const q = el.getBoundingClientRect(); return Math.abs((q.left + q.right) / 2 - mid) - q.width / 2 - 18; });
      const props = new Set();
      for (const an of document.getAnimations()) {
        const t = an.effect && an.effect.target;
        if (!t || !(t.closest("#skyfolk-show") || t.closest("[data-sf-decor]"))) continue;
        for (const k of an.effect.getKeyframes()) for (const q of Object.keys(k)) if (!["offset", "easing", "composite", "computedOffset"].includes(q)) props.add(q);
      }
      return { inside: g.left >= a.left - 0.5 && g.right <= a.right + 0.5 && g.top >= a.top - 0.5 && g.bottom <= a.bottom + 0.5, near, props: [...props] };
    });
    assert.ok(r.inside, "the glow's layer lies inside the decoration");
    assert.ok(r.near.length >= 2 && r.near.every((d) => d > 8), `gaps to the flames: ${r.near.join()}`);
    assert.deepEqual(r.props.filter((q) => q !== "transform" && q !== "opacity"), []);
  }, { mode: "window", cfg: cfg("clear-night", "dusk"), timeout: 150000 });

  h.test("late evening: the fire burns down to flat embers, then a couple jumps over them", async (p) => {
    await install(p);
    await until(p, () => __seen("couple").length === 1, null, 150000);
    assert.equal(await p.evaluate(() => __frame("johannisfeuer", "ember-f")), 7, "embers, no flames");
  }, { mode: "window", cfg: cfg("clear-night", "night"), timeout: 200000 });

  h.test("a storm: the pile covered and unlit", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen().length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __frame("johannisfeuer", "ember-f")), 1);
    assert.equal(await p.evaluate(() => +getComputedStyle(__box("johannisfeuer").querySelector(".ember-g")).opacity), 0);
  }, { mode: "window", cfg: cfg("lightning-rainy", "night"), timeout: 90000 });

  h.test("on a phone at dusk: one fire, one well, at most four walkers", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen().length >= 1, null, 40000);
    let most = 0;
    for (let i = 0; i < 120; i++) {
      most = Math.max(most, await p.evaluate(() => __seen().length));
      await p.waitForTimeout(100);
    }
    assert.ok(most <= 4, `walkers: ${most}`);
    assert.equal(await p.evaluate(() => T.decor("johannisfeuer").length + T.decor("brunnen").length), 2);
  }, { mode: "window", viewport: PHONE, cfg: cfg("clear-night", "dusk"), timeout: 90000 });
});
