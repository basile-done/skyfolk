// Flama del Canigó on the mock dashboard: the bundles carried the whole way
// up, and the one flame followed through every scene: out of the window, up
// the mountain, down at dawn, from hand to hand away from the mountain, up
// the tower at dusk, to the village fire and back; over a scroll, and on a
// phone where one card has room; the small hours, the weathers, and that
// nobody walks across the mountain.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness(), ID = "flamme-du-canigou-fr";
// (the preview names the beat: lead:0 two days before, day:1 the 24th)
const BEAT = { "2027-06-21": "lead:0", "2027-06-22": "lead:1", "2027-06-23": "day:0", "2027-06-24": "day:1" };
const cfg = (date, condition, phase, rising) => ({ ...only(ID), seasonal_preview: `${ID}:${BEAT[date]}`,
  preview: { date, condition, phase, rising, temperature: 18 } });
// In the page: what is seen (its opacity with that of all it is in), and
// __track(): a sample of the scene every 40 ms from now on, into __log.
const install = (p) => p.evaluate(() => {
  const op = (e) => { let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); o *= c.visibility === "hidden" ? 0 : +c.opacity; } return o; };
  const rect = (e) => { const r = (e.querySelector("img") || e).parentElement.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 }; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__holding = (name, what) => __seen(name).filter((a) => a.querySelector(`[data-look="${what}"]`));
  window.__decor = (kind) => T.decor(`fdc-${kind}`)[0] || null;
  window.__in = (kind, sel) => !!(__decor(kind) && __decor(kind).querySelector(sel));
  window.__flames = () => [...document.querySelectorAll('#skyfolk-show [data-look="lantern"],#skyfolk-decor [data-bearer],#skyfolk-decor [data-window],#skyfolk-decor [data-top],#skyfolk-decor .fdc-mini[data-id="flame"]')]
    .map((e) => ({ kind: e.dataset.look ? "hand" : e.className === "fdc-mini" ? "path" : "bearer" in e.dataset ? "bearer" : "window" in e.dataset ? "window" : "top", op: op(e), ...rect(e) }));
  window.__op = (sel) => { const e = document.querySelector(`#skyfolk-decor ${sel}`); return e ? op(e) : 0; };
  window.__log = [];
  window.__track = () => {
    const t0 = performance.now();
    (async () => {
      for (;;) {
        const m = __decor("mountain"), heap = m && m.querySelector("[data-heap] img"), fire = document.querySelector("#skyfolk-decor [data-fireglow]"), herbs = document.querySelector("#skyfolk-decor [data-herbs]");
        const w = heap ? heap.parentElement.getBoundingClientRect().width : 0;
        __log.push({ t: performance.now() - t0, flames: __flames(), decor: T.capOpacity(), fire: fire ? op(fire) : 0,
          minis: [...document.querySelectorAll('#skyfolk-decor .fdc-mini:not([data-id="flame"])')].map((e) => ({ id: e.dataset.id, op: op(e), ...rect(e), foot: e.firstChild.getBoundingClientRect().left })),
          heap: heap ? Math.round(-new DOMMatrixReadOnly(heap.style.transform).m41 / w) : null, mountain: m ? m.getBoundingClientRect().toJSON() : null,
          lit: __in("mountain", "[data-peakfire]"), peak: m && m.querySelector("[data-peakfire]") ? op(m.querySelector("[data-peakfire]")) : 0, herbs: Math.max(herbs ? op(herbs) : 0, ...[...document.querySelectorAll('#skyfolk-show [data-look="herbs"]')].map(op)) });
        await T.sleep(40);
      }
    })();
  };
});
const logOf = (p) => p.evaluate(() => __log);
// The flame from the first time it is seen: always one at half strength or
// more, never two (the fire lit from it counts as it; a scroll hides all
// that is on the cards: what follows until they are back is left out).
function unbroken(log, fire = false) {
  const from = log.findIndex((s) => s.flames.some((f) => f.op >= 0.5));
  assert.ok(from >= 0, "the flame was seen");
  const bad = [];
  let faded = -1e9, out = null;
  for (const s of log.slice(from)) {
    if (s.decor == null || s.decor < 0.99) faded = s.t;
    const ok = s.t - faded < 400 || s.flames.some((f) => f.op >= 0.5) || (fire && s.fire >= 0.5);
    if (ok) out = null;
    else { out = out || s.t; if (s.t - out > 150) { bad.push(`no flame at ${Math.round(s.t)} ms`); break; } }
    if (s.flames.filter((f) => f.op > 0.9).length > 1) { bad.push(`two flames at ${Math.round(s.t)} ms: ${s.flames.map((f) => f.kind)}`); break; }
  }
  assert.deepEqual(bad, []);
}
const HAND = (s) => s.flames.find((f) => f.kind === "hand" && f.op > 0.9);
const PATHF = (s) => s.flames.find((f) => f.kind === "path" && f.op > 0.9);
const WIN = { mode: "window", timeout: 150000 };

describe(ID, () => {
  h.test("21 June: every walker climbs the whole path, and the heap only grows", async (p) => {
    await install(p);
    await until(p, () => __holding("walker", "bundle").length >= 1, null, 40000);
    await p.evaluate(() => __track());
    // the first three, and into the next sequence
    await until(p, () => new Set(__log.flatMap((s) => s.minis.map((m) => m.id))).size >= 3 && !__log[__log.length - 1].minis.length && !__seen("walker").length, null, 60000);
    await until(p, () => __holding("walker", "bundle").length >= 1, null, 40000);
    await p.evaluate(() => T.sleep(1500));
    const log = await logOf(p), way = {};
    for (const s of log) for (const m of s.minis) if (s.mountain) (way[m.id] = way[m.id] || []).push({ t: s.t, x: m.foot - s.mountain.left, y: s.mountain.bottom - m.b });
    for (const [id, w] of Object.entries(way)) {
      // where the feet are: a turn at a bend mirrors the figure about them
      const jumps = w.map((q, i) => (i ? Math.hypot(q.x - w[i - 1].x, q.y - w[i - 1].y) - (q.t - w[i - 1].t) * 0.06 : 0));
      assert.ok(Math.max(...jumps) < 4, `${id} jumps ${Math.max(...jumps)} px`);
      assert.ok(Math.max(...w.map((q) => q.y)) - w[0].y > 65, `${id} reaches the summit`);
    }
    const heaps = log.map((s) => s.heap).filter((n) => n != null);
    assert.ok(heaps[heaps.length - 1] > heaps[0], "it grew");
    assert.ok(heaps.every((n, i) => !i || n >= heaps[i - 1]), `never smaller: ${[...new Set(heaps)]}`);
    assert.ok(log.every((s) => !s.lit), "not lit yet");
  }, { ...WIN, cfg: cfg("2027-06-21", "sunny", "morning", true) });

  h.test("22 June: the one flame goes from the window to the summit, and a scroll on its way neither doubles it nor sends it back", async (p) => {
    await install(p);
    await until(p, () => __decor("tower") && __decor("mountain"), null, 40000);
    await p.evaluate(() => __track());
    await until(p, () => __holding("keeper", "lantern").length === 1, null, 40000);
    await until(p, () => __flames().some((f) => f.kind === "path" && f.op > 0.9), null, 40000);
    await until(p, () => !__seen("keeper").length, null, 20000);
    await p.evaluate(async () => { await T.sleep(1200); window.scrollBy(0, 30); await T.sleep(16000); });
    const log = await logOf(p);
    unbroken(log);
    assert.ok(log.some((s) => s.decor < 0.5), "the scroll hid the cards' things");
    const ups = log.filter((s) => PATHF(s) && s.mountain).map((s) => s.mountain.bottom - PATHF(s).b);
    assert.ok(ups.every((y, i) => !i || y > ups[i - 1] - 3), "never back down");
    assert.ok(ups[ups.length - 1] - ups[0] > 65, "it reaches the summit");
    assert.ok(log.every((s) => !s.lit), "still unlit");
  }, { ...WIN, cfg: cfg("2027-06-22", "sunny", "morning", true) });

  h.test("23 June at dawn: the summit fire is lit, and the flame comes down to a runner at the foot", async (p) => {
    await install(p);
    await until(p, () => __decor("mountain"), null, 40000);
    await p.evaluate(() => __track());
    await until(p, () => __holding("runner", "lantern").length === 1, null, 40000);
    const log = await logOf(p);
    unbroken(log);
    const first = log.findIndex((s) => s.lit), downs = log.filter((s) => PATHF(s) && s.mountain).map((s) => s.mountain.bottom - PATHF(s).b);
    assert.ok(first > 0 && log[log.length - 1].lit, "lit in view");
    assert.ok(downs[0] - downs[downs.length - 1] > 65, "all the way down");
    // the bearer waits, clear of it, while the fire comes up, and only then goes on
    const coming = log.filter((s) => s.peak > 0.05 && s.peak < 0.9 && PATHF(s) && s.mountain).map((s) => s.mountain.bottom - PATHF(s).b);
    assert.ok(coming.length > 3, "seen beside the fire as it comes up");
    assert.ok(Math.max(...coming) - Math.min(...coming) < 2, `standing: ${coming}`);
    assert.ok(coming[0] > downs[0] / 2 && coming[0] < downs[0] - 12, "on the path, below the summit");
  }, { ...WIN, cfg: cfg("2027-06-23", "sunny", "dawn", true) });

  // (every sequence, whichever way it is played: the first and the second)
  h.test("23 June: from hand to hand, always away from the mountain, never gone, on the screen to the end", async (p) => {
    await install(p);
    await until(p, () => __decor("mountain"), null, 40000);
    const r = await p.evaluate(async () => {
      __track();
      const all = [];
      for (let k = 0; k < 2; k++) {
        const hands = [];
        await T.until(() => __holding("runner", "lantern").length === 1, 40000, 40);
        for (const t0 = performance.now(); performance.now() - t0 < 40000; ) {
          const now = __holding("runner", "lantern"), last = hands[hands.length - 1];
          if (!__seen("runner").length) break;
          if (now.length === 1 && (!last || last.el !== now[0])) {
            const a = last && last.el.getBoundingClientRect(), b = now[0].getBoundingClientRect();
            hands.push({ el: now[0], gap: a ? Math.abs((a.left + a.right - b.left - b.right) / 2) : 0 });
          }
          await T.sleep(40);
        }
        all.push(hands.map((q) => q.gap));
      }
      return all;
    });
    for (const hands of r) {
      assert.equal(hands.length, 3, "three runners, two hand-overs");
      assert.ok(hands.every((gap) => gap < 48), `side by side: ${hands}`);
    }
    const log = await logOf(p), vw = 1280;
    let far = null;
    for (const s of log) {
      const f = HAND(s);
      if (!f || !s.mountain) { far = null; continue; }
      assert.ok(f.x > 4 && f.x < vw - 4, `on the screen: ${f.x}`);
      const away = Math.abs(f.x - (s.mountain.left + s.mountain.right) / 2);
      assert.ok(far == null || away > far - 34, `towards the mountain at ${Math.round(s.t)} ms: ${away} after ${far}`);
      far = Math.max(far || 0, away);
    }
    unbroken(log);
  }, { ...WIN, cfg: cfg("2027-06-23", "sunny", "morning", true) });

  h.test("a scroll in the middle of the relay: the flame is back with the cards, in a hand, and goes on", async (p) => {
    await install(p);
    await until(p, () => __holding("runner", "lantern").length === 1, null, 40000);
    await p.evaluate(async () => { __track(); await T.sleep(4000); window.scrollBy(0, 30); await T.sleep(600); await T.until(() => T.capOpacity() > 0.99, 10000, 40); });
    await until(p, () => __holding("runner", "lantern").length === 1, null, 20000);
    const log = await logOf(p);
    assert.ok(log.some((s) => s.decor < 0.5), "the scroll hid the cards' things");
    unbroken(log);
  }, { ...WIN, cfg: cfg("2027-06-23", "sunny", "afternoon", false) });

  h.test("23 June at dusk: in at the gate, at the window, on the top, never out of sight", async (p) => {
    await install(p);
    await until(p, () => __decor("tower"), null, 40000);
    await p.evaluate(() => __track());
    await until(p, () => __holding("runner", "lantern").length === 1, null, 40000);
    await until(p, () => __flames().some((f) => f.kind === "top" && f.op > 0.95), null, 40000);
    const log = await logOf(p);
    unbroken(log);
    const kinds = log.map((s) => s.flames.find((f) => f.op > 0.9)).filter(Boolean).map((f) => f.kind).filter((k) => k !== "bearer");
    assert.deepEqual(kinds.filter((k, i) => k !== kinds[i - 1]), ["hand", "window", "top"]);
  }, { ...WIN, cfg: cfg("2027-06-23", "partlycloudy", "dusk", false) });

  h.test("23 June night: a runner lights the fire, level with it, then the ring turns round it", async (p) => {
    await install(p);
    await until(p, () => __decor("fire"), null, 40000);
    await p.evaluate(() => __track());
    await until(p, () => __holding("runner", "lantern").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __in("fire", "[data-ring]")), false);
    await until(p, () => __in("fire", "[data-fireglow]"), null, 40000);
    const off = await p.evaluate(() => Math.abs(__seen("runner")[0].getBoundingClientRect().bottom - __decor("fire").querySelector("[data-fire]").getBoundingClientRect().bottom));
    assert.ok(off <= 4, `feet ${off} px off the fire's foot`);
    await until(p, () => __in("fire", "[data-ring]"), null, 60000);
    assert.deepEqual(await p.evaluate(() => [__seen("runner").length, __in("fire", "[data-bearer]")]), [0, false], "nobody is left by the fire");
    unbroken(await logOf(p), true);
  }, { ...WIN, cfg: cfg("2027-06-23", "clear-night", "night", false) });

  h.test("24 June morning: the herbs go from the hands to the door, the embers glow on a card's edge", async (p) => {
    await install(p);
    await until(p, () => __in("door", "[data-door]") && __holding("walker", "herbs").length === 1, null, 40000);
    await p.evaluate(() => __track());
    await until(p, () => __in("door", "[data-herbs]"), null, 40000);
    await p.evaluate(() => T.sleep(1500));
    const log = await logOf(p);
    assert.ok(log.every((s) => s.herbs >= 0.5), `the bunch is always seen: ${Math.min(...log.map((s) => s.herbs))}`);
    unbroken(log);
    const off = await p.evaluate(() => {
      const b = document.querySelector("#skyfolk-decor [data-fire]").getBoundingClientRect();
      return Math.min(...T.cards().filter((c) => c.l < b.right && c.r > b.left).map((c) => Math.abs(c.t - b.bottom)));
    });
    assert.ok(off <= 4, `embers ${off} px off a card's edge`);
    assert.equal(await p.evaluate(() => !!document.querySelector("#skyfolk-decor [data-ring]")), false);
  }, { ...WIN, cfg: cfg("2027-06-24", "sunny", "morning", true) });

  h.test("24 June afternoon: the lantern goes back into the tower and stays at the window", async (p) => {
    await install(p);
    await until(p, () => __decor("tower"), null, 40000);
    await p.evaluate(() => __track());
    await until(p, () => __holding("keeper", "lantern").length === 1, null, 40000);
    await until(p, () => __flames().some((f) => f.kind === "window" && f.op > 0.95), null, 40000);
    await p.evaluate(() => T.sleep(4000));
    unbroken(await logOf(p));
  }, { ...WIN, cfg: cfg("2027-06-24", "sunny", "afternoon", false) });

  // before dawn, each date with what the night before left or waits for
  const small = (date, name, look) => h.test(`${date.slice(-2)} June, the small hours: ${name}`, async (p) => {
    await install(p);
    await until(p, look, null, 40000);
    assert.equal(await p.evaluate(() => __in("mountain", "[data-peakfire]") || __in("fire", "*")), false, "no fire burns");
  }, { ...WIN, cfg: cfg(date, "clear-night", "night", true) });
  small("2027-06-21", "the first bundles on the summit, and someone with one more", () => __op("[data-heap]") > 0.95 && __holding("walker", "bundle").length === 1);
  small("2027-06-22", "the flame at the tower's window, and someone below", () => __op("[data-window]") > 0.95 && __seen("neighbour").length === 1);
  small("2027-06-23", "the flame waits beside the heap", () => __op("[data-heap]") > 0.95 && __op('.fdc-mini[data-id="flame"]') > 0.95 && __seen("neighbour").length === 1);
  small("2027-06-24", "the embers, and someone at a distance", () => __op('[data-thing="embers"] [data-fire="5"]') > 0.95 && __seen("neighbour").length === 1);

  h.test("24 June night: the flame at the tower's window, and no new fire", async (p) => {
    await install(p);
    await until(p, () => __op("[data-window]") > 0.95, null, 40000);
    const fires = await p.evaluate(async () => {
      let n = 0;
      for (const t0 = performance.now(); performance.now() - t0 < 12000; await T.sleep(100)) n += document.querySelectorAll("#skyfolk-decor :is([data-fire],[data-fireglow],[data-peakfire],[data-ring])").length;
      return n;
    });
    assert.equal(fires, 0);
    assert.ok(await p.evaluate(() => __op("[data-window]") > 0.95));
  }, { ...WIN, cfg: cfg("2027-06-24", "clear-night", "night", false) });

  // who comes to the foot of the mountain looks up and goes back
  for (const [date, phase, who] of [["2027-06-21", "dusk", "walker"], ["2027-06-22", "night", "neighbour"]]) h.test(`${date.slice(-2)} June, ${phase}: nobody walks across the mountain`, async (p) => {
    await install(p);
    await until(p, (who) => __decor("mountain") && __seen(who).length === 1, who, 40000);
    const over = await p.evaluate(async (who) => {
      const xs = [], foot = 26; // px from the box's side to the foot of the path
      while (__seen(who).length) {
        const m = __decor("mountain").getBoundingClientRect(), a = __seen(who)[0].getBoundingClientRect(), x = (a.left + a.right) / 2;
        if (m.width) xs.push(Math.min(x - (m.left + foot), m.right - foot - x));
        await T.sleep(40);
      }
      return [xs.length, Math.max(...xs)];
    }, who);
    assert.ok(over[0] > 20, "watched");
    assert.ok(over[1] < 4, `${over[1]} px past the foot of the path`);
  }, { ...WIN, cfg: cfg(date, phase === "dusk" ? "partlycloudy" : "clear-night", phase, false) });

  h.test("23 June in fog: the mist hides the summit, only the glow of its fire is seen", async (p) => {
    await install(p);
    await until(p, () => __op("[data-mist]") > 0.9 && __op("[data-peakglow]") > 0.9, null, 40000);
    const r = await p.evaluate(() => {
      const b = (s) => __decor("mountain").querySelector(s).getBoundingClientRect(), m = b("[data-mist]"), g = b("[data-heap]");
      return { fire: __op("[data-peakfire]"), over: m.top <= g.top && m.bottom >= g.bottom, order: !!(__decor("mountain").querySelector("[data-heap]").compareDocumentPosition(__decor("mountain").querySelector("[data-mist]")) & 4) };
    });
    assert.deepEqual(r, { fire: 0, over: true, order: true });
  }, { ...WIN, cfg: cfg("2027-06-23", "fog", "morning", true) });

  h.test("23 June in wind: the runner bends into it, a hand at the glass", async (p) => {
    await install(p);
    await until(p, () => __holding("runner", "shield").length === 1, null, 40000);
    assert.ok(await p.evaluate((id) => {
      const hold = sfTest.season(id).internals.holdOf, src = __holding("runner", "shield")[0].querySelector("img.st").src;
      return ["runA", "runB", "runC"].some((k) => hold(k, { brace: true }).url === src && hold(k, {}).url !== src);
    }, ID));
  }, { ...WIN, cfg: cfg("2027-06-23", "windy", "afternoon", false) });

  h.test("22 June in rain: the small figure on the path has the cape on too", async (p) => {
    await install(p);
    await until(p, () => __op('.fdc-mini[data-sprite="miniCape"]') > 0.9, null, 60000);
  }, { ...WIN, cfg: cfg("2027-06-22", "rainy", "morning", true) });

  h.test("23 June, a wet night: the fire stays small, and the ring comes", async (p) => {
    await install(p);
    await until(p, () => __op('[data-fire="3"]') > 0.9 && __in("fire", "[data-ring]"), null, 60000);
    assert.equal(await p.evaluate(() => __in("fire", '[data-fire="1"]')), false);
  }, { ...WIN, cfg: cfg("2027-06-23", "rainy", "night", false) });

  // on the demo dashboard, full of controls
  h.test("23 June night, a full dashboard: the mountain beside the bonfire covers no text and no control, or is left out", async (p) => {
    await install(p);
    await until(p, () => __in("fire", "[data-ring]"), null, 60000);
    const bad = await p.evaluate(() => sfTest.DECOR.list.filter((d) => d.id === "fdc-mountain").flatMap((d) => [...d.boxes.values()].flatMap((b) =>
      (b.card.ink || []).filter((q) => q.k >= 1).map((q) => [Math.min(b.x + b.w, q.r) - Math.max(b.x, q.l), Math.min(b.y + b.h, q.b) - Math.max(b.y, q.t)]).filter(([w, h]) => w > 2 && h > 2))));
    assert.deepEqual(bad, []);
  }, { ...WIN, query: { demo: "home" }, cfg: cfg("2027-06-23", "clear-night", "night", false) });

  // a phone with six small tiles a row: one card with room
  const one = { ...WIN, viewport: PHONE, query: { cols: "6" } };
  const alone = (p) => p.evaluate(async () => {
    const hits = new Set();
    for (const t0 = performance.now(); performance.now() - t0 < 9000; ) {
      const b = [...document.querySelectorAll('#skyfolk-decor [data-sf-decor^="fdc-"] .db')].map((e) => [e.parentElement.dataset.sfDecor, e.getBoundingClientRect()]);
      b.forEach(([m, a], i) => b.slice(i + 1).forEach(([n, c]) => { if (a.left < c.right && a.right > c.left && a.top < c.bottom && a.bottom > c.top) hits.add(`${m} on ${n}`); }));
      await T.sleep(100);
    }
    return [...hits];
  });
  h.test("390 px, one card with room, the night of the 23rd: the fire and its ring stand alone", async (p) => {
    await install(p);
    await until(p, () => __decor("fire"), null, 40000);
    assert.deepEqual(await alone(p), []);
    await until(p, () => __in("fire", "[data-ring]"), null, 60000);
  }, { ...one, cfg: cfg("2027-06-23", "clear-night", "night", false) });
  h.test("390 px, one card with room, the morning of the 24th: the door without the embers on it, the lantern by it", async (p) => {
    await install(p);
    await until(p, () => __decor("door"), null, 40000);
    assert.deepEqual(await alone(p), []);
    assert.ok(await p.evaluate(() => __flames().some((f) => f.op > 0.9)), "the flame is there");
  }, { ...one, cfg: cfg("2027-06-24", "sunny", "morning", true) });
  h.test("390 px, one card with room, 22 June: the mountain takes the tower's place while the keeper waits with the flame", async (p) => {
    await install(p);
    await until(p, () => __decor("tower"), null, 40000);
    await p.evaluate(() => __track());
    assert.equal(await p.evaluate(() => !!__decor("mountain")), false);
    await until(p, () => __flames().some((f) => f.kind === "path" && f.op > 0.95), null, 60000);
    assert.equal(await p.evaluate(() => !!__decor("tower")), false);
    unbroken(await logOf(p));
  }, { ...one, cfg: cfg("2027-06-22", "sunny", "morning", true) });

  h.test("390 px, rain: the lantern is carried under a cape", async (p) => {
    await install(p);
    await until(p, () => __holding("runner", "lantern").length === 1 && __holding("runner", "cape").length === 1, null, 60000);
  }, { ...WIN, viewport: PHONE, cfg: cfg("2027-06-23", "rainy", "morning", true) });
});
