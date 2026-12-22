// Abbots Bromley Horn Dance on the mock dashboard: the morning's fetching from
// the church door and the dance, the dusk's last dance and the return, the
// small hours' lantern, the figures apart and clear of the door, rain without
// umbrellas, a narrow screen and the lines along the bottom.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "horn-dance-gb";
// the demo dashboard: cards wide enough for the two lines
const DEMO = { demo: "home" };
const ON = { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", condition: "sunny", temperature: 12, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.9 && r.left >= -1 && r.right <= innerWidth + 1 && r.bottom > 0 && r.top < innerHeight;
  });
  window.__horned = () => __seen("deerman").filter((a) => parseFloat(a.style.width) === 44);
  window.__door = () => T.decor("door")[0] || null;
  window.__doorFrame = () => { const d = __door(), img = d && d.querySelector("img"); if (!img) return null; return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0; };
  window.__facing = (a) => (a.querySelector(".fl").style.transform.includes("-1") ? -1 : 1);
  // figures standing on one line that overlap (their boxes by more than 2 px)
  window.__overlaps = () => {
    const f = ["deerman", "melodeon", "triangle", "hobbyhorse"].flatMap(__seen).map((a) => a.getBoundingClientRect());
    return f.flatMap((a, i) => f.slice(i + 1).filter((b) => Math.abs(a.bottom - b.bottom) < 4 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2)).length;
  };
});
const lines = () => __horned().length === 6 && __seen("melodeon").length + __seen("triangle").length > 0;

describe("Abbots Bromley Horn Dance", () => {
  h.test("morning: the door opens, horned dancers come out, then two lines of three face each other with the musicians, apart", async (p) => {
    await install(p);
    await until(p, () => !!__door(), null, 30000);
    await until(p, () => __doorFrame() === 2, null, 30000);
    await until(p, () => __horned().length > 0, null, 30000);
    await until(p, () => !__door() && __horned().length === 6 && __seen("melodeon").length === 1 && __seen("triangle").length === 1, null, 60000);
    const got = await p.evaluate(() => {
      const six = __horned().sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      return { facing: six.map(__facing), over: __overlaps() };
    });
    assert.deepEqual(got.facing, [1, 1, 1, -1, -1, -1]);
    assert.equal(got.over, 0);
    assert.equal(await p.evaluate(() => __all("hobbyhorse").length), 1);
  }, { mode: "window", query: DEMO, cfg: cfg({ phase: "morning" }), timeout: 150000 });

  h.test("dusk: the lines dance, then the door appears, the six walk in and it shuts", async (p) => {
    await install(p);
    await until(p, lines, null, 40000);
    assert.equal(await p.evaluate(() => !!__door()), false, "no door while they dance");
    await until(p, () => __doorFrame() === 2, null, 60000);
    await until(p, () => __horned().length > 0, null, 30000);
    await until(p, () => __doorFrame() === 0 && __horned().length === 0, null, 60000);
  }, { mode: "window", query: DEMO, cfg: cfg({ phase: "dusk", rising: false, condition: "cloudy" }), timeout: 180000 });

  h.test("small hours: one man with a lantern at the shut door, clear of it, no child and no horns", async (p) => {
    await install(p);
    await until(p, () => !!__door() && __seen("deerman").length === 1, null, 40000);
    await until(p, () => {
      const a = __seen("deerman")[0], d = __door();
      if (!a || !d) return false;
      const r = a.getBoundingClientRect(), k = d.getBoundingClientRect();
      return !!a.querySelector("[data-lantern]") && (r.right <= k.left + 1 || r.left >= k.right - 1 || Math.abs(r.bottom - k.bottom) > 8);
    }, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__all("triangle").length, __horned().length, __doorFrame()]), [0, 0, 0]);
  }, { mode: "window", query: DEMO, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("evening: the shut door, dancers without horns and the hobby horse, apart", async (p) => {
    await install(p);
    await until(p, () => !!__door() && __seen("deerman").length > 1 && __seen("hobbyhorse").length === 1, null, 40000);
    assert.deepEqual(await p.evaluate(() => [__horned().length, __doorFrame()]), [0, 0]);
    await until(p, () => __overlaps() === 0, null, 15000);
  }, { mode: "window", query: DEMO, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("rain on narrow tiles: the lines along the bottom, and nobody has an umbrella", async (p) => {
    await install(p);
    await until(p, lines, null, 40000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 120000 });

  h.test("a phone: the six still dance, apart", async (p) => {
    await install(p);
    await until(p, () => __horned().length === 6, null, 60000);
    await until(p, () => __horned().length === 6 && __overlaps() === 0, null, 15000);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "afternoon" }), timeout: 150000 });

  h.test("the day of 2027 by the date", async (p) => {
    await install(p);
    await until(p, () => __all("deerman").length > 0, null, 40000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-09-06", condition: "sunny", temperature: 12, phase: "afternoon" } }, timeout: 90000 });
});
