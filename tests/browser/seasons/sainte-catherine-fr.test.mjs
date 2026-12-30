// La Sainte-Catherine on the mock dashboard: each part of the two days (the
// cone and the cat, the trimming, the bird on top, the crowning, the party,
// the tree), each weather's change and the walk along the bottom of a screen
// with no wide card. Each scene is followed to a beat near its end, so that
// a sequence cut short fails. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sainte-catherine-fr";
// what was seen at any time: "name", "name:pose", "look:x", "sc:x"
const install = (p) => p.evaluate(() => {
  const seen = (window.__seen = {});
  setInterval(() => {
    const at = (k) => { seen[k] = seen[k] || performance.now(); };
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const r = a.getBoundingClientRect();
      if (+getComputedStyle(a).opacity < 0.5 || r.right <= 0 || r.left >= innerWidth) continue;
      at(a.dataset.sfActor);
      if (a.dataset.pose) at(`${a.dataset.sfActor}:${a.dataset.pose}`);
      if (a.dataset.stage) at(`${a.dataset.sfActor}:stage${a.dataset.stage}`);
      if (a.dataset.set) at(`${a.dataset.sfActor}:set`);
    }
    for (const e of document.querySelectorAll("#skyfolk-show [data-look], [data-sf-decor] [data-look]")) at(`look:${e.dataset.look}`);
    for (const e of document.querySelectorAll("[data-sf-decor] [data-sc]")) at(`sc:${e.dataset.sc}`);
  }, 60);
});
const seen = (p) => p.evaluate(() => Object.keys(window.__seen));
// wait for every key, then give back all that was seen
const watch = async (p, keys, ms = 60000) => {
  await install(p);
  await until(p, (keys) => keys.every((k) => window.__seen[k]), keys, ms);
  const all = await seen(p);
  // the scene runs to its end, and the next one starts
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, ms);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, ms);
  return all;
};
const none = (all, ...keys) => { for (const k of keys) assert.ok(!all.includes(k), `${k} should not be seen`); };
const view = (date, part, wx, extra = {}) => ({
  mode: "window", viewport: PHONE, timeout: 150000,
  cfg: { ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 8, condition: "sunny", phase: "afternoon", rising: false, ...wx } },
  ...extra,
});
const lead = (wx) => view("2027-11-24", "lead", wx);
const day = (wx, extra) => view("2027-11-25", "day", wx, extra);
const MORNING = { phase: "morning", rising: true };
const NIGHT = { phase: "night", condition: "clear-night", rising: true };

describe("La Sainte-Catherine", () => {
  h.test("morning: three friends lower the whole hat on her head, then the flowers, the cakes and a thumb", async (p) => {
    const all = await watch(p, ["cath:eyes", "cath:cheeks", "coll", "man", "blonde", "hat:stage3", "coll:cTop", "blonde:cTop", "man:steer", "look:steering", "cath:swayL", "cath:back"], 80000);
    none(all, "gard", "tree", "look:umbrella");
  }, day(MORNING));

  h.test("afternoon: the tree set in the hole, the hat held from behind, the earth trodden, a ribbon on the trunk", async (p) => {
    const all = await watch(p, ["gard", "cath", "man:high", "hat:stage3", "tree:set", "gard:dig", "gard:treadA", "gard:tie", "tied", "man:hips"]);
    none(all, "scarf", "look:umbrella");
  }, day());

  h.test("24 November, morning: the tape, the bow, one thing more, and three heads shaken", async (p) => {
    const all = await watch(p, ["look:tape", "coll:higher", "look:handbow", "man:showBow", "blonde:takeBow", "blonde:sew", "look:needle", "look:paper", "look:buttons", "man:shakeL", "blonde:shakeR", "hat:stage1"]);
    none(all, "cath", "gard");
  }, lead(MORNING));

  h.test("24 November, dusk: the man on the chair sets the bird on top", async (p) => {
    await watch(p, ["chair", "look:bird", "hat:stage3", "coll", "blonde", "man:setTop", "man:over", "blonde:reachHi", "coll:reach", "over"]);
  }, lead({ phase: "dusk", condition: "partlycloudy" }));

  h.test("24 November, small hours: a bare cone and a cat in the ribbons", async (p) => {
    const all = await watch(p, ["cat", "heap", "sc:table"]);
    none(all, "cath", "man", "coll", "blonde", "gard");
  }, lead(NIGHT));

  h.test("25 November, small hours: the lamp on the hat on its stand", async (p) => {
    const all = await watch(p, ["look:lamp", "coll", "sc:hat", "sc:cat"]);
    none(all, "cath");
  }, day(NIGHT));

  h.test("25 November, night: the bird on the grey bun, the tree in the window", async (p) => {
    await watch(p, ["cath", "coll", "look:shoulder", "cath:takeTop", "cath:putBun", "look:bird", "sc:window", "sc:hat"]);
  }, day({ ...NIGHT, rising: false }));

  h.test("the party: the flowers in her lap, a cake for each, the hat over her eyes and a thumb", async (p) => {
    const all = await watch(p, ["look:flowers", "look:cakes", "look:lapflowers", "cath:take", "coll:bite", "man:bite", "cath:sitNod", "cath:thumb"]);
    none(all, "gard");
  }, day({ phase: "dusk" }));

  h.test("cards of 230 px: the crowning plays to its end", async (p) => {
    await watch(p, ["cath:eyes", "coll:cTop", "cath:proud"], 80000);
  }, day(MORNING, { viewport: { width: 500, height: 844 }, query: { cols: 2, stack: "0" } }));

  h.test("rain: a clear cape on the hat, no umbrella", async (p) => {
    const all = await watch(p, ["cath", "look:cape", "tree:set"]);
    none(all, "look:umbrella");
  }, day({ condition: "rainy" }));

  h.test("storm: the party indoors, the tree by the door, nobody planting", async (p) => {
    const all = await watch(p, ["sc:doortree", "look:flowers", "cath:thumb"]);
    none(all, "gard", "tree:set", "look:umbrella");
  }, day({ condition: "lightning-rainy" }));

  h.test("strong wind: both hands on the hat, the bows streaming", async (p) => {
    await watch(p, ["cath:hat", "look:stream", "gard:hug", "tree:set"]);
  }, day({ condition: "windy" }));

  h.test("minus 4 degrees: nothing planted, the spade rings, a scarf round the trunk", async (p) => {
    const all = await watch(p, ["sc:walltree", "look:spade", "ring", "scarf", "sc:scarf"]);
    none(all, "tree:set", "man", "tied");
  }, day({ temperature: -4 }));

  h.test("snow at 1 degree: snow on the hat, and the tree planted", async (p) => {
    await watch(p, ["look:snow", "tree:set"]);
  }, day({ condition: "snowy", temperature: 1 }));

  h.test("28 degrees: she fans herself with a paper flower", async (p) => {
    await watch(p, ["cath:reachHi", "cath:lift", "look:paper"], 80000);
  }, day({ temperature: 28, ...MORNING }));

  h.test("no wide card: she walks along the bottom in the hat, his hand steadying it", async (p) => {
    const all = await watch(p, ["cath", "man", "hat:stage3"]);
    none(all, "sc:table", "gard", "tree", "coll");
  }, day({}, { query: { cols: 4, stack: "0" } }));
});
