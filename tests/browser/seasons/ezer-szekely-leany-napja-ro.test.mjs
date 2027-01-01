// Ezer Székely Leány Napja on the mock dashboard: the review links' lines, one test each, as far as a program can see them.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ezer-szekely-leany-napja-ro";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 5, preview: { date: "2027-07-03", condition, phase, rising: false, temperature: 22, ...o } });
const F = { stand: 4, ring: 5, line: 6, slapL: 7, slapR: 8, twirl: 9, shade: 11, sit: 12, up: 15, tie: 17, fall: 19, lifted: 20, lead: 30, sitoff: 33 };

// skip: the sequences of that time of day already played, so the next one is the skip-th.
const open = async (p, skip = 0) => {
  await p.evaluate((skip) => {
    const frame = (img) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
    window.__a = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect();
      return { who: a.dataset.who, l: r.left, x: r.left + r.width / 2, b: r.bottom, f: frame(a.querySelector(".fr img.st")), d: a.querySelector(".fl").style.transform.includes("-1") ? -1 : 1 };
    });
    window.__q = (s) => [...document.querySelectorAll(s)];
    if (!skip) return;
    let had = null;
    Object.defineProperty(wb, "ezDiary", { configurable: true, get: () => had, set: (v) => { if (v) for (let c = 0; c < 6; c++) v.n[c] = skip; had = v; } });
    wb.ezDiary = null;
  }, skip);
  await p.evaluate((id) => { sfTest.SHOW.stop(); wb.playSeasonal(`${id}:day`); }, ID);
};
const has = (p, fn, arg, ms = 60000) => until(p, fn, arg, ms);
const umbrellas = (p) => p.evaluate(() => __q("#skyfolk-show [data-look*=umbrella]").length);
const run = (name, c, skip, fn) => h.test(name, async (p) => { await open(p, skip); await fn(p); }, { cfg: c, timeout: 200000, viewport: PHONE });

describe(ID, () => {
  run("morning walk: a column two by two up the path, the cart last, the first couple looks back at two hills", cfg("sunny", "morning", { rising: true }), 1, async (p) => {
    await has(p, () => __a("pair").length >= 4 && __a("cart").length === 1);
    const [pairs, cart] = await p.evaluate(() => [__a("pair"), __a("cart")[0]]);
    assert.ok(pairs.every((a) => a.x > cart.x), "the cart is last");
    await has(p, (shade) => __a("pair").some((a) => a.f === 5 && a.d === -1), F.shade);
    assert.equal(await p.evaluate(() => __q('[data-ez="hills"] path').length), 2);
    assert.equal(await p.evaluate(() => __q('[data-ez="path"]').length), 1);
    assert.equal(await umbrellas(p), 0);
  });
  run("morning square: a ring of nine on the paving, fiddle and bass, the small girl lifted", cfg("sunny", "morning", { rising: true }), 0, async (p) => {
    await has(p, () => __a("girl").length + __a("lad").length + __a("small").length === 9 && __a("fiddler").length === 1 && __a("bass").length === 1);
    assert.equal(await p.evaluate(() => __q('[data-ez="paving"], [data-ez="lamp"]').length), 2);
    await has(p, (lifted) => __a("small").some((a) => a.f === lifted), F.lifted);
  });
  run("afternoon groups: lads slap their boots, girls turn, a rope on pegs", cfg("sunny", "afternoon"), 0, async (p) => {
    await has(p, ([s, t]) => __a("lad").filter((a) => a.f === s).length === 2 || __a("girl").filter((a) => a.f === t).length === 2, [F.slapL, F.twirl]);
    await has(p, (s) => __a("lad").some((a) => a.f === s), F.slapR);
    assert.equal(await p.evaluate(() => __q('[data-ez="rope"] rect').length), 4);
  });
  run("afternoon watch: two girls sit with boots off, the small girl on her seat", cfg("sunny", "afternoon"), 1, async (p) => {
    await has(p, ([sit, fall]) => __a("girl").filter((a) => a.f === sit).length === 2 && __a("boots").length === 2 && __a("small").some((a) => a.f === fall), [F.sitoff, F.fall]);
  });
  run("dusk together: one long line, hands on shoulders", cfg("partlycloudy", "dusk"), 0, async (p) => {
    await has(p, (line) => [...__a("girl"), ...__a("lad"), ...__a("small")].filter((a) => a.f === line).length === 9 && __a("arms").length === 1, F.line);
  });
  run("dusk picture: a still row before the box, then hats in the air", cfg("partlycloudy", "dusk"), 1, async (p) => {
    await has(p, () => __a("camera").length === 1);
    await has(p, () => __a("lad").length === 4 && __a("girl").length === 4);
    await has(p, () => __a("hat").length >= 2);
  });
  run("dawn: a mother ties a ribbon on a plait", cfg("sunny", "dawn", { rising: true }), 0, async (p) => {
    await has(p, (tie) => __a("mother").some((a) => a.f === tie) && __q('#skyfolk-show [data-look="ribbon"]').length === 1, F.tie);
    assert.equal(await p.evaluate(() => __a("small").length), 1);
  });
  run("night: a trodden saddle, one ribbon, a hare smelling it", cfg("clear-night", "night"), 0, async (p) => {
    await has(p, () => __a("hare").some((a) => a.f === 3), null);
    assert.equal(await p.evaluate(() => __q('[data-ez="ribbon"]').length), 1);
    assert.equal(await p.evaluate(() => __q("#skyfolk-show [data-who]").length), 0);
  });
  run("rain walk: shawls, hats on, no umbrella", cfg("rainy", "morning", { rising: true }), 1, async (p) => {
    await has(p, () => __a("pair").length >= 2);
    assert.equal(await umbrellas(p), 0);
  });
  run("storm groups: a couple beside the cart, the others under a sheet", cfg("lightning-rainy", "afternoon"), 0, async (p) => {
    await has(p, () => __a("sheet").length === 1 && __a("cart").length === 1 && __a("fiddler").length === 1);
    assert.equal(await umbrellas(p), 0);
  });
  run("fog walk: no hills", cfg("fog", "morning", { rising: true }), 1, async (p) => {
    await has(p, () => __a("pair").length >= 2);
    assert.equal(await p.evaluate(() => __q('[data-ez="hills"]').length), 0);
    assert.equal(await p.evaluate(() => __q('[data-ez="grass"], [data-ez="path"]').length), 1);
  });
  h.test("phone with no wide card: the column along the bottom, a couple turning", async (p) => {
    await open(p, 0);
    await has(p, (lead) => __a("pair").length >= 1 && __a("lad").some((a) => a.f === lead) && __a("joined").length === 1, F.lead);
    const b = await p.evaluate(() => [...__a("pair"), ...__a("lad")].map((a) => a.b));
    const H = await p.evaluate(() => innerHeight);
    assert.ok(b.every((y) => y > H - 8), "along the bottom edge");
  }, { cfg: cfg("sunny", "morning", { rising: true }), timeout: 200000, viewport: PHONE, query: { cols: 4, stack: "0" } });
});
