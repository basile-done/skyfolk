// Mucenicii on the mock dashboard: each review line, from a record of what is
// on screen every 100 ms.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mucenici-ro";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-09", temperature: 10, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: { width: 1280, height: 800 }, timeout: 240000 };
const install = (p) => p.evaluate(async () => {
  const P = { stand: 4 };
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5;
    const frame = (a) => { const i = a.querySelector("img.st"); return i ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / a.offsetWidth) : -1; };
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, f: frame(a), x: r.left + r.width / 2, b: r.bottom, fig: a.dataset.fig || "", looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), fixed: "sfFixed" in a.dataset }; });
    const q = (s) => document.querySelector(s);
    const fire = q('[data-sf-decor="muc-yard"] [data-fire]'), fr = fire && fire.getBoundingClientRect();
    __rec.push({
      scene: root.dataset.muScene || document.querySelector("[data-mu-scene]")?.dataset.muScene, actors,
      fire: fire ? fire.dataset.fire : null, fireX: fr ? fr.left + fr.width / 2 : null, fireH: fr ? fr.height : 0,
      roof: !!q('[data-sf-decor="muc-yard"] [data-leanto]'), frost: !!q('[data-sf-decor="muc-yard"] [data-frost]'),
      yard: !!q('[data-sf-decor="muc-yard"]'), plough: !!q("[data-plough]"), loaf: !!q("[data-loaf]"), gate: !!q("[data-gate]"), window: !!q("[data-window]"),
      puffs: root.querySelectorAll(":scope > div:not([data-sf-actor]) img").length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const P = { hit: 8, raise: 9, over: 10, down: 11, look: 12, nodA: 13, shrug: 14, laugh: 15, finger: 16, hood: 17, point: 18, reach: 19, hold: 20, eat: 23, bend: 26, push: 27, swA: 30, handsA: 35, handsB: 36, high: 37, rest: 7 };
const of = (s, n) => s.actors.find((a) => a.n === n);
const beats = (s) => of(s, "grandfather") && of(s, "child");
const wait = (p, fn, arg, ms = 90000) => until(p, fn, arg, ms);
const rec = (p) => p.evaluate(() => __rec);
// jump the date's record on: the next sequence of that part of the day is number n + 1
const jump = (p, cell, n, more = {}) => p.evaluate(([cell, n, more]) => {
  const seen = [];
  const walk = (root) => { for (const e of root.querySelectorAll("*")) { if (e.muDate) seen.push(e); if (e.shadowRoot) walk(e.shadowRoot); } };
  walk(document);
  for (const e of seen) e.muDate.st = { ...e.muDate.st, [`n${cell}`]: n, ...more };
  return seen.length;
}, [cell, n, more]);
const start = async (p, cell, n, more) => {
  await install(p);
  await wait(p, () => __rec.some((s) => s.actors.length), null, 30000);
  if (cell != null) assert.ok(await jump(p, cell, n, more) >= 1);
};

describe("Mucenicii", () => {
  h.test("morning, 10 degrees: the twig to the heap, then the beating with the sticks over their heads", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => { const g = s.actors.find((a) => a.n === "grandfather"); return g && g.looks.includes("twig") && s.fire === "heap" && g.f === 26; }));
    await wait(p, ([P]) => __rec.some((s) => s.scene === "beat" && s.actors.some((a) => a.n === "grandfather" && a.f === P.hit)), [P]);
    await wait(p, ([P]) => __rec.some((s) => { const g = s.actors.find((a) => a.n === "grandfather"), k = s.actors.find((a) => a.n === "child"); return g && k && g.f === P.over && k.f === P.over; }), [P]);
    const r = await rec(p);
    const hit = r.find((s) => s.scene === "beat" && beats(s) && of(s, "grandfather").f === P.hit);
    assert.equal(hit.fire, "lit");
    assert.ok(hit.fireX - of(hit, "child").x >= 84, "two body widths of empty card");
    assert.ok(r.some((s) => s.scene === "beat" && s.puffs > 0), "a puff");
    assert.ok(r.every((s) => !s.umbrella));
    for (const s of r) for (const a of s.actors) if (s.fire === "lit" && s.scene === "beat") assert.ok(Math.abs(a.x - s.fireX) >= 56, `${a.n} near the fire`);
  }, { ...view, cfg: cfg() });
  h.test("1 degree, cloudy: a shrug, then four strokes more", async (p) => {
    await start(p, 2, 1);
    await wait(p, ([P]) => __rec.some((s) => s.actors.some((a) => a.n === "grandfather" && a.f === P.shrug)), [P]);
    await wait(p, ([P]) => { const i = __rec.findIndex((s) => s.actors.some((a) => a.f === P.shrug)); return __rec.slice(i).some((s) => s.actors.some((a) => a.f === P.hit)); }, [P]);
  }, { ...view, cfg: cfg({ condition: "cloudy", temperature: 1 }) });
  h.test("-2 degrees: white ground and a slow nod", async (p) => {
    await start(p, 2, 1);
    await wait(p, ([P]) => __rec.some((s) => s.frost && s.actors.some((a) => a.n === "grandfather" && a.f === P.nodA)), [P]);
  }, { ...view, cfg: cfg({ temperature: -2 }) });
  h.test("rain: hoods, a lean-to over the fire, no umbrella", async (p) => {
    await start(p, 2, 1);
    await wait(p, () => __rec.some((s) => s.scene === "beat" && s.roof && s.actors.some((a) => a.fig === "gpaHood") && s.actors.some((a) => a.fig === "kidHood")));
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("storm: a finger to the sky, the heap only smoking", async (p) => {
    await start(p, 2, 1);
    await wait(p, ([P]) => __rec.some((s) => s.fire === "smoke" && s.actors.some((a) => a.n === "grandfather" && a.f === P.finger)), [P]);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("dawn: the dough bent into two loops on the table, the tray beside", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => s.window && s.actors.some((a) => a.n === "dough" && a.f === 2) && s.actors.some((a) => a.n === "tray" && a.f === 2) && s.actors.some((a) => a.n === "grandmother")));
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("afternoon, the third sequence: baked pastries brushed; the sixth: ladled into bowls", async (p) => {
    await start(p, 3, 2, { bakes: 0 });
    await wait(p, () => __rec.some((s) => s.actors.some((a) => a.n === "brush") && s.actors.some((a) => a.n === "tray" && a.f >= 22)));
    assert.ok(await jump(p, 3, 5, { bakes: 1 }) >= 1);
    await wait(p, () => __rec.some((s) => s.actors.some((a) => a.looks.includes("ladle")) && s.actors.some((a) => a.n === "bowl" && a.f === 2)), null, 120000);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });
  h.test("afternoon: the plough to the gate, the loaf hung on its handle", async (p) => {
    await start(p, 3, 1);
    await wait(p, ([P]) => __rec.some((s) => s.gate && s.plough && !s.loaf && s.actors.some((a) => a.n === "grandmother" && a.f === P.high && a.looks.includes("loaf"))), [P]);
    await wait(p, () => __rec.some((s) => s.plough && s.loaf));
    // a later plough finds it there: he tries the handles, she straightens the loaf
    await wait(p, () => { const s = __rec[__rec.length - 1]; return !s.actors.length; });
    assert.ok(await jump(p, 3, 4) >= 1);
    const from = (await rec(p)).length;
    await wait(p, ([from, P]) => __rec.slice(from).some((s) => s.loaf && s.actors.some((a) => a.n === "grandfather" && a.f === P.bend)), [from, P], 120000);
    await p.screenshot({ path: process.env.MU_STILLS ? `${process.env.MU_STILLS}/later-plough-1.png` : undefined });
    await wait(p, (from) => __rec.slice(from).some((s) => s.loaf && s.actors.some((a) => a.n === "grandmother")), from);
    await p.waitForTimeout(900);
    await p.screenshot({ path: process.env.MU_STILLS ? `${process.env.MU_STILLS}/later-plough-2.png` : undefined });
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });
  h.test("dusk: three at the table with a plate; night: the grey heap, the plough, a cat and nobody", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => ["grandmother", "grandfather", "child", "plate"].every((n) => s.actors.some((a) => a.n === n)) && s.plough && s.loaf));
    assert.ok((await rec(p)).every((s) => !s.actors.some((a) => /glass|cup/.test(a.n))));
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false }) });
  h.test("night, the second sequence: embers", async (p) => {
    await start(p, 5, 1);
    await wait(p, () => __rec.some((s) => s.scene === "embers" && s.fire === "grey" && s.plough && s.loaf && s.actors.length === 1 && s.actors[0].n === "cat"));
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }) });
  h.test("cards of 230 px: the beaters only", async (p) => {
    await start(p);
    await wait(p, ([P]) => __rec.some((s) => s.scene === "walk"), [P]);
    await wait(p, ([P]) => __rec.some((s) => s.scene === "beat" && s.actors.some((a) => a.f === P.hit)), [P]);
    const r = (await rec(p)).filter((s) => s.scene === "beat");
    assert.ok(r.every((s) => !s.fire && !s.plough && s.actors.every((a) => ["grandfather", "child"].includes(a.n))));
  }, { ...view, viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" }, cfg: cfg() });
  h.test("no wide card: along the bottom edge, three strokes each, a mucenic in the child's hand", async (p) => {
    await start(p, 2, 1);
    await wait(p, ([P]) => __rec.some((s) => s.scene === "walk" && s.actors.some((a) => a.n === "child" && a.fixed && a.looks.includes("muc") && a.f === P.hit)), [P]);
    await wait(p, ([P]) => __rec.some((s) => s.actors.some((a) => a.n === "grandfather" && a.f === P.look)), [P]);
  }, { ...view, viewport: PHONE, query: { cols: "4", stack: "0" }, cfg: cfg() });
});
