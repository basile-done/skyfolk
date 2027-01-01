// Wassailing on the mock dashboard: one test per review line.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "wassail-gb";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 6, preview: { date: "2027-01-17", condition, phase, temperature: 4, rising: false, ...o } });
const opts = (condition, phase, o, x = {}) => ({ mode: "window", cfg: cfg(condition, phase, o), viewport: PHONE, query: { demo: "home" }, timeout: 280000, ...x });
const install = (p) => p.evaluate(() => {
  window.__in = () => T.decor("wassail")[0]?.querySelector('[data-k="in"]') || null;
  window.__el = (k) => __in()?.querySelector(`[data-k="${k}"]`) || null;
  window.__seen = (k) => { const e = __el(k); return !!e && +getComputedStyle(e).opacity > 0.5; };
  window.__f = (n) => (__seen(n) ? +__el(n).dataset.f : -1);
  window.__has = (n, id) => __seen(n) && __el(n).dataset.items.split(" ").includes(id);
  window.__n = () => ["woman", "old", "girl", "father", "boy"].filter((n) => __seen(n)).length;
  window.__toasts = () => [0, 1, 2].filter((i) => __seen(`toast${i}`)).length;
  window.__x = (k) => __el(k).getBoundingClientRect().left + __el(k).getBoundingClientRect().width / 2;
});
const ready = async (p, fn, ms = 90000) => { await install(p); await until(p, fn, null, ms); };
const all = (p, fn) => p.evaluate(fn);
const clean = (p) => p.evaluate(() => !__in().querySelector('[data-look="umbrella"], [data-k*="lantern"], [data-k*="fire"]'));

describe(ID, () => {
  h.test("night: sing, then the toast, then the walk round the tree", async (p) => {
    // beat 3: banging, marks
    await ready(p, () => __n() === 5 && __in().querySelector(".wa-mark") && [7, 8].includes(__f("father")));
    assert.ok(await all(p, () => __has("father", "pan") && __has("woman", "lids") && __has("boy", "pan")));
    assert.equal(await all(p, () => __toasts()), 0);
    // beat 4: all still, the boy goes on with shut eyes
    await until(p, () => __f("father") === 4 && __f("woman") === 4 && [14, 15].includes(__f("boy")), null, 30000);
    // toast, beat 2: the girl held up at the limb
    await until(p, () => __f("girl") === 24 && __f("father") === 11, null, 60000);
    await until(p, () => __toasts() === 1 && !__has("girl", "toast"), null, 20000);
    // beat 3: cider
    await until(p, () => __f("old") === 19 && !!__in().querySelector('[data-k="cider"]'), null, 40000);
    // beat 4: the robin, five looking up
    await until(p, () => __seen("robin") && ["woman", "old", "girl", "father", "boy"].every((n) => __f(n) === 12), null, 30000);
    assert.ok(await all(p, () => __x("robin") > __x("toast0") + 20));
    // noise: the old man drums on the jug
    await until(p, () => __has("old", "jug") && [20, 21].includes(__f("old")) && [22, 23].includes(__f("woman")), null, 60000);
    assert.equal(await all(p, () => __toasts()), 1);
    assert.ok(await clean(p));
    // and on to the next: the toast again
    await until(p, () => __has("girl", "toast"), null, 90000);
  }, opts("clear-night", "night"));

  h.test("dusk: a hand on the trunk, the boy's hat over his eyes, no toast", async (p) => {
    await ready(p, () => __f("old") === 10);
    assert.equal(await all(p, () => __toasts()), 0);
    await until(p, () => __f("boy") === 17, null, 30000);
    await until(p, () => __f("boy") === 5, null, 30000);
    assert.ok(await clean(p));
    // and on to the next: the hand on the trunk again
    await until(p, () => __f("old") !== 10, null, 30000);
    await until(p, () => __f("old") === 10, null, 120000);
  }, opts("partlycloudy", "dusk"));

  h.test("small hours: a robin alone, no toast", async (p) => {
    await ready(p, () => __seen("robin"));
    assert.deepEqual(await all(p, () => [__n(), __toasts()]), [0, 0]);
    // and on to the next: it looks down, and later hops again
    await until(p, () => __el("robin").dataset.f === "1", null, 30000);
    await until(p, () => __el("robin").dataset.f === "2", null, 120000);
  }, opts("clear-night", "night", { rising: true }));

  h.test("rain: hoods, drops off the pans, no umbrella", async (p) => {
    await ready(p, () => !!__in()?.querySelector('[data-k="drop"]'));
    assert.ok(await all(p, () => parseFloat(__in().querySelector('[data-k="drop"]').style.height) >= 8));
    assert.ok(await clean(p));
  }, opts("rainy", "night", { temperature: 6 }));

  h.test("storm: the toast swings, the group stands closer", async (p) => {
    await ready(p, () => __toasts() === 1);
    assert.ok(await all(p, () => __el("toast0").getAnimations().length > 0 && __el("tree").getAnimations().length > 0));
  }, opts("lightning-rainy", "night", { temperature: 6 }));

  h.test("snow: snow on the limbs, a load on a hat", async (p) => {
    await ready(p, () => !!__in()?.querySelector('[data-k="lump"]'));
    assert.ok(await all(p, () => !!__el("father").querySelector('[data-k="snow"]')));
  }, opts("snowy", "night", { temperature: -3 }));

  h.test("fog: the crown is masked", async (p) => {
    await ready(p, () => !!__el("tree"));
    assert.ok(await all(p, () => /gradient/.test(__el("tree").style.maskImage || __el("tree").style.webkitMaskImage)));
  }, opts("fog", "night"));

  h.test("26 degrees: open coats", async (p) => {
    await ready(p, () => __n() === 5);
    assert.equal(await all(p, () => __toasts()), 0);
  }, opts("clear-night", "night", { temperature: 26 }));

  h.test("no wide card: five along the bottom, the toast in front", async (p) => {
    await p.evaluate(() => 0);
    await until(p, () => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length === 5, null, 90000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="girl"] [data-look="toast"]')));
  }, { mode: "window", cfg: cfg("partlycloudy", "dusk"), viewport: PHONE, query: { cols: 4, stack: "0" }, timeout: 150000 });

  h.test("a narrow card: the cut tree ends at the card's edge", async (p) => {
    await ready(p, () => __n() === 3);
    assert.ok(await all(p, () => {
      const left = __el("tree").getBoundingClientRect().left;
      return __in().dataset.cut === "1" && T.cards().some((c) => Math.abs(c.l - left) <= 1.5);
    }));
  }, { mode: "window", cfg: cfg("clear-night", "night"), viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" }, timeout: 150000 });

  h.test("a wide card: two young trees stand clear of the scene", async (p) => {
    await ready(p, () => __n() === 5);
    assert.equal(await all(p, () => __in().querySelectorAll('[data-k="young"]').length), 2);
    if (process.env.SF_SHOT) await p.screenshot({ path: process.env.SF_SHOT });
  }, { mode: "window", cfg: cfg("clear-night", "night"), viewport: { width: 900, height: 800 }, query: { cols: 1, sections: 1, stack: "0" }, timeout: 150000 });
});
