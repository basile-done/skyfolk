// Dan primirja on the mock dashboard: each scene of section 11, what is on
// screen in it. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dan-primirja-rs";
const day = (wx, part = "day") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: part === "day" ? "2027-11-11" : "2027-11-10", temperature: 8, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// A recorder, every 80 ms: one state of the screen per sample.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const show = document.querySelector("#skyfolk-show"), dec = document.querySelector("#skyfolk-decor");
    if (!show) return;
    const plant = dec && dec.querySelector('[data-dp="plant"]'), spot = dec && dec.querySelector('[data-dp="spot"]');
    const actors = [...show.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const img = a.querySelector("img.st");
      return { n: a.dataset.sfActor, f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1,
        badge: !!a.querySelector('[data-look="badge"]:not([data-sf-leaving])'), snow: !!a.querySelector('[data-look="snowcap"]'), x: a.getBoundingClientRect().left };
    });
    window.__rec.push({
      plant: plant ? +plant.dataset.f : -1, spot: spot ? +spot.dataset.f : -1, actors, names: actors.map((a) => a.n),
      door: !!dec?.querySelector('[data-dp="door"]'), shelf: +(dec?.querySelector('[data-dp="shelf"]')?.dataset.left ?? -1),
      pane: +(dec?.querySelector('[data-dp="pane"]')?.dataset.f ?? -1), paper: show.querySelector('[data-look="paper"]')?.dataset.what || "",
      breath: !!show.querySelector('[data-dp="breath"]'), drip: !!show.querySelector('[data-dp="drip"]'), umbrella: !!document.querySelector('[data-look="umbrella"]'),
    });
  }, 80);
});
const seen = async (p, fn, arg = null, ms = 50000) => { await until(p, fn, arg, ms); return p.evaluate(() => window.__rec); };
const both = (s) => s.names.includes("girl") && s.names.includes("gp");

describe("Dan primirja", () => {
  h.test("11 November, morning: water, the spot, one leaf, then wait", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.plant === 1 && s.spot === 3), null, 60000);
    const first = r.findIndex((s) => s.plant === 0 && both(s));
    assert.ok(first >= 0 && r.slice(0, first).every((s) => s.plant <= 0));
    assert.ok(r.filter((s) => s.actors.some((a) => a.n === "girl")).every((s) => s.actors.filter((a) => a.n !== "drop").every((a) => a.badge)), "every coat has its flower");
    assert.ok(r.every((s) => !s.umbrella && (s.plant < 15)));
    await seen(p, () => window.__rec.some((s) => s.plant === 4), null, 90000);
  }, { ...view, cfg: day() });
  h.test("11 November, afternoon: buds, then three flowers, then the street", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.plant === 18), null, 60000);
    assert.ok(r.some((s) => s.plant === 15));
    await seen(p, () => window.__rec.some((s) => s.names.includes("oldwoman") && s.names.includes("youngman")), null, 90000);
    const end = await p.evaluate(() => window.__rec);
    assert.ok(end.filter((s) => s.names.includes("oldwoman")).every((s) => s.actors.every((a) => a.badge)));
  }, { ...view, cfg: day({ phase: "afternoon", rising: false }) });
  h.test("11 November, dusk: the plant in flower and the two", async (p) => {
    await install(p);
    await seen(p, () => window.__rec.some((s) => s.plant === 18 && s.names.includes("girl") && s.names.includes("gp")));
  }, { ...view, cfg: day({ phase: "dusk", rising: false }) });
  h.test("11 November, night: the drawing against the pane", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.pane === 5));
    assert.ok(r.some((s) => s.paper === "green"));
  }, { ...view, cfg: day({ condition: "clear-night", phase: "night", rising: false }) });
  h.test("11 November, small hours: a brown curl and the bird", async (p) => {
    await install(p);
    await seen(p, () => window.__rec.some((s) => s.plant === 0 && s.names.includes("bird")));
  }, { ...view, cfg: day({ condition: "clear-night", phase: "night" }) });
  h.test("10 November, morning: no flower on a coat at the start, three on the shelf, then on every coat", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.shelf === 0 && s.actors.length === 3 && s.actors.every((a) => a.badge)), null, 60000);
    const start = r.find((s) => s.actors.length === 3);
    assert.equal(start.shelf, 3);
    assert.ok(start.actors.every((a) => !a.badge));
  }, { ...view, cfg: day({}, "lead") });
  h.test("10 November, afternoon: the two at the dried plant", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.plant === 0 && s.names.includes("girl") && s.names.includes("gp")));
    assert.ok(r.every((s) => s.plant <= 0));
  }, { ...view, cfg: day({ phase: "afternoon", rising: false }, "lead") });
  h.test("10 November, night: a brown curl on the sheet", async (p) => {
    await install(p);
    await seen(p, () => window.__rec.some((s) => s.paper === "curl"));
  }, { ...view, cfg: day({ condition: "clear-night", phase: "night", rising: false }, "lead") });
  h.test("rain: drops off the slab, a dry plant, no umbrella", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.drip && s.plant === 0 && s.names.includes("gp")));
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: day({ condition: "rainy", temperature: 7 }) });
  h.test("-3 degrees: breath", async (p) => {
    await install(p);
    await seen(p, () => window.__rec.some((s) => s.breath && s.names.includes("girl")));
  }, { ...view, cfg: day({ temperature: -3 }) });
  h.test("snow: snow on them, the plant in flower under its slab", async (p) => {
    await install(p);
    await seen(p, () => window.__rec.some((s) => s.plant === 18 && s.actors.some((a) => a.n === "gp" && a.snow)), null, 60000);
  }, { ...view, cfg: day({ condition: "snowy", temperature: -2, phase: "afternoon", rising: false }) });
  h.test("26 degrees: the two at the plant, the flowers on their coats", async (p) => {
    await install(p);
    await seen(p, () => window.__rec.some((s) => s.plant === 0 && s.actors.length === 2 && s.actors.every((a) => a.badge)));
  }, { ...view, cfg: day({ temperature: 26 }) });
  h.test("no wide card: a ledge at the bottom of the screen", async (p) => {
    await install(p);
    await seen(p, () => window.__rec.some((s) => s.names.includes("ledge") && s.names.includes("girl")));
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: day() });
});
