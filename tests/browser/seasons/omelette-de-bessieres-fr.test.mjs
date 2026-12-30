// Bessières on the mock dashboard: the review links' scenes, one assertion
// each. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "omelette-de-bessieres-fr";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-29", temperature: 14, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = (wx) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx) });
const MORNING = { phase: "morning", rising: true };
// What is on screen now.
const now = (p) => p.evaluate(() => {
  const root = document.querySelector("#skyfolk-show");
  const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
  const actors = root ? [...root.querySelectorAll("[data-sf-actor]")].filter(seen) : [];
  const decor = (sel) => [...document.querySelectorAll(`#skyfolk-decor ${sel}`)].at(-1);
  const pan = decor("[data-pan]"), table = decor("[data-table]"), heap = decor("[data-heap]");
  return {
    names: actors.map((a) => a.dataset.sfActor),
    pan: pan ? { ...pan.dataset, w: pan.getBoundingClientRect().width } : null,
    table: table ? { ...table.dataset } : null, heap: heap ? +heap.dataset.heap : 0,
    lantern: !!decor("[data-lantern]"),
    umbrella: !!document.querySelector('[data-look="umbrella"]'),
    fixed: actors.some((a) => "sfFixed" in a.dataset),
    // guests where the pan stands who are not clipped below its rim
    legs: pan ? actors.filter((a) => ["girl", "boy", "mother", "grandpa"].includes(a.dataset.sfActor)).filter((a) => {
      const p = pan.getBoundingClientRect(), r = a.getBoundingClientRect(), x = r.left + r.width / 2;
      return x > p.left + 10 && x < p.right - 38 && !a.style.clipPath;
    }).map((a) => a.dataset.sfActor) : [],
  };
});
// Sample until ok says so; → every sample.
const watch = async (p, ok, ms = 60000) => {
  const all = [];
  for (const end = Date.now() + ms; Date.now() < end; await p.waitForTimeout(200)) {
    const s = await now(p);
    all.push(s);
    assert.ok(!s.umbrella, "no umbrella");
    if (ok(s, all)) return all;
  }
  assert.fail(`not seen: ${ok}; last ${JSON.stringify(all.at(-1))}`);
};
const count = (s, n) => s.names.filter((x) => x === n).length;

describe("L'omelette géante de Bessières", () => {
  h.test("morning: cracking first, then the bowl and the two cooks over a full pan", async (p) => {
    await watch(p, (s) => count(s, "lad") === 1 && count(s, "dame") === 1 && s.table);
    await watch(p, (s) => s.heap > 3, 40000);
    await watch(p, (s) => s.names.includes("bowl"), 40000);
    await watch(p, (s) => s.names.includes("stream"), 30000);
    await watch(p, (s) => s.pan && s.pan.fill === "liquid", 30000);
    const r = await watch(p, (s) => count(s, "stout") === 1 && count(s, "chef") === 1 && s.pan.fill === "gold", 40000);
    assert.ok(r.at(-1).pan.w > 100, "the pan is more than twice a person wide");
  }, view(MORNING));
  h.test("afternoon: the line, four guests, the heap at hip height", async (p) => {
    await watch(p, (s) => ["girl", "boy", "mother", "grandpa", "dame", "chef", "stout"].every((n) => count(s, n) === 1) && s.pan.fill === "gold" && s.heap === 9);
    // the guests who walk past the pan go behind it
    const all = await watch(p, (s) => count(s, "girl") === 0, 80000);
    assert.deepEqual(all.flatMap((s) => s.legs), []);
    await watch(p, (s) => count(s, "girl") === 1, 60000); // and the next scene starts
  }, view({}));
  h.test("small hours: a lantern, a clean pan, unlit wood", async (p) => {
    await watch(p, (s) => count(s, "stout") === 1 && s.lantern && s.pan.fill === "clean" && s.pan.fire === "0");
  }, view({ phase: "night", rising: true, condition: "clear-night" }));
  h.test("dawn: the flames come up", async (p) => {
    await watch(p, (s) => count(s, "chef") === 1 && s.pan && s.pan.fire === "3");
  }, view({ phase: "dawn", rising: true }));
  h.test("dusk: the sack and the empty pan", async (p) => {
    await watch(p, (s) => count(s, "dame") === 1 && count(s, "lad") === 1 && s.pan.fill === "empty");
    await watch(p, (s) => s.heap < 5);
  }, view({ phase: "dusk" }));
  h.test("night: a hat on the handle, then a cat in the pan", async (p) => {
    await watch(p, (s) => s.names.includes("cat") && s.pan.hat === "1" && s.table && s.table.folded === "1");
    await watch(p, (s) => s.pan.cat === "1");
  }, view({ phase: "night", condition: "clear-night" }));
  h.test("rain and a storm: no umbrella, the cooks and guests are there", async (p) => {
    await watch(p, (s) => count(s, "stout") === 1 && count(s, "girl") === 1);
  }, view({ condition: "lightning-rainy" }));
  h.test("no card: two cooks carry the pole along the bottom", async (p) => {
    await p.evaluate(() => {
      const s = document.createElement("style");
      s.textContent = "ha-card:not(:first-of-type){display:none!important}";
      const walk = (root) => { root.appendChild(s.cloneNode(true)); root.querySelectorAll("*").forEach((e) => e.shadowRoot && walk(e.shadowRoot)); };
      walk(document.body);
    });
    await watch(p, (s) => s.names.includes("porters") && s.fixed, 90000);
  }, { mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg({}), query: { cols: 4, stack: "0" } });
});
