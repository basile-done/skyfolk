// Groningens Ontzet on the mock dashboard: the morning (the tower ringing,
// a grown-up and a child beside it, the merry-go-round with its riders), the
// afternoon (two judges, horses led up one by one, turned about frame by
// frame and led back, never onto the judges, in rain neither), the card each
// decoration chooses, storm, a scroll, every size of the square (360 px
// too), no cards, and the real dates and phases. The shared rules: the conformance suites.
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
  for (const [demo, phase] of [["home", "afternoon"], ["home", "morning"], ["gallery", "afternoon"]]) {
    h.test(`the ${demo} demo, ${phase}: no decoration covers more than it must`, async (p) => {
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
    }, opt({ phase }, { query: { demo } }));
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

  h.test("narrow cards (390 px, two to a row): the narrow square inside its card, the tower and the fair on cards of their own", async (p) => {
    await until(p, () => T.decor("go-square").length === 1 && T.decor("go-fair").length === 1, null, 20000);
    const r = await p.evaluate(() => {
      const q = T.decor("go-square")[0].getBoundingClientRect(), f = T.decor("go-fair")[0].getBoundingClientRect();
      return { w: q.width, apart: f.left >= q.right || f.right <= q.left || f.bottom <= q.top || f.top >= q.bottom };
    });
    assert.ok(r.w < 200 && r.apart, JSON.stringify(r));
    await seen(p, "horse");
  }, opt({ phase: "afternoon" }, { viewport: { width: 390, height: 800 }, query: { cols: "2", stack: "0" } }));

  // Half-width cards on phones, and a card that holds the wide square.
  for (const [what, view, cols, width, sky] of [["360 px, half-width cards", 360, "2", 140, "sunny"], ["360 px, half-width cards, rain", 360, "2", 140, "rainy"], ["1280 px, small tiles", 1280, undefined, 140, "sunny"], ["390 px, half-width cards", 390, "2", 168, "sunny"], ["one wide column", 700, "1", 300, "sunny"]]) {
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
      if (width === 300) assert.ok(r.left >= q.left - 1, `it starts on the paving: ${r.left}, ${q.left}`);
    }, opt({ phase: "afternoon", condition: sky }, { viewport: { width: view, height: 800 }, query: cols ? { cols, stack: "0" } : { stack: "0" } }));
  }

  h.test("no cards, morning: the grown-up and the child stop and look up", async (p) => {
    await pose(p, "child", 6); await pose(p, "grown", 6);
  }, opt({}, { query: { tiles: "0", stack: "0" } }));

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
  for (const [date, phase] of [["2027-08-28", "night"], ["2027-08-28", "dusk"], ["2027-08-27", "afternoon"]]) {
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
