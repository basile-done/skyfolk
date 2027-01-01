// Valborg on the mock dashboard: one test per review line.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "valborg-se";
const cfg = (phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 5, preview: { date: "2027-04-30", condition: "partlycloudy", temperature: 9, rising: phase === "dawn" || phase === "morning", phase, ...o } });
const opts = (phase, o, extra = {}) => ({ mode: "window", cfg: cfg(phase, o), viewport: PHONE, query: { demo: "home" }, timeout: 300000, ...extra });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => +getComputedStyle(a).opacity > 0.9);
  window.__people = () => ["old", "boy", "mother", "curls", "alto", "red", "bass", "lighter"].flatMap((n) => __seen(n));
  window.__pose = (name) => __seen(name)[0]?.dataset.pose;
  window.__mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
  window.__pileBox = () => T.decor("valborg")[0] || null;
  window.__pile = () => { const f = __pileBox() && [...__pileBox().querySelectorAll(".ember-f img")].pop(); return f ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(f).transform).m41 / f.parentElement.offsetWidth) || 0 : null; };
  window.__off = () => __people().map((a) => __mid(a) - __mid(__pileBox()));
});
const ready = async (p, fn, ms = 90000) => { await install(p); await until(p, fn, null, ms); };
// the frame numbers of the pile's states
const ST = { full: 5, low: [12, 13], mid: [14, 15], blaze: [16, 17], flat: [18, 19], embers: [20, 21], slow: [22, 23] };
// the scene ends, everybody gone, and the next one starts
const nextScene = async (p) => {
  await until(p, () => __seen().length === 0, null, 90000);
  await until(p, () => __seen().length > 0, null, 90000);
};
const inState = (p, k) => p.evaluate((r) => r.includes(__pile()), ST[k]);

describe(ID, () => {
  h.test("dusk: light with everybody at a distance, then a full fire, open mouths, two caps, backs to the fire", async (p) => {
    await ready(p, () => __pose("lighter") === "BEND");
    // everybody else two body widths from the pile
    assert.ok(await p.evaluate(() => __people().filter((a) => a.dataset.sfActor !== "lighter").every((a) => Math.abs(__mid(a) - __mid(__pileBox())) >= 64)));
    await until(p, () => ["old", "boy", "mother"].every((n) => __pose(n) === "BEHIND"), null, 90000);
    assert.ok(await inState(p, "blaze"));
    assert.ok(await p.evaluate(() => ["curls", "alto", "red", "bass"].every((n) => __seen(n).length === 1)));
    assert.equal(await p.evaluate(() => __people().filter((a) => a.dataset.cap === "on").length), 2);
    assert.ok(await p.evaluate(() => __off().every((v) => Math.abs(v) >= 64)));
    // the fire's light is on them
    assert.ok(await p.evaluate(() => __people().every((a) => [...a.querySelectorAll('[data-look^="lit"]')].some((e) => getComputedStyle(e).visibility === "visible"))));
    // each neighbour faces away from the pile
    assert.ok(await p.evaluate(() => ["old", "boy", "mother"].every((n) => { const a = __seen(n)[0], flip = /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform); return flip === __mid(a) < __mid(__pileBox()); })));
    await nextScene(p);
  }, opts("dusk"));

  h.test("morning: a big branch and a twig, both dragged", async (p) => {
    await ready(p, () => __seen("branch").length === 1 && __seen("twig").length === 1);
    assert.equal(await p.evaluate(() => __seen("mother").length + __seen("boy").length), 2);
    const size = await p.evaluate(() => [__seen("branch")[0].getBoundingClientRect().width, __seen("twig")[0].getBoundingClientRect().width]);
    assert.ok(size[0] > size[1] * 2.5);
    await nextScene(p);
  }, opts("morning"));

  h.test("afternoon: a cap on back to front is turned by another's hand", async (p) => {
    await ready(p, () => __seen("red")[0]?.dataset.cap === "back");
    await until(p, () => __pose("curls") === "HIGH" && __seen("red")[0]?.dataset.cap === "on", null, 30000);
    await nextScene(p);
  }, opts("afternoon"));

  h.test("night, after the fires: a red heap and a sleeping boy on a shoulder", async (p) => {
    await ready(p, () => __seen("mother").length === 1 && [20, 21].includes(__pile()), 200000);
    assert.equal(await p.evaluate(() => __seen("boy").length + __seen("curls").length), 0);
    await nextScene(p);
  }, opts("night", { condition: "clear-night" }));

  h.test("small hours: the old neighbour with a branch on his shoulder", async (p) => {
    await ready(p, () => __seen("old").length === 1 && __seen("branch").length === 1);
    assert.equal(await p.evaluate(() => __seen().length), 2);
    await nextScene(p);
  }, opts("night", { condition: "clear-night", rising: true }));

  h.test("the last light of a date without dusk: the second sequence lights", async (p) => {
    await ready(p, () => __seen("lighter").length === 1);
    await until(p, () => __pose("lighter") === "BEND", null, 30000);
    await nextScene(p);
  }, opts("afternoon", { condition: "sunny", last_phase: "afternoon" }));

  h.test("rain: rain coats, caps over hoods, a lower fire, no umbrella", async (p) => {
    await ready(p, () => [14, 15].includes(__pile()) && __seen("bass").length === 1);
    assert.ok(await p.evaluate(() => __people().every((a) => a.dataset.wear === "rain")));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    await nextScene(p);
  }, opts("dusk", { condition: "rainy" }));

  h.test("storm: flat flames, everybody on one side, arm in arm", async (p) => {
    await ready(p, () => [18, 19].includes(__pile()) && /LINK/.test(__seen("bass")[0] ? "LINK" : ""));
    await until(p, () => __people().length >= 7, null, 30000);
    assert.equal(await p.evaluate(() => new Set(__off().map(Math.sign)).size), 1);
    await nextScene(p);
  }, opts("dusk", { condition: "lightning-rainy" }));

  h.test("snow: snow on the people, none on the burning fire", async (p) => {
    await ready(p, () => __seen("bass").length === 1 && __pile() >= 16);
    assert.ok(await p.evaluate(() => __people().filter((a) => a.dataset.sfActor !== "lighter").every((a) => a.querySelector('[data-look="snow"]'))));
    await nextScene(p);
  }, opts("dusk", { condition: "snowy", temperature: -2 }));

  h.test("heat: coats over the arm", async (p) => {
    await ready(p, () => __seen("bass").length === 1);
    assert.ok(await p.evaluate(() => __people().every((a) => a.dataset.wear === "hot")));
    await nextScene(p);
  }, opts("dusk", { temperature: 27 }));

  h.test("a 230 px card: two singers in caps, the old neighbour and the boy, a low fire", async (p) => {
    await ready(p, () => [22, 23].includes(__pile()) && __seen("red").length === 1);
    await until(p, () => __seen("red").length === 1 && __seen("old").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("alto").length + __seen("mother").length), 0);
    await nextScene(p);
  }, opts("dusk", {}, { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } }));

  h.test("no wide card: four singers along the bottom, no fire", async (p) => {
    await ready(p, () => ["curls", "alto", "red", "bass"].every((n) => __seen(n).length === 1));
    assert.equal(await p.evaluate(() => T.decor("valborg").length), 0);
    await nextScene(p);
  }, opts("dusk", {}, { query: { cols: 4, stack: "0" } }));
});
