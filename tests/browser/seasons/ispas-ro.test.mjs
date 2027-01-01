// Ispas on the mock dashboard: the review lines, from a record of what is on
// screen every 100 ms.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ispas-ro";
const cfg = (wx, more = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-06-10", temperature: 20, condition: "sunny", phase: "morning", rising: true, ...wx }, ...more });
const view = { mode: "window", viewport: { width: 1280, height: 800 }, timeout: 240000 };
const small = { mode: "window", viewport: { width: 390, height: 844 }, timeout: 240000 };

const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const i = a.querySelector("img.st"), r = a.getBoundingClientRect(), s = a.querySelector('[data-look="sprig"]');
      return { n: a.dataset.sfActor, fig: a.dataset.fig || "", f: i ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / a.offsetWidth) : -1,
        x: r.left + r.width / 2, b: r.bottom, fixed: "sfFixed" in a.dataset, sprig: s ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(s.querySelector("img")).transform).m41 / s.offsetWidth) : null,
        looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), eggs: a.querySelector('[data-look="basket"]')?.dataset.eggs || null };
    });
    const q = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
    const house = q('[data-sf-decor="ispas-house"] [data-house]');
    __rec.push({
      scene: root.dataset.isScene, beat: root.dataset.isBeat, actors,
      house: house ? +house.dataset.house : null, branches: all('[data-sf-decor="ispas-house"] [data-branch]').length,
      lean: all("[data-branch]").map((e) => e.dataset.lean), lovage: !!q("[data-lovage]"), pot: !!q("[data-pot]"), eave: !!q("[data-eave]"),
      bowl: q("[data-bowl]")?.dataset.bowl, gates: all("[data-gate]").map((g) => { const r = g.getBoundingClientRect(); return { x: r.left + r.width / 2, b: r.bottom }; }),
      marks: root.querySelectorAll(":scope > img, :scope > div > img").length, umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const of = (s, n) => s.actors.find((a) => a.n === n);
const rec = (p) => p.evaluate(() => __rec);
const wait = (p, fn, arg, ms = 100000) => until(p, fn, arg, ms);
const beat = (p, scene, b) => wait(p, ([scene, b]) => __rec.some((s) => s.scene === scene && s.beat === b), [scene, b]);
// jump the date's record on: the next sequence of that part of the day is number n + 1
const jump = (p, cell, n) => p.evaluate(([cell, n]) => {
  let hit = 0;
  const walk = (root) => { for (const e of root.querySelectorAll("*")) { if (e.isDate) { e.isDate.st = { ...e.isDate.st, [`n${cell}`]: n }; hit++; } if (e.shadowRoot) walk(e.shadowRoot); } };
  walk(document);
  return hit;
}, [cell, n]);
const start = async (p, cell, n) => {
  await install(p);
  await wait(p, () => __rec.some((s) => s.actors.length), null, 60000);
  if (cell != null) assert.ok(await jump(p, cell, n) >= 1);
};
// who is on a gate stands at its foot, the child beside them on the same card
const level = (r) => { for (const s of r) if (s.scene === "give") for (const a of s.actors) { const g = s.gates.find((g) => Math.abs(g.x - a.x) < 12); if (g && a.n !== "child") { assert.ok(Math.abs(a.b - g.b) < 6, `${a.n} at its gate`); const k = of(s, "child"); if (k && s.beat === "offer" && Math.abs(k.x - a.x) < 50) assert.ok(Math.abs(k.b - a.b) < 6, `the child level: ${k.b} ${a.b}`); } } };

describe("Ispas", () => {
  h.test("morning: dye fills the basket, then an egg at a gate", async (p) => {
    await start(p);
    await beat(p, "dye", "red");
    await beat(p, "dye", "cover");
    await wait(p, () => __rec.some((s) => s.scene === "give" && s.actors.some((a) => a.n === "old-man" && a.looks.includes("bread"))));
    const r = await rec(p);
    const dye = r.filter((s) => s.scene === "dye");
    assert.ok(dye.some((s) => s.pot && s.bowl === "6"));
    assert.ok(dye.some((s) => of(s, "child")?.eggs === "6"));
    assert.ok(dye.some((s) => of(s, "grandmother")?.looks.includes("spoon")));
    const offer = r.find((s) => s.scene === "give" && s.beat === "offer" && of(s, "child") && of(s, "old-man"));
    assert.ok(of(offer, "child").looks.includes("egg") && of(offer, "child").sprig !== null && of(offer, "old-man").sprig !== null);
    assert.ok(r.some((s) => s.scene === "give" && of(s, "old-man")?.looks.includes("egg")));
    assert.ok(r.some((s) => s.scene === "give" && of(s, "old-man")?.looks.includes("bread")));
    level(r);
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg() });
  h.test("dawn: branches, lovage and sprigs go up", async (p) => {
    await start(p);
    await beat(p, "green", "tuck");
    await wait(p, () => __rec.some((s) => s.actors.some((a) => a.n === "child" && a.sprig !== null)));
    const r = await rec(p);
    assert.ok(r.some((s) => s.beat === "fix" && s.branches === 1 && of(s, "grandfather")));
    assert.ok(r.some((s) => s.branches === 2 && s.lovage));
    assert.equal(r.find((s) => s.scene === "green" && s.house !== null).branches, 0);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("afternoon: two old men greet; then the round leaves two eggs", async (p) => {
    await start(p, 3, 1);
    await beat(p, "greet", "look");
    await wait(p, () => __rec.some((s) => s.scene === "give" && s.actors.some((a) => a.n === "child" && a.eggs === "2")), null, 150000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.beat === "greet" && of(s, "grandfather")?.sprig !== null && of(s, "old-man")?.sprig !== null));
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });
  h.test("night: a dressed door, a lit window, a curled cat, nobody", async (p) => {
    await start(p);
    await beat(p, "quiet", "curl");
    await wait(p, () => __rec.some((s) => s.actors.some((a) => a.n === "cat" && a.f === 6)));
    const r = await rec(p), s = r.find((s) => s.actors.some((a) => a.n === "cat" && a.f === 6));
    assert.equal(s.branches, 2);
    assert.ok(s.house & 4, "lit");
    assert.ok(r.every((s) => s.actors.every((a) => a.n === "cat" || a.n === "leaf")));
  }, { ...view, cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }) });
  h.test("rain: hoods, no umbrella, the basket covered", async (p) => {
    await start(p, 2, 1);
    await beat(p, "give", "offer");
    const r = await rec(p);
    const s = r.find((s) => s.beat === "offer" && of(s, "child"));
    assert.equal(of(s, "child").fig, "kidHood");
    assert.equal(of(s, "child").eggs, "covered");
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("storm: the stove under the eaves, the lid held", async (p) => {
    await start(p);
    await beat(p, "dye", "red");
    const r = await rec(p), s = r.find((s) => s.beat === "red");
    assert.ok(s.eave && of(s, "grandmother").looks.includes("lid"));
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("wind: branches and sprigs lean; the round stays on its cards", async (p) => {
    await start(p, 2, 1);
    await beat(p, "give", "offer");
    await beat(p, "give", "bless");
    const r = await rec(p), s = r.find((s) => s.beat === "offer" && of(s, "child"));
    assert.deepEqual(s.lean, ["1", "1"]);
    assert.ok(of(s, "child").sprig > 0);
    level(r);
  }, { ...view, cfg: cfg({ condition: "windy" }) });
  h.test("390 px with no wide card: the walk along the bottom", async (p) => {
    await start(p);
    await beat(p, "walk", "offer");
    const r = await rec(p);
    assert.ok(r.some((s) => s.beat === "offer" && of(s, "child")?.fixed && of(s, "old-man")?.fixed));
  }, { ...small, cfg: cfg(), query: { cols: 4, stack: "0" } });
  h.test("stopped halfway: nobody is left and nothing fails", async (p) => {
    await start(p, 2, 1);
    await beat(p, "give", "offer");
    await p.evaluate(() => sfTest.SHOW.stop());
    await p.waitForTimeout(6000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, { ...view, cfg: cfg() });
});
