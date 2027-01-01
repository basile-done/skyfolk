// Purim on the mock dashboard: the plates at the door and on the step, the
// hall, the walks, the baking, the sill, the weather and the walk along the
// bottom of a narrow screen. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "purim-ro";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: part === "lead" ? "2027-03-22" : "2027-03-23", temperature: 9, condition: "sunny", phase: "morning", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
// A recorder, every 100 ms: the actors that are seen, what they wear, the sets.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    const seen = root ? [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5 && getComputedStyle(a).visibility !== "hidden") : [];
    const a = seen.map((e) => {
      const r = e.getBoundingClientRect(), img = e.querySelector("img.st");
      return {
        n: e.dataset.sfActor, x: r.left + r.width / 2, y: r.bottom, sheet: e.dataset.sheet || "", eats: e.dataset.eats || "", open: e.dataset.open || "", tipped: e.dataset.tipped || "",
        f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / e.offsetWidth) : -1,
        has: [...e.querySelectorAll("[data-look]:not([data-sf-leaving])")].map((w) => w.dataset.look),
        table: e.dataset.n || "", filled: e.dataset.filled || "",
      };
    });
    const q = (s) => document.querySelector(s);
    __rec.push({ a, door: q("[data-door]") ? q("[data-door]").dataset.door : null, window: q("[data-window]") ? q("[data-window]").dataset.window : null, sill: !!q("[data-sill]"), platform: !!q("[data-platform]"), umbrella: !!q('[data-look="umbrella"]') });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const wait = (p, fn, ms = 60000) => until(p, fn, null, ms);
const one = (s, n) => s.a.find((x) => x.n === n);
const all = (r, n) => r.flatMap((s) => s.a.filter((x) => x.n === n));

describe(ID, () => {
  h.test("Purim morning: the plate, the sweets, the plate back", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.n === "princess" && x.has.includes("plate"))));
    const r = await rec(p);
    const at = r.find((s) => s.door === "2" && one(s, "neighbour") && one(s, "king") && one(s, "king").has.includes("plate") && one(s, "lion") && one(s, "princess"));
    assert.ok(at, "the king holds the plate out at the open door");
    assert.ok(one(at, "princess").x < one(at, "lion").x && one(at, "lion").x < one(at, "king").x, "princess and lion behind");
    assert.ok(all(r, "neighbour").some((x) => x.has.includes("sweet") && x.has.includes("sweet2")), "two sweets in her hand");
    assert.ok(all(r, "sweet").length, "from her hand across");
    assert.ok(all(r, "lion").some((x) => x.has.includes("sweet") && x.has.includes("sweet2")), "both in the lion's hands");
    assert.ok(all(r, "neighbour").some((x) => x.has.includes("plate")));
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg("day") });

  h.test("Purim afternoon: the second time three plates on the step, and a pastry eaten in two bites", async (p) => {
    await install(p);
    // the first sequence is on; the record is set so that the next one is the step's second time
    await wait(p, () => window.sfTest && sfTest.SHOW.run && sfTest.SHOW.run.owner.purimDay, 30000);
    await p.evaluate(() => { const D = sfTest.SHOW.run.owner.purimDay; D.n["day:gifts,swap"] = 3; D.swaps = 1; });
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.eats === "2")), 150000);
    const r = await rec(p), three = r.find((s) => s.a.filter((x) => x.n === "plate").length === 3);
    assert.ok(three, "three covered plates in a row");
    assert.ok(all(r, "lion").some((x) => x.has.includes("pastry")));
    assert.ok(all(r, "lion").some((x) => x.has.includes("bitten")));
  }, { ...view, cfg: cfg("day", { phase: "afternoon" }), timeout: 200000 });

  h.test("the evening before: the hall, then the walk home with the lion asleep", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.sheet.startsWith("bearer"))), 120000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.platform && one(s, "king") && one(s, "lion") && one(s, "princess") && one(s, "audience") && one(s, "curtain") && one(s, "curtain").f === 4), "curtain drawn back");
    assert.ok(all(r, "king").some((x) => x.f === 26), "the crown slips");
    const clap = all(r, "audience").map((x) => x.f);
    assert.ok([1, 2].some((f) => clap.includes(f)) && clap.includes(3), "clapping and the half-mask");
    assert.ok(all(r, "curtain").at(-1).f === 0, "shut again");
    assert.ok(all(r, "cook").length);
  }, { ...view, cfg: cfg("lead", { phase: "night", condition: "clear-night" }), timeout: 200000 });

  h.test("the evening before in rain: rain on the window only", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.n === "curtain" && x.f === 4)));
    const r = await rec(p);
    assert.ok(r.some((s) => s.window === "rain"));
    assert.ok(all(r, "king").every((x) => x.sheet === "king"), "no cape indoors");
  }, { ...view, cfg: cfg("lead", { phase: "night", condition: "rainy" }) });

  h.test("the evening before at dusk: dressing up, then the walk", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.n === "lion" && (x.f === 17 || x.f === 18))), 90000);
    const r = await rec(p);
    assert.ok(all(r, "princess").some((x) => x.has.includes("crown")), "she sets the crown");
    assert.ok(all(r, "cook").some((x) => x.has.includes("hat")), "he tries the hat");
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.n === "mother" && x.has.includes("mask"))));
    assert.ok(all(await rec(p), "cook").length);
  }, { ...view, cfg: cfg("lead", { phase: "dusk", condition: "partlycloudy" }) });

  h.test("the evening before by day: six pale pastries and nobody eats", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.n === "table" && x.table === "6" && x.filled === "6")), 60000);
    const r = await rec(p);
    assert.equal(all(r, "table")[0].table, "0", "starts empty");
    assert.ok(all(r, "child").some((x) => x.has.includes("spoon")));
    assert.ok(r.every((s) => s.a.every((x) => !x.eats)));
  }, { ...view, cfg: cfg("lead") });

  h.test("Purim night: the crown on the sill tips over the cat's ear", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.n === "crown" && x.tipped)), 40000);
    assert.ok((await rec(p)).some((s) => s.sill && one(s, "cat")));
  }, { ...view, cfg: cfg("day", { phase: "night", condition: "clear-night" }) });

  h.test("rain, snow and frost at the door: capes or coats, no umbrella", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.door === "2" && s.a.some((x) => x.n === "king" && x.has.includes("plate"))));
    const r = await rec(p);
    assert.ok(all(r, "king").every((x) => x.sheet === "kingRain"));
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg("day", { condition: "rainy" }) });

  h.test("frost: coats over the costumes", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.door === "2" && s.a.some((x) => x.n === "king" && x.has.includes("plate"))));
    assert.ok(all(await rec(p), "king").every((x) => x.sheet === "kingCoat"));
  }, { ...view, cfg: cfg("day", { temperature: -5 }) });

  h.test("no wide card: the family along the bottom, a plate handed over", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.n === "neighbour" && x.has.includes("plate"))));
    const r = await rec(p);
    assert.ok(all(r, "king")[0].y > PHONE.height - 40);
    assert.ok(all(r, "king").some((x) => x.has.includes("plate")));
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.n === "lion" && x.has.includes("sweet"))));
  }, { ...view, cfg: cfg("day"), query: { cols: "4", stack: "0" } });
});
