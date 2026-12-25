// Groningens Ontzet on the mock dashboard: the morning (the tower ringing,
// a grown-up and a child beside it, the merry-go-round with its riders), the
// afternoon (two judges, horses led up one by one, turned about frame by
// frame and led back, never onto the judges, in rain neither), the card each
// decoration chooses, storm, heat, frost, snow, a scroll, the phase changing
// in a window, every size of the square (360 px too), the dashboards where no
// card can carry the tower or the square (none, one row, narrow ones), and
// the real dates and phases. The shared rules: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "groningens-ontzet-nl";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-10", condition: "sunny", phase: "morning", temperature: 15, ...wx } });
const opt = (wx, o = {}) => ({ mode: "window", cfg: cfg(wx), timeout: 120000, ...o });
const actor = (n) => `#skyfolk-show [data-sf-actor="${n}"]`;
const seen = (p, name, ms = 30000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.9), actor(name), ms);
const none = (p, name) => p.evaluate((s) => document.querySelectorAll(s).length, actor(name));
// The frames the merry-go-round's picture shows over ms.
const turning = (p, ms) => p.evaluate(async (ms) => {
  const seen = new Set(), t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const box = T.decor("go-fair")[0], img = box && box.querySelector('[data-k="round"] img');
    if (img) seen.add(Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / box.offsetWidth));
    await new Promise((r) => setTimeout(r, 90));
  }
  return [...seen];
}, ms);
// Watch the horses against the judges for ms: the most horses at once, the
// largest overlap (px) of a horse's box with a judge's, the nearest it came.
const watch = (p, ms) => p.evaluate(async ([ms, H, J]) => {
  const out = { most: 0, overlap: -Infinity, left: Infinity, travel: [Infinity, -Infinity], coats: new Set(), steps: [] }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const horses = [...document.querySelectorAll(H)];
    out.most = Math.max(out.most, horses.length);
    for (const a of horses) {
      const box = a.getBoundingClientRect(), img = a.querySelector("img.st");
      const f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth), step = (a.fl.style.transform.includes("-1") ? "L" : "R") + f;
      if (out.steps.at(-1) !== step) out.steps.push(step);
      if (+getComputedStyle(a).opacity < 0.5) continue;
      out.left = Math.min(out.left, box.left);
      out.travel = [Math.min(out.travel[0], box.left), Math.max(out.travel[1], box.left)];
      out.coats.add(a.querySelector("img").src.slice(-60));
      for (const j of document.querySelectorAll(`${J}, ${J} [data-look="umbrella"]`)) out.overlap = Math.max(out.overlap, box.right - j.getBoundingClientRect().left);
    }
    await new Promise((r) => requestAnimationFrame(r));
  }
  return { ...out, coats: out.coats.size };
}, [ms, actor("horse"), actor("judge")]);
// Every turn from right to left goes through the turning frames in order.
const turnedWell = (steps) => {
  const turns = steps.flatMap((s, i) => (s[0] === "L" && i && steps[i - 1][0] === "R" ? [steps.slice(Math.max(0, i - 5), i).join()] : []));
  assert.ok(turns.length >= 1, `a turn was seen: ${steps.slice(0, 40)}`);
  for (const t of turns) assert.equal(t, "R9,R10,R11,R12,R13");
};
const pose = (p, name, f, ms = 60000) => until(p, ([s, f]) => [...document.querySelectorAll(s)].some((a) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / a.offsetWidth) === f), [actor(name), f], ms);

describe("Groningens Ontzet", () => {
  h.test("morning: the bell swings, a grown-up and a child come to the tower, the merry-go-round turns through its twelve frames", async (p) => {
    await until(p, () => T.decor("go-tower").length === 1 && T.decor("go-fair").length === 1, null, 20000);
    await until(p, () => T.decor("go-tower")[0].dataset.ring === "1", null, 20000);
    await seen(p, "grown"); await seen(p, "child");
    const frames = await turning(p, 5000);
    assert.ok(frames.length >= 10 && frames.every((f) => f >= 12 && f < 24), `ridden frames only: ${frames}`);
    const gap = await p.evaluate((s) => {
      const t = T.decor("go-tower")[0].getBoundingClientRect(), q = document.querySelector(s).getBoundingClientRect();
      return Math.max(t.left - q.right, q.left - t.right);
    }, actor("child"));
    assert.ok(gap > -12, `beside the tower, not on it: ${gap}`);
    assert.equal(await p.evaluate(() => T.decor("go-square").length), 0);
  }, opt());

  h.test("morning: the bells stop and a parent comes to wave at the merry-go-round", async (p) => {
    await seen(p, "parent", 60000);
    await pose(p, "parent", 7); // the wave
    assert.equal(await p.evaluate(() => T.decor("go-tower")[0].dataset.ring || ""), "");
  }, opt());

  h.test("afternoon: two judges, one horse at a time walks up to them and back, then another of another coat; never onto them", async (p) => {
    await until(p, () => T.decor("go-square").length === 1, null, 20000);
    await seen(p, "judge"); await seen(p, "horse");
    assert.equal(await none(p, "judge"), 2);
    const r = await watch(p, 30000);
    assert.equal(r.most, 1, "one by one");
    assert.ok(r.coats >= 2, `coats: ${r.coats}`);
    assert.ok(r.overlap <= 0, `the horse and groom stop short of the judges: ${r.overlap}`);
    turnedWell(r.steps);
    assert.equal(await p.evaluate(() => T.decor("go-tower").length), 0);
  }, opt({ phase: "afternoon" }));

  h.test("afternoon, rain: one umbrella over both judges, none over the groom, and he and the horse stay clear of it", async (p) => {
    await seen(p, "horse");
    await until(p, (s) => document.querySelectorAll(s).length === 1, `${actor("judge")} [data-look="umbrella"]`, 20000);
    const u = await p.evaluate((J) => {
      const r = document.querySelector(`${J} [data-look="umbrella"]`).getBoundingClientRect();
      return [...document.querySelectorAll(J)].map((a) => { const q = a.getBoundingClientRect(), x = (q.left + q.right) / 2; return x > r.left && x < r.right; });
    }, actor("judge"));
    assert.deepEqual(u, [true, true]);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, `${actor("horse")} [data-look="umbrella"]`), 0);
    const r = await watch(p, 12000);
    assert.ok(r.overlap <= 0, `overlap ${r.overlap}`);
  }, opt({ phase: "afternoon", condition: "rainy" }));

  // Each decoration stands where it covers least of what is drawn above, of
  // the cards wide enough and free of the show's others, for the size drawn.
  for (const [demo, phase, view] of [["home", "afternoon", 1280], ["home", "morning", 1280], ["gallery", "afternoon", 1280], ["outside", "afternoon", 1280], ["outside", "morning", 1280], ["home", "afternoon", 390], ["home", "morning", 390]]) {
    h.test(`the ${demo} demo, ${view} px, ${phase}: no decoration covers more than it must`, async (p) => {
      await until(p, () => T.decor("go-fair").length === 1 && T.decor("go-square").length + T.decor("go-tower").length === 1, null, 20000);
      const bad = await p.evaluate(() => {
        const K = sfTest.TOOLKIT, D = sfTest.DECOR, extra = { "go-square": 4, "go-tower": 56, "go-fair": 40 }, room = { "go-square": 72 }, out = [];
        const own = D.list.filter((d) => extra[d.id] && d.boxes.size), on = (d) => [...d.boxes.values()][0].card.el;
        for (const d of own) {
          const cost = (c) => K.blankCost(c, K.spotNeed(d)), mine = D.cards.find((c) => c.el === on(d));
          for (const c of D.cards) {
            if (c.width < d.w + extra[d.id] || (c.room != null && c.room < (room[d.id] || d.h - 2)) || own.some((e) => e !== d && on(e) === c.el)) continue;
            if (cost(c) < cost(mine) - 1) out.push(`${d.id}: ${cost(mine)}, but ${cost(c)} at ${Math.round(c.left)},${Math.round(c.top)}`);
          }
        }
        return out;
      });
      assert.deepEqual(bad, []);
      // and by the test's own measure, not the show's: the words on the cards (not the
      // hours along a chart's axis: the core weighs those as less than a camera's picture).
      // With no blank spot anywhere it stands at the least bad place, and icons and controls
      // count as fully as words there (DECISIONS, #81): a spot free of words is only a better
      // one when it covers no more by the core's measure. Without that the card it takes
      // turned on the fonts (at 390 px on Linux: 12 px of "Floor lamp" against a row of controls).
      const words = await p.evaluate(() => {
        const texts = [], walk = (n) => {
          if (n.id && /^skyfolk/.test(n.id)) return;
          if (n.nodeType === 3 && n.data.trim() && !/^\d\d$/.test(n.data.trim())) { const q = document.createRange(); q.selectNodeContents(n); for (const r of q.getClientRects()) if (r.width > 1 && r.height > 1) texts.push([r.left, r.top, r.right, r.bottom, n.data.trim()]); }
          if (n.nodeType === 1 && (n.localName === "style" || n.localName === "script" || +getComputedStyle(n).opacity === 0)) return;
          for (const c of [...(n.shadowRoot ? n.shadowRoot.childNodes : []), ...n.childNodes]) walk(c);
        };
        walk(document.body);
        const over = (l, t, w, h) => texts.filter(([a, b, c, d]) => a < l + w - 2 && c > l + 2 && b < t + h - 3 && d > t + 3).map((x) => x[4]);
        const D = sfTest.DECOR, K = sfTest.TOOLKIT, extra = { "go-square": 4, "go-tower": 56, "go-fair": 40 }, room = { "go-square": 72 }, out = { texts: texts.length, bad: [] };
        const own = D.list.filter((d) => extra[d.id] && d.boxes.size), on = (d) => [...d.boxes.values()][0].card.el;
        for (const d of own) {
          const b = [...d.boxes.values()][0], hit = over(b.x, b.y, b.w, b.h);
          if (!hit.length) continue;
          const up = d.h - (d.sink != null ? d.sink : 3), here = K.inkCost(b.card, b.x, b.w, up);
          for (const c of D.cards) {
            if (c.width < d.w + extra[d.id] || (c.room != null && c.room < (room[d.id] || d.h - 2)) || own.some((e) => e !== d && on(e) === c.el)) continue;
            for (let x = c.l + 6; x + d.w <= c.r - 6; x += 6) if (!over(x, c.top - up, d.w, d.h).length && K.inkCost(c, x, d.w, up) <= here + 1) { out.bad.push(`${d.id} covers ${hit}, though nothing is written at ${Math.round(x)},${Math.round(c.top)} (the core's cost: ${Math.round(here)} there, ${Math.round(K.inkCost(c, x, d.w, up))} here)`); break; }
          }
        }
        return out;
      });
      assert.ok(words.texts > 5, `texts were found: ${words.texts}`);
      assert.deepEqual(words.bad, []);
    }, opt({ phase }, { viewport: { width: view, height: 800 }, query: { demo } }));
  }

  h.test("storm: the merry-go-round stands, nobody rides", async (p) => {
    await until(p, () => T.decor("go-fair").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("go-fair")[0].dataset.turn), "0");
    assert.deepEqual(await turning(p, 2000), [0]);
  }, opt({ phase: "afternoon", condition: "lightning-rainy" }));

  h.test("a scroll: the horse hops away and the square and a judge come back", async (p) => {
    await seen(p, "judge");
    await p.mouse.move(200, 400);
    await p.mouse.wheel(0, 300);
    await until(p, (s) => !document.querySelector(s), actor("horse"), 15000);
    await seen(p, "judge", 60000);
    await until(p, () => T.decor("go-square").length === 1, null, 20000);
  }, opt({ phase: "afternoon" }));

  h.test("hot: the judges, the groom and in the morning the passers-by wear dark glasses", async (p) => {
    await until(p, ([H, J]) => document.querySelectorAll(`${J} [data-look="shades"]`).length === 2 && document.querySelectorAll(`${H} [data-look="shades"]`).length === 1, [actor("horse"), actor("judge")], 30000);
  }, opt({ phase: "afternoon", temperature: 33 }));
  h.test("hot, morning: the grown-up and the child too", async (p) => {
    for (const n of ["grown", "child"]) await until(p, (s) => document.querySelector(s), `${actor(n)} [data-look="shades"]`, 30000);
  }, opt({ temperature: 33 }));

  h.test("snow: on the judges' heads and on the horse and groom, each groom his own; white heads in the crowd and a white canopy", async (p) => {
    // the third groom first: he wears a hat, a row higher than the others' hair
    await until(p, () => { const r = sfTest.SHOW.run; if (!r || !r.go) return false; r.go.turn = 1; return true; }, null, 20000);
    await until(p, ([H, J]) => document.querySelectorAll(`${J} [data-look="snow"]`).length === 2 && document.querySelectorAll(`${H} [data-look="snow"]`).length === 1, [actor("horse"), actor("judge")], 30000);
    const src = await p.evaluate(([H, id]) => { const S = sfTest.season(id).internals.sprites(), a = document.querySelector(H); return { body: a.querySelector("img.st").src === S.rig20.url, snow: a.querySelector('img[data-look="snow"]').src === S.rigSnow2.url }; }, [actor("horse"), ID]);
    assert.deepEqual(src, { body: true, snow: true }, "the third rig, his own snow on it");
    assert.equal(await p.evaluate(() => { const box = T.decor("go-square")[0], img = box.querySelector("img"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / box.offsetWidth); }), 2, "the snowy crowd");
    assert.equal(await p.evaluate(() => T.decor("go-fair")[0].querySelectorAll("img").length), 2, "the canopy's snow");
  }, opt({ phase: "afternoon", condition: "snowy", temperature: -3 }));

  h.test("freezing: breath, from the people and from the horse", async (p) => {
    const seen = await p.evaluate(async ([H, J]) => {
      const got = new Set(), t0 = performance.now(), old = new Set(document.querySelectorAll("#skyfolk-show *"));
      const near = (r, x, y) => Math.abs((r.left + r.right) / 2 - x) < 26 && Math.abs((r.top + r.bottom) / 2 - y) < 26;
      while (performance.now() - t0 < 40000 && got.size < 2) {
        const fresh = [...document.querySelectorAll("#skyfolk-show *")].filter((e) => !old.has(e) && !e.closest("[data-sf-actor]") && e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().width < 24);
        for (const e of fresh) {
          const r = e.getBoundingClientRect();
          for (const a of document.querySelectorAll(J)) { const q = a.getBoundingClientRect(); if (near(r, q.left, q.top + 12)) got.add("judge"); }
          for (const a of document.querySelectorAll(H)) { const q = a.getBoundingClientRect(), right = !a.fl.style.transform.includes("-1"); if (near(r, right ? q.left + 54 : q.right - 54, q.top + 12)) got.add("horse"); }
        }
        await new Promise((r) => setTimeout(r, 60));
      }
      return [...got].sort();
    }, [actor("horse"), actor("judge")]);
    assert.deepEqual(seen, ["horse", "judge"]);
  }, opt({ phase: "afternoon", temperature: -8 }));

  h.test("the morning turns to afternoon in a window: the tower goes, the square comes, and never both", async (p) => {
    await until(p, () => T.decor("go-tower").length === 1, null, 20000);
    await seen(p, "child");
    const both = p.evaluate(async () => {
      const t0 = performance.now();
      while (performance.now() - t0 < 60000) {
        if (T.decor("go-tower").length && T.decor("go-square").length) return "both";
        if (T.decor("go-square").length) return "the square alone";
        await new Promise((r) => requestAnimationFrame(r));
      }
      return "no square";
    });
    // the clock moves on, the show is not started anew
    await p.evaluate(() => { const r = sfTest.SHOW.run, ctx = r.ctx.bind(r); r.ctx = () => ({ ...ctx(), phase: "afternoon", rising: false }); });
    assert.equal(await both, "the square alone");
    await seen(p, "judge");
    assert.equal(await p.evaluate(() => T.decor("go-tower").length), 0);
  }, opt());

  h.test("narrow cards, morning (390 px, two to a row): the tower and the fair inside cards of their own, the child beside the tower", async (p) => {
    await until(p, () => T.decor("go-tower").length === 1 && T.decor("go-fair").length === 1, null, 20000);
    const r = await p.evaluate(() => {
      const [t, f] = ["go-tower", "go-fair"].map((id) => sfTest.DECOR.list.find((d) => d.id === id)).map((d) => [...d.boxes.values()][0]);
      return { own: t.card.el !== f.card.el, inside: [t, f].every((b) => b.x >= b.card.l && b.x + b.w <= b.card.r), wide: t.card.width };
    });
    assert.ok(r.own && r.inside && r.wide < 200, JSON.stringify(r));
    await pose(p, "child", 6);
    const gap = await p.evaluate((s) => { const t = T.decor("go-tower")[0].getBoundingClientRect(), q = document.querySelector(s).getBoundingClientRect(); return Math.max(t.left - q.right, q.left - t.right); }, actor("child"));
    assert.ok(gap > -12, `beside the tower: ${gap}`);
  }, opt({}, { viewport: { width: 390, height: 800 }, query: { cols: "2", stack: "0" } }));

  h.test("narrow cards (390 px, two to a row): the narrow square inside its card, the fair on a card of its own", async (p) => {
    await until(p, () => T.decor("go-square").length === 1 && T.decor("go-fair").length === 1, null, 20000);
    const r = await p.evaluate(() => {
      const q = T.decor("go-square")[0].getBoundingClientRect(), f = T.decor("go-fair")[0].getBoundingClientRect();
      return { w: q.width, apart: f.left >= q.right || f.right <= q.left || f.bottom <= q.top || f.top >= q.bottom };
    });
    assert.ok(r.w < 200 && r.apart, JSON.stringify(r));
    await seen(p, "horse");
  }, opt({ phase: "afternoon" }, { viewport: { width: 390, height: 800 }, query: { cols: "2", stack: "0" } }));

  // Half-width cards on phones, and a card that holds the wide square.
  for (const [what, view, cols, width, sky] of [["360 px, half-width cards", 360, "2", 140, "sunny"], ["360 px, half-width cards, rain", 360, "2", 140, "rainy"], ["1280 px, small tiles", 1280, undefined, 140, "sunny"], ["390 px, half-width cards", 390, "2", 168, "sunny"], ["one wide column", 700, "1", 244, "sunny"]]) {
    h.test(`${what}: the square is drawn ${width} px wide, the judges on it, and the horse is led up and turned about, all on the screen`, async (p) => {
      await until(p, () => T.decor("go-square").length === 1, null, 20000);
      await seen(p, "judge");
      const q = await p.evaluate((J) => {
        const r = T.decor("go-square")[0].getBoundingClientRect();
        return { w: Math.round(r.width), on: [...document.querySelectorAll(J)].every((a) => { const b = a.getBoundingClientRect(); return b.left >= r.left && b.right <= r.right + 1 && Math.abs(b.bottom - r.bottom) < 6; }), left: r.left };
      }, actor("judge"));
      assert.equal(q.w, width);
      assert.ok(q.on, "the judges stand on it");
      const r = await watch(p, 14000);
      turnedWell(r.steps);
      assert.ok(r.left >= 0, `on the screen: ${r.left}`);
      assert.ok(r.overlap <= 0, `clear of the judges: ${r.overlap}`);
      assert.ok(r.travel[1] - r.travel[0] >= (width === 140 ? 15 : 28), `led along, not only standing: ${r.travel}`);
      if (width === 244) assert.ok(r.left >= q.left - 1, `it starts on the paving: ${r.left}, ${q.left}`);
    }, opt({ phase: "afternoon", condition: sky }, { viewport: { width: view, height: 800 }, query: cols ? { cols, stack: "0" } : { stack: "0" } }));
  }

  // Where no card can carry the tower or the square, neither is drawn, and
  // the people are along the bottom edge: nobody looks up at nothing, no
  // empty square stands apart from its judges.
  const BARE = [["no cards", { tiles: "0", stack: "0" }], ["one row of cards under the strip", { tiles: "1", stack: "0", cols: "1" }], ["cards under 130 px", { cols: "3", stack: "0" }]];
  for (const [what, query] of BARE) {
    h.test(`${what}, morning: no tower, and the grown-up and the child walk past together without looking up`, async (p) => {
      await seen(p, "child"); await seen(p, "grown");
      const r = await p.evaluate(async ([K, G]) => {
        const out = { poses: new Set(), tower: 0, x: [], apart: 0, low: Infinity }, t0 = performance.now();
        const at = (s) => [...document.querySelectorAll(s)].find((a) => +getComputedStyle(a).opacity > 0.9);
        while (performance.now() - t0 < 5000) {
          out.tower += T.decor("go-tower").length + T.decor("go-square").length;
          const k = at(K), g = at(G);
          for (const a of [k, g]) if (a) out.poses.add(Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / a.offsetWidth));
          if (k) { const q = k.getBoundingClientRect(); out.x.push(q.left); out.low = Math.min(out.low, q.bottom); if (g) out.apart = Math.max(out.apart, Math.abs(q.left - g.getBoundingClientRect().left)); }
          await new Promise((r) => requestAnimationFrame(r));
        }
        return { ...out, poses: [...out.poses], went: Math.max(...out.x) - Math.min(...out.x), x: 0, h: innerHeight };
      }, [actor("child"), actor("grown")]);
      assert.equal(r.tower, 0, "no tower, no square");
      if (query.tiles === "1") assert.ok(await p.evaluate(() => { const [b] = [...sfTest.DECOR.list.find((d) => d.id === "go-fair").boxes.values()]; return b.y + b.h <= b.card.top + b.card.height; }), "the merry-go-round on a card tall enough for it");
      assert.ok(!r.poses.includes(6), `nobody looks up: ${r.poses}`);
      assert.ok(r.went > 120, `they walk on: ${r.went}`);
      assert.ok(r.apart < 60, `together: ${r.apart}`);
      assert.ok(r.low > r.h - 20, `along the bottom edge: ${r.low}`);
    }, opt({}, { query }));
    if (query.tiles !== "0") h.test(`${what}, afternoon: the judges and the horse along the bottom edge, no empty square elsewhere`, async (p) => {
      await seen(p, "horse"); await seen(p, "judge");
      const r = await p.evaluate(async (H) => {
        const out = { square: 0, low: Infinity }, t0 = performance.now();
        while (performance.now() - t0 < 5000) {
          out.square += T.decor("go-square").length;
          for (const a of document.querySelectorAll(H)) out.low = Math.min(out.low, a.getBoundingClientRect().bottom);
          await new Promise((r) => requestAnimationFrame(r));
        }
        return { ...out, h: innerHeight };
      }, actor("horse"));
      assert.equal(r.square, 0);
      assert.ok(r.low > r.h - 20, `along the bottom edge: ${r.low}`);
    }, opt({ phase: "afternoon" }, { query }));
  }

  h.test("no cards: the judges and a horse along the bottom edge", async (p) => {
    await seen(p, "horse"); await seen(p, "judge");
    const s = await p.evaluate((sel) => { const a = document.querySelector(sel); return { fixed: "sfFixed" in a.dataset, bottom: a.getBoundingClientRect().bottom, h: innerHeight }; }, actor("horse"));
    assert.ok(s.fixed && s.bottom > s.h - 20, JSON.stringify(s));
    assert.equal(await p.evaluate(() => T.decor("go-square").length), 0);
  }, opt({ phase: "afternoon" }, { query: { tiles: "0", stack: "0" } }));

  const real = (date, phase) => ({ mode: "window", cfg: { ...only(ID), preview: { date, condition: "sunny", phase } }, timeout: 60000 });
  h.test("on its real date: 28 August 2027, afternoon", async (p) => {
    await until(p, () => T.stage(), null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, real("2027-08-28", "afternoon"));
  h.test("on its real date: 27 August 2033, the 28th being a Sunday", async (p) => {
    await until(p, () => T.stage(), null, 15000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, real("2033-08-27", "morning"));
  for (const [date, phase] of [["2027-08-28", "dawn"], ["2027-08-28", "night"], ["2027-08-28", "dusk"], ["2027-08-27", "afternoon"]]) {
    h.test(`nothing on ${date}, ${phase}`, async (p) => {
      const any = await p.evaluate(async () => {
        const t0 = performance.now();
        while (performance.now() - t0 < 6000) { if (T.stage() || sfTest.SHOW.run) return true; await new Promise((r) => setTimeout(r, 100)); }
        return false;
      });
      assert.equal(any, false);
    }, real(date, phase));
  }
});
