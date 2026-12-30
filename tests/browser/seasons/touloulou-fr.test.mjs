// Carnaval de Guyane on the mock dashboard: one test for each review link
// (what the picture shows, read from the actors' marks), and the stops.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "touloulou-fr";
const view = (day, date, wx = {}, more = {}) => ({
  mode: "window", viewport: PHONE, timeout: 150000,
  cfg: { ...only(ID), seasonal_preview: `${ID}:${day}`, preview: { date, condition: "partlycloudy", phase: "night", rising: false, temperature: 24, ...wx } },
  ...more,
});
// What is on the stage now, the glimpses kept in window.__seen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const list = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.6).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, x: r.left + r.width / 2, h: r.height, f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1, ...a.dataset, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), fixed: "sfFixed" in a.dataset, worn: new Set([...a.querySelectorAll("img.st")].map((i) => getComputedStyle(i).transform)).size < 2 };
    });
    __rec.push({ list, puffs: root.children.length, umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 100);
});
const all = (s, n) => s.list.filter((a) => a.n === n);
// Waits for a moment where `ok(state)` holds; → that state.
const moment = async (p, ok, ms = 60000) => {
  await install(p);
  await until(p, `(() => { const all = ${all}; return __rec.some((s) => (${ok})(s, all)); })()`, null, ms);
  return p.evaluate(`(() => { const all = ${all}; return __rec.find((s) => (${ok})(s, all)); })()`);
};
// The scene ends, the stage empties, and the next one starts.
const again = async (p) => {
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 100000);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 60000);
};
const sat = "2027-02-06", sun = "2027-02-07";
const NIGHT = () => view("lead:1", sat);

describe("Carnaval de Guyane", () => {
  h.test("1: a gloved hand held out to a man", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").some((a) => a.beat === "offer") && all(s, "man").length);
    const her = all(s, "touloulou")[0];
    assert.ok(all(s, "man").some((m) => Math.abs(m.x - her.x) < 40));
    assert.equal(her.f, 5);
    await again(p);
  }, NIGHT());
  h.test("2: two couples dancing, the lamps, the band", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").filter((a) => a.f === 8 || a.f === 9).length === 2 && all(s, "man").length === 2);
    for (const n of ["lamps", "drummer", "horn", "floor"]) assert.equal(all(s, n).length, 1, n);
    await until(p, () => __rec.some((s) => s.list.filter((a) => a.n === "man" && a.wonder && a.f >= 16).length === 2), null, 30000);
    assert.deepEqual(all(s, "touloulou").map((a) => a.tone).sort(), ["plum", "turq"]);
    await again(p);
  }, NIGHT());
  h.test("3: a finger at the veil, then he looks after her", async (p) => {
    await moment(p, (s, all) => all(s, "touloulou").some((a) => a.beat === "finger" && a.f === 7), 90000);
    await until(p, () => __rec.some((s) => s.list.some((a) => a.n === "man" && a.beat === "after")), null, 60000);
    assert.ok(await p.evaluate(() => __rec.some((s) => s.list.some((a) => a.n === "touloulou" && a.turn && a.hand))), "they turn, hand in hand");
    await again(p);
  }, NIGHT());
  h.test("4: something small held up", async (p) => {
    const s = await moment(p, (s, all) => all(s, "friend").some((a) => a.charm === "up" && a.f === 10));
    assert.equal(all(s, "friend").length, 3);
    assert.equal(all(s, "table").length, 1);
    await again(p);
  }, view("lead:0", "2027-02-05", { phase: "morning", rising: true }));
  h.test("5: a Touloulou at the lit doorway", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").some((a) => a.f === 10) && all(s, "door").length);
    assert.ok(Math.abs(all(s, "touloulou")[0].x - all(s, "door")[0].x) < 20);
    assert.equal(all(s, "man").length, 1);
    await again(p);
  }, view("lead:0", "2027-02-05", { phase: "dusk" }));
  h.test("6: a gloved hand from behind the curtain, the hem half pinned", async (p) => {
    const s = await moment(p, (s, all) => all(s, "hand").some((a) => a.out === "1"));
    assert.equal(all(s, "stand")[0].hem, "half");
    assert.equal(all(s, "curtain").length, 1);
    assert.equal(all(s, "seamstress").length, 1);
    await again(p);
  }, view("lead:1", sat, { phase: "morning", rising: true }));
  h.test("the hem is pinned all round in the afternoon", async (p) => {
    const s = await moment(p, (s, all) => all(s, "stand").length);
    assert.equal(all(s, "stand")[0].hem, "all");
    await again(p);
  }, view("lead:1", sat, { phase: "afternoon" }));
  h.test("7: shoes in the hand", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").length);
    assert.equal(all(s, "touloulou")[0].walk, "shoes");
    await again(p);
  }, view("lead:1", sat, { phase: "dawn", rising: true }));
  h.test("8: a Touloulou curtsies to two children, who curtsy back", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").some((a) => a.curtsy === "deep"), 90000);
    assert.equal(all(s, "child").length, 2);
    const her = all(s, "touloulou").find((a) => a.curtsy);
    for (const k of all(s, "child")) assert.ok(k.x - her.x > 20, "the children stand clear of her");
    assert.equal(all(s, "drummer").length, 1, "the band waits for her");
    await until(p, () => __rec.some((s) => s.list.filter((a) => a.n === "child" && a.curtsy).length === 2), null, 30000);
    await again(p);
  }, view("day:0", sun, { phase: "afternoon", condition: "sunny" }));
  h.test("9: a tall bride, a short groom, rice; the man who catches turns red", async (p) => {
    const s = await moment(p, (s, all) => all(s, "child").some((a) => a.rice) && all(s, "bride").length);
    assert.ok(all(s, "bride")[0].h > all(s, "groom")[0].h);
    await until(p, () => __rec.some((s) => s.list.some((a) => a.n === "catcher" && a.red)), null, 60000);
    await again(p);
  }, view("day:1", "2027-02-08", { phase: "afternoon", condition: "sunny" }));
  h.test("10: three in red and black, fans open", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").filter((a) => a.fan === "open").length === 3);
    assert.ok(all(s, "touloulou").every((a) => a.tone === "red"));
    await again(p);
  }, view("day:2", "2027-02-09", { phase: "morning", rising: true }));
  h.test("11: at Tuesday's ball the dresses are red and black", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").length === 2);
    assert.ok(all(s, "touloulou").every((a) => a.tone === "red"));
    await again(p);
  }, view("day:2", "2027-02-09"));
  h.test("12: King Vaval's paper crown set straight", async (p) => {
    const s = await moment(p, (s, all) => all(s, "vaval").some((a) => a.crown === "straight") && all(s, "touloulou").some((a) => a.crown), 90000);
    assert.equal(all(s, "vaval").length, 1);
    assert.equal(all(s, "touloulou").length, 3);
    assert.ok(all(s, "touloulou").every((a) => a.tone === "mourn"));
    await again(p);
  }, view("day:3", "2027-02-10", { phase: "morning", rising: true }));
  h.test("13: the drummer and the horn player under a lamp", async (p) => {
    const s = await moment(p, (s, all) => all(s, "horn").length && all(s, "drummer").length);
    assert.equal(all(s, "door")[0].lamp, "lit");
    await again(p);
  }, view("day:1", "2027-02-08", { rising: true }));
  h.test("14: rain: clear capes, no umbrella", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").length >= 2);
    assert.ok(all(s, "touloulou").every((a) => a.looks.includes("cape") && a.walk === "lift"));
    assert.ok(!s.umbrella);
    await until(p, () => __rec.some((s) => s.list.some((a) => a.n === "touloulou" && a.hop)), null, 60000);
    await again(p);
  }, view("day:0", sun, { phase: "afternoon", condition: "rainy" }));
  h.test("15: strong wind: skirts and veils to one side", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").length >= 2);
    assert.ok(all(s, "touloulou").every((a) => a.wind === "1"));
    await again(p);
  }, view("day:0", sun, { phase: "afternoon", condition: "windy" }));
  h.test("16: snow: snow on hoods, breath", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").length >= 2);
    assert.ok(all(s, "touloulou").every((a) => a.looks.includes("snow") && a.looks.includes("shawl")));
    await until(p, () => document.querySelector("#skyfolk-show").children.length > document.querySelectorAll("#skyfolk-show [data-sf-actor]").length, null, 20000);
    await until(p, () => __rec.some((s) => s.list.some((a) => a.curtsy === "deep" && a.f === 23)), null, 90000);
    assert.ok(await p.evaluate(() => __rec.every((s) => s.list.every((a) => a.worn))), "snow and shawl take the body's frame");
    await again(p);
  }, view("day:0", sun, { phase: "afternoon", condition: "snowy", temperature: -2 }));
  h.test("17: no wide card: one couple dances along the bottom", async (p) => {
    const s = await moment(p, (s, all) => all(s, "touloulou").some((a) => a.f === 8 || a.f === 9));
    assert.equal(all(s, "touloulou").length, 1);
    assert.equal(all(s, "man").length, 1);
    assert.ok(s.list.every((a) => a.fixed));
    assert.equal(all(s, "drummer").length, 0);
    await again(p);
  }, view("lead:1", sat, {}, { query: { cols: 4, stack: "0" } }));
  h.test("the farewell is wheeled off to the end without an error", async (p) => {
    const stopped = [];
    p.on("console", (m) => { if (/stopped with an error/.test(m.text())) stopped.push(m.text()); });
    await moment(p, (s, all) => all(s, "drummer").some((a) => a.turn === "1"), 100000);
    await p.waitForTimeout(8000);
    assert.deepEqual(stopped, []);
    await again(p);
  }, view("day:3", "2027-02-10", { phase: "morning", rising: true }));
  h.test("a scroll halfway through a parade stops it without an error", async (p) => {
    await moment(p, (s, all) => all(s, "touloulou").length);
    await p.mouse.wheel(0, 300);
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 20000);
    await p.waitForTimeout(3000);
  }, view("day:0", sun, { phase: "afternoon", condition: "sunny" }));
});
