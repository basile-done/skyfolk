// Vodeni ponedeljak on the mock dashboard: before light the hostess and the
// jug, at dawn the table laid, in the morning the carriage, the jug tipped
// over the girl, the flower and the egg; in the afternoon the dance and the
// bucket at the doorstep; from dusk the drive home; the weather, no cards,
// a phone, and the real date. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vodeni-ponedeljak-rs";
const ON = { ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__look = (name, look) => __seen(name).some((a) => a.querySelector(`[data-look="${look}"]`));
  window.__frame = (a) => { const img = a.querySelector("img.st"), m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / parseFloat(a.style.width)) + 0 : null; };
  // what was seen over ms: the frames of each name, the drops, the looks
  window.__watch = async (ms) => {
    const names = ["young-man", "girl", "older-man", "hostess", "musician", "carriage"];
    const out = { frames: Object.fromEntries(names.map((n) => [n, []])), drops: 0, looks: [], most: {} };
    for (let t = 0; t < ms; t += 100) {
      out.drops = Math.max(out.drops, document.querySelectorAll('#skyfolk-show [data-vp="drop"]').length);
      for (const n of names) {
        const list = __seen(n);
        out.most[n] = Math.max(out.most[n] || 0, list.length);
        for (const a of list) {
          const f = __frame(a);
          if (!out.frames[n].includes(f)) out.frames[n].push(f);
          for (const l of a.querySelectorAll("[data-look]")) if (l.style.visibility !== "hidden" && !out.looks.includes(`${n}:${l.dataset.look}`)) out.looks.push(`${n}:${l.dataset.look}`);
        }
      }
      await new Promise((r) => setTimeout(r, 100));
    }
    return out;
  };
});
// frames: the young man's and the woman's
const M = { stand: 6, hat: 7, carry: 8, dip: 9, raise: 10, tip: 11, reach: 12, gifts: 13, play: 15, fling: 19, dance: 20 };
const G = { laugh: 7, pin: 8, egg: 9, up: 11, jug: 14 };
const MORNING = { condition: "sunny", phase: "morning", rising: true };
const AFTERNOON = { condition: "partlycloudy", phase: "afternoon", rising: false };

describe("Vodeni ponedeljak", () => {
  h.test("morning: the carriage with its bells, the jug dipped and tipped, a few drops on the laughing girl, then the flower and the egg", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("vp-yard").filter((b) => b.querySelector(".vp-well")).length), 1, "the well stands on a card");
    const w = await p.evaluate(() => __watch(17000));
    for (const f of [M.carry, M.dip, M.raise, M.tip, M.reach, M.gifts]) assert.ok(w.frames["young-man"].includes(f), `frame ${f} in ${w.frames["young-man"]}`);
    for (const f of [G.laugh, G.pin, G.egg]) assert.ok(w.frames.girl.includes(f), `girl ${f} in ${w.frames.girl}`);
    assert.ok(w.drops >= 2 && w.drops <= 5, `${w.drops} drops`);
    for (const l of ["young-man:flower", "young-man:egg", "young-man:cake"]) assert.ok(w.looks.includes(l), `${l} in ${w.looks}`);
    assert.ok(w.frames.musician.includes(M.play) || w.frames.musician.includes(M.play + 1), "the accordion");
    assert.ok(!w.most["older-man"], "no bucket in the morning");
  }, { mode: "window", cfg: cfg(MORNING), timeout: 90000 });

  h.test("afternoon: the round with its dance, then the older man's bucket for the hostess, who gives him a flower and an egg", async (p) => {
    await install(p);
    await until(p, () => __seen("young-man").some((a) => __frame(a) === 20), null, 45000);
    await until(p, () => __seen("older-man").length === 1, null, 45000);
    assert.equal(await p.evaluate(() => T.decor("vp-yard").filter((b) => b.querySelector(".vp-door")).length), 1, "the doorstep");
    const w = await p.evaluate(() => __watch(14000));
    assert.ok(w.frames["older-man"].includes(M.fling), `${w.frames["older-man"]}`);
    assert.ok(w.frames.hostess.includes(G.laugh), "she laughs");
    for (const l of ["older-man:flower", "older-man:egg"]) assert.ok(w.looks.includes(l), `${l} in ${w.looks}`);
    assert.ok(!w.most.girl, "the girl is not at the buckets");
  }, { mode: "window", cfg: cfg(AFTERNOON), timeout: 120000 });

  h.test("dusk: the carriage drives home, flowers on the young men, a girl waves", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1 && __seen("girl").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __seen("carriage")[0].dataset.vpCart), "cart2f", "flowers on every lapel");
    assert.equal(await p.evaluate(() => T.decor("vp-yard").filter((b) => b.querySelector(".vp-table")).length), 0, "the table carried in");
    const w = await p.evaluate(() => __watch(8000));
    assert.equal(w.drops, 0);
    assert.ok(!w.most["young-man"], "nobody gets down");
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("small hours: the hostess brings the jug to the well; no carriage", async (p) => {
    await install(p);
    await until(p, () => __seen("hostess").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(8000));
    assert.ok(w.frames.hostess.includes(G.jug), `${w.frames.hostess}`);
    assert.ok(!w.most.carriage && !w.most["young-man"]);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: the hostess spreads the cloth and the girl brings the gifts", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("hostess").length), 1);
    assert.equal(await p.evaluate(() => __seen("carriage").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("rain: the young man's umbrella, the same few drops", async (p) => {
    await install(p);
    await until(p, () => __look("young-man", "umbrella"), null, 25000);
    const w = await p.evaluate(() => __watch(9000));
    assert.ok(w.frames["young-man"].includes(M.tip) && w.drops >= 2 && w.drops <= 5);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("frost: collars up, the hat held, the dance", async (p) => {
    await install(p);
    await until(p, () => __look("young-man", "collar"), null, 25000);
    await until(p, () => __seen("young-man").some((a) => __frame(a) === 7), null, 25000);
    await until(p, () => __seen("young-man").some((a) => __frame(a) === 20), null, 40000);
  }, { mode: "window", cfg: cfg({ ...MORNING, temperature: -6 }), timeout: 120000 });

  h.test("storm: no musician and no dance, the sprinkling and the gifts all the same", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(14000));
    assert.ok(!w.most.musician);
    assert.ok(!w.frames["young-man"].includes(M.dance));
    assert.ok(w.looks.includes("young-man:flower"), `${w.looks}`);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("no cards: the yard plays along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("young-man").length === 1 && __seen("girl").length === 1, null, 30000);
    const r = await p.evaluate(() => ({ b: __seen().map((a) => __rect(a).bottom), h: innerHeight }));
    assert.ok(r.b.every((b) => b >= r.h - 40), JSON.stringify(r));
  }, { mode: "window", cfg: cfg(MORNING), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("phone: the jug and the gifts on a narrow card, without the musician", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 25000);
    const w = await p.evaluate(() => __watch(17000));
    assert.ok(w.frames["young-man"].includes(M.tip) && w.looks.includes("young-man:egg"), `${w.looks}`);
    assert.ok(!w.most.musician);
  }, { mode: "window", cfg: cfg(MORNING), viewport: PHONE, timeout: 90000 });

  h.test("on its real date, with the show switched on: Easter Monday 2027", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-03-29", ...MORNING } }, timeout: 60000 });
});
