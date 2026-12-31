// Första april on the mock dashboard: the errand, the note at the door, the
// herring changing hands, the two going off, the weather's looks, and the
// narrow dashboards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { only } from "../lib/helpers.mjs";

const h = harness();
const ID = "forsta-april-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-04-01", temperature: 6, condition: "sunny", phase: "morning", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// Every 100 ms: who is on screen, in which pose, with what.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const s = {};
    for (const a of root.querySelectorAll("[data-sf-actor]")) {
      if (+getComputedStyle(a).opacity < 0.5) continue;
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      s[a.dataset.sfActor] = {
        f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1,
        x: r.left + r.width / 2, y: r.bottom, looks: [...a.querySelectorAll("[data-look]:not([data-sf-leaving])")].map((e) => e.dataset.look), lean: a.querySelector(".sq") ? a.querySelector(".sq").style.transform : "",
      };
    }
    const house = document.querySelector('[data-sf-decor="fa-house"] [data-spot]');
    __rec.push({ a: s, house: house ? house.dataset.open : null, shop: !!document.querySelector('[data-sf-decor="fa-shop"] [data-spot]'), prints: !!document.querySelector('[data-fa="prints"]'), umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 100);
});
const seen = async (p, fn, timeout = 90000) => {
  await p.waitForFunction(`__rec.some(${fn})`, null, { timeout, polling: 100 });
  return p.evaluate(() => __rec);
};
const has = (who, look) => `(s) => s.a.${who} && s.a.${who}.looks.includes("${look}")`;
const noUmbrella = (r) => assert.ok(r.every((s) => !s.umbrella), "no umbrella");

describe("Första april", () => {
  h.test("morning: the note at the door, the shop, empty hands, then the herring", async (p) => {
    await install(p);
    const r = await seen(p, has("girl", "fish"));
    assert.ok(r.some((s) => s.house === "1" && s.a.man), "he stands in the open door");
    assert.ok(r.some((s) => s.shop && s.a.keeper && s.a.man), "the small shopkeeper at the shop");
    assert.ok(r.some((s) => s.a.man && s.a.man.looks.includes("hat") && s.a.man.looks.includes("note")));
    noUmbrella(r);
  }, { ...view, cfg: cfg() });
  h.test("dawn: the note is pushed under the door", async (p) => {
    await install(p);
    const r = await seen(p, "(s) => s.a.note && s.a.girl");
    assert.ok(r.some((s) => s.a.note && s.a.girl));
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("afternoon: the herring goes from her to him", async (p) => {
    await install(p);
    const r = await seen(p, has("man", "fish"));
    assert.ok(r.some((s) => s.a.girl && s.a.girl.looks.includes("fish")));
    assert.ok(r.filter((s) => s.a.man && s.a.man.looks.includes("fish")).every((s) => s.a.man.looks.includes("hat")));
  }, { ...view, cfg: cfg({ phase: "afternoon" }) });
  h.test("dusk: the two with a new note", async (p) => {
    await install(p);
    const r = await seen(p, has("man", "note"));
    assert.ok(r.some((s) => s.a.man && s.a.girl && s.a.man.looks.includes("fish")));
    const off = await seen(p, has("girl", "note"));
    assert.ok(off.some((s) => s.a.girl && s.a.girl.looks.includes("note")));
  }, { ...view, cfg: cfg({ phase: "dusk" }) });
  h.test("rain: hat over the hood, no umbrella; storm: he leans", async (p) => {
    await install(p);
    const r = await seen(p, "(s) => s.a.man && s.a.man.lean.includes('rotate')");
    noUmbrella(r);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("snow: footprints to the wall's edge, snow on the hat and the cap", async (p) => {
    await install(p);
    const r = await seen(p, "(s) => s.prints && s.a.girl && s.a.man && s.a.girl.looks.includes('snowcap') && s.a.man.looks.includes('snowcap')");
    noUmbrella(r);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  // (the house alone on one narrow card is held by the unit test of stageOf)
  h.test("no card for it: along the bottom, the empty hands, then she runs in", async (p) => {
    await install(p);
    const r = await seen(p, has("girl", "fish"));
    assert.ok(r.every((s) => !s.shop && s.house === null));
    assert.ok(r.some((s) => s.a.man && s.a.man.looks.includes("note")));
  }, { ...view, viewport: { width: 246, height: 800 }, query: { sections: 1, tiles: 2, cols: 1 }, cfg: cfg() });
});
