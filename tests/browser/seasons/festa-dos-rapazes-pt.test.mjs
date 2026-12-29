// Festa dos Rapazes on the mock dashboard: one test per review link (the
// leap, the round, the loas, the masks, the fire, the supper and each
// weather). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "festa-dos-rapazes-pt";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-12-25", temperature: 5, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
const NAMES = ["careto", "piper", "householder-woman", "householder-man", "neighbour-woman", "neighbour-man", "child", "window", "table", "wall", "leaning-pole", "bench", "lamp", "loaf", "bread", "sound"];
// Every 60 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].map((a) => {
      const r = a.getBoundingClientRect();
      return {
        n: a.dataset.sfActor, who: a.dataset.who || "", s: a.dataset.sheet || "", f: +(a.dataset.f ?? -1), x: r.left + r.width / 2, y: r.bottom, op: +getComputedStyle(a).opacity, fixed: "sfFixed" in a.dataset,
        looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), slots: [...a.querySelectorAll('[data-look="gift"]')].length, held: a.querySelector('[data-look="held"]')?.dataset.gift ?? null, hung: [...a.querySelectorAll('[data-look="gift"]')].map((g) => +g.dataset.slot), at: a.querySelector('[data-look="mask"]')?.dataset.at ?? null,
      };
    }).filter((a) => a.op > 0.2 && a.x > 0 && a.x < innerWidth);
    const house = document.querySelector('[data-sf-decor="fr-house"] [data-house]'), fire = document.querySelector('[data-sf-decor="fr-fire"] .fr-flame');
    const fr = fire && fire.getBoundingClientRect();
    // each note as it first appears: how far from the piper
    const pipe = root.querySelector('[data-sf-actor="piper"]')?.getBoundingClientRect();
    const notes = [...root.querySelectorAll(".fr-note")].filter((n) => !n.sfSeen).map((n) => { n.sfSeen = true; const r = n.getBoundingClientRect(); return pipe ? Math.abs(r.left + r.width / 2 - pipe.left - pipe.width / 2) : 999; });
    __rec.push({ t: performance.now(), notes, a: actors, house: house ? house.dataset.house : null, fire: fr ? fr.left + fr.width / 2 : null, disc: !!document.querySelector('[data-fr="disc"]'), umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 60);
});
const rec = (p) => p.evaluate(() => __rec);
const caretos = (s) => s.a.filter((a) => a.n === "careto");
const named = (s, n) => s.a.find((a) => a.n === n);
// wait for a sample that passes `ok` (source of a predicate on one sample)
const seen = (p, ok, ms = 60000) => until(p, (src) => { const f = eval(src); return __rec.some(f); }, `(${ok})`, ms);
// the scene ran to its end and the next one started: the stage emptied, then filled again
const again = (p) => until(p, () => { const k = __rec.findIndex((s, i) => i && !s.a.length && __rec[i - 1].a.length); return k > 0 && __rec.slice(k).some((s) => s.a.length); }, null, 120000);
const clean = (r) => {
  for (const s of r) {
    assert.ok(!s.umbrella, "no umbrella");
    for (const a of s.a) assert.ok(NAMES.includes(a.n), a.n);
  }
};

describe("Festa dos Rapazes", () => {
  h.test("morning: the loas first (one copies the other, the neighbours laugh), then the leap: red in mid-leap, three jumping together", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.who === "red" && (a.f === 13 || a.f === 14)) && s.a.some((a) => a.who === "ochre" && (a.f === 13 || a.f === 14)));
    await seen(p, (s) => s.a.some((a) => a.who === "ochre" && a.f === 15) && s.a.some((a) => a.n.startsWith("neighbour") && a.f === 8));
    await seen(p, (s) => s.a.some((a) => a.who === "red" && a.f === 4 && a.s === "c-red-mask-dry"));
    await seen(p, (s) => ["red", "green", "ochre"].every((w) => s.a.some((a) => a.who === w && a.f === 9)));
    await again(p);
    const r = await rec(p), loas = r.findIndex((s) => s.a.some((a) => a.f === 13)), leap = r.findIndex((s) => s.a.some((a) => a.f === 4));
    assert.ok(loas < leap);
    clean(r);
  }, { ...view, cfg: cfg() });
  h.test("afternoon: the round first: the piper ahead, four gifts on the pole, an old woman hangs a sausage, then a loaf", async (p) => {
    await install(p);
    await seen(p, (s) => { const g = s.a.find((a) => a.who === "green"), pi = s.a.find((a) => a.n === "piper"); return g && pi && g.slots === 4 && pi.x > g.x + 20 && g.looks.includes("pole"); });
    await seen(p, (s) => s.a.some((a) => a.n === "householder-woman" && a.held === "sausage" && a.f === 18));
    await seen(p, (s) => s.house === "1" && s.a.some((a) => a.who === "green" && a.hung.includes(4)));
    await seen(p, (s) => s.a.some((a) => a.n === "householder-man" && a.held === "loaf"));
    await seen(p, (s) => s.a.some((a) => a.who === "green" && a.hung.includes(5)));
    await seen(p, (s) => s.a.some((a) => a.who === "green" && a.f === 29) && s.a.some((a) => a.who === "red" && a.f === 9));
    await again(p);
    const r = await rec(p);
    const far = r.flatMap((s) => s.notes);
    assert.ok(far.length > 5 && far.every((d) => d < 30), `the notes rise from the piper: ${Math.max(...far)}`);
    // the door between: the pole on one side of it, the piper past it
    const at = r.find((s) => s.a.some((a) => a.n === "householder-woman"));
    assert.ok(named(at, "piper").x > named(at, "householder-woman").x && named(at, "householder-woman").x > caretos(at).find((a) => a.who === "green").x);
    // from the moment he is seen to the end of the round, the piper is never gone
    const i = r.findIndex((s) => named(s, "piper")), j = r.findLastIndex((s) => s.a.some((a) => a.who === "green" && a.slots === 6 && a.f === 29));
    assert.ok(i >= 0 && j > i && r.slice(i, j).every((s) => named(s, "piper")), "the piper stays");
    clean(r);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });
  h.test("small hours: bare faces by a lit window, the masks lifted to the faces, then masked, tiptoeing", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.n === "window") && s.a.filter((a) => a.s.includes("-bare-") && a.at === "0").length === 2);
    await seen(p, (s) => s.a.some((a) => a.s.includes("-bare-") && a.at === "2"));
    await seen(p, (s) => s.a.filter((a) => a.s.includes("-mask-") && (a.f === 16 || a.f === 17)).length === 2);
    await again(p);
    clean(await rec(p));
  }, { ...view, cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }) });
  h.test("dawn: the leap, masked", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.n === "careto" && a.f === 4));
    await again(p);
    const r = await rec(p);
    assert.ok(r.every((s) => caretos(s).every((a) => a.s.includes("-mask-"))));
    clean(r);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("dusk: the fire: neighbours with hands stretched out, a careto and a child turning, nobody in front of it", async (p) => {
    await install(p);
    await seen(p, (s) => s.fire != null && s.a.filter((a) => a.n.startsWith("neighbour") && a.f === 7).length === 2);
    await seen(p, (s) => s.a.some((a) => a.who === "red" && a.f === 12) && s.a.some((a) => a.n === "child" && a.f === 13));
    await again(p);
    const r = await rec(p);
    const near = r.flatMap((s) => (s.fire == null ? [] : s.a.filter((a) => Math.abs(a.x - s.fire) <= 26).map((a) => `${a.n} ${Math.round(a.x - s.fire)}`)));
    assert.deepEqual([...new Set(near)], [], "nobody in front of the fire");
    clean(r);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false, condition: "cloudy" }) });
  h.test("night: the fire first, then supper: bare faces at the table, a loaf broken and handed round", async (p) => {
    await install(p);
    await seen(p, (s) => s.fire != null);
    await seen(p, (s) => s.a.some((a) => a.n === "loaf") && s.a.filter((a) => a.n === "careto" && a.s.includes("-bare-") && (a.f === 22 || a.f === 23)).length === 3);
    await seen(p, (s) => s.a.filter((a) => a.n === "bread").length === 3 && s.fire == null);
    await again(p);
    clean(await rec(p));
  }, { ...view, cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }) });
  h.test("afternoon, rain: limp rags, hoods, no umbrella", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.n === "householder-woman" && a.s === "p-old-rain") && s.a.some((a) => a.n === "piper" && a.s === "p-piper-rain"));
    await again(p);
    const r = await rec(p);
    assert.ok(r.every((s) => caretos(s).every((a) => a.s.endsWith("-wet"))));
    clean(r);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false, condition: "rainy" }) });
  h.test("night, storm: supper, nobody at the fire", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.filter((a) => a.n === "bread").length === 3);
    await again(p);
    const r = await rec(p);
    assert.ok(r.every((s) => s.fire == null));
    clean(r);
  }, { ...view, cfg: cfg({ phase: "night", rising: false, condition: "lightning-rainy" }) });
  h.test("morning, strong wind: the rags stream", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.n === "careto" && a.f === 4 && a.s.endsWith("-windF")), 90000);
    await again(p);
    clean(await rec(p));
  }, { ...view, cfg: cfg({ condition: "windy" }) });
  h.test("morning, snow and frost: snow on rags and pole, a white roof", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.who === "green" && a.looks.includes("pole") && a.looks.includes("snowcap")), 120000);
    await again(p);
    clean(await rec(p));
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -4 }) });
  h.test("dusk, fog: the fire a soft disc, the bells heard before the lad", async (p) => {
    await install(p);
    await seen(p, (s) => s.disc && s.a.some((a) => a.n === "sound"));
    await seen(p, (s) => s.a.some((a) => a.n === "careto" && a.op > 0.5));
    await again(p);
    clean(await rec(p));
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false, condition: "fog" }) });
  h.test("afternoon, 34 degrees: shirts, and a mask pushed up to the forehead", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.n === "householder-woman" && a.s === "p-old-shirt"));
    await seen(p, (s) => s.a.some((a) => a.s.includes("-brow-") && (a.f === 20 || a.f === 21)));
    await again(p);
    clean(await rec(p));
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false, temperature: 34 }) });
  h.test("no wide card: the leap along the bottom of the screen", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.n === "careto" && a.f === 4 && a.fixed && a.y > innerHeight - 40), 90000);
    await again(p);
    const r = await rec(p);
    assert.ok(r.every((s) => s.house == null && s.fire == null));
    clean(r);
  }, { ...view, cfg: cfg({ phase: "dawn" }), query: { cols: "4", stack: "0" } });
  // a scene stopped halfway (scrolled away, then the tab hidden) leaves no error (the harness fails on one)
  h.test("scrolled away and hidden halfway through the round: nothing left, no error", async (p) => {
    await install(p);
    await seen(p, (s) => s.a.some((a) => a.n === "householder-woman" && a.looks.includes("held")));
    await p.evaluate(() => window.scrollBy(0, 300));
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.2 && !("sfFixed" in a.dataset)).length), 0);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(4000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });
});
