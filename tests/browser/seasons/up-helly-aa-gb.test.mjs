// Up Helly Aa on the mock dashboard, one test per time of day: the board in
// the small hours, the squad and the galley at dawn and in the morning, the
// visit, the children's galley at dusk, the river of torches, then the chief
// off the ship before the ring throws and the ship burns, the lit hall at
// the end of the evening; rain, and a phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness(), ID = "up-helly-aa-gb";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-26", condition, phase, temperature: 4, ...o } });
const eve = cfg("clear-night", "night", { rising: false });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight;
  });
  window.__box = (id) => T.decor(id)[0] || null;
  window.__frame = () => { const b = __box("galley-fire"), img = b && [...b.querySelectorAll(".ember-f img")].pop(); if (!img) return null; return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) + 0; };
  window.__ship = () => { const b = __box("galley-fire"), el = b && b.querySelector(".ember-w"); return el ? el.getBoundingClientRect() : null; };
});
const overlapsShip = () => {
  const s = __ship(), mid = (s.left + s.right) / 2, half = s.width / 2 - 8;
  return ["guizer", "jarl"].flatMap((n) => __seen(n)).filter((a) => { const r = a.getBoundingClientRect(); return Math.abs((r.left + r.right) / 2 - mid) < half; }).length;
};

describe("up-helly-aa-gb", () => {
  h.test("small hours: the painted board and one early walker, no words", async (p) => {
    await install(p);
    await until(p, () => __box("bill-board") && __seen("walker").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __box("bill-board").textContent.trim()), "");
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("dawn: the squad marches the galley with the chief at its helm", async (p) => {
    await install(p);
    await until(p, () => __seen("galley").length === 1 && __seen("squad").length >= 3, null, 40000);
    assert.equal(await p.evaluate(() => __box("galley-fire")), null);
  }, { mode: "window", cfg: cfg("partlycloudy", "dawn", { rising: true }), timeout: 90000 });

  h.test("morning: the squad stops at the board", async (p) => {
    await install(p);
    await until(p, () => __box("bill-board") && __seen("squad").length >= 2 && __seen("galley").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("afternoon: the chief and squad meet two children at a house", async (p) => {
    await install(p);
    await until(p, () => __box("hall") && __seen("jarl").length === 1 && __seen("child").length === 2, null, 40000);
  }, { mode: "window", cfg: cfg("cloudy", "afternoon", { rising: false }), timeout: 90000 });

  h.test("dusk: children with torches behind a small galley", async (p) => {
    await install(p);
    await until(p, () => __seen("peerie").length === 1 && __seen("junior").length >= 3, null, 40000);
    assert.equal(await p.evaluate(() => __box("galley-fire")), null);
  }, { mode: "window", cfg: cfg("clear-night", "dusk", { rising: false }), timeout: 90000 });

  h.test("evening: a river of torches, then the chief steps down, the ring throws and the ship burns", async (p) => {
    await install(p);
    await until(p, () => __seen("galley").length === 1 && __seen("guizer").length >= 12, null, 40000);
    await until(p, () => __box("galley-fire") && __seen("jarl").length === 1, null, 90000);
    assert.equal(await p.evaluate(() => __frame()), 0, "the ship waits unlit");
    await until(p, () => __seen("guizer").length >= 4, null, 60000);
    assert.equal(await p.evaluate(overlapsShip), 0, "nobody on the ship or in front of it when the torches are near");
    await until(p, () => __frame() === 2 || __frame() === 3, null, 120000);
    assert.equal(await p.evaluate(overlapsShip), 0);
    assert.equal(await p.evaluate(() => getComputedStyle(__box("galley-fire").querySelector(".glow")).animationName), "none", "a held glow");
    assert.equal(await p.evaluate(() => wb.uhDate.st.lit), true);
  }, { mode: "window", cfg: eve, timeout: 300000 });

  h.test("late in the evening: embers, lit hall windows and nobody at the ship", async (p) => {
    await install(p);
    await until(p, () => wb.uhDate, null, 40000);
    await p.evaluate(() => { wb.uhDate.st = { marched: true, lit: true, blazes: 2 }; });
    await until(p, () => __box("hall") && __frame() === 4 && __seen("walker").length >= 1, null, 90000);
  }, { mode: "window", cfg: eve, timeout: 180000 });

  h.test("rain: onlookers put up umbrellas and the street shines wet", async (p) => {
    await install(p);
    await until(p, () => __box("puddles") && __seen("onlooker").some((a) => a.querySelector('[data-look="umbrella"]')), null, 60000);
  }, { mode: "window", cfg: cfg("rainy", "night", { rising: false }), timeout: 120000 });

  h.test("390 px: the river of torches behind the galley", async (p) => {
    await install(p);
    await until(p, () => __seen("galley").length === 1 && __seen("guizer").length >= 6, null, 60000);
  }, { mode: "window", viewport: PHONE, cfg: eve, timeout: 120000 });
});
