// Mummers Parade on the mock dashboard, one test a review link: the band and
// its turn, the comic and the boy, the fancy, the dawn at the door, the
// feather that springs up, the night party, each weather's change and the
// walk along the bottom of a screen with no wide card. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mummers-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-01", temperature: 3, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 240000, cfg: cfg(wx), ...o });
const noon = { phase: "afternoon", rising: false };

// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.players = (s) => s.actors.filter((a) => ["banjo", "sax", "acc"].includes(a.who));
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const house = document.querySelector('[data-sf-decor="mm-house"] [data-house]'), loose = document.querySelector('[data-sf-decor="mm-house"] [data-loose]');
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect();
      return { who: a.dataset.who, sheet: a.dataset.sheet, f: +a.dataset.f, x: r.left + r.width / 2, y: r.bottom, w: r.width, fixed: "sfFixed" in a.dataset, snow: !!a.querySelector('[data-look="snow"]'), lean: (a.querySelector(".sq").style.transform || "") };
    });
    __rec.push({
      scene: root.dataset.scene, beat: +root.dataset.beat, actors,
      door: house && +house.dataset.door, awn: house && +house.dataset.awn, lit: house && +house.dataset.lit,
      racks: document.querySelectorAll('[data-sf-decor="mm-house"] [data-rackfan]').length, loose: loose ? +loose.dataset.loose : null,
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
      puffs: root.querySelectorAll(".mm-breath").length, bell: root.querySelectorAll(".mm-bellpuff").length, notes: root.querySelectorAll(".mm-note").length,
      prints: document.querySelectorAll("#skyfolk-decor [data-sf-weather]").length,
    });
  }, 100);
});
// wait for a sample that test(s) accepts → that sample
const sample = async (p, test, ms = 60000) => {
  await until(p, (src) => { const f = eval(src); window.__hit = __rec.find(f); return !!window.__hit; }, `(${test})`, ms);
  return p.evaluate(() => __hit);
};
const of = (s, who) => s.actors.filter((a) => a.who === who);
const players = (s) => s.actors.filter((a) => ["banjo", "sax", "acc"].includes(a.who));
const bare = (s) => players(s).every((a) => !a.sheet.includes("Fan"));
const all = (p) => p.evaluate(() => __rec);
// the sequence ends with an empty stage, and the next one starts
const nextStarts = (p) => until(p, () => { const i = __rec.findIndex((s, i) => i > 0 && !s.actors.length && __rec[i - 1].actors.length); return i >= 0 && __rec.slice(i).some((s) => s.actors.length); }, null, 120000);

describe("Mummers Parade", () => {
  h.test("morning, beat 1 and 2: three in feather fans strut in, high knees, then face us and sway one way", async (p) => {
    await install(p);
    const one = await sample(p, (s) => s.beat === 1 && s.actors.filter((a) => a.sheet && a.sheet.endsWith("FanPlay")).length === 3);
    assert.deepEqual(players(one).map((a) => a.sheet).sort(), ["accFanPlay", "banjoFanPlay", "saxFanPlay"]);
    await sample(p, (s) => s.beat === 1 && s.actors.some((a) => a.f === -1));
    const two = await sample(p, (s) => s.beat === 2 && s.actors.filter((a) => a.f === 5).length === 3);
    const xs = players(two).map((a) => a.x).sort((a, b) => a - b);
    assert.ok(xs[1] - xs[0] >= 60 && xs[2] - xs[1] >= 60, `${xs}`);
    assert.ok(new Set(players(two).map((a) => Math.round(a.y))).size === 1, "side by side");
    await sample(p, (s) => s.beat === 2 && s.actors.filter((a) => a.f === 6).length === 3);
    await sample(p, (s) => s.beat === 3 && s.actors.some((a) => a.f === 8));
    await sample(p, (s) => s.beat === 4 && s.actors.some((a) => a.who === "boy" && a.f !== 0));
    assert.ok((await all(p)).every((s) => !s.umbrella && s.door == null), "no rain umbrella, no clubhouse");
    await nextStarts(p);
  }, view({}));

  h.test("afternoon: the comic's three tiers and the boy's knee, then the great costume", async (p) => {
    await install(p);
    const two = await sample(p, (s) => s.beat === 2 && s.actors.some((a) => a.who === "comic" && a.f === 5) && s.actors.some((a) => a.who === "boy" && (a.f === 1 || a.f === 10)));
    assert.equal(of(two, "comic")[0].sheet, "comic");
    await sample(p, (s) => s.scene === "comic" && s.actors.some((a) => a.who === "comic" && a.f === 8));
    const wide = await sample(p, (s) => s.scene === "fancy" && s.actors.some((a) => a.who === "boy" && a.f === 5), 90000);
    const tail = of(wide, "plumes")[0], boy = of(wide, "boy")[0];
    assert.ok(tail.w > boy.w * 1.6, `${tail.w} ${boy.w}`);
    assert.equal(of(wide, "fancy").length, 1);
  }, view(noon));

  h.test("dawn: the fan goes on, the feathers meet the lintel, he ducks in and comes out with his horn", async (p) => {
    await install(p);
    await sample(p, (s) => s.racks === 2 && s.actors.some((a) => a.who === "banjo" && a.sheet === "banjo"));
    await sample(p, (s) => s.actors.some((a) => a.who === "banjo" && a.sheet === "banjoFan"));
    const bump = await sample(p, (s) => s.beat === 2 && s.door === 1 && s.actors.some((a) => a.who === "sax" && a.f === 14));
    assert.equal(bump.door, 1);
    await sample(p, (s) => s.beat === 3 && s.actors.some((a) => a.who === "sax" && a.f === 10));
    await sample(p, (s) => s.actors.some((a) => a.who === "sax" && a.sheet === "saxFanPlay"));
    await nextStarts(p);
  }, view({ phase: "dawn" }));

  h.test("small hours: the lamp lit, three fans on the rack, the feather springs up again, a shrug", async (p) => {
    await install(p);
    await sample(p, (s) => s.racks === 3 && s.lit === 1 && s.loose === 0);
    await sample(p, (s) => s.loose === 2 && s.actors.some((a) => a.who === "acc" && a.f === 16));
    await sample(p, (s) => s.beat >= 4 && s.loose === 0);
    await sample(p, (s) => s.actors.some((a) => a.who === "acc" && a.f === 17));
    await nextStarts(p);
  }, view({ condition: "clear-night", phase: "night" }));

  h.test("night: a dance at the lit clubhouse, the boy with the hat over his eyes", async (p) => {
    await install(p);
    await sample(p, (s) => s.lit === 1 && s.actors.some((a) => a.who === "gran" && a.f === 3) && s.actors.some((a) => a.who === "comic" && a.f === 12));
    const slip = await sample(p, (s) => s.actors.some((a) => a.who === "boy" && a.f === 8));
    assert.ok(of(slip, "boy")[0].sheet.startsWith("boyOrange"));
    assert.equal(of(slip, "comic")[0].sheet, "comicBare");
    assert.ok(bare(slip) && slip.racks === 3);
    await sample(p, (s) => s.actors.some((a) => a.who === "boy" && a.f === 9));
    await nextStarts(p);
  }, view({ condition: "clear-night", phase: "night", rising: false }));

  h.test("rain: under the awning, one hand held out, no rain umbrella", async (p) => {
    await install(p);
    const hand = await sample(p, (s) => s.awn === 0 && s.actors.some((a) => a.who === "comic" && a.f === 9));
    assert.equal(hand.scene, "wait");
    assert.ok(bare(hand) && players(hand).length === 3);
    await p.waitForSelector(".mm-drop", { state: "attached" });
    await p.waitForSelector(".mm-splash", { state: "attached" });
    await sample(p, (s) => s.actors.some((a) => a.who === "comic" && a.f === 10));
    assert.ok((await all(p)).every((s) => !s.umbrella));
    await nextStarts(p);
  }, view({ condition: "rainy" }));

  h.test("storm: close to the wall, the awning flaps, nobody plays", async (p) => {
    await install(p);
    await sample(p, (s) => s.awn === 1);
    await sample(p, (s) => s.awn === 0 && s.actors.filter((a) => a.f === 18).length === 3);
    await p.waitForTimeout(3000);
    assert.ok((await all(p)).every((s) => !s.notes && !s.umbrella));
    await nextStarts(p);
  }, view({ condition: "lightning-rainy", ...noon }));

  h.test("strong wind, afternoon: the umbrella low in both hands, the comic leaning", async (p) => {
    await install(p);
    const s = await sample(p, (s) => s.actors.some((a) => a.who === "comic" && a.sheet === "comicLow" && a.lean));
    assert.ok(s);
    await nextStarts(p);
  }, view({ condition: "windy", ...noon }));

  h.test("strong wind, morning: suits and caps, no feather fans", async (p) => {
    await install(p);
    await sample(p, (s) => s.beat === 2);
    assert.ok((await all(p)).every((s) => s.actors.every((a) => !a.sheet.includes("Fan") && a.sheet !== "plumes")));
    await nextStarts(p);
  }, view({ condition: "windy" }));

  h.test("snow, -3 degrees: snow on the fans, breath and a puff at the bell of the sax, prints", async (p) => {
    await install(p);
    await sample(p, (s) => s.beat === 2 && players(s).every((a) => a.snow));
    await sample(p, (s) => s.puffs > 0 && s.bell > 0);
    assert.ok((await all(p)).some((s) => s.prints > 0));
    await nextStarts(p);
  }, view({ condition: "snowy", temperature: -3 }));

  h.test("27 degrees: short sleeves on the onlookers", async (p) => {
    await install(p);
    const s = await sample(p, (s) => s.beat === 2 && s.actors.some((a) => a.sheet === "granHot"));
    assert.ok(s.actors.some((a) => a.sheet === "boyHot"));
    await sample(p, (s) => s.actors.some((a) => a.who === "gran" && a.f === 6));
    await nextStarts(p);
  }, view({ temperature: 27, ...noon }));

  h.test("no wide card: the players along the bottom, without the onlookers", async (p) => {
    await install(p);
    const s = await sample(p, (s) => s.beat === 2);
    assert.equal(players(s).length, 3);
    assert.ok(players(s).every((a) => a.fixed) && !s.actors.some((a) => a.who === "boy" || a.who === "gran"));
    assert.equal(s.door, null);
    await nextStarts(p);
  }, view({}, { query: { cols: "4", stack: "0" } }));

  h.test("on a wide dashboard the players come in at the card's far end, one after another, and the crossing takes under a minute", async (p) => {
    await install(p);
    const first = await sample(p, (s) => s.actors.some((a) => a.who === "banjo"));
    await sample(p, (s) => s.beat === 2);
    const samples = await all(p);
    const seen = (who) => samples.find((s) => s.actors.some((a) => a.who === who));
    const at = ["banjo", "sax", "acc"].map((who) => ({ i: samples.indexOf(seen(who)), x: seen(who).actors.find((a) => a.who === who).x }));
    assert.ok(at[0].i < at[1].i && at[1].i < at[2].i, "one after another");
    assert.ok(Math.max(...at.map((a) => a.x)) - Math.min(...at.map((a) => a.x)) < 60, `the same end: ${at.map((a) => a.x)}`);
    const from = Date.now();
    await until(p, () => __rec.length && !__rec.at(-1).actors.length && __rec.at(-1).beat >= 4, null, 60000);
    assert.ok(Date.now() - from < 55000 && first);
  }, view({}, { viewport: { width: 1600, height: 900 }, query: { cols: "1", stack: "0" } }));

  h.test("the tab hidden halfway across: everything is removed, no error", async (p) => {
    await install(p);
    await sample(p, (s) => s.beat === 1 && s.actors.length > 2);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]") || !document.querySelector("#skyfolk-show [data-sf-actor]").getClientRects().length, null, 10000);
    await p.waitForTimeout(2000);
  }, view({}));

  h.test("reduced motion: nothing of the show is on screen", async (p) => {
    await p.waitForTimeout(4000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-actor], [data-sf-decor="mm-house"]').length), 0);
  }, view({ phase: "night", rising: false }, { reduced: true }));
});
