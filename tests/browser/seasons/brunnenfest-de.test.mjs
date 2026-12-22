// Brunnenfest on the mock dashboard: Saturday's dusk (dressed, the lamps come
// on, the musicians), the serenade walked from fountain to fountain without
// crossing one, the dressing by the hour, Sunday, rain, heat, a phone and no
// cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "brunnenfest-de";
const ON = { ...only(ID), shows: { cultures: ["germany"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-12-01", temperature: 17, ...wx } });
const DUSK = { condition: "sunny", phase: "dusk" }, EVENING = { condition: "clear-night", phase: "night", rising: false };
const wide = { mode: "window", query: { cols: "1" }, timeout: 120000 };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__founts = () => [...T.decor("brunnen"), ...T.decor("brunnen-2"), ...document.querySelectorAll("#skyfolk-show [data-sf-fountain]")];
  window.__stage = () => __founts().map((b) => +b.querySelector("[data-body]").dataset.body);
  window.__lit = () => __founts().map((b) => b.querySelectorAll('[data-lamp][data-lit="1"]').length);
  // sample for ms: who stands where. bad: a figure on a fountain's card inside
  // the fountain; crowd: two standing figures on one spot
  window.__watch = async (ms) => {
    const bad = [], crowd = [], near = new Set(), last = new Map();
    for (let t = 0; t < ms; t += 100) {
      const boxes = __founts().map((b) => __rect(b)), now = __seen().map((a) => ({ a, r: __rect(a), name: a.dataset.sfActor }));
      for (const f of now) {
        const x = f.r.left + f.r.width / 2;
        f.still = Math.abs((last.get(f.a) ?? 1e9) - x) < 0.5;
        f.x = x;
        boxes.forEach((b, i) => {
          if (Math.abs(f.r.bottom - b.bottom) > 6) return;
          if (x + 12 > b.left && x - 12 < b.right) bad.push(`${f.name} in fountain ${i} at ${Math.round(x)}`);
          else if (f.still && Math.min(Math.abs(x - b.left), Math.abs(x - b.right)) < 200) near.add(`${f.name}:${i}`);
        });
      }
      for (const f of now) for (const g of now) if (f.a !== g.a && f.still && g.still && Math.abs(f.r.bottom - g.r.bottom) < 6 && Math.abs(f.x - g.x) < 30) crowd.push(`${f.name}/${g.name}`);
      for (const f of now) last.set(f.a, f.x);
      await new Promise((r) => setTimeout(r, 100));
    }
    return { bad: bad.slice(0, 5), crowd: crowd.slice(0, 5), near: [...near] };
  };
});
const BAND = ["singer", "guitarist", "accordionist"];
const band = (p) => until(p, (B) => B.every((n) => __seen(n).length === 1), BAND, 40000);

describe("Brunnenfest", () => {
  h.test("dusk, nothing remembered: the fountains stand dressed and dark, the lamps come on, then the musicians", async (p) => {
    await install(p);
    await until(p, () => __founts().length >= 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => [__stage().every((s) => s === 3), __lit().every((n) => n === 0), __seen("singer").length]), [true, true, 0]);
    await until(p, () => __lit().every((n) => n === 6), null, 30000);
    await band(p);
    assert.equal(await p.evaluate(() => __seen("neighbour").length), 1);
  }, { ...wide, cfg: cfg("day", DUSK) });

  h.test("the evening: lit from the start, three play at one fountain and walk on to the next, through neither fountain nor person", async (p) => {
    await install(p);
    await until(p, () => __founts().length === 2, null, 20000);
    assert.deepEqual(await p.evaluate(() => __lit()), [6, 6]);
    const r = await p.evaluate(() => __watch(30000));
    assert.deepEqual([r.bad, r.crowd], [[], []]);
    for (const n of BAND) for (const i of [0, 1]) assert.ok(r.near.includes(`${n}:${i}`), `${n} at fountain ${i}: ${r.near}`);
  }, { ...wide, cfg: cfg("day", EVENING) });

  h.test("Saturday morning: the flowers are tied in, a child helps", async (p) => {
    await install(p);
    await until(p, () => __founts().length >= 1, null, 20000);
    assert.ok(await p.evaluate(() => __stage().every((s) => s === 1)));
    await until(p, () => __seen("child").length === 1, null, 20000);
    await until(p, () => __stage().every((s) => s === 2), null, 30000);
  }, { ...wide, cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }) });

  h.test("Sunday morning: dressed and unlit, the neighbour with the can and an old man", async (p) => {
    await install(p);
    await until(p, () => __founts().length >= 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => [__stage().every((s) => s === 3), __lit().every((n) => n === 0)]), [true, true]);
    await until(p, () => __seen("neighbour").length === 1 && __seen("elder").length === 1, null, 30000);
  }, { ...wide, cfg: cfg("after", { condition: "sunny", phase: "morning", rising: true }) });

  h.test("Sunday afternoon: visitors", async (p) => {
    await install(p);
    await until(p, () => __seen("woman").length + __seen("parent").length >= 1, null, 30000);
  }, { ...wide, cfg: cfg("after", { condition: "sunny", phase: "afternoon" }) });

  h.test("rain at night: hooded lamps, the gateway, umbrellas", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("brunnen-bogen")[0], null, 20000);
    assert.ok(await p.evaluate(() => __founts().every((b) => b.querySelectorAll("[data-lamp] [data-hood] img").length === 6)), "a hood on every lamp");
    await band(p);
    await until(p, () => __seen("neighbour").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
  }, { ...wide, cfg: cfg("day", { ...EVENING, condition: "rainy" }) });

  h.test("heat: the water runs fuller, and it splashes as hands are cooled at the basin", async (p) => {
    await install(p);
    await until(p, () => __founts().length >= 1, null, 20000);
    assert.ok(await p.evaluate(() => __founts().every((b) => b.querySelector("[data-water]").dataset.water === "full")));
    await until(p, () => [...document.querySelectorAll("#skyfolk-show .pt")].some((e) => e.style.background.replace(/\s/g, "") === "rgb(154,208,255)"), null, 60000);
  }, { ...wide, cfg: cfg("day", { condition: "sunny", phase: "afternoon", temperature: 33 }) });

  h.test("a phone: a fountain on its card, the musicians apart and beside it", async (p) => {
    await install(p);
    await until(p, () => __founts().length >= 1, null, 20000);
    const r = await p.evaluate(() => __watch(20000));
    assert.deepEqual([r.bad, r.crowd], [[], []]);
    for (const n of BAND) assert.ok(r.near.includes(`${n}:0`), `${n}: ${r.near}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", EVENING), query: { stack: "0" }, timeout: 120000 });

  h.test("a phone with no cards, Saturday morning: one fountain, and the flowers are still tied in", async (p) => {
    await install(p);
    await until(p, () => __founts().length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __founts().length), 1);
    await until(p, () => __seen("child").length === 1 && __seen("neighbour").length === 1, null, 20000);
    await until(p, () => __stage().every((s) => s === 2), null, 30000);
    assert.equal(await p.evaluate(() => __seen("neighbour2").length), 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("no cards: the fountain stands at the bottom of the screen and the musicians walk up to it", async (p) => {
    await install(p);
    await until(p, () => __founts().length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("brunnen").length), 0);
    const r = await p.evaluate(() => __watch(22000));
    assert.deepEqual([r.bad, r.crowd], [[], []]);
    for (const n of BAND) assert.ok(r.near.includes(`${n}:0`), `${n}: ${r.near}`);
  }, { mode: "window", cfg: cfg("day", EVENING), query: { tiles: "0", stack: "0" }, timeout: 120000 });
});
