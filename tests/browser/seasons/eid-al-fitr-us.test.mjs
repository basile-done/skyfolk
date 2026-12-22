// Eid al-Fitr on the mock dashboard: what stands on the cards and what plays
// at each time of day, the visit with its embrace and gift, no figure on the
// house, the umbrellas, and the walk along the bottom without cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "eid-al-fitr-us";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 15, ...wx } });
const install = (p) => p.evaluate((id) => {
  window.__I = sfTest.season(id).internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && getComputedStyle(a).visibility !== "hidden" && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__body = (a) => { const i = a.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / i.parentElement.offsetWidth); };
  window.__flying = (name) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __I.sprites()[name].url);
}, ID);
// no standing figure reaches into the house or the table beside another
const clear = (p) => p.evaluate(() => {
  const b = T.decor("eid-house")[0], house = b && __rect(b.querySelector("div[style*='width']"));
  const bad = [];
  for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
    if (+getComputedStyle(a).opacity <= 0.5 || getComputedStyle(a).visibility === "hidden") continue;
    const r = __rect(a);
    if (house && Math.min(r.right, house.right) - Math.max(r.left, house.left) > 6 && Math.abs(r.bottom - house.bottom) < 12) bad.push(a.dataset.sfActor);
  }
  return bad;
});

describe("Eid al-Fitr", () => {
  h.test("small hours: the house, the mother alone, no child", async (p) => {
    await install(p);
    await until(p, () => __seen("mum").length === 1 && !!T.decor("eid-house")[0], null, 25000);
    assert.equal(await p.evaluate(() => __seen("child").length), 0);
    assert.deepEqual(await clear(p), []);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: the child in morning clothes, then the new dress and the embrace", async (p) => {
    await install(p);
    await until(p, () => __seen("child").some((a) => a.querySelector("img.st").src === __I.sprites().childpj.url), null, 25000);
    await until(p, () => __seen("child").some((a) => a.querySelector("img.st").src === __I.sprites().child.url), null, 20000);
    await until(p, () => __seen("hug").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("morning: the parents sit at the table", async (p) => {
    await install(p);
    await until(p, () => ["mum", "dad"].every((n) => __seen(n).some((a) => __body(a) === __I.GF.sit)), null, 30000);
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("afternoon: the family walks in, embraces, the child gets the gift", async (p) => {
    await install(p);
    await until(p, () => __seen("mum").length === 1 && __seen("dad").length === 1 && __seen("child").length === 1, null, 30000);
    await until(p, () => __seen("hug").length === 1, null, 30000);
    await until(p, () => __flying("gift"), null, 30000);
    await until(p, () => __seen("child").some((a) => a.querySelector('[data-look="satchel"]')), null, 20000);
    assert.deepEqual(await clear(p), []);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("evening: the visit comes first, by a lit window", async (p) => {
    await install(p);
    await until(p, () => __seen("relative").length === 1, null, 40000);
    assert.ok(await p.evaluate(() => !!T.decor("eid-house")[0].querySelector(".glow")));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("afternoon, after the visit: the fair, the child is given a balloon animal", async (p) => {
    await install(p);
    await until(p, () => __flying("dog"), null, 80000);
    assert.ok(await p.evaluate(() => __seen("child").length === 1 && !!document.querySelector('#skyfolk-show [data-look="bunch"]')));
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 150000 });

  h.test("evening, after the visit: the family at the table, the child's gift on it", async (p) => {
    await install(p);
    await until(p, () => ["mum", "dad"].every((n) => __seen(n).some((a) => __body(a) === __I.GF.sit)), null, 80000);
    assert.ok(await p.evaluate(() => [...T.decor("eid-house")[0].querySelectorAll("img")].some((i) => i.getAttribute("src") === __I.sprites().table.url && new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 === -4 * i.parentElement.offsetWidth)));
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 150000 });

  h.test("rain: the family walks under umbrellas", async (p) => {
    await install(p);
    await until(p, () => __seen("mum").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("no cards: the family walks along the bottom and embraces; no house", async (p) => {
    await install(p);
    await until(p, () => __seen("hug").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => !!T.decor("eid-house")[0]), false);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });
});
