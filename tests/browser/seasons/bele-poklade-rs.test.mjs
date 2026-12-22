// Bele poklade on the mock dashboard: each time of day's scene, the heart
// (the children given eggs at the gate), the jump over the embers, the
// figures apart from each other and from the gate, rain, a phone and a
// dashboard with no cards. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bele-poklade-rs";
const ON = { ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } } };
const cfg = (phase, wx = {}, rising = false) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 14, condition: "sunny", phase, rising, ...wx } });
// Page helpers: actors in sight, a decoration's first box, the frame a
// picture shows, and a watch that notes what must never happen.
const install = (p) => p.evaluate(() => {
  const R = (e) => e.getBoundingClientRect();
  window.__a = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].find((a) => +getComputedStyle(a).opacity > 0.8) || null;
  window.__kids = () => ["child-a", "child-b", "child-c"].map(__a).filter(Boolean);
  window.__box = (id) => T.decor(`bele-poklade-${id}`)[0] || document.querySelector(`#skyfolk-show [data-bp-edge="${id}"]`);
  window.__frame = (img, w) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / w);
  window.__heap = () => { const b = __box("heap"), i = b && [...b.querySelectorAll(".ember-f img")].pop(); return i ? __frame(i, parseFloat(i.closest(".ember-f").style.width)) : null; };
  window.__count = (id, sel) => { const b = __box(id); return b ? b.querySelectorAll(sel).length : null; };
  window.__basket = () => { const b = __box("yard"), e = b && b.querySelector("[data-basket] img"); return e ? __frame(e, parseFloat(b.querySelector("[data-basket]").style.width)) : null; };
  window.__heldFrames = () => __kids().map((k) => { const e = k.querySelector('[data-look="baskets"] img'); return e ? __frame(e, e.parentElement.offsetWidth) : null; });
  // body boxes (the art without what is carried or held over it)
  window.__bad = { overlap: [], gate: [], flames: 0, low: [] };
  const tick = () => {
    const people = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9);
    const still = people.filter((a) => !a.getAnimations().length);
    for (let i = 0; i < still.length; i++) for (let j = i + 1; j < still.length; j++) {
      const x = R(still[i]), y = R(still[j]);
      if (Math.min(x.right, y.right) - Math.max(x.left, y.left) > 6 && Math.abs(x.bottom - y.bottom) < 8) __bad.overlap.push(`${still[i].dataset.sfActor}+${still[j].dataset.sfActor}`);
    }
    const yard = __box("yard"), gate = yard && yard.querySelector("[data-gate]");
    if (gate) for (const a of still) {
      const x = R(a), g = R(gate);
      if (Math.min(x.right, g.right) - Math.max(x.left, g.left) > 6 && Math.abs(x.bottom - g.bottom) < 8) __bad.gate.push(a.dataset.sfActor);
    }
    const jumpers = people.filter((a) => /young/.test(a.dataset.sfActor)), heap = __box("heap"), art = heap && heap.querySelector(".ember-f");
    if (art && jumpers.length && __heap() === 3) __bad.flames++;
    if (art) for (const a of jumpers) {
      const x = R(a), q = R(art), mid = (x.left + x.right) / 2;
      // the embers' visible top is 12 px above the art's foot
      if (mid > q.left && mid < q.right && x.bottom > q.bottom - 32 && x.bottom > q.bottom - 200) __bad.low.push(Math.round(q.bottom - x.bottom));
    }
    setTimeout(tick, 40);
  };
  tick();
});
const clean = async (p) => assert.deepEqual(await p.evaluate(() => ({ overlap: [...new Set(__bad.overlap)], gate: [...new Set(__bad.gate)] })), { overlap: [], gate: [] });
const opts = (c, extra = {}) => ({ mode: "window", cfg: c, timeout: 120000, ...extra });

describe("Bele poklade", () => {
  h.test("afternoon: three masked children at the gate, a mother, eggs in every basket, the swing going", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3, null, 30000);
    await until(p, () => __a("mother"), null, 30000);
    await until(p, () => __heldFrames().filter((f) => f === 2).length === 3, null, 30000);
    assert.equal(await p.evaluate(() => !!__box("swing").querySelector('[data-rig="use"]') && __box("swing").querySelector("[data-rig]").getAnimations().length), 1);
    await clean(p);
  }, opts(cfg("afternoon")));

  h.test("dusk: the straw burns down to embers, then both jump well over them", async (p) => {
    await install(p);
    await until(p, () => __heap() === 3, null, 30000);
    await until(p, () => __heap() === 4, null, 30000);
    await until(p, () => __a("youngman"), null, 30000);
    await until(p, () => __a("youngwoman"), null, 30000);
    await until(p, () => !__a("youngwoman"), null, 30000);
    assert.deepEqual(await p.evaluate(() => [__bad.flames, __bad.low]), [0, []]);
  }, opts(cfg("dusk", { condition: "clear-night" })));

  h.test("morning: the masks leave the fence and the children turn round masked, with baskets", async (p) => {
    await install(p);
    await until(p, () => __count("yard", "[data-mask]") === 3, null, 30000);
    await until(p, () => __kids().length === 3, null, 30000);
    await until(p, () => __count("yard", "[data-mask]") === 0, null, 30000);
    await until(p, () => __heldFrames().filter((f) => f === 0).length === 3, null, 30000);
    await clean(p);
  }, opts(cfg("morning", {}, true)));

  h.test("small hours: a mother alone hangs a second mask", async (p) => {
    await install(p);
    await until(p, () => __count("yard", "[data-mask]") === 1 && __a("mother"), null, 30000);
    await until(p, () => __count("yard", "[data-mask]") === 2, null, 30000);
    assert.equal(await p.evaluate(() => __kids().length), 0);
  }, opts(cfg("night", { condition: "clear-night" }, true)));

  h.test("dawn: straw is brought to the heap and the basket is set out", async (p) => {
    await install(p);
    await until(p, () => __heap() === 0 && __basket() === 0, null, 30000);
    await until(p, () => __basket() === 1, null, 30000);
    await until(p, () => __a("father"), null, 30000);
    await until(p, () => __heap() === 1, null, 30000);
  }, opts(cfg("dawn", {}, true)));

  h.test("evening: the masks go back on the fence, the full basket is handed over, dim embers", async (p) => {
    await install(p);
    await until(p, () => __heap() === 5, null, 30000);
    await until(p, () => __count("yard", "[data-mask]") === 3, null, 30000);
    await until(p, () => __basket() === 2, null, 30000);
    await clean(p);
  }, opts(cfg("night", { condition: "clear-night" })));

  h.test("rain: umbrellas over the visitors", async (p) => {
    await install(p);
    await until(p, () => __kids().filter((k) => k.querySelector('[data-look="umbrella"]')).length === 3, null, 30000);
  }, opts(cfg("afternoon", { condition: "rainy" })));

  h.test("a phone: two visitors and the mother, apart from each other and the gate", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 2 && __a("mother"), null, 30000);
    await until(p, () => __heldFrames().filter((f) => f === 2).length === 2, null, 30000);
    await clean(p);
  }, opts(cfg("afternoon"), { viewport: PHONE }));

  h.test("no cards: the visit along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3 && __a("mother"), null, 30000);
    const at = await p.evaluate(() => [...__kids(), __a("mother")].map((a) => ["sfFixed" in a.dataset, Math.round(innerHeight - a.getBoundingClientRect().bottom)]));
    for (const [fixed, up] of at) assert.ok(fixed && Math.abs(up) < 24, `${at}`);
    await clean(p);
  }, opts(cfg("afternoon"), { query: { tiles: "0", stack: "0" } }));
});
