// New Year's pork and sauerkraut on the mock dashboard: the pig going
// forward and the hen going backward, the lidded pot carried to the family
// table, and the two asleep. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pork-and-sauerkraut-us";
const cfg = (phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition: "sunny", phase, ...o } });
// The pig and the hen of one pass, sampled until both have gone: where each is
// (its centre, its feet), whether it is fully shown, the way it faces and the
// frame it showed; the most marks of each kind there at once, and which.
const walk = (p) => p.evaluate(async () => {
  const get = (name) => {
    const e = document.querySelector(`#skyfolk-show [data-sf-actor="${name}"]`);
    if (!e) return null;
    const r = __rect(e), img = e.querySelector("img.st"), op = +getComputedStyle(e).opacity;
    const frame = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(e.style.width));
    return { x: (r.left + r.right) / 2, y: r.bottom, op, full: op >= 0.9, frame, mirrored: /scaleX\(-1\)/.test(e.querySelector(".fl").style.transform), snow: !!e.querySelector('[data-look="snow"]') };
  };
  let pieces = [];
  const out = [], marks = { furrow: 0, scratch: 0 }, ground = new Set(), t0 = performance.now();
  let had = false;
  while (performance.now() - t0 < 60000) {
    const pig = get("pig"), hen = get("hen");
    if (pig && hen) had = true;
    if (had && !pig && !hen) break;
    if (pig || hen) out.push({ pig, hen });
    for (const k of Object.keys(marks)) {
      const all = [...document.querySelectorAll(`#skyfolk-show [data-look="${k}"]`)];
      marks[k] = Math.max(marks[k], all.length);
      all.forEach((e) => ground.add(e.dataset.ground));
      if (k === "furrow" && all.length > pieces.length) pieces = all.map((e) => { const r = __rect(e); return { l: r.left, r: r.right, b: r.bottom }; }).sort((a, b) => a.l - b.l);
    }
    await new Promise((r) => setTimeout(r, 60));
  }
  return { out, marks, pieces, ground: [...ground], cards: T.cards().map((c) => ({ l: c.l, r: c.r, t: c.t })) };
});
// On its first card: the pig well forward, the hen well back, both facing
// right, the pig stepping and rooting, the hen raking, then down off behind.
function assertForwardAndBack({ out, marks, pieces, cards }) {
  const both = out.filter((s) => s.pig && s.hen && s.pig.full && s.hen.full);
  assert.ok(both.length > 20, `samples: ${both.length}`);
  const level = both.filter((s) => Math.abs(s.pig.y - s.hen.y) < 3);
  assert.ok(level.length > 10, "side by side on one card");
  const first = level[0], last = level[level.length - 1];
  assert.ok(last.pig.x - first.pig.x >= 30, `the pig went forward: ${first.pig.x} → ${last.pig.x}`);
  const back = Math.min(...level.map((s) => s.hen.x));
  assert.ok(first.hen.x - back >= 25, `the hen went back: ${first.hen.x} → ${back}`);
  assert.ok(first.hen.x < first.pig.x, "behind the pig");
  assert.ok(both.every((s) => !s.hen.mirrored && !s.pig.mirrored), "both heading right");
  const pigFrames = new Set(both.map((s) => s.pig.frame)), henFrames = new Set(both.map((s) => s.hen.frame));
  assert.ok([1, 3].some((f) => pigFrames.has(f)) && [4, 5].some((f) => pigFrames.has(f)), `the pig steps and roots: ${[...pigFrames]}`);
  assert.ok(henFrames.has(1) && henFrames.has(2), `the hen reaches and rakes: ${[...henFrames]}`);
  assert.ok(marks.furrow >= 2 && marks.scratch >= 2, `dug ground and claw marks: ${marks.furrow}, ${marks.scratch}`);
  // on the first card one furrow: every piece touches the one before
  const card = cards.find((c) => first.pig.x > c.l && first.pig.x < c.r && Math.abs(first.pig.y - c.t) < 5);
  const row = pieces.filter((k) => !card || (Math.abs(k.b - pieces[0].b) < 2 && k.l < card.r));
  assert.ok(row.length >= 2 && row.every((k, i) => !i || k.l < row[i - 1].r), `one furrow: ${JSON.stringify(row)}`);
  const hens = out.filter((s) => s.hen).map((s) => s.hen), end = hens[hens.length - 1];
  assert.ok(end.y > last.hen.y + 8 && end.x < back - 15 && end.op < 0.7, `the hen drops off behind, fading: ${end.x}, ${end.y}, ${end.op}`);
}
// Nothing of the pig and hen with food, nor the other way round.
const together = (p) => p.evaluate(() => {
  const all = [document.querySelector("#skyfolk-show"), document.querySelector("#skyfolk-decor")].filter(Boolean), n = (q) => all.reduce((k, e) => k + e.querySelectorAll(q).length, 0);
  return [n('[data-sf-actor="pig"], [data-sf-actor="hen"], [data-k="pig"], [data-k="hen"]') > 0, n('[data-k="table"], [data-sf-actor="cook"], [data-look^="pot"]') > 0];
});
const frameNow = (p) => p.evaluate(() => {
  const box = T.decor("table")[0], img = box && box.querySelector('[data-k="table"] img');
  return img ? Math.abs(Math.round(new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(img.closest("[data-k]").style.width))) + 0 : null;
});

// A scene at the bottom edge, and the dashboards that have no card for it.
const GROUND = (key) => `#skyfolk-show [data-look="ground-${key}"]`;
const NONE = { tiles: "0", stack: "0" }, NARROW = { cols: "4", stack: "0" }, ROW = { sections: "4", tiles: "2", stack: "0" };
const facing = (p, sel) => p.evaluate((sel) => {
  const b = document.querySelector(sel), pig = b.querySelector('[data-k="pig"]'), hen = b.querySelector('[data-k="hen"]');
  return { pig: __rect(pig).left, hen: __rect(hen).left, bottom: __rect(pig).bottom, vh: innerHeight, henMirrored: /scaleX\(-1\)/.test(hen.innerHTML), pigMirrored: /scaleX\(-1\)/.test(pig.innerHTML), others: [...b.querySelectorAll("[data-k]")].map((e) => e.dataset.k).sort().join() };
}, sel);
function assertApart(s) {
  assert.ok(s.henMirrored && !s.pigMirrored, "facing apart: the pig forward, the hen backward");
  assert.ok(s.hen < s.pig, "the hen behind the pig");
  assert.equal(s.others, "hen,pig,sleeper,straw", "nothing else there: no letter");
}

describe(ID, () => {
  h.test("the morning: the pig goes forward rooting, the hen rakes and loses ground, then drops off behind", async (p) => {
    const w = await walk(p);
    assertForwardAndBack(w);
    assert.deepEqual(w.ground, ["0"], "dry earth");
    // on to another card, further right, and off ahead
    const at = (s) => w.cards.find((c) => s.pig && Math.abs(s.pig.y - c.t) < 5 && s.pig.x > c.l && s.pig.x < c.r);
    const on = w.out.filter((s) => s.pig && s.pig.full).map(at).filter(Boolean), stood = [...new Set(on)].filter((c) => on.filter((k) => k === c).length >= 12);
    assert.ok(stood.length >= 2 && stood[stood.length - 1].l > stood[0].l, `cards the pig stood on: ${JSON.stringify(stood)}`);
    const pigs = w.out.filter((s) => s.pig).map((s) => s.pig.x);
    assert.ok(pigs.every((x, i) => !i || x >= pigs[i - 1] - 2) && pigs[pigs.length - 1] > stood[1].r - 40, "forward all the way, off ahead");
    // the next card is the level one beside it, not one far down
    assert.ok(Math.abs(stood[1].t - stood[0].t) < 100, `level: ${stood[0].t}, ${stood[1].t}`);
  }, { mode: "window", cfg: cfg("morning"), timeout: 90000 });

  h.test("snow: on both backs, and the furrow and marks of snow stay on the card", async (p) => {
    const w = await walk(p);
    assert.ok(w.out.every((s) => (!s.pig || s.pig.snow) && (!s.hen || s.hen.snow)));
    assert.deepEqual(w.ground, ["2"]);
    assert.ok(w.marks.furrow >= 2 && w.marks.scratch >= 2);
  }, { mode: "window", cfg: cfg("morning", { condition: "snowy" }), timeout: 90000 });

  h.test("rain: a dark wet furrow; in the wind the hen is sent back further", async (p) => {
    const step = (w) => { const xs = w.out.filter((s) => s.hen && s.hen.full && s.hen.frame === 0).map((s) => s.hen.x), d = xs.slice(1).map((x, i) => xs[i] - x).filter((v) => v > 4); return d.length ? Math.max(...d) : 0; };
    const wet = await walk(p);
    assert.deepEqual(wet.ground, ["1"]);
    await p.evaluate(() => wb.setPreview({ condition: "windy", phase: "morning" }));
    const wind = await walk(p);
    assert.deepEqual(wind.ground, ["0"]);
    assert.ok(step(wind) > step(wet) + 3 && step(wet) > 0, `${step(wet)} → ${step(wind)}`);
  }, { mode: "window", cfg: cfg("morning", { condition: "rainy" }), timeout: 150000 });

  h.test("the same on a phone", async (p) => {
    assertForwardAndBack(await walk(p));
  }, { mode: "window", viewport: PHONE, cfg: cfg("dawn"), timeout: 90000 });

  for (const [where, viewport] of [["a desktop", undefined], ["a phone", PHONE]]) {
    h.test(`the afternoon on ${where}: the lidded pot is carried to the table and set down, the chair is taken, it steams`, async (p) => {
      await until(p, () => T.decor("table").length === 1, null, 12000);
      assert.equal(await frameNow(p), 0, "no pot yet, the chair empty");
      await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cook"] img[data-look="pot"]'), null, 20000);
      assert.equal(await frameNow(p), 0);
      await until(p, () => T.decor("table")[0].querySelectorAll('[data-k="steam"]').length === 2, null, 30000);
      await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="cook"]'), null, 20000);
      assert.ok((await frameNow(p)) >= 2, "served, seated");
      assert.deepEqual(await together(p), [false, true], "no pig and no hen with the pot");
    }, { mode: "window", ...(viewport ? { viewport } : {}), cfg: cfg("afternoon", { condition: "rainy" }), timeout: 90000 });
  }

  h.test("from the afternoon to dusk in one window: the table is gone before the sleepers are drawn; the steam stays within the reach it declares", async (p) => {
    await until(p, () => T.decor("table").some((b) => b.querySelector('[data-k="steam"]')), null, 40000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="cook"]'), null, 20000);
    const over = await p.evaluate(async () => {
      let most = 0, jumps = 0, last = [];
      for (const t0 = performance.now(); performance.now() - t0 < 2500; await new Promise((r) => requestAnimationFrame(r))) {
        const b = T.decor("table")[0], top = __rect(b).top;
        b.querySelectorAll('[data-k="steam"]').forEach((e, i) => {
          const up = top - __rect(e).top;
          if (up < last[i] - 2 && last[i] < 4) jumps++; // back to the pot half way up
          last[i] = up;
          most = Math.max(most, up);
        });
      }
      return [most, jumps, sfTest.DECOR.list.find((d) => d.id === "table").reach];
    });
    assert.ok(over[0] > 4 && over[0] <= over[2] + 0.5, `the steam above the box: ${over}`);
    assert.equal(over[1], 0, "the steam rises to the end, also as the family bends to the plates");
    await p.evaluate(() => wb.setPreview({ condition: "sunny", phase: "dusk" }));
    const s = await p.evaluate(async () => {
      const seen = (q) => [...document.querySelectorAll(q)].some((e) => { let o = 1; for (let k = e; k && k.nodeType === 1; k = k.parentElement) o *= +getComputedStyle(k).opacity; return o > 0; });
      let both = 0, table = 0;
      for (const t0 = performance.now(); performance.now() - t0 < 40000; await new Promise((r) => requestAnimationFrame(r))) {
        const a = seen('#skyfolk-decor [data-k="table"]'), b = seen('#skyfolk-decor [data-k="pig"]');
        if (a) table++;
        if (a && b) both++;
        if (b && !a) return { both, table, rest: true };
      }
      return { both, table, rest: false };
    });
    assert.deepEqual([s.both, s.table > 0, s.rest], [0, true, true], JSON.stringify(s));
  }, { mode: "window", cfg: cfg("afternoon"), timeout: 120000 });

  h.test("the walk with the pot cut short by a scroll: the pot is brought again, once", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cook"] img[data-look="pot"]'), null, 20000);
    await p.evaluate(() => scrollBy(0, 30));
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="cook"]'), null, 10000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cook"] img[data-look="pot"]'), null, 30000);
    await until(p, () => T.decor("table").some((b) => b.querySelector('[data-k="steam"]')), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="pot-moving"]').length), 0);
  }, { mode: "window", cfg: cfg("afternoon"), timeout: 90000 });

  // Scrolled until its card has left the screen: the scene comes back on
  // another card; a pot that was served stays served.
  for (const [what, id, phase, ready] of [["the table", "table", "afternoon", '[data-k="steam"]'], ["the sleepers", "rest", "night", '[data-k="pig"]']]) {
    h.test(`after a scroll that takes its card away, ${what} on another card`, async (p) => {
      await until(p, ([id, q]) => T.decor(id).some((b) => b.querySelector(q)), [id, ready], 40000);
      await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="cook"]'), null, 20000);
      await p.evaluate((id) => { const r = __rect(T.decor(id)[0]); scrollBy(0, r.bottom > innerHeight / 2 ? r.bottom + 40 : r.bottom + 10); }, id);
      await until(p, (id) => T.decor(id).length === 0, id, 10000);
      await until(p, ([id, q]) => T.decor(id).some((b) => { const r = __rect(b); return b.querySelector(q) && r.bottom > 60 && r.bottom < innerHeight; }), [id, ready], 30000);
      assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="cook"]').length), 0, "no second pot");
    }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(phase, { rising: false }), timeout: 120000 });
  }

  // No card to stand on: the whole scene along the bottom edge.
  for (const [where, query, viewport] of [["no cards", NONE, PHONE], ["four narrow columns", NARROW, PHONE], ["one row under the strip", ROW, undefined]]) {
    const o = { mode: "window", query, ...(viewport ? { viewport } : {}), timeout: 90000 };
    h.test(`${where}, the morning: the pig forward and the hen backward along the bottom edge`, async (p) => {
      const w = await walk(p), vh = await p.evaluate(() => innerHeight);
      assertForwardAndBack(w);
      assert.ok(w.out.filter((s) => s.pig && s.pig.full && s.pig.frame < 6).every((s) => Math.abs(s.pig.y - vh) < 5), "on the screen's bottom edge");
      assert.ok(w.pieces.every((k) => k.b <= vh + 2), "the furrow on the screen");
    }, { ...o, cfg: cfg("morning") });
    h.test(`${where}, the afternoon: the pot is carried forward to the table at the bottom edge and served`, async (p) => {
      await until(p, (g) => document.querySelector(g), GROUND("table"), 20000);
      const xs = await p.evaluate(async (g) => {
        const out = [], t0 = performance.now();
        while (performance.now() - t0 < 40000 && !document.querySelector(`${g} [data-k="steam"]`)) {
          const c = document.querySelector('#skyfolk-show [data-sf-actor="cook"]');
          if (c) { const r = __rect(c); out.push([r.left, r.right, r.bottom - innerHeight, /scaleX\(-1\)/.test(c.querySelector(".fl").style.transform)]); }
          await new Promise((r) => setTimeout(r, 60));
        }
        return out;
      }, GROUND("table"));
      assert.ok(xs.length > 10 && xs[xs.length - 1][0] - xs[0][0] >= 40, `walked: ${xs[0]} → ${xs[xs.length - 1]}`);
      assert.ok(xs.every(([l, , b, m]) => l >= 0 && Math.abs(b) < 4 && !m), "on the screen's bottom edge, facing the table");
      await until(p, (g) => document.querySelectorAll(`${g} [data-k="steam"]`).length === 2, GROUND("table"), 20000);
      assert.deepEqual(await together(p), [false, true]);
      assert.equal(await p.evaluate(() => T.decor("table").length), 0);
    }, { ...o, cfg: cfg("afternoon") });
    h.test(`${where}, the night: the two asleep at the bottom edge, facing apart`, async (p) => {
      await until(p, (g) => document.querySelector(g), GROUND("rest"), 20000);
      const s = await facing(p, GROUND("rest"));
      assertApart(s);
      assert.ok(Math.abs(s.bottom - s.vh) < 4, `at the bottom edge: ${s.bottom}`);
      assert.deepEqual(await together(p), [true, false]);
    }, { ...o, cfg: cfg("night", { rising: false }) });
  }

  h.test("three narrow columns: the table on its card, the pot carried forward, always on the screen", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 12000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cook"] img[data-look="pot"]'), null, 20000);
    const xs = await p.evaluate(async () => {
      const out = [], q = () => document.querySelector('#skyfolk-show [data-sf-actor="cook"]');
      for (let c; (c = q()); ) { const r = __rect(c); out.push([r.left, r.right, /scaleX\(-1\)/.test(c.querySelector(".fl").style.transform) ? -1 : 1]); await new Promise((r) => setTimeout(r, 60)); }
      return out;
    });
    const d = xs[0][2];
    assert.ok(xs.every((s) => s[2] === d && s[0] >= 0 && s[1] <= 390), "one way, on the screen");
    assert.ok((xs[xs.length - 1][0] - xs[0][0]) * d >= 40, `forward: ${xs[0]} → ${xs[xs.length - 1]}`);
  }, { mode: "window", viewport: PHONE, query: { cols: "3", stack: "0" }, cfg: cfg("afternoon"), timeout: 60000 });

  for (const [name, phase, o] of [["dusk: the hen standing", "dusk", {}], ["the evening: the hen roosting", "night", { rising: false }], ["the small hours: the hen roosting", "night", { rising: true }]]) {
    h.test(`${name} behind the sleeping pig, facing the other way`, async (p) => {
      await until(p, () => T.decor("rest").length === 1, null, 12000);
      assertApart(await facing(p, '#skyfolk-decor [data-sf-decor="rest"]'));
      assert.deepEqual(await together(p), [true, false], "no food with them");
    }, { mode: "window", cfg: cfg(phase, { condition: "clear-night", ...o }), timeout: 60000 });
  }

  h.test("the sleepers follow the weather: snow on both when it starts, none once it is over", async (p) => {
    const snow = (n) => until(p, (n) => T.decor("rest").length === 1 && T.decor("rest")[0].querySelectorAll('[data-look="snow"]').length === n, n, 30000);
    await snow(0);
    await p.evaluate(() => wb.setPreview({ condition: "snowy", phase: "night" }));
    await snow(2);
    await p.evaluate(() => wb.setPreview({ condition: "clear-night", phase: "night" }));
    await snow(0);
  }, { mode: "window", cfg: cfg("night", { condition: "clear-night", rising: false }), timeout: 120000 });

  h.test("the heat: drops of sweat from the one with the pot; the frost: breath from the snout and the beak", async (p) => {
    const drops = (who, colour) => until(p, ([who, colour]) => document.querySelector(`#skyfolk-show [data-sf-actor="${who}"]`)
      && [...document.querySelectorAll("#skyfolk-show .pt")].some((e) => {
        const a = __rect(document.querySelector(`#skyfolk-show [data-sf-actor="${who}"]`)), r = __rect(e);
        return getComputedStyle(e).backgroundColor === colour && r.left > a.left - 12 && r.left < a.right + 12 && r.top > a.top - 12 && r.top < a.bottom + 4;
      }), [who, colour], 40000);
    await drops("cook", "rgb(154, 208, 255)");
    await p.evaluate(() => wb.setPreview({ condition: "sunny", phase: "morning", band: "freezing" }));
    for (const who of ["pig", "hen"]) await drops(who, "rgb(238, 243, 251)");
  }, { mode: "window", cfg: cfg("afternoon", { band: "hot" }), timeout: 120000 });

  h.test("on its real date", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-01" } } });
});
