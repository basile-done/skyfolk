// Santo António on the mock dashboard: the night of the 12th (the troupe two
// by two under lit arches, the grill glowing, the garlands), rain (no arches,
// umbrellas, a bare table) and a storm (a covered grill, no stop, no child),
// the afternoon's brides and grooms, the lead-up (the altar dressed stage by
// stage, the saucer and the first coin, the grill carried in and lit by
// cross-fades), the 13th (the saucer carried home), the troupe gathering in
// fog at dusk (already lit: no lamp goes out), a stroll without cards, a
// phone's width (one pair, two couples, two garlands, nobody on one spot), and
// the real dates with the show switched on. In every test: the altar and its
// saint never move, no actor stands or jumps over its top and no arch reaches it.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "santo-antonio-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (pv, wx) => ({ ...ON, seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 18, ...wx } });
const night = (extra) => ({ condition: "clear-night", phase: "night", rising: false, ...extra });
// Page helpers: the actors that can be seen, the frame a window shows, a
// decoration's first box, the grill's frame and glow, and a watch on the altar.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth || parseFloat(img.closest(".a").style.width);
    return Math.round(-m.m41 / w);
  };
  window.__actorFrame = (a) => { const m = new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform); return Math.round(-m.m41 / parseFloat(a.style.width)); };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__grill = () => { const b = __box("grelha"), fr = b && b.querySelector(".ember-f img"); return fr ? __frame(fr) : null; };
  window.__glow = () => { const b = __box("grelha"), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : null; };
  window.__held = (what) => [...document.querySelectorAll(`#skyfolk-show [data-look="${what}"]`)].filter((e) => +getComputedStyle(e.closest(".a")).opacity > 0.5);
  window.__saucer = () => { const b = __box("trono"), s = b && b.querySelector("[data-pires] img"); return s ? __frame(s) : null; };
  // the altar's watch, every 50 ms: the picture unmoved in its box, no actor
  // over its top 28 px (walking, standing or jumping), no arch in its box
  window.__altar = { bad: [], seen: 0 };
  const tick = () => {
    const b = __box("trono"), pic = b && b.querySelector("[data-trono]");
    if (pic) {
      __altar.seen++;
      const r = __rect(b), q = __rect(pic);
      if (Math.abs(q.top - r.top) > 1 || Math.abs(q.left - r.left - 22) > 1) __altar.bad.push("the altar moved");
      if (+getComputedStyle(b).opacity > 0.5) {
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          if ("sfFixed" in a.dataset || +getComputedStyle(a).opacity <= 0.5) continue;
          const s = __rect(a);
          if (s.right > r.left + 1 && s.left < r.right - 1 && s.bottom > r.top + 1 && s.top < r.top + 28) __altar.bad.push(`${a.dataset.sfActor} over the altar`);
        }
        for (const e of __held("arco")) {
          const s = __rect(e);
          if (s.right > r.left && s.left < r.right && s.bottom > r.top && s.top < r.bottom) __altar.bad.push("an arch in the altar's box");
        }
      }
    }
    setTimeout(tick, 50);
  };
  tick();
});
// Two people on one spot: centres within 6 px on one row for 3 samples running
// (on the screen: everyone who has jumped off lands on the same point).
const crowd = (p, ms) => p.evaluate(async (ms) => {
  const run = new Map(), bad = new Set();
  for (let t = 0; t < ms; t += 150) {
    const xs = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => { const r = __rect(a); return [a, (r.left + r.right) / 2, r.bottom, r]; })
      .filter(([, , , r]) => r.right > 0 && r.left < innerWidth && r.top < innerHeight && r.bottom > 0);
    const now = new Set();
    xs.forEach(([a, x, y], i) => xs.slice(i + 1).forEach(([b, x2, y2]) => { if (Math.abs(x - x2) < 6 && Math.abs(y - y2) < 4) { const k = [a, b]; now.add(k); } }));
    for (const k of [...run.keys()]) if (![...now].some(([a, b]) => a === k[0] && b === k[1])) run.delete(k);
    for (const [a, b] of now) { const k = [...run.keys()].find((q) => q[0] === a && q[1] === b) || [a, b]; run.set(k, (run.get(k) || 0) + 1); if (run.get(k) >= 3) bad.add(`${a.dataset.sfActor}+${b.dataset.sfActor}`); }
    await new Promise((r) => setTimeout(r, 150));
  }
  return [...bad];
}, ms);
const altarOk = async (p) => assert.deepEqual(await p.evaluate(() => [...new Set(__altar.bad)]), []);
// Sample fn() every 150 ms for ms; → the list of values.
const sample = (p, fn, ms) => p.evaluate(async ({ fn, ms }) => {
  const f = new Function(`return (${fn})()`), out = [];
  for (let t = 0; t < ms; t += 150) { out.push(f()); await new Promise((r) => setTimeout(r, 150)); }
  return out;
}, { fn: fn.toString(), ms });
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });

describe("Santo António", () => {
  h.test("the night of the 12th: the altar, the grill glowing, the troupe under lit arches, garlands", async (p) => {
    await install(p);
    await until(p, () => !!__box("trono") && __grill() === 3 && __glow() > 0.5, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    assert.ok(await p.evaluate(() => T.decor("festoes").length > 0), "a garland strip");
    await until(p, () => __seen("marcher").length >= 2, null, 40000);
    await until(p, () => __held("arco").some((e) => { const l = e.closest(".a").querySelector(".sa-lit"); return l && +getComputedStyle(l).opacity > 0.9; }), null, 40000);
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), timeout: 120000 });

  h.test("the night in rain: umbrellas, no arch, a bare table, the grill still lit", async (p) => {
    await install(p);
    await until(p, () => __seen("marcher").length >= 1, null, 40000);
    await until(p, () => __seen("marcher").every((m) => m.querySelector('[data-look="umbrella"]')), null, 10000);
    const r = await sample(p, () => [__held("arco").length, __frame(document.querySelector('#skyfolk-show [data-mesa] img')), __grill()], 15000);
    assert.ok(r.every(([n]) => n === 0), "no arch");
    assert.ok(r.every(([, t]) => t === 0 || t === null), `table ${r.map((x) => x[1])}`);
    assert.ok(r.some(([, , g]) => g >= 1 && g <= 4), `grill ${r.map((x) => x[2])}`);
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ condition: "rainy", temperature: 16 })), timeout: 90000 });

  h.test("the night in a storm: the grill covered, no child", async (p) => {
    await install(p);
    await until(p, () => __grill() === 6, null, 15000);
    const k = await sample(p, () => __seen("kid").length, 20000);
    assert.ok(k.every((n) => n === 0));
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ condition: "lightning-rainy", temperature: 17 })), timeout: 60000 });

  h.test("the afternoon of the 12th: brides and grooms, the bride's veil, no marcher, sardines on the grill", async (p) => {
    await install(p);
    await until(p, () => __grill() === 2, null, 15000);
    await until(p, () => __seen("bride").length + __seen("groom").length >= 4, null, 40000);
    assert.ok(await p.evaluate(() => __seen("bride").every((b) => b.querySelector('[data-look="veu"]'))), "veils");
    assert.equal(await p.evaluate(() => __seen("marcher").length), 0);
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", temperature: 26 }), timeout: 90000 });

  h.test("the lead-up's morning: paper on the altar; never a grill, table, garland or pot", async (p) => {
    await install(p);
    await until(p, () => !!__box("trono"), null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => !!(__box("trono") && __box("trono").querySelector('[data-ov="papeis"]')), null, 60000);
    assert.equal(await p.evaluate(() => ["grelha", "mesa", "festoes", "vasos"].some((id) => T.decor(id).length > 0)), false);
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:lead:0`, { condition: "sunny", phase: "morning", temperature: 21 }), timeout: 90000 });

  h.test("the lead-up's dusk: the saucer goes out and takes a coin", async (p) => {
    await install(p);
    await until(p, () => __saucer() === 0, null, 60000);
    await until(p, () => __saucer() === 1, null, 60000);
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:lead:0`, { condition: "clear-night", phase: "dusk", temperature: 21 }), timeout: 150000 });

  h.test("the 11th at dusk: the grill lit by cross-fades", async (p) => {
    await install(p);
    await until(p, () => __grill() === 0, null, 15000);
    const seen = await p.evaluate(async () => {
      const fr = new Set(), op = [];
      for (let t = 0; t < 60000; t += 100) {
        const b = __box("grelha");
        for (const i of b ? b.querySelectorAll(".ember-w .ember-f img") : []) fr.add(__frame(i));
        op.push(__glow());
        if (fr.has(2)) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      return { fr: [...fr], op };
    });
    assert.ok(seen.fr.includes(1) && seen.fr.includes(2), `frames ${seen.fr}`);
    assert.ok(seen.op.some((o) => o > 0.05 && o < 0.95), "the glow came up by a fade");
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "clear-night", phase: "dusk", temperature: 22 }), timeout: 120000 });

  h.test("the 13th's evening: the saucer carried home", async (p) => {
    await install(p);
    await until(p, () => __held("pires").some(() => __seen("kid").length > 0), null, 60000);
    await until(p, () => !!__box("trono") && __saucer() === null, null, 10000);
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, night({ temperature: 19 })), timeout: 90000 });

  h.test("dusk in fog, the troupe gathering: the arches come already lit and never go dark", async (p) => {
    await install(p);
    await until(p, () => __held("arco").some((e) => +getComputedStyle(e.closest(".a")).opacity > 0.5), null, 60000);
    const op = await sample(p, () => __held("arco").map((e) => { const l = e.querySelector(".sa-lit"); return l ? +getComputedStyle(l).opacity : -1; }), 15000);
    assert.ok(op.flat().length > 0 && op.flat().every((o) => o > 0.9), `${op.flat()}`);
    await altarOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "dusk", rising: false, temperature: 15 }), timeout: 120000 });

  h.test("a phone at night: one pair under the arches, at most two garlands, nobody on one spot", async (p) => {
    await install(p);
    await until(p, () => __seen("marcher").length >= 2, null, 40000);
    const r = await sample(p, () => [__seen("marcher").length, T.decor("festoes").length], 12000);
    assert.ok(r.every(([n, g]) => n <= 2 && g <= 2), `${r}`);
    assert.deepEqual(await crowd(p, 9000), []);
    await altarOk(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day`, night()), timeout: 120000 });

  h.test("a phone in the afternoon of the 12th: two couples at most, nobody on one spot", async (p) => {
    await install(p);
    await until(p, () => __seen("bride").length >= 1, null, 40000);
    const r = await sample(p, () => __seen("bride").length + __seen("groom").length, 12000);
    assert.ok(Math.max(...r) <= 4 && Math.max(...r) >= 2, `${r}`);
    assert.deepEqual(await crowd(p, 9000), []);
    await altarOk(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", temperature: 26 }), timeout: 120000 });

  h.test("a phone, the table set on the 11th: nobody on one spot", async (p) => {
    await install(p);
    await until(p, () => __seen("neighbour").length >= 1, null, 40000);
    assert.deepEqual(await crowd(p, 30000), []);
    await altarOk(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:lead:1`, { condition: "sunny", phase: "afternoon", temperature: 25 }), timeout: 120000 });

  h.test("no cards in the lead-up's morning: the child and a neighbour stroll, a coin into the saucer in hand", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").length >= 1 && __seen("neighbour").length >= 1, null, 30000);
    await until(p, () => __held("pires").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => !!__box("grelha")), false);
  }, { mode: "window", cfg: cfg(`${ID}:lead:0`, { condition: "sunny", phase: "morning", temperature: 21 }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("no cards: they stroll along the bottom; no grill", async (p) => {
    await install(p);
    await until(p, () => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => !!__box("grelha")), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-06-10", ["lead", 0]], ["2027-06-11", ["lead", 1]], ["2027-06-12", ["day", 0]], ["2027-06-13", ["day", 1]]]) h.test(`on its real dates, switched on: ${date}`, async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "santo-antonio-pt"); }, null, 15000);
    const [, part, i] = await ctxOf(p);
    assert.deepEqual([part, i], want);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("14 June 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "santo-antonio-pt") || document.querySelector("#skyfolk-show [data-sf-actor]")) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-06-14", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
