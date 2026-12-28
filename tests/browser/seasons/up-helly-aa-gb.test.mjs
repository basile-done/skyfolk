// Up Helly Aa on the mock dashboard, one test per time of day: the board in
// the small hours, the squad and the galley at dawn and in the morning, the
// visit, the children's galley at dusk, the river of torches, then the chief
// off the ship before the ring throws and the ship burns, the lit hall and
// the evening told again; rain, a phone, small tiles only, no usable card, a
// scroll in the middle of the ring, a window's end in the middle of the blaze.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness(), ID = "up-helly-aa-gb";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-26", condition, phase, temperature: 4, ...o } });
const eve = cfg("clear-night", "night", { rising: false });
const install = (p) => p.evaluate(() => {
  // (its picture on one of its sheet's frames: past the last one it is blank)
  window.__drawn = (a) => { const img = a.querySelector("img.st"), f = -new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth; return f > -0.01 && f < img.offsetWidth / a.offsetWidth - 0.5; };
  window.__meet = (a, b, by = 4) => { const p = a.getBoundingClientRect(), q = b.getBoundingClientRect(); return p.left + by < q.right && q.left + by < p.right && p.top + by < q.bottom && q.top + by < p.bottom; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter(__drawn).filter((a) => {
    const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight;
  });
  window.__box = (id) => T.decor(id)[0] || null;
  window.__frame = () => { const b = __box("galley-fire"), img = b && [...b.querySelectorAll(".ember-f img")].pop(); if (!img) return null; return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) + 0; };
  window.__ship = () => { const b = __box("galley-fire"), el = b && b.querySelector(".ember-w"); return el ? el.getBoundingClientRect() : null; };
});
const overlapsShip = () => {
  const s = __ship(), mid = (s.left + s.right) / 2, half = s.width / 2 - 8;
  return ["guizer", "jarl"].flatMap((n) => __seen(n)).filter((a) => { const r = a.getBoundingClientRect(); return Math.abs((r.left + r.right) / 2 - mid) < half; }).length;
};

// Watch n sequences of the morning, every 100 ms: how often the galley was
// blank, met the board or had a standing figure in front of it, and how often
// a standing figure hid the board or was partly off the screen.
const mornings = (p, n) => p.evaluate(async (n) => {
  const out = { runs: 0, galley: 0, blank: 0, onBoard: 0, stood: 0, before: 0, hides: 0, off: 0 }, was = new Map();
  let there = false;
  for (const t0 = performance.now(); out.runs < n && performance.now() - t0 < 100000; await T.sleep(100)) {
    const boat = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="galley"]')].find((a) => +getComputedStyle(a).opacity > 0.5), board = __box("bill-board");
    if (there && !boat) out.runs++;
    there = !!boat;
    if (!boat || !board) continue;
    out.galley++;
    if (!__drawn(boat)) out.blank++;
    if (__meet(boat, board)) out.onBoard++;
    for (const a of __seen("squad")) {
      // standing: half a second in one place (they fade in where they start)
      const b = a.getBoundingClientRect(), w = was.get(a), n = w && w.x === b.left ? w.n + 1 : 0;
      was.set(a, { x: b.left, n });
      if (n < 5) continue;
      out.stood++;
      if (__meet(a, boat)) out.before++;
      if (__meet(a, board)) out.hides++;
      if (b.left < 0 || b.right > innerWidth) out.off++;
    }
  }
  return out;
}, n);
const goodMorning = (m, n) => {
  assert.ok(m.runs === n && m.galley > 0 && m.stood > 0, JSON.stringify(m));
  assert.deepEqual([m.blank, m.onBoard, m.before, m.hides, m.off], [0, 0, 0, 0, 0], JSON.stringify(m));
};

// While the walkers are there: how often one stood, and stood before the hall.
const watchHall = async () => {
  const out = { stood: 0, hides: 0 }, was = new Map();
  for (const t0 = performance.now(); performance.now() - t0 < 30000 && __box("hall") && (out.stood < 5 || __seen("walker").length); await T.sleep(100)) for (const a of __seen("walker")) {
    const x = a.getBoundingClientRect().left, w = was.get(a), n = w && w.x === x ? w.n + 1 : 0;
    was.set(a, { x, n });
    if (n >= 5) { out.stood++; if (__meet(a, __box("hall"))) out.hides++; }
  }
  return out;
};

describe("up-helly-aa-gb", () => {
  h.test("small hours: the painted board and one early walker, no words", async (p) => {
    await install(p);
    await until(p, () => __box("bill-board") && __seen("walker").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __box("bill-board").textContent.trim()), "");
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("dawn: the squad marches the galley with the chief at its helm", async (p) => {
    await install(p);
    await until(p, () => __seen("galley").length === 1 && __seen("squad").length >= 3, null, 40000);
    assert.equal(await p.evaluate(() => __box("galley-fire")), null);
  }, { mode: "window", cfg: cfg("partlycloudy", "dawn", { rising: true }), timeout: 90000 });

  h.test("morning: the squad stops at the board", async (p) => {
    await install(p);
    await until(p, () => __box("bill-board") && __seen("squad").length >= 2 && __seen("galley").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { rising: true }), timeout: 90000 });

  // One card a row, 300 and 400 px wide, two sequences: they always come from
  // the end that is farther from the board, and the galley stays in sight.
  for (const w of [300, 400]) h.test(`morning on ${w} px cards, twice: galley, squad and board side by side`, async (p) => {
    await install(p);
    goodMorning(await mornings(p, 2), 2);
  }, { mode: "window", viewport: { width: w + 32, height: 800 }, query: { cols: "1", stack: "0" }, cfg: { ...cfg("sunny", "morning", { rising: true }), breaks: false }, timeout: 180000 });

  const half = { mode: "window", viewport: PHONE, query: { stack: "0" }, timeout: 120000 };
  h.test("390 px, half-width tiles only, small hours: the walker stops beside the board", async (p) => {
    await install(p);
    await until(p, () => { const b = __box("bill-board"), a = __seen("walker")[0]; if (!b || !a) return false; const B = b.getBoundingClientRect(), r = a.getBoundingClientRect(); return !__meet(a, b) && Math.abs(r.bottom - B.bottom) < 8 && Math.max(B.left - r.right, r.left - B.right) < 20; }, null, 40000);
  }, { ...half, cfg: cfg("clear-night", "night", { rising: true }) });
  h.test("390 px, half-width tiles only, morning: the galley and the squad on the board's row", async (p) => {
    await install(p);
    goodMorning(await mornings(p, 1), 1);
  }, { ...half, cfg: cfg("sunny", "morning", { rising: true }) });
  h.test("390 px, half-width tiles only, afternoon: the visit at a house on the cards", async (p) => {
    await install(p);
    await until(p, () => {
      const b = __box("hall"), all = [...__seen("jarl"), ...__seen("squad"), ...__seen("child")];
      return b && all.length === 5 && all.every((a) => { const r = a.getBoundingClientRect(); return !__meet(a, b, 12) && Math.abs(r.bottom - b.getBoundingClientRect().bottom) < 8 && r.left >= 0 && r.right <= innerWidth; });
    }, null, 40000);
  }, { ...half, cfg: cfg("cloudy", "afternoon", { rising: false }) });
  h.test("morning with no card for the board: the squad marches by with the galley", async (p) => {
    await install(p);
    await until(p, () => __seen("galley").length === 1 && __seen("squad").some((a) => a.querySelector('[data-look="rope"]')), null, 40000);
    assert.equal(await p.evaluate(() => __box("bill-board")), null);
  }, { ...half, query: { stack: "0", cols: "4" }, cfg: cfg("sunny", "morning", { rising: true }) });

  h.test("afternoon: the chief and squad meet two children at a house", async (p) => {
    await install(p);
    await until(p, () => __box("hall") && __seen("jarl").length === 1 && __seen("child").length === 2, null, 40000);
  }, { mode: "window", cfg: cfg("cloudy", "afternoon", { rising: false }), timeout: 90000 });

  h.test("dusk: children with torches behind a small galley", async (p) => {
    await install(p);
    await until(p, () => __seen("peerie").length === 1 && __seen("junior").length >= 3, null, 40000);
    assert.equal(await p.evaluate(() => __box("galley-fire")), null);
  }, { mode: "window", cfg: cfg("clear-night", "dusk", { rising: false }), timeout: 90000 });

  h.test("evening: a river of torches, then the chief steps down, the ring throws and the ship burns", async (p) => {
    await install(p);
    await until(p, () => __seen("galley").length === 1 && __seen("squad").some((a) => a.querySelector('[data-look="rope"]')), null, 40000);
    await until(p, () => __seen("guizer").length >= 7, null, 40000);
    await until(p, () => __box("galley-fire") && __seen("jarl").length === 1, null, 90000);
    assert.equal(await p.evaluate(() => __frame()), 0, "the ship waits unlit");
    await until(p, () => __seen("guizer").length >= 3, null, 60000);
    assert.equal(await p.evaluate(overlapsShip), 0, "nobody on the ship or in front of it when the torches are near");
    await until(p, () => __frame() === 2 || __frame() === 3, null, 120000);
    assert.equal(await p.evaluate(overlapsShip), 0);
    assert.equal(await p.evaluate(() => getComputedStyle(__box("galley-fire").querySelector(".glow")).animationName), "none", "a held glow");
    assert.equal(await p.evaluate(() => wb.uhDate.st.lit), true);
  }, { mode: "window", cfg: eve, timeout: 300000 });

  h.test("late in the evening: embers, lit hall windows and nobody at the ship", async (p) => {
    await install(p);
    await until(p, () => wb.uhDate, null, 40000);
    await p.evaluate(() => { wb.uhDate.st = { marched: true, lit: true, blazes: 2 }; });
    await until(p, () => __box("hall") && __frame() === 4 && __seen("walker").length >= 1, null, 90000);
    const w = await p.evaluate(watchHall);
    assert.ok(w.stood > 0 && w.hides === 0, `walkers before the hall: ${JSON.stringify(w)}`);
  }, { mode: "window", cfg: eve, timeout: 180000 });

  h.test("rain: onlookers put up umbrellas, held in a hand in front of them", async (p) => {
    await install(p);
    await until(p, () => __seen("onlooker").some((a) => {
      const u = a.querySelector('[data-look="umbrella"]');
      if (!u) return false;
      const b = u.getBoundingClientRect(), r = a.getBoundingClientRect(), foot = b.bottom - r.top;
      return foot >= 20 && foot <= 46 && u.sfWorn.sp.row != null && (b.left + b.right) / 2 - (r.left + r.right) / 2 >= 6;
    }), null, 90000);
  }, { mode: "window", cfg: cfg("rainy", "night", { rising: false }), timeout: 120000 });

  h.test("390 px: the river of torches behind the galley", async (p) => {
    await install(p);
    await until(p, () => __seen("galley").length === 1 && __seen("guizer").length >= 6, null, 60000);
  }, { mode: "window", viewport: PHONE, cfg: eve, timeout: 120000 });

  // Without breaks, as the card plays by default.
  const on = { ...eve, breaks: false };

  h.test("the evening is told again: after the halls the procession is back", async (p) => {
    await install(p);
    await until(p, () => wb.uhDate && wb.uhDate.st.halls >= 1 && __box("hall") && __frame() === 4, null, 200000);
    await until(p, () => !wb.uhDate.st.lit && __seen("galley").length === 1 && __seen("guizer").length >= 6 && !__box("galley-fire"), null, 90000);
  }, { mode: "window", cfg: on, timeout: 320000 });

  h.test("390 px, half-width tiles only: the ship still burns, its ring on the tile beside it", async (p) => {
    await install(p);
    assert.ok(await p.evaluate(() => T.cards().every((c) => c.r - c.l < 200 || c.el === wb.shadowRoot.querySelector("ha-card") || c.t < 100)), "small cards only");
    await until(p, () => wb.uhDate && wb.uhDate.st.marched, null, 60000);
    assert.ok(await p.evaluate(() => __seen("guizer").length >= 1), "the procession counts as seen only with a torch in view");
    await until(p, () => __seen("guizer").length >= 6, null, 60000);
    await until(p, () => __frame() === 0 && __seen("guizer").length >= 3 && __seen("jarl").length === 1, null, 90000);
    assert.equal(await p.evaluate(overlapsShip), 0);
    await until(p, () => wb.uhDate.st.lit && (__frame() === 2 || __frame() === 3), null, 60000);
    assert.equal(await p.evaluate(overlapsShip), 0);
    await until(p, () => wb.uhDate.st.blazes >= 1 && __seen("onlooker").length, null, 60000);
    const met = await p.evaluate(async () => {
      let n = 0;
      for (; __seen("onlooker").length; await T.sleep(100)) for (const a of __seen("onlooker")) for (const b of [...__seen("guizer"), ...__seen("jarl")]) if (__meet(a, b)) n++;
      return n;
    });
    assert.equal(met, 0, "onlookers keep out of the ring");
  }, { mode: "window", viewport: PHONE, query: { stack: "0" }, cfg: on, timeout: 260000 });

  // How long the burning ship takes to come back (a tenth to nine tenths of
  // its light), ms, once it has been away.
  const comesBack = () => {
    const at = (b) => { let o = 1; for (let e = b; e && e !== document.body; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };
    return new Promise((res) => {
      let away = false, from = null;
      const step = () => {
        const b = __box("galley-fire"), o = b && __frame() ? at(b) : 0, now = performance.now();
        if (o < 0.1) { away = true; from = null; } else if (away && from == null) from = now;
        if (from != null && o > 0.9) return res(now - from);
        requestAnimationFrame(step);
      };
      step();
    });
  };
  h.test("a window's end or a scroll in the middle of the blaze: the fire comes back slowly", async (p) => {
    await install(p);
    await until(p, () => wb.uhDate, null, 40000);
    await p.evaluate(() => { wb.uhDate.st = { marched: true, lit: true, blazes: -50 }; }); // it goes on burning
    await until(p, () => __frame() >= 2, null, 60000);
    const end = await p.evaluate(comesBack);
    assert.ok(end >= 1300, `after a window's end: ${Math.round(end)} ms`);
    await until(p, () => __seen("guizer").length >= 3, null, 30000);
    const [scroll] = await Promise.all([p.evaluate(comesBack), p.evaluate(() => scrollBy(0, 40))]);
    assert.ok(scroll >= 1300, `after a scroll: ${Math.round(scroll)} ms`);
  }, { mode: "window", cfg: { ...on, test_minute: 24000 }, timeout: 200000 });

  h.test("no card for the ship: the evening goes on to the walkers and begins again", async (p) => {
    await install(p);
    await until(p, () => __seen("guizer").length >= 4, null, 60000);
    await until(p, () => wb.uhDate.st.halls >= 1 && __seen("walker").length >= 1, null, 90000);
    assert.equal(await p.evaluate(() => __box("galley-fire")), null);
    await until(p, () => !wb.uhDate.st.halls && __seen("guizer").length >= 4, null, 90000);
  }, { mode: "window", viewport: PHONE, query: { stack: "0", cols: "4" }, cfg: on, timeout: 300000 });

  h.test("390 px: a scroll while the ring stands: the ship and the chief are back soon", async (p) => {
    await install(p);
    await until(p, () => wb.uhDate, null, 40000);
    await p.evaluate(() => { wb.uhDate.st = { marched: true }; });
    await until(p, () => __box("galley-fire") && __seen("guizer").length >= 4 && __seen("jarl").length === 1, null, 90000);
    await p.evaluate(() => scrollBy(0, 300));
    await until(p, () => __seen("guizer").length === 0, null, 5000);
    await until(p, () => __ship() && __ship().top > 0 && __seen("jarl").length === 1, null, 20000);
  }, { mode: "window", viewport: PHONE, query: { cols: "1" }, cfg: on, timeout: 220000 });

  h.test("390 px, late in the evening: the hall and the walkers keep well away from the embers", async (p) => {
    await install(p);
    await until(p, () => wb.uhDate, null, 40000);
    await p.evaluate(() => { wb.uhDate.st = { marched: true, lit: true, blazes: 2 }; });
    await until(p, () => __box("hall") && __frame() === 4 && __seen("walker").length >= 1, null, 90000);
    const r = await p.evaluate(async () => {
      let gap = Infinity, over = 0, seen = 0;
      for (const t0 = performance.now(); performance.now() - t0 < 9000 && __box("hall") && __ship(); await T.sleep(100)) {
        const b = __ship(), s = { l: b.left, r: b.right, t: b.bottom - 56, b: b.bottom }, h = __box("hall").getBoundingClientRect();
        gap = Math.min(gap, Math.max(h.left - s.r, s.l - h.right, h.top - s.b, s.t - h.bottom));
        for (const a of __seen("walker")) { const w = a.getBoundingClientRect(); seen++; if (w.left < s.r && w.right > s.l && w.top < s.b && w.bottom > s.t) over++; }
      }
      return { gap, over, seen };
    });
    assert.ok(r.gap >= 40, `hall ${r.gap} px from the ship`);
    assert.ok(r.seen > 0 && r.over === 0, `walkers over the ship: ${r.over} of ${r.seen}`);
    const w = await p.evaluate(watchHall);
    assert.ok(w.stood > 0 && w.hides === 0, `walkers before the hall: ${JSON.stringify(w)}`);
  }, { mode: "window", viewport: PHONE, cfg: on, timeout: 220000 });
});
