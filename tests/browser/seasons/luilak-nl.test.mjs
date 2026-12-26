// Luilak on the mock dashboard: at dawn the children bang under the
// shuttered house until it opens, then it shuts again; in the small hours
// the lamp comes on before the window opens, and the cyclist rides by with
// a lamp; the quiet afternoon and evening keep the marks away; umbrellas on
// the children in rain and none at the window; no cyclist in a storm; a
// phone (one house, no horn); no cards (the bottom edge, the din still
// drawn); the real date. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "luilak-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 12, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("luilak-nl").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  const url = () => I.sprites().huis.url;
  // each house's { state, lit } (the newest box of each: a cross-fade puts the new one on top)
  window.__houses = () => [...document.querySelectorAll('[data-sf-decor="luilak-huis"]')].map((g) => {
    const imgs = [...g.querySelectorAll("img")].filter((i) => i.getAttribute("src") === url()), f = __frameOf(imgs[imgs.length - 1]);
    return f == null ? null : { state: Math.floor(f / 8), lit: Math.floor(f / 2) % 2 };
  }).filter(Boolean);
  window.__marks = () => document.querySelectorAll("#skyfolk-show .lk-din, #skyfolk-show .lk-tik").length;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__watch = async (ms, f) => { const o = []; for (let t = 0; t < ms; t += 100) { o.push(f()); await __sleep(100); } return o; };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Luilak", () => {
  h.test("dawn: pan and lids bang under the shuttered house, marks fly, the window opens, and it is shut again at the end", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __houses().length >= 1 && __houses().every((x) => x.state === 0), null, 15000);
    await until(p, () => __seen("pan").length === 1 && __seen("lids").length === 1, null, 25000);
    await until(p, () => __marks() > 0, null, 20000);
    await until(p, () => __houses().some((x) => x.lit === 1), null, 25000);
    await until(p, () => __houses().some((x) => [1, 2, 3, 4, 5, 6, 7, 8, 10].includes(x.state)), null, 15000);
    await until(p, () => __houses().every((x) => x.state === 0 && x.lit === 0), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("the small hours: the lamp comes on before the window opens; then the cyclist rides by with a lamp", async (p) => {
    await install(p);
    const seq = await p.evaluate(async () => {
      const o = [];
      for (let t = 0; t < 40000; t += 100) {
        for (const x of __houses()) { if (x.lit && !o.includes("lit")) o.push("lit"); if ([1, 2, 3, 4, 5, 6, 7, 8, 10].includes(x.state) && !o.includes("open")) o.push("open"); }
        if (o.includes("open")) break;
        await __sleep(100);
      }
      return o;
    });
    assert.deepEqual(seq, ["lit", "open"]);
    await until(p, () => { const a = document.querySelector('#skyfolk-show [data-sf-actor="cyclist"]'); return !!a && "sfFixed" in a.dataset && !!a.querySelector(".glow"); }, null, 50000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  for (const [label, wx] of [["afternoon", { condition: "sunny", phase: "afternoon", rising: false }], ["evening", { condition: "clear-night", phase: "night", rising: false }]]) {
    h.test(`${label}: the quiet street: the children going home, the marks gone`, async (p) => {
      await install(p);
      await until(p, () => __seen("pan").length === 1, null, 25000);
      const marks = await p.evaluate(() => __watch(18000, () => __marks()));
      assert.equal(Math.max(...marks), 0);
      assert.ok(await p.evaluate(() => __houses().length >= 1));
    }, { mode: "window", cfg: cfg(wx), timeout: 90000 });
  }

  h.test("rain at dawn: umbrellas on the children, none at the window", async (p) => {
    await install(p);
    await until(p, () => __seen("pan").length === 1 && !!__seen("pan")[0].querySelector('[data-look="umbrella"]'), null, 25000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="luilak-huis"] [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dawn", rising: true }), timeout: 60000 });

  h.test("a storm at dawn: one hurried clash, never a cyclist", async (p) => {
    await install(p);
    await until(p, () => __seen("pan").length === 1, null, 25000);
    const bikes = await p.evaluate(() => __watch(20000, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="cyclist"]').length));
    assert.equal(Math.max(...bikes), 0);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("a phone at dawn: one house, two children, no horn; the din drawn", async (p) => {
    await install(p);
    await until(p, () => __houses().length === 1 && __seen("pan").length === 1, null, 25000);
    await until(p, () => __marks() > 0, null, 25000);
    const horns = await p.evaluate(() => __watch(8000, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="horn"]').length + (document.querySelectorAll('[data-sf-decor="luilak-huis"]').length > 1 ? 10 : 0)));
    assert.equal(Math.max(...horns), 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  // the next visit of a phone's two children, once the last one's have gone: the side alternates, so two visits go both ways
  const nextVisit = (p) => p.evaluate(async () => {
    for (let t = 0; t < 40000 && document.querySelector('#skyfolk-show [data-sf-actor="pan"]'); t += 100) await __sleep(100);
  });
  const PHONE_HOME = { mode: "window", viewport: PHONE, query: { demo: "home" } };

  h.test("a phone at dawn: pan and lids both wait for the neighbour and leave together, walking right and left", async (p) => {
    await install(p);
    await p.evaluate(() => { sfTest.season("luilak-nl").internals.FORCE.step = 0; });
    const ways = [];
    for (let visit = 0; visit < 2; visit++) {
      if (visit) await nextVisit(p);
      await until(p, () => __seen("pan").length === 1 && __seen("lids").length === 1 && __houses().some((x) => [1, 2, 3, 4, 5, 6, 7, 8, 10].includes(x.state)), null, 40000);
      const r = await p.evaluate(async () => {
        const x = (n) => { const a = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return a ? __rect(a).left : null; };
        const at = { pan: x("pan"), lids: x("lids") }, left = {}, way = {};
        for (const t0 = performance.now(); performance.now() - t0 < 15000 && !(left.pan && left.lids); await __sleep(50)) {
          for (const n of ["pan", "lids"]) {
            const v = x(n);
            if (!left[n] && (v == null || Math.abs(v - at[n]) > 4)) { left[n] = performance.now(); way[n] = Math.sign(v - at[n]); }
          }
        }
        return { gap: Math.abs(left.pan - left.lids), way: way.pan };
      });
      ways.push(r.way);
      assert.ok(r.gap < 1500, `visit ${visit + 1}: ${Math.round(r.gap)} ms between the two leaving`);
    }
    assert.deepEqual(ways.sort(), [-1, 1]);
  }, { ...PHONE_HOME, cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 150000 });

  h.test("a phone in the afternoon: pan walks past the house on the card's edge, walking right and left", async (p) => {
    await install(p);
    const ways = [];
    for (let visit = 0; visit < 2; visit++) {
      if (visit) await nextVisit(p);
      await until(p, () => __seen("pan").length === 1 && __houses().length === 1, null, 40000);
      const r = await p.evaluate(async () => {
        const pan = () => { const a = document.querySelector('#skyfolk-show [data-sf-actor="pan"]'); return a && __rect(a); };
        const house = () => __rect(document.querySelector('[data-sf-decor="luilak-huis"] img').parentElement);
        // the stop: standing still by the house for half a second
        let was = null, still = 0, stop = null;
        for (let t = 0; t < 20000 && !stop; t += 100) {
          const a = pan(), b = house();
          still = a && was != null && Math.abs(a.left - was) < 1 && Math.abs(a.left + a.width / 2 - b.left - b.width / 2) < 90 ? still + 1 : 0;
          was = a && a.left;
          if (still >= 5) stop = a;
          await __sleep(100);
        }
        if (!stop) return { why: "no stop" };
        let off = 0, way = 0, past = false;
        for (let t = 0; t < 15000 && !past; t += 30) {
          const a = pan(), b = house();
          if (!a) break;
          if (!way && Math.abs(a.left - stop.left) > 4) way = Math.sign(a.left - stop.left);
          off = Math.max(off, Math.abs(a.bottom - stop.bottom));
          past = way > 0 ? a.left > b.right : way < 0 && a.right < b.left;
          await __sleep(30);
        }
        return { off, way, past };
      });
      ways.push(r.way);
      assert.ok(r.past, `visit ${visit + 1}: past the house (${JSON.stringify(r)})`);
      assert.ok(r.off <= 5, `visit ${visit + 1}: feet ${r.off} px off the card's edge`);
    }
    assert.deepEqual(ways.sort(), [-1, 1]);
  }, { ...PHONE_HOME, cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false }), timeout: 150000 });

  h.test("a phone in the morning: the knock comes from beside the window, nobody stands in front of the neighbour", async (p) => {
    await install(p);
    await p.evaluate(() => { sfTest.season("luilak-nl").internals.FORCE.step = 0; });
    await until(p, () => __seen("pan").length === 1 && __houses().some((x) => [2, 3, 4].includes(x.state)), null, 40000);
    const near = await p.evaluate(() => {
      const mid = (e) => { const r = __rect(e); return r.left + r.width / 2; };
      return Math.min(...["pan", "lids"].map((n) => Math.abs(mid(document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)) - mid(document.querySelector('[data-sf-decor="luilak-huis"] img').parentElement))));
    });
    assert.ok(near >= 20, `${Math.round(near)} px from the window's middle`);
    const frames = await p.evaluate(() => ["pan", "lids"].map((n) => __frameOf(document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img`))));
    assert.deepEqual(frames, [6, 6], "nobody left in the middle of a strike");
  }, { ...PHONE_HOME, cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("a phone on the ice: one child slips on the way in, and nobody walks into it", async (p) => {
    await install(p);
    await p.evaluate(() => { sfTest.season("luilak-nl").internals.FORCE.step = 0; });
    for (let visit = 0; visit < 2; visit++) {
      if (visit) await nextVisit(p);
      await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="pan"]'), null, 40000);
      const r = await p.evaluate(async () => {
        const el = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
        let slipped = false, near = Infinity;
        for (let t = 0; t < 5000; t += 40) {
          const a = el("pan"), b = el("lids");
          if (a && b) {
            if ([a, b].some((e) => __frameOf(e.querySelector("img")) === 5)) slipped = true;
            const q = __rect(a), w = __rect(b);
            if (slipped && Math.abs(q.bottom - w.bottom) < 10) near = Math.min(near, Math.abs(q.left - w.left));
          }
          await __sleep(40);
        }
        return { slipped, near };
      });
      assert.ok(r.slipped, `visit ${visit + 1}: a slip on the way in`);
      assert.ok(r.near >= 16, `visit ${visit + 1}: ${Math.round(r.near)} px between the two`);
    }
  }, { ...PHONE_HOME, cfg: cfg({ condition: "sunny", phase: "dawn", rising: true, temperature: -4 }), timeout: 150000 });

  h.test("a wide screen, the knock: nobody walks through another, coming or going, walking right and left", async (p) => {
    await install(p);
    await p.evaluate(() => { sfTest.season("luilak-nl").internals.FORCE.step = 0; });
    for (let visit = 0; visit < 2; visit++) {
      if (visit) await nextVisit(p);
      await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="pan"]'), null, 40000);
      const bad = await p.evaluate(async () => {
        const was = {}, out = [];
        for (const t0 = performance.now(); performance.now() - t0 < 40000; await __sleep(50)) {
          const at = ["pan", "lids", "horn"].map((n) => {
            const a = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
            if (!a || +getComputedStyle(a).opacity < 0.9) return null;
            const r = __rect(a);
            return { n, x: r.left + r.width / 2, y: r.bottom };
          });
          if (!at.some(Boolean) && Object.keys(was).length) break;
          for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
            const a = at[i], b = at[j], k = `${i}${j}`;
            if (!a || !b || Math.abs(a.y - b.y) > 6) continue; // hopping
            const side = Math.sign(a.x - b.x);
            if (was[k] && side && side !== was[k] && out.length < 4) out.push(`${a.n} through ${b.n} at ${Math.round(performance.now() - t0)} ms`);
            if (side) was[k] = side;
          }
        }
        return out;
      });
      assert.deepEqual(bad, [], `visit ${visit + 1}`);
    }
  }, { mode: "window", query: { demo: "home" }, cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 180000 });

  h.test("no cards: the children on the bottom edge, the din still drawn", async (p) => {
    await install(p);
    await until(p, () => { const a = __seen("pan")[0]; return !!a && "sfFixed" in a.dataset; }, null, 25000);
    await until(p, () => __marks() > 0, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date, switched on: the Saturday before Pentecost, 15 May 2027", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("pan").length === 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-15", condition: "sunny", phase: "dawn", rising: true } }, timeout: 60000 });

  h.test("Pentecost Sunday, 16 May 2027, plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "luilak-nl") || document.querySelector('#skyfolk-show [data-sf-actor="pan"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-16", condition: "sunny", phase: "dawn", rising: true } }, timeout: 60000 });
});
