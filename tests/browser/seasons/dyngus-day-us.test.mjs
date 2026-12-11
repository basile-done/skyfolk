// Dyngus Day on the mock dashboard: before it is light a child creeps up
// with the bucket and the soaked one taps back with a willow branch; by day
// the water fight both ways and the walk in red and white; from the
// afternoon the polka with its notes and the plate of pierogi; the willows
// and the pail on the cards; the weather (the frozen pail, two buckets in
// the heat, the pistol and umbrellas in the rain, nothing thrown in a
// storm, a sprinkle in snow); no cards (one throw on the bottom edge); a
// phone, and the real date with the show switched on. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dyngus-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the frame a body shows (its strip is moved left by one frame's width per frame)
  window.__bodyFrame = (a) => { const img = a.querySelector("img.st"), m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / parseFloat(a.style.width)) + 0 : null; };
  window.__frames = (names) => names.flatMap((n) => __seen(n).map(__bodyFrame));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // what was seen over ms: the children's frames, thrown water, the most of each name at once
  window.__watch = async (ms) => {
    const seen = { kid: new Set(), adult: new Set(), splash: 0, drop: 0, notes: 0, most: {}, both: false, plate: new Set(), umbrella: 0 };
    for (let t = 0; t < ms; t += 120) {
      for (const f of __frames(["girl", "boy"])) seen.kid.add(f);
      for (const f of __frames(["man", "woman"])) seen.adult.add(f);
      seen.splash += document.querySelectorAll('#skyfolk-show [data-dd="splash"]').length;
      seen.drop += document.querySelectorAll('#skyfolk-show [data-dd="drop"]').length;
      seen.notes = Math.max(seen.notes, document.querySelectorAll("#skyfolk-show .dd-note").length);
      seen.umbrella = Math.max(seen.umbrella, document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length);
      for (const n of ["girl", "boy", "man", "woman"]) seen.most[n] = Math.max(seen.most[n] || 0, __seen(n).length);
      if (document.querySelectorAll('#skyfolk-show [data-dd="splash"]').length >= 2) seen.both = true;
      for (const a of __seen("woman")) { const w = a.querySelector('[data-look="plate"] img'); if (w) seen.plate.add(w.style.transform); }
      await __sleep(120);
    }
    return { ...seen, kid: [...seen.kid], adult: [...seen.adult], plate: seen.plate.size };
  };
});
const I = { stand: 6, tiptoe: 7, swing: 9, throw: 10, carry: 11, tap: 13, aim: 14, soaked: 15, shake: 16, laugh: 17, peek: 18, iced: 20 };
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Dyngus Day", () => {
  h.test("small hours: one child creeps up with the bucket and throws; the soaked one taps back; the willows and the pail on the cards", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("girl").length + __seen("boy").length >= 1 && T.decor("dd-things").length >= 1, null, 20000);
    const w = await p.evaluate(() => __watch(22000));
    for (const f of [I.tiptoe, I.throw, I.soaked, I.tap, I.laugh]) assert.ok(w.kid.includes(f), `frame ${f} in ${w.kid}`);
    assert.ok(w.splash > 0, "the water thrown");
    assert.ok(await p.evaluate(() => T.decor("dd-things").some((b) => b.querySelector(".dd-tw"))), "the willow branches in their bucket");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true, temperature: 15 }), timeout: 90000 });

  h.test("the next sequence: the other child throws", async (p) => {
    await install(p);
    // who stands with the bucket in each of two sequences
    const throwers = await p.evaluate(async () => {
      const out = [];
      for (let t = 0; t < 50000 && out.length < 2; t += 120) {
        for (const n of ["girl", "boy"]) if (__seen(n).some((a) => __bodyFrame(a) === 9) && out[out.length - 1] !== n) out.push(n);
        await __sleep(120);
      }
      return out;
    });
    assert.equal(throwers.length, 2, `throwers seen: ${throwers}`);
    assert.notEqual(throwers[0], throwers[1]);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true, temperature: 15 }), timeout: 90000 });

  h.test("morning: the water pistol, answered with the bucket, then both tap with their branches", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("boy").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(16000));
    for (const f of [I.aim, I.swing, I.throw, I.tap, I.laugh]) assert.ok(w.kid.includes(f), `frame ${f} in ${w.kid}`);
    assert.ok(w.drop > 0 && w.splash > 0, "drops and the bucket's water");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("morning, the second sequence: four walk over the cards with willow branches", async (p) => {
    await install(p);
    await until(p, () => __seen("man").length === 1 && __seen("woman").length === 1, null, 50000);
    const w = await p.evaluate(() => __watch(9000));
    assert.ok(w.most.girl >= 1 && w.most.boy >= 1, JSON.stringify(w.most));
    assert.ok(w.adult.includes(7) || w.adult.includes(8), "the grown-ups carry a branch");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("dusk: the polka in the hold with its hop, the children clap, notes rise; then the plate of pierogi goes round", async (p) => {
    await install(p);
    await until(p, () => __seen("man").length === 1 && __seen("woman").length === 1, null, 45000);
    const w = await p.evaluate(() => __watch(14000));
    assert.ok(w.adult.includes(10) && w.adult.includes(11), `the hold and the hop: ${w.adult}`);
    assert.ok(w.notes >= 1, "notes rise");
    assert.ok(w.kid.includes(I.laugh), "the children clap");
    await until(p, () => __seen("woman").some((a) => a.querySelector('[data-look="plate"]')), null, 45000);
    const v = await p.evaluate(() => __watch(14000));
    assert.ok(v.plate >= 2, `the plate empties: ${v.plate} states`);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("frost: the pail iced over; nothing comes out of the bucket, both peek, the willow taps", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("boy").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(18000));
    assert.equal(w.splash + w.drop, 0, "no water thrown");
    for (const f of [I.swing, I.iced, I.peek, I.tap]) assert.ok(w.kid.includes(f), `frame ${f} in ${w.kid}`);
    assert.ok(!w.kid.includes(I.soaked), "nobody soaked");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true, temperature: -4 }), timeout: 90000 });

  h.test("heat: both children throw a full bucket at once", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("boy").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(14000));
    assert.ok(w.both, "two splashes in the air at once");
    assert.ok(!w.kid.includes(I.aim), "no pistol");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false, temperature: 33 }), timeout: 90000 });

  h.test("rain: umbrellas, the pistol only and no bucket thrown", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("boy").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(14000));
    assert.equal(w.splash, 0, "no bucket");
    assert.ok(w.drop > 0 && w.kid.includes(I.aim), "the pistol");
    assert.ok(w.umbrella >= 2, "under umbrellas");
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("storm: everyone hurries over the card, nothing thrown", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length + __seen("boy").length >= 1, null, 20000);
    const s = await p.evaluate(() => __watch(12000));
    assert.equal(s.splash + s.drop, 0, "nothing thrown in a storm");
    assert.ok(!s.kid.includes(I.aim) && !s.kid.includes(I.throw) && !s.kid.includes(I.tap));
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("snow: a sprinkle from the pistol and no bucket; the pail heaped with snow, snow on the catkins", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("boy").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(14000));
    assert.equal(w.splash, 0, "no bucket thrown");
    assert.ok(w.drop > 0 && w.kid.includes(I.aim), "the pistol's drops");
    const f = await p.evaluate(() => {
      const fr = (img) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / parseFloat(img.parentElement.parentElement.style.width)) + 0 : null; };
      const boxes = T.decor("dd-things");
      return { twigs: boxes.map((b) => fr(b.querySelector(".dd-tw img"))).filter((v) => v != null), pail: boxes.filter((b) => !b.querySelector(".dd-tw")).map((b) => fr(b.querySelector("img"))) };
    });
    assert.ok(f.twigs.includes(2), `the twigs: ${f.twigs}`);
    assert.ok(f.pail.length === 0 || f.pail.includes(3), `the pail: ${f.pail}`);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", rising: true, temperature: 6 }), timeout: 90000 });

  h.test("no cards: the two children meet mid-screen on the bottom edge, one throw and the taps back", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("boy").length === 1, null, 20000);
    const r = await p.evaluate(() => ({ b: __seen().map((a) => __rect(a).bottom), h: innerHeight }));
    assert.ok(r.b.every((b) => b >= r.h - 6), JSON.stringify(r));
    const w = await p.evaluate(() => __watch(14000));
    assert.ok(w.splash + w.drop > 0, "water thrown");
    for (const f of [I.tap, I.laugh]) assert.ok(w.kid.includes(f), `frame ${f} in ${w.kid}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("phone: the water fight on one narrow card", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1 && __seen("boy").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(10000));
    assert.ok(w.kid.includes(I.aim) || w.kid.includes(I.throw), `${w.kid}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), viewport: PHONE, timeout: 90000 });

  h.test("on its real date, with the show switched on: Easter Monday", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("girl").length + __seen("boy").length >= 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-03-29", condition: "sunny", phase: "morning", rising: true } }, timeout: 60000 });
});
