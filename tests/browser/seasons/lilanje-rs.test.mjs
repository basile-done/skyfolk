// lilanje-rs on the mock dashboard: what each part shows.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, SOON, LATER } from "../lib/helpers.mjs";

const h = harness();
const cfg = (part, preview) => ({ ...only("lilanje-rs"), seasonal_preview: `lilanje-rs:${part}`, preview });
const actor = (p, name, n = 1) => until(p, ([name, n]) => document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`).length >= n, [name, n], LATER);
const demo = { demo: "home" }; // the demo page, a dashboard of a real one's size
const lit = () => document.querySelectorAll('#skyfolk-show [data-look="lila"] .glow').length;

// Every frame, from now until done(state) holds (or ms pass): where each
// burning torch is and where every head is, read from points pinned on the
// pictures themselves, so hops, whirls, wind and squashes all count.
// → { clear: the least distance (px) from a torch's bark or flame to another
// figure's head, own: to its bearer's, lit: the most torches burning in sight
// at once, off: frames a torch of a standing child was cut by the screen,
// hops: frames with a torch in
// the air, whirl: [the width, the height] the
// head of a torch covered around its bearer in a second, apart: the farthest
// the grown-up of the line ever was from the nearest child (px), alone: the
// farthest a youngest child with a burning torch ever was from a grandparent
// across the ground (px; 9999: none there), young: frames with such a child,
// out: frames since the last torch went out, pen: { before: 1 when
// every torch in sight burned clear of the pen first, passed: how many went
// from one end of it to the other, low: how far (px) the bark dipped below
// the pen's top } }.
const torches = (p, stop, ms = 60000) => p.evaluate(async ({ stop, ms }) => {
  const { HUB } = sfTest.season("lilanje-rs").internals, done = new Function("s", `return ${stop}`);
  const s = { clear: Infinity, own: Infinity, lit: 0, off: 0, hops: 0, whirl: [0, 0], apart: 0, alone: 0, young: 0, out: 0, frames: 0, pen: { passed: 0, low: Infinity, before: 0 } };
  const pin = (el, key, pts) => {
    let box = el.querySelector(`:scope > .${key}`);
    if (!box) {
      el.insertAdjacentHTML("beforeend", `<div class="${key}">${pts.map(([x, y]) => `<i style="position:absolute;left:${x}px;top:${y}px"></i>`).join("")}</div>`);
      box = el.lastElementChild;
    }
    return [...box.children].map((i) => { const r = i.getBoundingClientRect(); return { x: r.left, y: r.top }; });
  };
  const hx = 2 * HUB[0] + 1, hy = 2 * HUB[1] + 1;
  // the bark (17 px round the hub) and the flame, straight and leaning
  const parts = [[hx, hy, 17], [hx, hy - 16, 6], [hx, hy - 24, 4], [hx + 6, hy - 24, 4]];
  const away = (q, r, h) => Math.hypot(Math.max(h.l - q.x, 0, q.x - h.r), Math.max(h.t - q.y, 0, q.y - h.b)) - r;
  const spans = new Map(), seen = new Map(), t0 = performance.now();
  while (performance.now() - t0 < ms && !done(s)) {
    s.frames++;
    const all = [...document.querySelectorAll("#skyfolk-show .a[data-sf-actor]")].filter((e) => +getComputedStyle(e).opacity > 0.5).map((el) => {
      const kid = el.dataset.sfActor === "child", c = pin(el.fl, "tm", kid ? [[4, 0], [20, 12]] : [[6, 0], [22, 12]]);
      const rig = el.querySelector('[data-look="lila"]'), lit = rig && rig.querySelector(".glow"), r = el.getBoundingClientRect();
      return { el, kid, r, x: r.left + r.width / 2, head: { l: Math.min(c[0].x, c[1].x), r: Math.max(c[0].x, c[1].x), t: c[0].y, b: c[1].y }, fire: lit ? pin(rig, "tm", parts) : null };
    });
    const on = all.filter((a) => a.fire && a.r.right > 0 && a.r.left < innerWidth);
    s.lit = Math.max(s.lit, on.length);
    s.out = on.length || !s.lit ? 0 : s.out + 1;
    // the youngest are the shorter ones
    const burns = (a) => [...a.el.querySelectorAll('[data-look="lila"] .glow')].some((g) => +getComputedStyle(g.parentNode).opacity > 0.1);
    for (const a of on) if (a.el.offsetHeight < 33 && burns(a)) {
      s.young++;
      s.alone = Math.max(s.alone, Math.min(9999, ...all.filter((g) => g.el.dataset.sfActor === "grandparent").map((g) => Math.round(Math.abs(g.x - a.x)))));
    }
    const pen = document.querySelector(".ll-pen"), P = pen && pen.getBoundingClientRect(), tops = T.cards().map((c) => c.t);
    if (P && on.length && !s.pen.before) s.pen.before = on.filter((a) => a.x < P.left || a.x > P.right).length === on.length ? 1 : -1;
    if (on.length) for (const g of all) if (g.el.dataset.sfActor === "grandparent" && g.r.left > 0 && g.r.right < innerWidth) {
      const near = all.filter((a) => a.kid).map((a) => Math.hypot(a.x - g.x, a.r.bottom - g.r.bottom));
      if (near.length) s.apart = Math.max(s.apart, Math.min(...near));
    }
    for (const a of on) {
      for (const b of all) a.fire.forEach((q, i) => {
        const v = away(q, parts[i][2], b.head);
        if (a === b) s.own = Math.min(s.own, v);
        else if (v < s.clear) { s.clear = v; s.who = [a.el.dataset.sfActor, b.el.dataset.sfActor, Math.round(performance.now() - t0), Math.round(a.x), Math.round(b.x), Math.round(a.r.bottom), Math.round(b.r.bottom)]; }
      });
      const air = !tops.some((t) => Math.abs(a.r.bottom - 2 - t) < 5);
      if (air) s.hops++;
      else if (a.fire.some((q, i) => q.x - parts[i][2] < -1 || q.x + parts[i][2] > innerWidth + 1) && a.el.sfX === a.x) s.off++;
      if (!air) {
        const w = spans.get(a.el) || [], dx = Math.abs(a.fire[0].x - a.x), dy = a.r.bottom - a.fire[0].y;
        w.push([performance.now(), dx, dy]);
        while (w[0][0] < performance.now() - 1200) w.shift();
        spans.set(a.el, w);
        const range = (k) => Math.max(...w.map((v) => v[k])) - Math.min(...w.map((v) => v[k]));
        if (range(1) + range(2) > s.whirl[0] + s.whirl[1] && Math.min(range(1), range(2)) > 3) s.whirl = [range(1), range(2)].map(Math.round);
      }
      a.el.sfX = a.x;
      // the pen: lit before it, over it, and out at the far side of it
      if (P && Math.abs(a.r.bottom - P.bottom) < 6) {
        const at = a.x < P.left ? -1 : a.x > P.right ? 1 : 0, was = seen.get(a.el);
        if (!was && at) seen.set(a.el, { from: at });
        if (at === 0) { if (was) was.over = true; s.pen.low = Math.min(s.pen.low, P.top - (a.fire[0].y + parts[0][2])); }
        if (was && was.over && at === -was.from && !was.counted) { was.counted = true; s.pen.passed++; }
      }
    }
    await new Promise((r) => requestAnimationFrame(r));
  }
  return s;
}, { stop, ms });

describe("lilanje-rs", () => {
  h.test("lead: a grandmother and a child at the stall, the lila bought and carried unlit", async (p) => {
    await actor(p, "child");
    await actor(p, "grandparent");
    await until(p, () => T.decor("lile-stall").length === 1, null, LATER);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="lila"]'), null, LATER);
    assert.equal(await p.evaluate(lit), 0, "nothing burns on the days before");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }) });

  h.test("lead, the second day: a sale takes one lila from the near bundle, and nobody stands in the stall", async (p) => {
    const frame = () => { const e = document.querySelector(".ll-stall"), i = e && e.querySelector("img"); return i && -Math.round(new DOMMatrixReadOnly(i.style.transform).m41 / parseFloat(e.style.width)); };
    await until(p, frame, null, LATER);
    assert.equal(await p.evaluate(frame), 1, "two lilas in each bundle");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="lila"]'), null, LATER);
    const at = await p.evaluate(() => {
      const q = (k) => document.querySelector(k).getBoundingClientRect(), x = (r) => (r.left + r.right) / 2;
      const S = q(".ll-stall"), kid = x(q('#skyfolk-show [data-sf-actor="child"]')), gran = x(q('#skyfolk-show [data-sf-actor="grandparent"]'));
      return { left: gran < x(S), out: [kid, gran].every((v) => v < S.left || v > S.right), behind: Math.abs(kid - x(S)) - Math.abs(gran - x(S)), kid, gran, stall: [S.left, S.right] };
    });
    assert.equal(await p.evaluate(frame), at.left ? 6 : 7, "one lila gone, on their side only");
    assert.ok(at.out && at.behind > 20, JSON.stringify(at));
  }, { mode: "window", query: demo, cfg: cfg("lead:1", { condition: "partlycloudy", phase: "afternoon" }) });

  h.test("the day after, in the morning: one stick is taken, and stays away for the date", async (p) => {
    const took = () => { const D = wb.lileDate; return !!(D && D.st.took); };
    await until(p, took, null, LATER);
    await until(p, () => document.querySelector('#skyfolk-show [data-look="stick"]'), null, LATER);
    // a new window: another door, the same date
    await p.evaluate(() => { document.querySelector(".ll-door").dataset.before = "1"; wb.playSeasonal("lilanje-rs:after"); });
    await until(p, () => document.querySelector(".ll-door:not([data-before])") && document.querySelector('#skyfolk-show [data-sf-actor="grandparent"]'), null, LATER);
    const f = await p.evaluate(() => { const e = document.querySelector(".ll-door:not([data-before])"); return -Math.round(new DOMMatrixReadOnly(e.querySelector("img").style.transform).m41 / parseFloat(e.style.width)); });
    assert.equal(f, 2, "one stick left");
  }, { mode: "window", query: demo, cfg: cfg("after", { condition: "sunny", phase: "morning" }) });

  // The line on a dashboard of a real one's size (the demo page), from the
  // lighting until every child has run past the pen and whirled its torch.
  const dusk = (o = {}) => cfg("day", { condition: "sunny", phase: "dusk", temperature: 22, ...o });
  const line = async (p, kids) => {
    const s = await torches(p, `s.pen.passed >= ${kids} && s.lit >= ${kids} && s.whirl[0] >= 9 && s.whirl[1] >= 7`, 75000), seen = JSON.stringify(s);
    assert.ok(s.lit >= kids, `${kids} torches burn together: ${seen}`);
    assert.ok(s.clear > 0, `no flame and no burning bark on anybody else's head, in a hop or a whirl either: ${seen}`);
    assert.ok(s.own > 0, `nor on the bearer's own: ${seen}`);
    assert.equal(s.pen.before, 1, `the torches burn before the pen: ${seen}`);
    assert.ok(s.pen.passed >= kids, `every child runs past the whole pen: ${seen}`);
    assert.ok(s.pen.low < 6, `the torches pass over the cows: ${seen}`);
    assert.ok(s.whirl[0] >= 9 && s.whirl[1] >= 7, `the torches go round: ${seen}`);
    assert.ok(s.off <= 5, `no torch cut off at the screen's edge where the line stands: ${seen}`);
    assert.ok(s.apart < 130, `the grown-up keeps to the youngest: ${seen}`);
    const glows = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-look="lila"] .glow')].map((g) => getComputedStyle(g).animationName));
    assert.ok(glows.every((a) => a === "none"), "the glow is steady");
  };
  h.test("day at dusk: five torches in a line, clear of every head, lit before the pen and all past it", (p) => line(p, 5),
    { mode: "window", query: demo, cfg: dusk() });
  h.test("day at dusk on a phone: three torches, the same rules", (p) => line(p, 3),
    { mode: "window", viewport: { width: 390, height: 800 }, query: demo, cfg: dusk() });
  h.test("day at dusk in the wind: the leaning flames keep the same rules", (p) => line(p, 5),
    { mode: "window", query: demo, cfg: dusk({ condition: "windy" }) });

  h.test("day at dusk on a very wide screen in the wind: the same, the grown-up by the youngest to the end", (p) => line(p, 5),
    { mode: "window", viewport: { width: 1920, height: 800 }, query: demo, cfg: dusk({ condition: "windy" }) });

  h.test("day in the evening: the crossroads fire, people beside it and nobody on it", async (p) => {
    await until(p, () => T.decor("lile-fire").length === 1, null, LATER);
    await actor(p, "villager", 2);
    await actor(p, "child");
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="villager"]')].some((e) => +getComputedStyle(e).opacity > 0.9), null, LATER);
    for (let i = 0; i < 6; i++) {
      const near = await p.evaluate(() => {
        const f = document.querySelector('[data-sf-decor="lile-fire"] .ember-f, .ember-f').getBoundingClientRect();
        return [...document.querySelectorAll("#skyfolk-show .a[data-sf-actor]")].filter((e) => +getComputedStyle(e).opacity > 0.5)
          .map((e) => e.getBoundingClientRect()).filter((r) => r.right > f.left - 6 && r.left < f.right + 6 && r.bottom > f.top && r.top < f.bottom).length;
      });
      assert.equal(near, 0, "nobody at the fire");
      await p.waitForTimeout(700);
    }
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }) });

  // The torches of the other two scenes, from the first one lit to the last
  // one out: clear of every head, the youngest never without a grown-up.
  const safe = async (p, near) => {
    const s = await torches(p, "s.out > 20 && s.young > 20", 60000), seen = JSON.stringify(s);
    assert.ok(s.young > 20 && s.out > 20, `the youngest came and the torches burned out: ${seen}`);
    assert.ok(s.clear > 0 && s.own > 0, `no flame and no burning bark on a head: ${seen}`);
    assert.ok(s.alone <= near, `a grown-up beside the youngest all the time: ${seen}`);
    assert.ok(s.off <= 5, `no torch cut off at the screen's edge: ${seen}`);
  };
  const phone = { width: 390, height: 800 }, eve = cfg("day", { condition: "clear-night", phase: "night", rising: false });
  h.test("day in the evening: a grown-up close beside the youngest while the torch burns, clear of every head", (p) => safe(p, 45), { mode: "window", query: demo, cfg: eve });
  h.test("day in the evening on a phone: the same", (p) => safe(p, 45), { mode: "window", viewport: phone, query: demo, cfg: eve });
  h.test("after at dusk: the kept-back torches clear of every head, the grandmother by the youngest", (p) => safe(p, 110), { mode: "window", query: demo, cfg: cfg("after", { condition: "sunny", phase: "dusk" }) });

  h.test("day in the evening: the notes rise over the dancers' heads, hand in hand", async (p) => {
    const at = await (await p.waitForFunction(() => {
      const n = document.querySelector(".ll-note"), v = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="villager"]')].map((e) => e.getBoundingClientRect());
      if (!n || !v.length || +getComputedStyle(n).opacity < 0.3) return null;
      const r = n.getBoundingClientRect(), x = (r.left + r.right) / 2, near = v.sort((a, b) => Math.abs((a.left + a.right) / 2 - x) - Math.abs((b.left + b.right) / 2 - x))[0];
      return { over: near.top - r.bottom, side: Math.abs((near.left + near.right) / 2 - x), n: v.length };
    }, null, { timeout: LATER, polling: 50 })).jsonValue();
    assert.ok(at.over > -8 && at.over < 50 && at.side < 60 && at.n >= 2, JSON.stringify(at));
  }, { mode: "window", query: demo, cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }) });

  h.test("after at dusk: the youngest light a kept-back lila at the door", async (p) => {
    await until(p, () => T.decor("lile-door").length === 1, null, LATER);
    await actor(p, "child");
    await actor(p, "grandparent");
    await until(p, () => document.querySelector('#skyfolk-show [data-look="lila"] .glow'), null, LATER);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "dusk" }) });

  h.test("the weather turns at dusk: the porch takes the pen's place, and the pen the porch's", async (p) => {
    const live = (k) => T.decor(`lile-${k}`).length;
    await until(p, live, "pen", LATER);
    for (const [condition, here, gone] of [["rainy", "porch", "pen"], ["sunny", "pen", "porch"]]) {
      await p.evaluate((condition) => wb.setPreview({ condition, phase: "dusk" }), condition);
      await until(p, live, here, 60000);
      await until(p, (k) => !T.decor(`lile-${k}`).length, gone, SOON);
    }
  }, { mode: "window", query: demo, cfg: cfg("day", { condition: "sunny", phase: "dusk" }) });

  h.test("rain: the line is short and there is a porch", async (p) => {
    await until(p, () => T.decor("lile-porch").length === 1, null, LATER);
    await actor(p, "child", 2);
    // each torch catches fire under the porch's roof
    const lit = await p.evaluate(async (ms) => {
      const at = new Map(), t0 = performance.now();
      while (performance.now() - t0 < ms && at.size < 2) {
        const r = document.querySelector(".ll-porch").getBoundingClientRect();
        for (const e of document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]')) {
          const g = e.querySelector('[data-look="lila"] .glow'), q = g && g.getBoundingClientRect();
          if (q && !at.has(e)) at.set(e, q.left + q.width / 2 > r.left && q.left + q.width / 2 < r.right && q.top + q.height / 2 > r.top);
        }
        await new Promise((f) => requestAnimationFrame(f));
      }
      return [...at.values()];
    }, LATER);
    assert.deepEqual(lit, [true, true]);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length), 2);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dusk" }) });
});
