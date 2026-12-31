// Memorial Day on the mock dashboard: each review link's picture read from the
// page (the flag, the stones, who is there and how they stand), the two parts
// of the afternoon, the weather and the place without a wide card. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "memorial-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-31", temperature: 18, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx), ...o });
// What is on screen now.
const read = () => {
  const root = document.querySelector("#skyfolk-show");
  const place = document.querySelector('[data-sf-decor="md-place"]') || root?.querySelector('[data-md="bottom"]');
  const all = (s) => [...(place ? place.querySelectorAll(s) : [])];
  const flag = all('[data-md="flag"]')[0];
  const people = [...(root ? root.querySelectorAll("[data-sf-actor]") : [])].filter((a) => a.dataset.pose && +getComputedStyle(a).opacity > 0.6)
    .map((a) => ({ who: a.dataset.sfActor, pose: a.dataset.pose, wear: a.dataset.wear, x: a.getBoundingClientRect().left + a.offsetWidth / 2, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) }));
  return {
    place: !!place, pole: all('[data-md="pole"]').length, stones: all('[data-md="stone"]').length, small: all('[data-md="small"]').length, flowers: all('[data-md="flowers"]').length,
    one: all('[data-md="one"]').length, caps: all('[data-md="cap"]').length, drops: all('[data-md="drop"]').length, bench: all('[data-md="bench"]').length, lantern: all('[data-md="lantern"]').length,
    flag: flag ? { f: flag.dataset.f, fy: +flag.dataset.fy } : null, poleH: all('[data-md="pole"]')[0]?.offsetHeight || 0,
    bag: !!root?.querySelector('[data-sf-actor="bag"]'), umbrella: !!root?.querySelector('[data-look="umbrella"]'), breath: !!root?.querySelector('[data-md="breath"]'), people,
  };
};
// Wait until the picture fits `ok` (a function of what read() gives, as source).
const see = (p, ok, timeout = 60000) => until(p, `(() => { const s = (${read})(); return (${ok})(s) ? s : null; })()`, null, timeout).then(() => p.evaluate(read));
const who = (s, n) => s.people.find((a) => a.who === n);

describe("Memorial Day", () => {
  h.test("morning: a flag planted before a stone, flowers, the poppy, half-staff", async (p) => {
    const a = await see(p, (s) => s.people.some((x) => x.who === "boy" && x.pose === "kPush"));
    assert.deepEqual([a.stones, a.small, a.pole, a.bench], [5, 2, 1, 1]);
    assert.ok(a.flag.fy < a.poleH * 0.75, "half-staff");
    // the graves stand behind the line the two walk and kneel on
    assert.ok(await p.evaluate(() => { const d = document.querySelector('[data-sf-decor="md-place"]'), low = (e) => e.getBoundingClientRect().bottom; return [...d.querySelectorAll('[data-md="flowers"], [data-md="small"], [data-md="stone"]')].every((e) => low(e) <= low(d.querySelector('[data-md="bench"]')) - 6); }), "behind the line of feet");
    await see(p, (s) => s.small === 3 && s.flowers === 2);
    const b = await see(p, (s) => s.flowers === 3 && s.people.some((x) => x.who === "woman" && x.pose === "rest"));
    assert.ok(!b.umbrella);
    await see(p, (s) => s.people.some((x) => x.who === "woman" && x.looks.includes("poppy")));
  }, view({}));
  h.test("dawn: the old man hoists it to the top, both hands on the rope, lowers it to the middle and stands", async (p) => {
    await see(p, (s) => s.flag && s.flag.fy >= s.poleH - 8 && s.people.some((x) => x.pose.startsWith("rope")));
    const s = await see(p, (s) => s.flag && s.flag.fy < s.poleH * 0.75 && s.people.some((x) => x.who === "man" && x.pose === "stand"));
    assert.equal(s.small, 0);
  }, view({ phase: "dawn" }));
  h.test("noon: the flag rises while two look up", async (p) => {
    await see(p, (s) => s.people.some((x) => x.who === "boy" && x.pose === "shade") && s.people.some((x) => x.who === "woman" && x.pose === "up"));
    const s = await see(p, (s) => s.flag && s.flag.fy >= s.poleH - 8);
    assert.equal(s.small, 5);
  }, view({ phase: "afternoon", rising: false }, { cfg: { ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-31", temperature: 18, condition: "sunny", phase: "afternoon", rising: false, noon: true } } }));
  h.test("afternoon: three stand still with a bag on the ground, then one flower and the bench", async (p) => {
    const s = await see(p, (s) => s.people.filter((x) => /bow|Bow/.test(x.pose)).length >= 2 && s.bag);
    assert.equal(s.people.length, 3);
    await see(p, (s) => s.one === 1 && s.people.some((x) => x.who === "young" && x.pose === "sit"), 90000);
    // the flower stays when the next sequence starts, behind the line of feet
    await see(p, (s) => s.people.length === 3 && s.people.some((x) => x.who === "boy"), 90000);
    assert.equal((await p.evaluate(read)).one, 1);
    assert.ok(await p.evaluate(() => { const d = document.querySelector('[data-sf-decor="md-place"]'), low = (e) => e.getBoundingClientRect().bottom; return low(d.querySelector('[data-md="one"]')) <= low(d.querySelector('[data-md="bench"]')) - 6; }), "behind the line of feet");
  }, view({ phase: "afternoon", rising: false }));
  h.test("dusk: the flag comes down into the boy's arms, is folded and carried off", async (p) => {
    const s = await see(p, (s) => s.flag && s.flag.fy < 60 && s.people.some((x) => x.who === "boy" && x.pose === "catch"));
    assert.ok(s.flag.fy > 28, "off the ground");
    await see(p, (s) => !s.flag && s.people.some((x) => x.who === "man" && x.pose.startsWith("a")));
  }, view({ phase: "dusk", rising: false }));
  h.test("night: a lantern, a bare pole, five stones with flags", async (p) => {
    const s = await see(p, (s) => s.lantern === 1 && s.people.some((x) => x.pose === "sit"));
    assert.deepEqual([s.flag, s.small, s.flowers], [null, 5, 5]);
  }, view({ phase: "night", rising: false, condition: "clear-night" }));
  h.test("small hours: nothing before the stones", async (p) => {
    const s = await see(p, (s) => s.people.length === 1);
    assert.deepEqual([s.flag, s.stones, s.small, s.flowers], [null, 5, 0, 0]);
  }, view({ phase: "night", rising: true, condition: "clear-night" }));
  h.test("rain: dark coats with hoods, a limp flag, drops, no umbrella", async (p) => {
    const s = await see(p, (s) => s.people.length === 2);
    assert.deepEqual([s.flag.f, s.umbrella, ...s.people.map((x) => x.wear)], ["limp", false, "rain", "rain"]);
    assert.ok(s.drops > 0);
  }, view({ condition: "rainy" }));
  h.test("strong wind: the flag straight out", async (p) => {
    const s = await see(p, (s) => s.people.length === 2);
    assert.equal(s.flag.f, "straight");
  }, view({ condition: "windy" }));
  h.test("snow at -2: caps on the stones, breath, a hand brushes one off", async (p) => {
    const a = await see(p, (s) => s.people.some((x) => x.pose === "brushB"));
    assert.equal(a.caps, 5);
    assert.ok(a.people.every((x) => x.wear === "cold" && x.looks.includes("snow")));
    await see(p, (s) => s.caps === 4);
    await see(p, (s) => s.breath);
  }, view({ condition: "snowy", temperature: -2 }));
  h.test("29 degrees: the old man's jacket over his arm, a limp flag", async (p) => {
    const s = await see(p, (s) => s.people.some((x) => x.who === "man"), 120000);
    assert.equal(who(s, "man").wear, "hot");
    assert.equal(s.flag.f, "limp");
  }, view({ phase: "afternoon", rising: false, temperature: 29 }));
  h.test("no wide card: the pole and three stones at the bottom of the screen", async (p) => {
    const s = await see(p, (s) => s.people.length === 2);
    assert.deepEqual([s.stones, s.pole, s.bench], [3, 1, 0]);
  }, view({}, { query: { cols: "4", stack: "0" } }));
  h.test("stopped halfway (the tab hidden, then back): no errors, and it plays again", async (p) => {
    await see(p, (s) => s.people.length === 2);
    for (const hidden of [true, false]) {
      await p.evaluate((v) => { Object.defineProperty(document, "hidden", { configurable: true, get: () => v }); Object.defineProperty(document, "visibilityState", { configurable: true, get: () => (v ? "hidden" : "visible") }); document.dispatchEvent(new Event("visibilitychange")); }, hidden);
      await p.waitForTimeout(2500);
    }
    await see(p, (s) => s.people.length >= 1);
    assert.deepEqual(p.errs, []);
  }, view({}));
});
