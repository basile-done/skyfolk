// Johannistag on the mock dashboard: one assertion for each review link (the
// hill, the well, the ring's distance, the jump, the lighting, the weather,
// the walker without cards) and a scene stopped halfway. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "johannistag-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-06-24", temperature: 18, condition: "partlycloudy", phase: "night", rising: false, ...wx } });
const view = (wx, more) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: cfg(wx), ...more });
const WIDE = { width: 1280, height: 800 };
// A recorder, every 100 ms: the figures, what they hold, the pile, the well.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const seen = (e) => +getComputedStyle(e).opacity > 0.6;
    const mid = (r) => r.left + r.width / 2;
    const figs = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect(), looks = [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look);
      const img = a.querySelector("img.st"), f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth);
      return { n: a.dataset.sfActor, x: mid(r), y: r.bottom, f, looks };
    });
    const hill = document.querySelector('[data-sf-decor="jo-hill"] [data-jo="hill"]');
    const wrap = document.querySelector('[data-sf-decor="jo-hill"] .ember-w');
    const frames = wrap ? [...wrap.querySelectorAll(".ember-f")] : [];
    const pile = frames.length ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(frames[frames.length - 1].querySelector("img")).transform).m41 / wrap.offsetWidth) : -1;
    const well = document.querySelector('[data-sf-decor="jo-well"] [data-jo="well"]');
    window.__rec.push({
      figs, pile, fire: wrap ? mid(wrap.getBoundingClientRect()) : null, hill: hill ? hill.getBoundingClientRect().top : null,
      fog: !!document.querySelector('[data-jo="fog"]'), plume: !!document.querySelector('[data-jo="plume"]'),
      well: well ? +well.dataset.garland : null, ribbons: document.querySelectorAll('[data-jo="ribbon"]').length, wellX: well ? mid(well.getBoundingClientRect()) : null,
      umbrella: !!document.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => window.__rec);
const wait = (p, fn, t = 90000) => until(p, fn, null, t);
const run = async (p, fn, t) => { await install(p); await wait(p, fn, t); return rec(p); };
// pile frames: 0 laid, 1 2 catching, 3 4 burning, 5 6 low, 7 embers, 8 covered, 9 laid in snow
const BURNING = (f) => f >= 1 && f <= 6;
// Nobody nearer to flames than the fixed distance: a grown-up's height (40 px)
// from the pile's edge (14) to the figure's edge (10).
const clear = (r) => { for (const s of r) if (BURNING(s.pile)) for (const a of s.figs.filter((f) => /^v\d$/.test(f.n))) assert.ok(Math.abs(a.x - s.fire) >= 14 + 40 + 8, `${a.n} ${Math.round(a.x - s.fire)} at pile ${s.pile}`); };
const ringN = (s) => s.figs.filter((a) => /^v\d$/.test(a.n)).length;

describe("Johannistag", () => {
  h.test("night: a fire though dusk never played, five at a distance, a dressed well; the jump; fresh wood; burning again", async (p) => {
    const r = await run(p, () => { const i = window.__rec.findIndex((s) => s.pile === 7); return i > 0 && window.__rec.slice(i).some((s) => s.pile === 3 && !s.figs.length); });
    const first = r.find((s) => ringN(s) === 5);
    assert.ok(first && BURNING(first.pile) && first.well === 3 && first.ribbons === 2 && first.hill != null);
    assert.ok(first.figs.some((a) => a.looks.includes("round")), "an arm round another");
    assert.ok(r.some((s) => s.pile === 7 && s.figs.some((a) => (a.n === "v3") && a.y < s.hill - 8)), "the couple in the air over the embers");
    assert.ok(r.some((s) => s.figs.some((a) => a.n === "v0" && a.looks.includes("logs") && Math.abs(a.x - s.fire) < 40)), "a man with wood at the embers");
    clear(r);
    assert.ok(r.every((s) => !s.umbrella));
  }, view({ condition: "clear-night" }));
  h.test("dusk: a man with a taper at the unlit pile, then the fire and two more", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.pile === 3 && s.figs.filter((a) => /^v\d$/.test(a.n)).length === 5));
    const at = r.find((s) => s.pile === 0 && s.figs.some((a) => a.n === "v0" && a.looks.includes("taper") && Math.abs(a.x - s.fire) < 60));
    assert.ok(at, "the taper at the pile");
    assert.equal(ringN(at), 3);
    assert.ok(!r[r.length - 1].figs.find((a) => a.n === "v0").looks.includes("taper"));
    clear(r);
  }, view({ phase: "dusk" }));
  h.test("small hours: an unlit pile, a lantern, a bare well", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "lantern-man" && a.looks.includes("lantern") && Math.abs(a.x - s.fire) < 45)));
    assert.ok(r.every((s) => s.pile <= 0 && s.ribbons === 0 && !s.well));
  }, view({ condition: "clear-night", rising: true }));
  h.test("dawn: a bare well, the basket, a hand on the stone", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "flowers") && s.figs.some((a) => a.n === "wa" && a.f === 9)));
    assert.ok(r.every((s) => s.pile <= 0 && s.ribbons === 0 && !s.well));
  }, view({ condition: "sunny", phase: "dawn", rising: true }));
  h.test("morning: the garland and two ribbons by both hands, then a look without a basket", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "pa")));
    assert.ok(r.some((s) => s.figs.some((a) => a.n === "wb" && a.f === 18)), "tying with both hands");
    assert.ok(r.some((s) => s.figs.some((a) => a.n === "wb" && a.looks.includes("ribbons-grip"))), "the bundle in a hand");
    assert.ok(r.some((s) => s.well === 3 && s.ribbons === 2));
    const last = r[r.length - 1];
    assert.ok(last.well === 3 && !last.figs.some((a) => a.n === "flowers" || a.looks.includes("basket")));
  }, view({ condition: "sunny", phase: "morning", rising: true }));
  h.test("afternoon: a dressed well, the grower with the spears in both hands, a woman looking in", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "gr" && a.looks.includes("asparagus") && a.looks.includes("asparagus-grip")) && s.figs.some((a) => a.n === "wa" && a.f === 17)));
    assert.ok(r.every((s) => s.well === null || s.well === 3));
  }, view({ condition: "sunny", phase: "afternoon" }));
  h.test("dusk, rain: hoods, the taper twice, a low fire, no umbrella", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.pile >= 5 && s.pile <= 6 && s.figs.filter((a) => /^v\d$/.test(a.n)).length === 5));
    const near = r.map((s) => s.figs.some((a) => a.n === "v0" && a.looks.includes("taper") && Math.abs(a.x - s.fire) < 54));
    assert.ok(near.filter((v, i) => v && !near[i - 1]).length >= 2, "twice to the pile");
    assert.ok(r.every((s) => !s.umbrella && s.pile !== 3 && s.pile !== 4));
  }, view({ condition: "rainy", phase: "dusk" }));
  h.test("night, rain: fire again, never the jump", async (p) => {
    const r = await run(p, () => window.__rec.filter((s, i, a) => i && s.figs.length && !a[i - 1].figs.length).length >= 3);
    assert.ok(r.every((s) => s.pile !== 7));
  }, view({ condition: "rainy" }));
  h.test("storm: a covered pile, two hooded at the foot", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.f === 13)));
    assert.ok(r.every((s) => s.pile === 8 || s.pile === -1));
    assert.equal(Math.max(...r.map(ringN)), 2);
  }, view({ condition: "lightning-rainy" }));
  h.test("wind: a plume, all five on one side", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.length === 5));
    const s = r.find((x) => x.figs.length === 5);
    assert.ok(s.plume && s.figs.every((a) => a.x < s.fire));
    clear(r);
  }, view({ condition: "windy" }));
  h.test("dusk, snow: the man brushes the pile first", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.pile === 1 || s.pile === 3));
    assert.ok(r.some((s) => s.pile === 9 && s.figs.some((a) => a.n === "v0" && a.looks.includes("sweep") && Math.abs(a.x - s.fire) < 34)), "an arm over the pile");
    assert.ok(r.some((s) => s.pile === 0));
    // the taper stays in his other hand while he brushes
    assert.ok(r.every((s) => s.figs.every((a) => !a.looks.includes("sweep") || a.looks.includes("taper"))), "the taper kept");
  }, view({ condition: "snowy", phase: "dusk", temperature: -2 }));
  h.test("fog: a wide glow", async (p) => {
    await run(p, () => window.__rec.some((s) => s.fog && s.figs.length === 5));
  }, view({ condition: "fog" }));
  h.test("hot night: a step further back, no sunglasses", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.length === 5), 90000);
    const s = r.find((x) => x.figs.length === 5);
    assert.ok(s.figs.every((a) => !a.looks.includes("shades") && Math.abs(a.x - s.fire) >= 72));
  }, view({ condition: "clear-night", temperature: 31 }, { viewport: WIDE }));
  h.test("frost: hands held out from the ring's distance", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.filter((a) => a.f === 8).length >= 3));
    clear(r);
  }, view({ condition: "clear-night", temperature: -4 }));
  for (const [condition, label] of [["rainy", "rain: hoods at the well"], ["snowy", "snow on the well's roof"]]) {
    h.test(`morning, ${label}`, async (p) => {
      const r = await run(p, () => window.__rec.some((s) => s.well === 3));
      assert.ok(r.every((s) => !s.umbrella));
    }, view({ condition, phase: "morning", rising: true, temperature: condition === "snowy" ? -1 : 15 }));
  }
  h.test("no wide card: a man with a lantern along the bottom, no fire", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.some((a) => a.n === "lantern-man" && a.looks.includes("lantern"))));
    assert.ok(r.every((s) => s.fire === null && s.well === null));
  }, view({ condition: "clear-night" }, { query: { cols: 4, stack: "0" } }));
  h.test("a narrow card: three in the ring", async (p) => {
    const r = await run(p, () => window.__rec.some((s) => s.figs.length === 3));
    clear(r);
  }, view({ condition: "clear-night" }, { query: { cols: 2, stack: "0" } }));
  h.test("a scene stopped halfway leaves no error", async (p) => {
    await install(p);
    await wait(p, () => window.__rec.some((s) => s.pile === 7));
    await p.evaluate(() => window.dispatchEvent(new Event("resize")));
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForTimeout(2500);
    assert.deepEqual(p.errs, []);
  }, view({ condition: "clear-night" }));
});
