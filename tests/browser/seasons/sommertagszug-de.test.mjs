// Sommertagszug on the mock dashboard: the parade, the dance Winter loses, the
// pretzel put into a child's hand, the second round without Winter, each
// weather's change, the quiet hours, the bottom of a screen with no wide card,
// and a parade stopped halfway. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE, assertNoErrors } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sommertagszug-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-07", temperature: 14, condition: "partlycloudy", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// A recorder, every 50 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    const actors = root ? [...root.querySelectorAll("[data-sf-actor]")] : [];
    const seen = actors.filter((a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth);
    __rec.push({
      a: seen.map((a) => {
        const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
        return {
          n: a.dataset.sfActor, sheet: a.dataset.sheet, i: a.dataset.n, x: r.left + r.width / 2, y: r.bottom, top: r.top,
          f: Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth),
          looks: [...a.querySelectorAll("[data-look]")].filter((e) => getComputedStyle(e).visibility !== "hidden").map((e) => e.dataset.look),
          gave: !!a.dataset.gave, leaving: !!a.dataset.leaving, bumps: +a.dataset.bumps || 0, push: !!a.dataset.push, wave: !!a.dataset.wave, fixed: "sfFixed" in a.dataset,
        };
      }),
      door: !!document.querySelector('[data-sf-decor="sz-home"] [data-door]'),
      sticks: [...document.querySelectorAll('[data-sf-decor="sz-home"] [data-stick]')].map((s) => s.dataset.pz),
      cones: [...document.querySelectorAll('[data-sf-decor="sz-cones"] [data-cone]')].map((s) => s.dataset.cone),
      umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'),
    });
  }, 50);
});
const rec = (p) => p.evaluate(() => __rec);
const of = (s, n) => s.a.filter((a) => a.n === n);
const seenFrame = (p, fn, arg, ms = 40000) => until(p, fn, arg, ms);

describe("Sommertagszug", () => {
  h.test("the parade, the dance, Winter's walk home, the pretzel given, and the second round without Winter", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.some((a) => a.gave)), null, 80000);
    await seenFrame(p, () => { const i = __rec.findIndex((s) => s.a.some((a) => a.gave)); const j = __rec.findIndex((s, k) => k > i && !s.a.length); return j > 0 && __rec.slice(j).some((s) => s.a.filter((a) => a.n === "kid").length === 4 && s.a.some((a) => a.n === "summer")); }, null, 60000);
    const r = await rec(p);
    const full = r.find((s) => of(s, "kid").length === 4 && of(s, "drummer").length && of(s, "trumpet").length && of(s, "summer").length && of(s, "winter").length);
    assert.ok(full, "band, four children, two cones");
    assert.ok(of(full, "kid").every((k) => k.looks.includes("tip")), "a pretzel on every tip");
    const [s, w] = [of(full, "summer")[0], of(full, "winter")[0]];
    assert.ok(s.f < 9 && w.f < 9, "feet under both");
    assert.ok(w.y - w.top > of(full, "drummer")[0].y - of(full, "drummer")[0].top + 10, "taller than a grown-up");
    // the dance: the cones lean, everybody else stands clear at the sides
    const lean = r.filter((x) => of(x, "winter").length && of(x, "summer").length && of(x, "summer")[0].f >= 5 && of(x, "winter")[0].f >= 5 && !of(x, "winter")[0].leaving);
    assert.ok(lean.length > 10, "the two lean as they circle");
    assert.ok(lean.every((x) => x.a.filter((a) => a.n === "kid" || a.n === "drummer").every((a) => Math.abs(a.x - (of(x, "summer")[0].x + of(x, "winter")[0].x) / 2) > 55)), "band and children at the sides");
    // the one passing behind (feet higher) is drawn under the one in front
    const passing = lean.map((x) => x.a.filter((a) => a.n === "summer" || a.n === "winter")).filter(([u, v]) => Math.abs(u.y - v.y) > 6);
    assert.ok(passing.length > 10 && passing.every(([u, v]) => v.y > u.y), "the front one drawn last");
    // whoever stepped aside alone stands on the card's edge
    const aside = lean.map((x) => [of(x, "kid").find((k) => k.x > of(x, "summer")[0].x && k.x > of(x, "winter")[0].x), of(x, "drummer")[0]]).filter(([k]) => k);
    assert.ok(aside.length && aside.every(([k, d]) => Math.abs(k.y - d.y) < 2), "no child in the air " + aside.length + " " + JSON.stringify(aside.filter(([k, d]) => Math.abs(k.y - d.y) >= 2).slice(0, 4)));
    assert.equal(Math.max(...r.flatMap((x) => of(x, "summer").map((a) => a.bumps))), 1, "dry and 14 degrees: one bump");
    const off = r.filter((x) => of(x, "winter")[0]?.leaving);
    assert.ok(off.at(-1) && of(off.at(-1), "winter")[0].x > of(off[0], "winter")[0].x + 40, "Winter walks off the way it came");
    assert.ok(off.some((x) => [9, 10].includes(of(x, "summer")[0]?.f)), "Summer turns");
    const give = r.find((x) => of(x, "drummer")[0]?.f === 6);
    assert.ok(give && !of(give, "drummer")[0].looks.includes("marks-on"), "the drummer offers");
    assert.ok(r.some((x) => of(x, "kid").some((k) => k.f === 5 && k.looks.includes("held"))), "into the raised hand");
    const gone = r.findIndex((x) => of(x, "drummer")[0]?.gave);
    const second = r.slice(r.findIndex((x, i) => i > gone && !x.a.length));
    assert.ok(second.some((x) => of(x, "summer").length) && second.every((x) => !of(x, "winter").length), "Summer alone");
  }, { ...view, timeout: 180000, cfg: cfg() });
  h.test("snow: white tips and three bumps", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.some((a) => a.bumps === 3)), null, 60000);
    const x = (await rec(p)).find((s) => of(s, "winter").length && of(s, "summer").length);
    assert.deepEqual([of(x, "winter")[0].sheet, of(x, "summer")[0].sheet], ["strawSnow", "firSnow"]);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  h.test("27 degrees: the cones stop once to rest, tipped forward", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.filter((a) => (a.n === "summer" || a.n === "winter") && a.f === 12).length === 2), null, 60000);
  }, { ...view, cfg: cfg({ condition: "sunny", temperature: 27 }) });
  h.test("rain: coats on everybody on foot, a stick in one hand, no umbrella", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.filter((a) => a.n === "kid").length === 4));
    await p.waitForTimeout(4000);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella));
    assert.ok(r.every((s) => s.a.filter((a) => ["kid", "drummer", "trumpet"].includes(a.n)).every((a) => a.sheet.endsWith("Wet"))));
  }, { ...view, cfg: cfg({ condition: "rainy", temperature: 9 }) });
  h.test("wind: every ribbon to the same side", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.filter((a) => a.n === "kid").length === 4));
    const x = (await rec(p)).find((s) => of(s, "kid").length === 4);
    assert.ok(of(x, "kid").every((k) => k.sheet === `kid${k.i}L`), `${of(x, "kid").map((k) => k.sheet)}`);
  }, { ...view, cfg: cfg({ condition: "windy" }) });
  h.test("morning: a pretzel pushed onto the tip; two cones without feet", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.some((a) => a.push && a.f === 9 && a.looks.join().endsWith("held,grip"))));
    assert.ok((await rec(p)).some((s) => s.a.some((a) => a.f === 18 && a.looks.join().endsWith("held,grip"))), "brought to the tip, the hand over it");
    await seenFrame(p, () => __rec.some((s) => s.a.some((a) => a.looks.includes("slid"))));
    const r = await rec(p);
    assert.ok(r.some((s) => s.cones.join() === "straw,fir"));
  }, { ...view, cfg: cfg({ condition: "sunny", phase: "morning", rising: true }) });
  h.test("dawn: the child on the step, the paper off the roll", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.some((a) => a.n === "paper")) && __rec.some((s) => s.a.some((a) => a.n === "kid" && a.f === 13)));
    assert.ok((await rec(p)).some((s) => s.door && s.a.some((a) => a.n === "kid" && a.f === 6)));
    assert.ok((await rec(p)).every((s) => !s.a.some((a) => a.n === "kid" && a.f === 13) || s.a.some((a) => a.n === "stick")), "the stick stays on the step");
  }, { ...view, cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }) });
  h.test("small hours: a grown-up, four sticks, two still cones, no child", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.door && s.sticks.length === 3 && s.a.some((a) => a.n === "grown" && a.f < 2)));
    await seenFrame(p, () => __rec.some((s) => s.sticks.length === 4), null);
    const r = await rec(p);
    assert.ok(r.every((s) => !of(s, "kid").length));
    assert.ok(r.some((s) => s.cones.join() === "straw,fir"));
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }) });
  h.test("dusk: the stick by the door with half a pretzel, the green cone alone", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.sticks.includes("less")));
    const r = await rec(p);
    assert.ok(r.some((s) => s.sticks.join() === "half"));
    assert.ok(r.every((s) => !s.cones.length || s.cones.join() === "fir"));
  }, { ...view, cfg: cfg({ phase: "dusk" }) });
  h.test("night: four sticks without pretzels, a child waving", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.some((a) => a.wave)));
    assert.ok((await rec(p)).some((s) => s.sticks.join() === "none,none,none,none" && s.cones.join() === "fir"));
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night" }) });
  h.test("no wide card: drummer, two children and two cones along the bottom", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.filter((a) => a.n === "kid").length === 2 && s.a.some((a) => a.n === "winter")));
    const x = (await rec(p)).find((s) => of(s, "kid").length === 2 && of(s, "winter").length);
    assert.deepEqual([of(x, "drummer").length, of(x, "trumpet").length, of(x, "summer").length], [1, 0, 1]);
    assert.ok(x.a.every((a) => a.fixed));
  }, { ...view, cfg: cfg(), query: { cols: "4", stack: "0" } });
  h.test("stopped halfway through the dance: no error, nothing left", async (p) => {
    await install(p);
    await seenFrame(p, () => __rec.some((s) => s.a.some((a) => a.n === "winter" && a.f >= 5)));
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    assertNoErrors(p);
  }, { ...view, cfg: cfg() });
});
