// Palmsonntag on the mock dashboard, its one day: the morning (children carry
// their bundles to the church, the priest at the door; in and out again), the
// same in rain and on a phone and with no cards, the afternoon (the twig goes
// behind the cross, the decorated stick to a grandparent), dawn (the bundle
// waits by the door) and evening (the twig in the lamp light). Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "palmsonntag-de";
const cfg = (phase, condition = "sunny", temperature = 13) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-21", condition, phase, temperature } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const part = (k) => `#skyfolk-decor [data-k="${k}"]`;
const seen = (p, name, timeout = 30000) => until(p, (s) => { const e = document.querySelector(s); return e && +getComputedStyle(e).opacity > 0.9; }, actor(name), timeout);
const there = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
const shownKids = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor]')].filter((a) => +getComputedStyle(a).opacity > 0.5).length;

describe(ID, () => {
  h.test("morning: three children carry their bundles to the church, go in at the door and come out again", async (p) => {
    await there(p, part("church"), 15000);
    await there(p, part("priest"));
    for (const k of ["boy", "girl", "lad"]) await seen(p, k);
    // all inside: nobody to be seen, the priest still at the door
    await until(p, `(${shownKids})() === 0`, null, 30000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), part("priest")), true);
    for (const k of ["boy", "girl", "lad"]) await seen(p, k);
  }, { cfg: cfg("morning"), timeout: 90000 });

  h.test("rain: the walkers come under the umbrella (the wider sheet)", async (p) => {
    await seen(p, "boy");
    const w = await p.evaluate((s) => parseFloat(document.querySelector(s).style.width), actor("boy"));
    assert.equal(w, 60, "28 art px and the outline, at scale 2");
  }, { cfg: cfg("morning", "rainy", 9) });

  h.test("on a phone two children walk, and the church stands on a card", async (p) => {
    await there(p, part("church"), 15000);
    await seen(p, "boy");
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("lad")), false);
  }, { cfg: cfg("morning"), viewport: PHONE });

  h.test("without cards the children walk along the bottom of the screen", async (p) => {
    await seen(p, "boy");
    const gap = await p.evaluate((s) => innerHeight - document.querySelector(s).getBoundingClientRect().bottom, actor("boy"));
    assert.ok(Math.abs(gap) < 6, `at the bottom edge (${gap})`);
  }, { cfg: cfg("morning"), query: { tiles: "0", stack: "0" } });

  h.test("afternoon: the twig goes behind the cross, then a child takes a stick to a grandparent and gets sweets", async (p) => {
    await there(p, part("cross"), 15000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), part("twig")), false, "not yet");
    await seen(p, "mother");
    await there(p, part("twig"));
    await seen(p, "grandparent");
    await there(p, actor("child") + ' [data-look="stick"]');
    await there(p, actor("child") + ' [data-look="sweets"]');
  }, { cfg: cfg("afternoon"), timeout: 90000 });

  h.test("dawn: the bundle leans by the door, a child looks up at it, no twig yet", async (p) => {
    await there(p, part("lean"), 15000);
    await seen(p, "girl");
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), part("twig")), false);
  }, { cfg: cfg("dawn") });

  h.test("evening: the twig behind the cross, the lamp lit", async (p) => {
    await there(p, part("twig"), 15000);
    await seen(p, "mother");
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-decor [data-sf-decor="ps-house"] .glow')), true);
  }, { cfg: cfg("night") });
});
