// 'Obby 'Oss on the mock dashboard: the dance with its sinking and rising, the
// homecoming through the stable door and the quiet after it, the singers, the
// dawn, no cards, and places apart from the decorations.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "obby-oss-gb";
const ON = { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 12, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => { const r = __rect(a); return +getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth; });
  window.__frame = (a) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / parseFloat(a.style.width));
  window.__door = () => { const b = T.decor("door")[0]; const img = b && b.querySelector("img"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0 : null; };
  // the 'Oss against everyone else shown: the smallest gap between boxes
  window.__gap = () => {
    const oss = __seen("oss")[0];
    if (!oss) return null;
    const o = __rect(oss);
    return Math.min(...["teaser", "follower"].flatMap(__seen).map((a) => { const r = __rect(a); return Math.max(r.left - o.right, o.left - r.right); }));
  };
});

describe("'Obby 'Oss", () => {
  h.test("morning: the 'Oss comes behind its Teaser, sinks flat and springs up, apart from everyone", async (p) => {
    await install(p);
    await until(p, () => __seen("oss").length && __seen("teaser").length && __seen("follower").length, null, 20000);
    assert.ok(await p.evaluate(() => __gap() >= 10), "gap at the start");
    await until(p, () => __seen("oss").some((a) => __frame(a) === 7), null, 40000);
    assert.ok(await p.evaluate(() => __gap() >= 10), "gap when flat");
    await until(p, () => __seen("oss").some((a) => __frame(a) === 0), null, 20000);
    assert.equal(await p.evaluate(() => __door()), 1);
  }, { mode: "window", cfg: cfg({ phase: "morning" }), timeout: 120000 });

  h.test("evening: the Teaser and then the 'Oss go in, the door shuts, and two followers stroll", async (p) => {
    await install(p);
    await until(p, () => __seen("oss").length, null, 20000);
    assert.equal(await p.evaluate(() => __door()), 1);
    await until(p, () => __door() === 0 && __seen("oss").length === 0, null, 60000);
    await until(p, () => __all("oss").length === 0 && __seen("follower").length === 2, null, 60000);
    assert.equal(await p.evaluate(() => __door()), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 150000 });

  h.test("small hours: three townspeople stand and sing, the door shut", async (p) => {
    await install(p);
    await until(p, () => __seen("towner").length === 3, null, 20000);
    const at = await p.evaluate(() => __seen("towner").map((a) => __rect(a).left));
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="towner"] > div:not(.sq):not(.glow) img'), null, 10000);
    assert.deepEqual(await p.evaluate(() => __seen("towner").map((a) => __rect(a).left)), at);
    assert.equal(await p.evaluate(() => __all("oss").length + __door()), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: greenery carried and a player, the 'Oss not yet out", async (p) => {
    await install(p);
    await until(p, () => __seen("bearer").length === 1 && __seen("follower").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __all("oss").length), 0);
  }, { mode: "window", cfg: cfg({ phase: "dawn" }), timeout: 90000 });

  for (const [what, viewport] of [["desktop", undefined], ["a phone", PHONE]]) h.test(`${what}: nobody stands on the door or the maypole`, async (p) => {
    await install(p);
    await until(p, () => __seen("oss").length && __seen("teaser").length, null, 20000);
    const hits = await p.evaluate(async () => {
      const bad = [];
      for (let t0 = performance.now(); performance.now() - t0 < 6000;) {
        const decor = [...T.decor("door"), ...T.decor("maypole")].map((e) => __rect(e));
        for (const a of ["oss", "teaser", "follower"].flatMap(__seen)) { const r = __rect(a); if (decor.some((d) => r.left < d.right && r.right > d.left && r.top < d.bottom && r.bottom > d.top + 8)) bad.push(a.dataset.sfActor); }
        await new Promise((r) => requestAnimationFrame(r));
      }
      return bad;
    });
    assert.deepEqual(hits, []);
  }, { mode: "window", viewport, cfg: cfg({ phase: "morning" }), timeout: 90000 });
});
