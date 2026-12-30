// Diwali on the mock dashboard: each review line that a program can see (the
// lamps, the pattern, who holds what, the weather's changes, the walk along
// the bottom). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "diwali-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-10-29", temperature: 15, condition: "partlycloudy", phase: "dusk", rising: false, ...wx } });
const view = (wx) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx) });
// Every 100 ms: the stage as it is drawn and the figures on it.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    const house = document.querySelector('[data-sf-decor="dw-house"]');
    if (!root || !house) return;
    const all = (s) => [...house.querySelectorAll(s)];
    const seen = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
    const where = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.bottom)]; };
    __rec.push({
      scene: house.querySelector("[data-scene]")?.dataset.scene || (house.matches("[data-scene]") ? house.dataset.scene : ""),
      lamps: all('[data-dw="lamp"]').map((e) => +e.dataset.lit),
      stage: +(all('[data-dw="rangoli"]')[0]?.dataset.stage || 0),
      has: ["house", "roof", "pane", "swept", "snow", "jug", "glass", "basket", "box", "leaf", "tree"].filter((k) => all(`[data-dw="${k}"]`).length),
      a: Object.fromEntries(seen.map((e) => [e.dataset.sfActor, { pose: e.dataset.pose || "", at: where(e), held: e.dataset.held || "", on: e.dataset.on || "" }])),
      count: seen.reduce((m, e) => ((m[e.dataset.sfActor] = (m[e.dataset.sfActor] || 0) + 1), m), {}),
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const run = async (p, done, arg, ms = 90000) => { await install(p); await until(p, done, arg, ms); return rec(p); };
const lit = (s) => s.lamps.filter(Boolean).length;
// The scene has ended (the figures gone) and the next one has started.
const next = (p) => until(p, () => {
  const has = (s) => Object.keys(s.a).some((k) => k !== "dw-drip");
  const first = __rec.findIndex(has), gap = __rec.findIndex((s, k) => k > first && !has(s));
  return first >= 0 && gap > 0 && __rec.slice(gap).some(has);
}, null, 90000);

describe("Diwali", () => {
  h.test("dusk: one flame lit at another, then ten on sill, step and path and the family before the house", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.lamps.filter(Boolean).length === 10 && s.a["dw-grandma"]));
    assert.ok(r.some((s) => s.a["dw-girl"] && ["low", "touch"].includes(s.a["dw-girl"].pose) && s.a["dw-lamp"]?.held === "girl" && lit(s) >= 1), "the girl holds hers to a lit one");
    assert.ok(r.some((s) => s.a["dw-boy"]?.pose === "cup"), "the boy shields a flame");
    const end = r.find((s) => lit(s) === 10 && s.a["dw-grandma"]);
    for (const who of ["mother", "father", "girl", "boy"]) assert.ok(end.a[`dw-${who}`], who);
    const up = r.map(lit);
    assert.ok(up.every((n, i) => !i || n >= up[i - 1]), "none goes out");
    assert.ok(r.every((s) => s.stage === 12 || !s.has.length), "the pattern lies finished");
    await next(p);
  }, view());
  h.test("afternoon: two pairs of hands, the flower growing, the boy stretched out and held", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.stage === 12));
    assert.ok(r.some((s) => s.a["dw-mother"]?.pose === "r3" && s.a["dw-girl"]?.pose === "r3" && s.count["dw-petals"] === 2), "two hands meet");
    const up = r.map((s) => s.stage);
    assert.ok(up.every((n, i) => !i || n >= up[i - 1]) && new Set(up).size >= 10, `${[...new Set(up)]}`);
    assert.ok(r.some((s) => s.a["dw-boy"]?.pose === "stretch" && s.a["dw-mother"]?.pose === "grab"), "held by the back of his shirt");
    assert.ok(r.every((s) => lit(s) === 0), "no lamp burns by day");
    await next(p);
  }, view({ phase: "afternoon", condition: "sunny" }));
  h.test("night: glow first (the boy blows, the flames stay), then the neighbour: box for glass", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.has.includes("glass")), null, 100000);
    const blow = r.findIndex((s) => s.a["dw-boy"]?.pose === "blow"), visit = r.findIndex((s) => s.a["dw-neighbour"]);
    assert.ok(blow >= 0 && visit > blow, "glow opens, visit follows");
    assert.ok(r.every((s) => !s.lamps.length || lit(s) === 10), "ten flames, all night");
    assert.ok(r.some((s) => s.a["dw-neighbour"]?.pose.startsWith("tc")), "on tiptoe");
    assert.ok(r.some((s) => s.a["dw-drape"]), "the shawl round the boy");
    assert.ok(r.some((s) => s.a["dw-box"]?.held === "neighbour") && r.some((s) => s.a["dw-glass"]?.held === "girl"), "exchanged");
    await next(p);
  }, view({ phase: "night", condition: "clear-night" }));
  h.test("morning: orange spirals and pale squares, a full mouth, the lid, empty hands", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.a["dw-boy"]?.pose === "empty"));
    for (const pose of ["mouth", "full", "give"]) assert.ok(r.some((s) => s.a["dw-boy"]?.pose === pose), pose);
    assert.ok(r.filter((s) => s.a["dw-boy"]?.pose === "give" && s.a["dw-father"]?.pose === "reach").length >= 5, "both hands at the piece for half a second");
    assert.ok(r.some((s) => s.a["dw-father"]?.pose.startsWith("shake") && s.a["dw-box"]?.held === "father"), "he shakes it");
    await next(p);
  }, view({ phase: "morning", condition: "sunny", rising: true }));
  h.test("dawn: the broom, a leaf on the clean step, a look up at the tree", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.a["dw-grandma"]?.pose === "look"));
    assert.ok(r.some((s) => s.has.includes("tree") && s.a["dw-leaf"] && /^sw/.test(s.a["dw-grandma"]?.pose)));
    assert.ok(r.every((s) => !s.a["dw-grandma"] || /^(sw|bstand|look)/.test(s.a["dw-grandma"].pose)), "the broom in every pose");
    await next(p);
  }, view({ phase: "dawn", condition: "sunny", rising: true }));
  h.test("small hours: nine lamps in a row and the tenth on the boy's head", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.count["dw-lamp"] === 9 && s.a["dw-lamp-hat"]?.on === "boy"), null, 40000);
    const s = r.at(-1);
    assert.ok(s.a["dw-girl"] && s.a["dw-boy"] && lit(s) === 0);
    await next(p);
  }, view({ phase: "night", condition: "clear-night", rising: true }));
  h.test("rain: a cloth roof over the lamps, no umbrella", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.lamps.filter(Boolean).length === 10));
    assert.ok(r.at(-1).has.includes("roof") && r.every((s) => !s.umbrella));
    assert.ok(r.some((s) => s.a["dw-drip"]));
    await next(p);
  }, view({ condition: "rainy" }));
  h.test("storm: lamps behind the glass and at the wall", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.lamps.filter(Boolean).length === 10));
    assert.ok(r.at(-1).has.includes("pane") && r.at(-1).has.includes("roof"));
    assert.ok(r.every((s) => !s.umbrella));
    await next(p);
  }, view({ condition: "lightning-rainy" }));
  h.test("strong wind: the mother's hand round each new flame", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.lamps.filter(Boolean).length >= 4));
    assert.ok(r.filter((s) => ["cup", "high"].includes(s.a["dw-mother"]?.pose) && s.a["dw-lamp"]?.held === "girl").length > 3);
    await next(p);
  }, view({ condition: "windy" }));
  h.test("snow and frost: a swept place, hands beside a flame", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.a["dw-grandma"]?.pose === "warm"));
    assert.ok(r.at(-1).has.includes("swept"));
    await next(p);
  }, view({ condition: "snowy", temperature: -3 }));
  h.test("heat: the jug on the step", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.stage >= 3));
    assert.ok(r.at(-1).has.includes("jug"));
    await next(p);
  }, view({ phase: "afternoon", condition: "sunny", temperature: 28 }));
  h.test("no wide card: mother and girl along the bottom, each with a lit lamp and a hand round it", async (p) => {
    await until(p, () => {
      const q = (s) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${s}"]`)].filter((e) => { const r = e.getBoundingClientRect(); return r.left > 0 && r.right < innerWidth; });
      return q("dw-mother").length === 1 && q("dw-girl").length === 1 && q("dw-lamp").length === 2 && q("dw-shield").length === 2 && !document.querySelector('[data-sf-decor="dw-house"]');
    }, null, 40000);
  }, { ...view(), query: { cols: 4, stack: "0" } });
});
