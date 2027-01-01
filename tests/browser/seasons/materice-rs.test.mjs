// Materice on the mock dashboard: each review link's picture, seen in some
// frame; who is tied is free again at the scene's end; narrow cards; the walk
// along the bottom; nothing left behind when a scene is stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "materice-rs";
const ON = { ...only(ID), shows: { cultures: ["serbia"] } };
const DATE = { 3: "2027-12-19", 2: "2027-12-26", 1: "2028-01-02" };
const AT = { small: { phase: "night", rising: true, condition: "clear-night" }, dawn: { phase: "dawn", rising: true }, morning: { phase: "morning", rising: true },
  afternoon: { phase: "afternoon", rising: false }, dusk: { phase: "dusk", rising: false }, night: { phase: "night", rising: false, condition: "clear-night" } };
const cfg = (which, at, more) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: DATE[which], temperature: 3, condition: "sunny", ...AT[at], ...more } });

// Every frame: the things, the figures with their pose classes and what they hold.
const install = (p) => p.evaluate(() => {
  const W = (window.__w = { seen: {}, max: {}, umbrella: 0 });
  const vis = (e) => +getComputedStyle(e).opacity > 0.3 && !e.closest("[data-sf-leaving]");
  const tick = () => {
    const root = document.querySelector("#skyfolk-show");
    const now = {};
    const add = (k) => { now[k] = (now[k] || 0) + 1; };
    if (root) {
      for (const a of root.querySelectorAll("[data-sf-actor]")) {
        if (!vis(a)) continue;
        const who = a.dataset.sfActor;
        add(who);
        if (a.dataset.look) add(`${who}@${a.dataset.look}`);
        for (const t of a.querySelectorAll("[data-mt]")) if (vis(t)) { add(t.dataset.mt); add(`${who}:${t.dataset.mt}`); add(`${who}:${t.dataset.pic}`); }
        if (a.dataset.mt && who !== "thing") add(a.dataset.mt);
        if (who === "thing" || who === "cat") add(a.dataset.mt);
        if (a.querySelector('[data-look="umbrella"]')) W.umbrella++;
      }
      for (const e of root.querySelectorAll("[data-mt]:not([data-sf-actor])")) if (!e.closest("[data-sf-actor]")) add(e.dataset.mt);
    }
    for (const e of document.querySelectorAll('[data-sf-decor="mt-room"] :is([data-window],[data-bench],[data-chair],[data-table],[data-big],[data-fall],[data-sash])')) add("room-" + Object.keys(e.dataset)[0]);
    for (const [k, v] of Object.entries(now)) { W.seen[k] = 1; W.max[k] = Math.max(W.max[k] || 0, v); }
    W.now = now;
    requestAnimationFrame(tick);
  };
  tick();
});
// all of these on screen in one frame
const together = async (p, keys, ms = 90000) => {
  try { await until(p, (keys) => keys.every((k) => window.__w.now && window.__w.now[k]), keys, ms); }
  catch (e) { const w = await W(p); throw new Error(`${keys.join(" ")} never together; missing ${keys.filter((k) => !w.seen[k]).join(" ")}; seen ${Object.keys(w.seen).join(" ")}`, { cause: e }); }
};
const W = (p) => p.evaluate(() => window.__w);
const freed = (p) => until(p, () => !window.__w.now.bow && !window.__w.now.knot, null, 90000);
const LINKS = [
  ["1 mother: the bow, the plate, both children", 2, "morning", ["mother", "boy", "girl", "bow", "plate"], true],
  ["2 a cake into the boy's hand", 2, "morning", ["boy:cake", "bow"]],
  ["3 the neighbour: the basket, the bow", 2, "morning", ["neighbour", "neighbour:basket", "bow"], true],
  ["4 lunch: the boy's head from under the cloth", 2, "afternoon", ["peek", "cloth-front"]],
  ["5 lunch: an apple, a small hand", 2, "afternoon", ["small-hand", "granny:apple"]],
  ["6 tiptoe: the scarf stretched, behind her", 2, "dawn", ["mother", "boy", "girl", "stretch"]],
  ["7 baked: a cloth for the cakes", 2, "small", ["mother@night", "cloth", "plate"]],
  ["8 half: the last cake held out", 2, "dusk", ["mother", "boy:cake", "stool"]],
  ["9 hiding: the string into the boot", 2, "night", ["father@night", "boot", "tangle"]],
  ["10 toll: the empty bag shaken, one bow", 3, "morning", ["father:bag-over", "boy", "girl", "bow"], true],
  ["11 freed: the sock on her hand, one bare foot", 3, "morning", ["mother:sockHand", "boy@bare", "bow"], true],
  ["12 catbed: the cat on the scarf", 3, "small", ["cat", "scarf", "mother"]],
  ["13 packets: the bag upside down", 3, "dawn", ["boy:bag-over"]],
  ["14 teddy: its feet tied", 3, "afternoon", ["teddy", "bow"], true],
  ["15 plan: the scarf folded on the bench", 3, "dusk", ["mother", "boy", "girl", "scarf-folded"]],
  ["16 corner: the end in his fist", 3, "night", ["boy@night", "boy:fist-end"]],
  ["17 father: tied to the chair, scolding", 1, "morning", ["father", "boy", "bow"], true],
  ["18 knot: the grandmother at the knot", 1, "morning", ["granny", "knot"], true],
  ["19 boot: the long string", 1, "small", ["boy@night", "boot", "string", "heap"]],
  ["20 snore: three in file", 1, "dawn", ["father", "mother", "girl", "boy"]],
  ["21 parcels: the top on the floor", 1, "afternoon", ["father", "boy", "top"]],
  ["22 ball: the cat on the end", 1, "dusk", ["granny:ball", "cat", "string"]],
  ["23 blanket: the scarf over his feet", 1, "night", ["father@night", "blanket"]],
];

describe("Materice: the review links", () => {
  for (const [name, which, at, keys, ends] of LINKS) {
    h.test(name, async (p) => {
      await install(p);
      await together(p, keys);
      if (ends) await freed(p);
      assert.equal((await W(p)).umbrella, 0);
    }, { cfg: cfg(which, at), viewport: PHONE });
  }
  h.test("24 snow: snow on the neighbour, flakes outside", async (p) => {
    await install(p);
    await together(p, ["neighbour@frostSnow", "room-fall"]);
  }, { cfg: cfg(2, "morning", { condition: "snowy", temperature: -4 }), viewport: PHONE });
  h.test("25 rain: her hood up, drops on the panes, no umbrella", async (p) => {
    await install(p);
    await together(p, ["neighbour@hood", "room-fall"]);
    assert.equal((await W(p)).umbrella, 0);
  }, { cfg: cfg(2, "morning", { condition: "rainy" }), viewport: PHONE });
  h.test("26 heat: the window open, bare feet", async (p) => {
    await install(p);
    await together(p, ["mother@hot", "bow", "room-sash"]);
  }, { cfg: cfg(2, "morning", { temperature: 27 }), viewport: PHONE });
  h.test("27 a 220 px card: no bench, no window, no girl", async (p) => {
    await install(p);
    await together(p, ["mother", "boy", "plate", "bow"]);
    const w = await W(p);
    assert.ok(!w.seen["room-window"] && !w.seen["room-bench"] && !w.seen.girl);
  }, { cfg: cfg(2, "morning"), viewport: { width: 260, height: 800 } });
  h.test("28 no wide card: along the bottom, the scarf between two children", async (p) => {
    await install(p);
    await together(p, ["girl", "boy", "stretch"]);
  }, { cfg: cfg(2, "morning"), query: { cols: 4 }, viewport: PHONE });
  h.test("a scene stopped halfway leaves nothing behind and no error", async (p) => {
    await install(p);
    await together(p, ["mother", "boy", "bow"]);
    await p.evaluate(() => window.scrollBy(0, 40));
    await p.evaluate(() => T.hide(true));
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 8000);
  }, { cfg: cfg(2, "morning"), viewport: PHONE });
});
