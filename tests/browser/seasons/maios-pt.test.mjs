// Os Maios on the mock dashboard: the seats with their dolls and cards of
// verse, the old man who reads and laughs (and tips his cap to the straw
// couple at dawn), the figs on the bench, the last doll and the cards in the
// small hours, the eve's sack face and the couple stuffed at dusk, the sagging
// dolls and the man who will not sit up on 3 May, the dolls carried home, the
// weather (wet straw and the umbrella left on the bench, a storm, the hat in
// the wind), a stroll without cards, and the real dates with the show switched
// on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "maios-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (pv, wx) => ({ ...ON, seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 16, ...wx } });
const install = (p, r) => p.evaluate((r) => {
  if (r != null) sfTest.season("maios-pt").internals.FORCE.r = r;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const b = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && b.left < innerWidth && b.right > 0 && b.top < innerHeight && b.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth);
  };
  window.__actorFrame = (a) => { const m = new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform); return Math.round(-m.m41 / parseFloat(a.style.width)); };
  window.__boxes = () => T.decor("maios-scenes");
  window.__dolls = () => __boxes().flatMap((b) => [...b.querySelectorAll(".mo-d")]);
  window.__st = () => (sfTest.SHOW.run && sfTest.SHOW.run.mo) || null;
  window.__url = (name) => sfTest.season("maios-pt").internals.sprites()[name].url;
  window.__has = (name) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(name));
}, r);
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
const watch = (p, ms, fn) => p.evaluate(async ([ms, src]) => {
  const f = eval(src), out = [];
  for (let t = 0; t < ms; t += 150) { out.push(f()); await new Promise((res) => setTimeout(res, 150)); }
  return out;
}, [ms, fn.toString()]);

describe("Os Maios", () => {
  h.test("the day, morning: every seat holds a doll and a card of verse; the old man on a card top; a laugh rises", async (p) => {
    await install(p, 0.5);
    await until(p, () => __boxes().length >= 1 && __boxes().every((b) => b.querySelector(".mo-d") && b.querySelector(".mo-v")), null, 15000);
    assert.deepEqual((await ctxOf(p)).slice(0, 2), [ID, "day"]);
    await until(p, () => __seen("walker").length === 1, null, 30000);
    await until(p, () => __has("ha"), null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the day, dawn: he passes the couple, turns back and laughs; then the plate of figs on the bench's free end, clear of the dolls", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length === 1, null, 30000);
    const seen = await watch(p, 20000, () => { const w = __seen("walker")[0]; return [w ? (/scaleX\(-1\)/.test(w.fl.style.transform) ? -1 : 1) : 0, __has("ha")]; });
    const faces = seen.map((s) => s[0]).filter((f) => f), turns = faces.filter((f, i) => i > 0 && f !== faces[i - 1]).length;
    assert.ok(turns >= 2, `facing changed ${turns} times`);
    assert.ok(seen.some((s) => s[1]), "a laugh");
    await until(p, () => { const i = __boxes()[0] && __boxes()[0].querySelector(".mo-p img"); return i && __frame(i) >= 1; }, null, 60000);
    assert.ok(await p.evaluate(() => { const b = __boxes()[0], pl = b.querySelector(".mo-p"), w = b.querySelector('.mo-d[data-j="1"]'); return !w || __rect(pl).left >= __rect(w).right - 6; }), "the plate is not across the dolls");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 150000 });

  h.test("the day, small hours: the window opens with no card of verse; the last doll and every card go up", async (p) => {
    await install(p);
    await until(p, () => __boxes().length >= 1 && __dolls().length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-decor .mo-v").length), 0);
    const n = await p.evaluate(() => __boxes().length);
    await until(p, (n) => __st() && __st().units === 2 * n && __boxes().every((b) => b.querySelector(".mo-v")), n, 150000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 180000 });

  h.test("the eve, morning: empty seats; the heap appears by the bench", async (p) => {
    await install(p);
    await until(p, () => __boxes().length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => __dolls().length), 0);
    await until(p, () => !!__boxes()[0].querySelector(".mo-x"), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true }), timeout: 60000 });

  h.test("the eve, afternoon: she sits on the bench and the sack gets its eyes", async (p) => {
    await install(p);
    await until(p, () => { const a = document.querySelector('#skyfolk-show [data-sf-actor="maker"] [data-look="sack"] img'); return a && __frame(a) === 1; }, null, 60000);
    assert.equal(await p.evaluate(() => __dolls().length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the eve, dusk: the lamp glows by the bench; the couple is stuffed and nothing more", async (p) => {
    await install(p);
    await until(p, () => __boxes().length >= 1 && !!__boxes()[0].querySelector(".mo-l"), null, 15000);
    await until(p, () => __dolls().length === 2, null, 60000);
    const r = await watch(p, 15000, () => __dolls().length);
    assert.ok(r.every((k) => k <= 2), `${Math.max(...r)}`);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dusk" }), timeout: 120000 });

  h.test("3 May, afternoon: every doll slumps; she sits the straw man up and he slumps again", async (p) => {
    await install(p);
    await until(p, () => __dolls().length >= 2, null, 15000);
    assert.ok(await p.evaluate(() => __dolls().every((d) => d.dataset.pose === "1")));
    await until(p, () => { const d = __boxes()[0].querySelector('.mo-d[data-j="0"]'); return d && d.dataset.pose === "0"; }, null, 40000);
    await until(p, () => { const d = __boxes()[0].querySelector('.mo-d[data-j="0"]'); return d && d.dataset.pose === "1"; }, null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("3 May, afternoon: a scroll while the straw man is sat up leaves him slumped like the rest", async (p) => {
    await install(p);
    await until(p, () => __st() && __st().manUp === true, null, 60000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => __st().manUp === false && __boxes()[0].querySelector('.mo-d[data-j="0"]').dataset.pose === "1", null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("3 May, the evening: the dolls go home, the rag doll stays, and the lad sits on the empty bench", async (p) => {
    await install(p);
    await until(p, () => __dolls().length >= 1, null, 15000);
    await until(p, () => __dolls().every((d) => d.dataset.kind === "rag") && [...document.querySelectorAll('#skyfolk-show [data-sf-actor="lad"]')].some((a) => __actorFrame(a) === 10), null, 150000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`, { condition: "clear-night", phase: "night", rising: false }), timeout: 180000 });

  h.test("2 May, afternoon: wisps of straw by the bench, then picked up", async (p) => {
    await install(p);
    await until(p, () => { const i = __boxes()[0] && __boxes()[0].querySelector(".mo-x img"); return i && __frame(i) === 3; }, null, 15000);
    await until(p, () => !__boxes()[0].querySelector(".mo-x"), null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:after:0`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("the eve, the evening: doll after doll, but never every scene complete before the small hours", async (p) => {
    await install(p);
    await until(p, () => __boxes().length >= 1 && __st() && __st().units != null, null, 15000);
    const n = await p.evaluate(() => __boxes().length), u0 = await p.evaluate(() => __st().units);
    const r = await watch(p, 50000, () => __st().units);
    assert.ok(r.every((u) => u <= 2 * Math.max(1, n - 1)), `${Math.max(...r)} units with ${n} scenes`);
    if (u0 < 2 * Math.max(1, n - 1)) assert.ok(Math.max(...r) > u0, "a unit went up");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("3 May, dusk: a doll is carried home; the rag doll keeps her seat", async (p) => {
    await install(p);
    await until(p, () => __dolls().length >= 2, null, 15000);
    const n0 = await p.evaluate(() => __dolls().length), rag = await p.evaluate(() => !!document.querySelector('#skyfolk-decor .mo-d[data-kind="rag"]'));
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="maker"] [data-look="carried"]'), null, 40000);
    assert.ok((await p.evaluate(() => __dolls().length)) < n0);
    if (rag) assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-decor .mo-d[data-kind="rag"]')));
  }, { mode: "window", cfg: cfg(`${ID}:after:1`, { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the day in rain: wet slumped dolls, wet cards; her umbrella is left on the bench; nobody sits", async (p) => {
    await install(p);
    await until(p, () => __dolls().length >= 1, null, 15000);
    assert.ok(await p.evaluate(() => __dolls().every((d) => d.dataset.pose === "1" && d.querySelector("img").getAttribute("src") === __url("dollWet"))));
    assert.equal(await p.evaluate(() => __frame(document.querySelector("#skyfolk-decor .mo-v img"))), 1);
    await until(p, () => !!__boxes()[0].querySelector(".mo-u"), null, 40000);
    const sit = await watch(p, 10000, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor]')].some((a) => __actorFrame(a) === 10));
    assert.ok(sit.every((s) => !s));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day in a storm: cards blown flat, the dolls held; nobody laughs", async (p) => {
    await install(p);
    await until(p, () => __dolls().length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => __frame(document.querySelector("#skyfolk-decor .mo-v img"))), 3);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="maker"]')].some((a) => __actorFrame(a) === 6), null, 40000);
    const r = await watch(p, 5000, () => __has("ha"));
    assert.ok(r.every((x) => !x));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day in the wind: the straw man's hat blows off and is set back", async (p) => {
    await install(p);
    await until(p, () => __st() && __st().hatOff === true, null, 70000);
    await until(p, () => __st().hatOff === false && !!__boxes()[0].querySelector('.mo-d[data-j="0"] .mo-h'), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "windy", phase: "afternoon" }), timeout: 120000 });

  h.test("a scroll while the hat is in the air: after the redraw the hat is on the doll", async (p) => {
    await install(p);
    await until(p, () => __st() && __st().hatOff === true, null, 70000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => __st().hatOff === false && !!__boxes()[0].querySelector('.mo-d[data-j="0"] .mo-h'), null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "windy", phase: "afternoon" }), timeout: 120000 });

  h.test("the day in snow: snow on the dolls and the hats, the cards snowed", async (p) => {
    await install(p);
    await until(p, () => __dolls().length >= 1, null, 15000);
    assert.ok(await p.evaluate(() => ["dollSnow", "hatSnow"].every((n) => [...document.querySelectorAll("#skyfolk-decor img")].some((i) => i.getAttribute("src") === __url(n)))));
    assert.equal(await p.evaluate(() => __frame(document.querySelector("#skyfolk-decor .mo-v img"))), 2);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "morning", temperature: -2 }), timeout: 60000 });

  h.test("no cards: they stroll along the bottom of the screen; no seats", async (p) => {
    await install(p);
    await until(p, () => __seen("maker").length + __seen("walker").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __boxes().length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  // At phone width on the demo dashboard, where a walked leg is shorter than a card.
  const phone = (pv, wx, o = {}) => ({ mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(pv, wx), timeout: 120000, ...o });
  // The walkers enter from the left (1) or from the right (-1).
  const from = async (p, side) => { await install(p); await p.evaluate((side) => { sfTest.season("maios-pt").internals.FORCE.side = side; }, side); };
  // Run fn(args) in every frame until it returns something but undefined.
  const frames = (p, fn, arg) => p.evaluate(([src, arg]) => new Promise((done) => {
    const f = eval(src), mem = {};
    const step = () => { const r = f(mem, arg); if (r !== undefined) done(r); else requestAnimationFrame(step); };
    step();
  }), [fn.toString(), arg]);
  const sides = [[1, "left"], [-1, "right"]];

  for (const [side, word] of sides) {
    h.test(`30 April, morning, from the ${word}: she unloads at the heap and sits on the bench, not beside it`, async (p) => {
      await from(p, side);
      const r = await frames(p, (m) => {
        const b = __boxes()[0], a = document.querySelector('#skyfolk-show [data-sf-actor="maker"]');
        if (!b || !a) return undefined;
        const q = __rect(a), c = q.left + q.width / 2, heap = b.querySelector(".mo-x");
        const full = heap ? __frame(heap.querySelector("img")) : -1;
        if (heap && m.was != null && full > m.was && m.heap == null) { const hr = __rect(heap); m.heap = Math.abs(c - (hr.left + hr.width / 2)); }
        m.was = full;
        if (__actorFrame(a) === 10) { const s = __rect(b.querySelector(".mo-s")); (m.sat = m.sat || []).push(c >= s.left + s.width / 2 && c <= s.right); } // the free, right end
        else if (m.sat) return { sat: m.sat, heap: m.heap };
        return undefined;
      });
      assert.ok(r.sat.every((x) => x), "on the bench while seated");
      assert.ok(r.heap <= 40, `${r.heap} px from the heap`);
    }, phone(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true }));

    h.test(`3 May, dusk, from the ${word}: the doll is lifted where it sat`, async (p) => {
      await from(p, side);
      const d = await frames(p, (m) => {
        const dolls = __dolls().filter((e) => e.dataset.kind !== "rag");
        const now = dolls.map((e) => { const r = __rect(e); return r.left + r.width / 2; });
        // the seat that has just been emptied
        if (m.was && now.length < m.was.length) m.gone = m.was.filter((x) => !now.some((y) => Math.abs(x - y) < 6));
        m.was = now;
        const a = document.querySelector('#skyfolk-show [data-sf-actor="maker"]');
        if (a && a.querySelector('[data-look="carried"]')) { const q = __rect(a), c = q.left + q.width / 2; return Math.min(...m.gone.map((x) => Math.abs(x - c))); }
        return undefined;
      });
      assert.ok(d <= 40, `${d} px from the seat`);
    }, phone(`${ID}:after:1`, { condition: "sunny", phase: "dusk" }));

    h.test(`1 May, afternoon, from the ${word}: she stands by the doll when its hat is set straight`, async (p) => {
      await from(p, side);
      const d = await frames(p, () => {
        const a = document.querySelector('#skyfolk-show [data-sf-actor="maker"]');
        const hat = __dolls().map((e) => e.querySelector(".mo-h")).find((e) => e && e.getAnimations().some((an) => an.effect.getTiming().duration === 400));
        if (!a || !hat) return undefined;
        const q = __rect(a), r = __rect(hat.closest(".mo-d"));
        return Math.abs(q.left + q.width / 2 - r.left - r.width / 2);
      });
      assert.ok(d <= 40, `${d} px from the doll`);
    }, phone(`${ID}:day`, { condition: "sunny", phase: "afternoon" }));

    h.test(`1 May, morning, from the ${word}: the old man reads the card from beside it`, async (p) => {
      await from(p, side);
      await p.evaluate(() => { sfTest.season("maios-pt").internals.FORCE.r = 0.9; }); // a visit
      const d = await frames(p, () => {
        const a = document.querySelector('#skyfolk-show [data-sf-actor="walker"]');
        if (!a || __actorFrame(a) !== 7) return undefined;
        const q = __rect(a), cards = __boxes().map((b) => b.querySelector(".mo-v")).filter(Boolean).map((v) => __rect(v));
        return Math.min(...cards.filter((r) => Math.abs(r.bottom - q.bottom) < 12).map((r) => Math.abs(q.left + q.width / 2 - r.left - r.width / 2)));
      });
      assert.ok(d <= 40, `${d} px from the card`);
    }, phone(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }));

    h.test(`1 May, dusk, from the ${word}: the lad waits behind her while she reaches for the doll`, async (p) => {
      await from(p, side);
      const d = await frames(p, (m) => {
        const [a, b] = ["maker", "lad"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`));
        if (!a || !b || !__seen("maker").length || !__seen("lad").length) return undefined;
        const q = __rect(a), r = __rect(b);
        if (Math.abs(q.bottom - r.bottom) < 4) m.least = Math.min(m.least ?? 999, Math.abs(q.left + q.width / 2 - r.left - r.width / 2));
        if (__actorFrame(a) === 6) m.at = performance.now();
        return m.at && performance.now() - m.at > 1500 ? m.least : undefined;
      });
      assert.ok(d >= 14, `${d} px apart`);
    }, phone(`${ID}:day`, { condition: "sunny", phase: "dusk" }));
  }

  h.test("1 May, the evening: the old man tips his cap beside the lamp, not on it", async (p) => {
    await from(p, 1);
    const r = await frames(p, () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="walker"]'), l = __boxes()[0] && __boxes()[0].querySelector(".mo-l");
      if (!a || !l || __actorFrame(a) !== 6) return undefined;
      const q = __rect(a), s = __rect(l);
      return [q.right, s.left, q.left, s.right];
    });
    assert.ok(r[0] <= r[1] + 0.5 || r[2] >= r[3] - 0.5, `the man ${r[2]}..${r[0]}, the lamp ${r[1]}..${r[3]}`);
  }, phone(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("1 May, small hours: the seamstress's body stays on her chair while the head comes; the shirt goes to the seat", async (p) => {
    await install(p);
    const r = await frames(p, (m) => {
      const st = __st(), b = __boxes()[2];
      if (!st || !b || st.units == null) return undefined;
      const solid = (e) => { let o = 1; for (; e && e !== b; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o > 0.99; };
      const worn = document.querySelector('#skyfolk-show [data-sf-actor="maker"] [data-look="clothes"]');
      if (st.units === 5) {
        if (worn) m.held = __rect(worn);
        const loose = [...document.querySelectorAll("#skyfolk-show img")].find((i) => i.getAttribute("src") === __url("clothes") && !i.closest("[data-sf-actor]"));
        if (loose && m.held) { const q = __rect(loose.parentElement); if (Math.hypot(q.left - m.held.left, q.top - m.held.top) > 4) m.flew = true; }
      }
      // from the first step's doll, fully there, until a while after the second
      if (st.units >= 5 && (m.seen || [...b.querySelectorAll(".mo-d img")].some(solid))) {
        m.seen = true;
        if (![...b.querySelectorAll(".mo-d img")].some((i) => i.getAttribute("src") === __url("dollAlt") && solid(i))) m.gap = true;
      }
      if (st.units === 6) m.t = m.t || performance.now();
      return m.t && performance.now() - m.t > 900 ? { gap: !!m.gap, flew: !!m.flew, seen: !!m.seen } : undefined;
    });
    assert.ok(r.seen, "the body was seen");
    assert.equal(r.gap, false, "the chair is never empty");
    assert.equal(r.flew, true, "the shirt leaves her hand for the seat");
  }, phone(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }, { timeout: 180000 }));

  for (const [date, want] of [["2027-04-30", ["lead", 0]], ["2027-05-01", ["day", 0]], ["2027-05-03", ["after", 1]]]) h.test(`on its real dates, switched on: ${date}`, async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "maios-pt"); }, null, 15000);
    assert.deepEqual((await ctxOf(p)).slice(1), want);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("4 May 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "maios-pt") || document.querySelector('#skyfolk-show [data-sf-actor="walker"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-04", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
