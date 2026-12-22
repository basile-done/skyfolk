// Ouwe Sunderklaas on the mock dashboard: after dark the disguised players and
// the painted board in the street, neighbours guessing, the masks off; the
// children at dusk; the sewing behind the curtain; the 13th with the masks on
// pegs and the leftovers; wind, rain, a phone and no cards. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ouwe-sunderklaas-nl";
const cfg = (wx, part = "day") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-10-01", temperature: 6, ...wx } });
const NIGHT = { condition: "clear-night", phase: "night", rising: false };
// Actors of a name shown on the screen; a recorder of what was seen (every 40 ms).
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__names = new Set();
  window.__sheets = { "box-player": new Set(), "cap-player": new Set() };
  window.__balloons = new Set();
  setInterval(() => {
    for (const el of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) if (__seen(el.dataset.sfActor).includes(el)) window.__names.add(el.dataset.sfActor);
    for (const n of Object.keys(__sheets)) for (const a of __seen(n)) __sheets[n].add(a.querySelector("img").src);
    for (const k of ["say", "guess"]) if (document.querySelector(`#skyfolk-show .os-${k}`)) __balloons.add(k);
  }, 40);
});
const setUp = async (p) => {
  await install(p);
  await p.evaluate(() => { window.__set = (sel) => T.decor("osk-set").map((b) => b.querySelector(sel)).find(Boolean) || null; });
  await until(p, () => T.decor("osk-set").length === 1, null, 20000);
};
const PLAYERS = ["sheet-player", "box-player", "sack-player", "cap-player"];

describe("Ouwe Sunderklaas", () => {
  h.test("after dark: the four disguises and the board stand in the street, two neighbours guess, then the masks come off", async (p) => {
    await setUp(p);
    await until(p, (names) => names.every((n) => __seen(n).length) && __seen("board").length && __seen("neighbour").length === 2, PLAYERS, 30000);
    await until(p, () => __balloons.has("say") && __balloons.has("guess"), null, 30000);
    await until(p, () => __sheets["box-player"].size === 2, null, 40000);
    await until(p, () => __seen("box-player").length === 0, null, 40000);
  }, { mode: "window", cfg: cfg(NIGHT), timeout: 150000 });

  h.test("after dark: everybody stands apart, on the card top", async (p) => {
    await setUp(p);
    await until(p, () => __balloons.has("say"), null, 30000);
    const r = await p.evaluate((names) => [...names, "board"].flatMap((n) => __seen(n).map((a) => { const q = __rect(a); return [n, q.left, q.right, q.bottom]; })), PLAYERS);
    const l = r.slice().sort((a, b) => a[1] - b[1]);
    for (let i = 1; i < l.length; i++) assert.ok(l[i][1] >= l[i - 1][2] - 8, `${l[i][0]} on ${l[i - 1][0]}: ${l[i][1]} ${l[i - 1][2]}`);
    assert.ok(Math.max(...r.map((x) => x[3])) - Math.min(...r.map((x) => x[3])) <= 4, "one ground line");
  }, { mode: "window", cfg: cfg(NIGHT), timeout: 90000 });

  h.test("dusk: three masked children with a small board, two grown-ups watching; no grown-up in disguise", async (p) => {
    await setUp(p);
    await until(p, () => ["kid-plate", "kid-carton", "kid-bag"].every((n) => __seen(n).length) && __seen("neighbour").length === 2, null, 30000);
    await until(p, () => __balloons.has("say"), null, 20000);
    assert.deepEqual(await p.evaluate((n) => n.filter((x) => __names.has(x)), PLAYERS), []);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("dawn: the curtain half open on somebody sewing", async (p) => {
    await setUp(p);
    await until(p, () => { const img = __set(".os-house img"); if (!img) return false; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return [3, 4].includes(Math.round(-m.m41 / img.parentElement.offsetWidth)); }, null, 30000);
    assert.equal(await p.evaluate(() => __seen("sheet-player").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dawn", rising: true }), timeout: 60000 });

  h.test("morning: a neighbour carries the board home under its cloth", async (p) => {
    await setUp(p);
    await until(p, () => __seen("carrier").length && __seen("board").length, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 60000 });

  h.test("the 13th: two neighbours at the table under the masks on their pegs", async (p) => {
    await setUp(p);
    await until(p, () => __seen("eater").length === 2 && !!__set(".os-table"), null, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "after");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }, "after"), timeout: 60000 });

  h.test("wind: the paper cap blows off and its wearer goes after it", async (p) => {
    await setUp(p);
    await until(p, () => __names.has("paper-cap"), null, 40000);
    await until(p, () => __sheets["cap-player"].size >= 2, null, 10000);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "night", rising: false }), timeout: 90000 });

  h.test("rain: the players under an awning, umbrellas over the neighbours alone", async (p) => {
    await setUp(p);
    await until(p, () => !!__set(".os-awning") && __seen("sheet-player").length && __seen("neighbour").length === 2, null, 30000);
    const r = await p.evaluate((names) => [names.some((n) => __seen(n).some((a) => a.querySelector('[data-look="umbrella"]'))), __seen("neighbour").every((a) => a.querySelector('[data-look="umbrella"]'))], PLAYERS);
    assert.deepEqual(r, [false, true]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("a phone: the players and the neighbours fit on the screen", async (p) => {
    await setUp(p);
    await until(p, () => __seen("sheet-player").length && __seen("neighbour").length && __balloons.has("say"), null, 40000);
    assert.ok(await p.evaluate(() => __seen("sheet-player")[0].getBoundingClientRect().right <= innerWidth));
  }, { mode: "window", viewport: PHONE, cfg: cfg(NIGHT), timeout: 90000 });

  h.test("no cards: the street stands on the bottom edge and the play goes on", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector("#skyfolk-show .os-edge") && __seen("sheet-player").length && __balloons.has("say"), null, 40000);
    assert.ok(await p.evaluate(() => Math.abs(__rect(__seen("sheet-player")[0]).bottom - innerHeight) <= 8));
    assert.equal(await p.evaluate(() => T.decor("osk-set").length), 0);
  }, { mode: "window", cfg: cfg(NIGHT), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real dates (this show alone): the evening of 12 December 2027, and nothing on the 14th", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "night"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-12", ...NIGHT } }, timeout: 60000 });
});
