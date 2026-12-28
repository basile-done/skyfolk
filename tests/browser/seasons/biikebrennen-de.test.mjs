// Biikebrennen on the mock dashboard: one test per review line.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "biikebrennen-de";
const DATES = { lead: "2027-02-20", day: "2027-02-21", after: "2027-02-22" };
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { date: DATES[part], condition, phase, temperature: 4, rising: false, ...o } });
const opts = (...a) => ({ mode: "window", cfg: cfg(...a), viewport: PHONE, query: { demo: "home" }, timeout: 150000 });
const install = (p) => p.evaluate(() => {
  const shift = (img) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
  window.__box = (id = "biike") => T.decor(id)[0] || null;
  window.__pile = () => { const f = __box() && [...__box().querySelectorAll(".ember-f img")].pop(); return f ? shift(f) : null; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__looks = (look, name) => __seen(name).filter((a) => a.querySelector(`[data-look="${look}"]`));
  window.__frames = (name) => __seen(name).map((a) => shift(a.querySelector(".fr img.st")));
  window.__mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
  window.__side = () => __seen().map((a) => Math.sign(__mid(a) - __mid(__box())));
});
const ready = async (p, fn, ms = 60000) => { await install(p); await until(p, fn, null, ms); };
const all = (p, fn) => p.evaluate(fn);

describe(ID, () => {
  h.test("night: a sea, a burning heap, four upwind and two torches", async (p) => {
    await ready(p, () => __pile() >= 18 && __pile() <= 19 && __seen("villager").length === 4);
    assert.ok(await all(p, () => !!__box().querySelector('[data-k="sea"] [data-k="surf"]')));
    assert.equal(await all(p, () => __looks("torch").length), 2);
    assert.equal(await all(p, () => new Set(__side()).size), 1);
  }, opts("day", "clear-night", "night"));

  h.test("night: an unlit heap, the speaker with marks at his mouth, the child; then a raised arm and two torches at the foot", async (p) => {
    await ready(p, () => __looks("mark", "speaker").length === 1);
    assert.equal(await all(p, () => __pile()), 3);
    assert.equal(await all(p, () => __seen("child").length), 1);
    await until(p, () => __looks("call", "speaker").length === 1 && __frames("speaker")[0] === 13, null, 30000);
    await until(p, () => __frames("villager").filter((f) => f === 7).length === 2, null, 30000);
    assert.equal(await all(p, () => __looks("torch").length), 2); // held low, to the foot
    // side by side with clear room, both near the heap; the speaker stands off
    assert.ok(await all(p, () => {
      const heap = __mid(__box()), v = __seen("villager").filter((a) => a.querySelector('[data-look="torch"]')).map((a) => Math.abs(__mid(a) - heap)).sort((a, b) => a - b);
      return v[1] - v[0] >= 20 && Math.abs(__mid(__seen("speaker")[0]) - heap) - v[1] >= 24;
    }));
    await until(p, () => __pile() >= 12, null, 30000);
    assert.equal(await all(p, () => __looks("torch").length), 2);
  }, opts("day", "clear-night", "night"));

  h.test("afternoon: the child runs round the heap; the heap stays", async (p) => {
    await ready(p, () => __seen("child").some((a) => /inset\([^)]*[1-9]/.test(getComputedStyle(a).clipPath)));
    await until(p, () => __seen("child").length === 0, null, 40000);
    assert.ok(await all(p, () => +getComputedStyle(__box().querySelector(".ember-f")).opacity > 0.9));
  }, opts("day", "partlycloudy", "afternoon"));

  h.test("afternoon: nobody shares a place and every hand is in a pocket", async (p) => {
    await ready(p, () => __seen("villager").length === 4 && __frames("villager").every((f) => f === 16));
    await until(p, () => __seen("child").length === 1 && __frames("child")[0] === 16, null, 30000);
    assert.ok(await all(p, () => { const x = __seen().map(__mid).sort((a, b) => a - b); return x.every((v, i) => !i || v - x[i - 1] >= 20); }));
  }, opts("day", "partlycloudy", "afternoon"));

  h.test("dusk: a file with torches, the heap dark", async (p) => {
    await ready(p, () => __looks("torch").length === 4);
    assert.equal(await all(p, () => __pile()), 3);
  }, opts("day", "partlycloudy", "dusk"));

  h.test("20 February dawn: a builder pushes a bundle into a low heap", async (p) => {
    await ready(p, () => __seen("bundle").length === 1);
    assert.equal(await all(p, () => __pile()), 0);
    await until(p, () => __seen("bundle").length === 1 && /inset\(/.test(getComputedStyle(__seen("bundle")[0]).clipPath), null, 30000);
    await until(p, () => __pile() === 1 && __seen("bundle").length === 0, null, 30000);
  }, opts("lead", "sunny", "dawn", { rising: true }));

  h.test("20 February morning: a fir is dragged in, then laid on by two", async (p) => {
    await ready(p, () => __seen("fir").length === 1);
    await until(p, () => __seen("builder").length === 2, null, 30000);
    // laid on the flank: the fir rests, with a builder at each end, before the heap takes it
    await until(p, () => __pile() === 2 && __seen("fir").length === 1, null, 40000);
    assert.ok(await all(p, () => { const x = __mid(__seen("fir")[0]), m = __seen("builder").map((a) => __mid(a) - x); return m.length === 2 && m[0] * m[1] < 0; }));
  }, opts("lead", "sunny", "morning", { rising: true }));

  h.test("20 February afternoon: the finished heap and a boot pushing a branch in", async (p) => {
    await ready(p, () => __pile() === 3);
    await until(p, () => __frames("builder").includes(17) && __seen("twig").length === 1, null, 60000);
    await until(p, () => __seen("builder").some((a) => /inset\([^)]*[1-9]/.test(getComputedStyle(a).clipPath)), null, 30000); // behind the heap on the way back
  }, opts("lead", "sunny", "afternoon"));

  h.test("night, later: a low red heap with two people, then the supper with no cups", async (p) => {
    await ready(p, () => __pile() >= 18, 90000);
    await p.evaluate(() => { window.__sizes = []; setInterval(() => __sizes.push(__pile()), 200); });
    await until(p, () => __pile() >= 20 && __pile() <= 21 && __seen("villager").length === 2, null, 90000);
    // it burns down through a middle size
    assert.ok(await all(p, () => [24, 26].every((n) => window.__sizes.some((f) => f === n || f === n + 1))));
    await until(p, () => !!__box("supper"), null, 60000);
    assert.equal(await all(p, () => __box("supper").querySelectorAll("img").length), 1); // the table, the bowl drawn in the hands
    await until(p, () => __box("supper").querySelector(".bk-table img").style.transform !== "translateX(0px)", null, 20000);
  }, opts("day", "clear-night", "night"));

  h.test("22 February morning: ash, a grown-up and a child, a stick in the ash, a cone", async (p) => {
    await ready(p, () => __looks("stick", "child").length === 1);
    assert.equal(await all(p, () => __pile()), 22);
    assert.equal(await all(p, () => __seen("villager").length), 1);
    await until(p, () => __looks("cone", "child").length === 1, null, 30000);
  }, opts("after", "sunny", "morning", { rising: true }));

  h.test("wind: the flames lean away from the people", async (p) => {
    await ready(p, () => __pile() >= 18 && __seen("villager").length >= 2);
    const [side, lean] = await all(p, () => [__side()[0], new Set(__side()).size]);
    assert.equal(lean, 1);
    assert.equal(side, 1);
  }, opts("day", "windy", "night"));

  h.test("rain: umbrellas in free hands only; a first flame goes out, a second takes", async (p) => {
    await ready(p, () => __looks("umbrella").length >= 3);
    assert.equal(await all(p, () => __looks("torch").filter((a) => a.querySelector('img[data-look="umbrella"]')).length), 0);
    await until(p, () => __pile() === 12 || __pile() === 13, null, 30000);
    await until(p, () => __pile() === 3, null, 10000);
    await until(p, () => __pile() >= 18, null, 30000);
  }, opts("day", "rainy", "night"));

  h.test("snow: a white heap, then a dark ring round the fire", async (p) => {
    await ready(p, () => __pile() === 7);
    await until(p, () => !!__box().querySelector('[data-k="ring"]'), null, 40000);
    // wider than the heap on both sides
    await until(p, () => __box().querySelector('[data-k="ring"]').getBoundingClientRect().width >= 1.4 * 112 * +(__box().querySelector(".ember-w").style.transform.match(/[\d.]+/) || [1])[0], null, 15000);
  }, opts("day", "snowy", "night", { temperature: -3 }));

  h.test("fog: a soft glow, no surf", async (p) => {
    await ready(p, () => __pile() >= 18);
    assert.equal(await all(p, () => __box().querySelector('[data-k="surf"]')), null);
    await until(p, () => +getComputedStyle(__box().querySelector('[data-k="fog"]')).opacity === 1, null, 20000);
    assert.equal(await all(p, () => __seen("villager").length), 4); // the heap on its card, not the walk along the bottom
  }, opts("day", "fog", "night"));

  h.test("phone width at dusk with no wide card: four torches along the bottom, no fire", async (p) => {
    await ready(p, () => __looks("torch").length === 4);
    assert.equal(await all(p, () => __box()), null);
    assert.ok(await all(p, () => __seen().every((a) => a.getBoundingClientRect().bottom > innerHeight - 40)));
  }, { ...opts("day", "partlycloudy", "dusk"), viewport: PHONE, query: { cols: 4, stack: "0" } });
});
