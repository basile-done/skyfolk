// As Maias on the mock dashboard: the eve (the bush and no sprig at dawn, the
// bundle by door 0 in the morning, the first doors tied in the afternoon up to
// half of them, the paper crown hung at dusk, the hop for the crown in the
// evening), the day (the last door tied in the small hours, the donkey with
// its bell at the sleeper's door at dawn, the round with a chestnut and a coin,
// the cone off and the bowl by door 0, everything left in bloom at night), the
// weather (wet, snowed, wind's specks, a storm that blows a sprig off), a
// scroll in the middle of a scene (every door shut, the crown back), the
// donkey switched off, its real dates, one row of stand-in cards and a stroll
// without cards. Dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "maias-pt";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
// Page helpers: actors that can be seen, the frame a sprite window shows,
// the doors (boxes, their sprigs and frames), the window's state.
const install = (p, r, donkey = true) => p.evaluate(([r, donkey]) => {
  if (r != null) sfTest.season("maias-pt").internals.FORCE.r = r;
  sfTest.season("maias-pt").internals.DONKEY.on = donkey;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const b = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && b.left < innerWidth && b.right > 0 && b.top < innerHeight && b.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth);
  };
  window.__doors = () => T.decor("maias-doors");
  window.__sprigs = () => __doors().filter((b) => b.querySelector(".ma-s")).length;
  window.__st = () => (sfTest.SHOW.run && sfTest.SHOW.run.ma) || null;
  window.__url = (name) => sfTest.season("maias-pt").internals.sprites()[name].url;
  window.__flying = (name) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(name) && !i.closest("[data-sf-actor]"));
  window.__door0 = () => __doors().find((b) => b.querySelector(".ma-c, .ma-b")) || null;
  window.__doorF = (b) => __frame([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url("door")));
  window.__shut = () => __doors().length > 0 && __doors().every((b) => __doorF(b) % 3 === 0);
}, [r, donkey]);
const SEEDS = [1, 3];
const STAND_INS = { sections: "4", tiles: "2", stack: "0" };
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; });
const watch = (p, ms, fn) => p.evaluate(async ([ms, src]) => {
  const f = eval(src), out = [];
  for (let t = 0; t < ms; t += 150) { out.push(f()); await new Promise((res) => setTimeout(res, 150)); }
  return out;
}, [ms, fn.toString()]);

describe("As Maias", () => {
  h.test("the day, morning: every door in bloom; the boy in broom and the girl; a gift flies to her basket and it fills; notes rise", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1 && __sprigs() === __doors().length, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day"]);
    await until(p, () => __seen("maio").length === 1 && __seen("girl").length === 1, null, 30000);
    await until(p, () => __flying("gift"), null, 40000);
    await until(p, () => { const b = document.querySelector('#skyfolk-show [data-sf-actor="girl"] [data-look="basket"] img'); return b && __frame(b) >= 1; }, null, 10000);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url("note")), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the day, dawn: the donkey at the last door, its bell rings, the door opens and the boy comes out", async (p) => {
    await install(p);
    await until(p, () => __seen("donkey").length === 1, null, 30000);
    await until(p, () => __flying("ting") || [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url("ting")), null, 40000);
    await until(p, () => { const d = __doors(), b = d[d.length - 1]; return b && __doorF(b) % 3 === 2; }, null, 15000);
    await until(p, () => __seen("boy").length === 1, null, 10000);
    await until(p, () => { const d = __doors(), b = d[d.length - 1]; return b && __doorF(b) % 3 === 0; }, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("the donkey switched off: the wake-up plays without it; the door opens and the boy comes out", async (p) => {
    await install(p, null, false);
    await until(p, () => { const d = __doors(), b = d[d.length - 1]; return d.length >= 2 && __doorF(b) % 3 === 2; }, null, 40000);
    await until(p, () => __seen("boy").length === 1, null, 10000);
    const r = await watch(p, 4000, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="donkey"]').length);
    assert.ok(r.every((k) => k === 0));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("the day, small hours: the window opens with one bare door and the first sequence ties it", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 2, null, 15000);
    const n = await p.evaluate(() => __doors().length);
    assert.equal(await p.evaluate(() => __sprigs()), n - 1);
    await until(p, (n) => __sprigs() === n, n, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the day, afternoon, second sequence: the cone comes off by door 0, the boy steps out of it, the bowl empties", async (p) => {
    await install(p);
    await until(p, () => { const b = __door0(); return !!b && !!b.querySelector("img") && [...b.querySelectorAll("img")].some((i) => i.getAttribute("src") === __url("cone")); }, null, 90000);
    assert.ok((await p.evaluate(() => __seen("boy").length)) >= 1, "the boy");
    await until(p, () => { const b = __door0(), i = b && b.querySelector(".ma-b img"); return i && __frame(i) >= 1; }, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day, evening: everything left where it hangs; one girl walks; no donkey, no boy in broom", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1, null, 30000);
    const r = await watch(p, 6000, () => [__sprigs() === __doors().length, !!(__door0() && __door0().querySelector(".ma-c")), __seen("donkey").length + __seen("maio").length]);
    assert.ok(r.every(([a, b, c]) => a && b && c === 0), JSON.stringify(r.slice(0, 3)));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the eve, dawn: the bush stands on a card and no door has a sprig", async (p) => {
    await install(p);
    await until(p, () => T.decor("maias-bush").length === 1 && __doors().length >= 1, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "lead"]);
    assert.equal(await p.evaluate(() => __sprigs()), 0);
    await until(p, () => __seen("girl").length + __seen("boy").length >= 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 60000 });

  h.test("the eve, morning: the armfuls are laid down by door 0 (the bundle)", async (p) => {
    await install(p);
    await until(p, () => T.decor("maias-bundle").length === 1, null, 60000);
    assert.equal(await p.evaluate(() => __sprigs()), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the eve, afternoon: a sprig is tied, never more than half the doors", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1, null, 15000);
    const n = await p.evaluate(() => __doors().length);
    await until(p, () => __sprigs() >= 1, null, 60000);
    const r = await watch(p, 12000, () => __sprigs());
    assert.ok(r.every((k) => k <= Math.ceil(n / 2)), `${Math.max(...r)} of ${n}`);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the eve, dusk: the paper crown goes up over door 0 in the first sequence", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => !!__doors()[0].querySelector(".ma-c")), false);
    await until(p, () => !!__doors()[0].querySelector(".ma-c"), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dusk" }), timeout: 60000 });

  h.test("the eve, evening: he hops for the crown; door 0 always ends with its crown", async (p) => {
    await install(p, 0.9);
    await until(p, () => __seen("boy").length === 1, null, 30000);
    await until(p, () => __seen("boy").length === 0 && __seen("girl").length === 0 && __st() && __st().crown === "up", null, 40000);
    assert.ok(await p.evaluate(() => !!__doors()[0].querySelector(".ma-c")));
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the eve, evening: he hops in vain; she comes out and he runs; the crown never leaves its nail", async (p) => {
    await install(p, 0.1);
    await until(p, () => __seen("boy").length === 1, null, 30000);
    await until(p, () => __seen("girl").length === 1, null, 40000);
    const r = await watch(p, 5000, () => __st().crown);
    assert.ok(r.every((c) => c === "up"), r.join());
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("a scroll while he runs off with the crown: every door shut and the crown back over door 0", async (p) => {
    await install(p, 0.9);
    await until(p, () => __st() && __st().crown === "off", null, 50000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => __st().crown === "up" && __shut() && !!__doors()[0].querySelector(".ma-c"), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("a scroll while a door is ajar on the round: every door shut again", async (p) => {
    await install(p);
    await until(p, () => __doors().some((b) => __doorF(b) % 3 === 1), null, 60000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => __shut() && !!__door0() && !!__door0().querySelector(".ma-c"), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the day in rain: wet sprigs, a sagging crown, umbrellas, nobody sitting", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1 && __sprigs() >= 1, null, 15000);
    assert.equal(await p.evaluate(() => __frame(__doors()[0].querySelector(".ma-s img"))), 1);
    assert.equal(await p.evaluate(() => __frame(__doors()[0].querySelector(".ma-c img"))), 2);
    await until(p, () => __seen("girl").some((g) => g.querySelector('[data-look="umbrella"]')), null, 30000);
    const sit = await watch(p, 15000, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="girl"] img.st')].some((i) => __frame(i) === 10));
    assert.ok(sit.every((s) => !s));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day in a storm: a sprig comes off its latch and is tied back; no donkey, no notes", async (p) => {
    await install(p);
    await until(p, () => __st() && __st().loose != null, null, 30000);
    await until(p, () => __st().loose == null && __sprigs() === __doors().length, null, 40000);
    const r = await watch(p, 4000, () => __seen("donkey").length + [...document.querySelectorAll("#skyfolk-show img")].filter((i) => i.getAttribute("src") === __url("note")).length);
    assert.ok(r.every((k) => k === 0));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("wind: yellow specks blow off the sprigs, never more than three at once", async (p) => {
    await install(p);
    await until(p, () => __sprigs() >= 1, null, 15000);
    const r = await watch(p, 9000, () => [...document.querySelectorAll('[data-sf-decor="maias-doors"] *')].filter((e) => /242, 196, 15/.test(e.style.background)).length);
    assert.ok(Math.max(...r) >= 1 && Math.max(...r) <= 3, r.join());
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "windy", phase: "morning", rising: true }), timeout: 60000 });

  h.test("the day in snow: snowed sprigs and the caps", async (p) => {
    await install(p);
    await until(p, () => __sprigs() >= 1 && T.caps().length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __frame(__doors()[0].querySelector(".ma-s img"))), 2);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "morning", rising: true, temperature: -2 }), timeout: 60000 });

  for (const [date, part] of [["2027-04-30", "lead"], ["2027-05-01", "day"]]) h.test(`on its real dates (this show alone): ${date}, the ${part}`, async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, part]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("2 May 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "maias-pt") || document.querySelector('#skyfolk-show [data-sf-actor="girl"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-02", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("one row of stand-in cards: the doors still fill, one sprig a sequence", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1 && sfTest.DECOR.cards.standIn, null, 15000);
    assert.equal(await p.evaluate(() => __sprigs()), 0);
    await until(p, () => __sprigs() >= 1, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "afternoon" }), query: STAND_INS, timeout: 60000 });

  // On a phone (the demo dashboard) the walked part of a card is short: the stops must still be reached.
  const phone = (pv, wx) => ({ mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(pv, wx), timeout: 90000 });
  // middle and feet of an actor; the middle of a door box's door
  const where = (p) => p.evaluate(() => {
    window.__at = (name) => { const a = __seen(name)[0], r = a && __rect(a); return r ? { x: r.left + r.width / 2, y: r.bottom } : null; };
    window.__mid = (b) => __rect(b).left + 40;
  });

  h.test("390 px, the chestnuts on the step: the girl and the boy sit apart, neither on top of the other", async (p) => {
    await install(p);
    await where(p);
    await until(p, () => __door0() && [...__door0().querySelectorAll("img")].some((i) => i.getAttribute("src") === __url("cone")) && __at("boy") && __at("girl"), null, 60000);
    await p.waitForTimeout(400); // the change from the cone to the boy
    const r = await p.evaluate(() => [__at("girl"), __at("boy")]);
    assert.ok(Math.abs(r[0].x - r[1].x) >= 24, JSON.stringify(r));
  }, phone(`${ID}:day`, { condition: "sunny", phase: "afternoon", temperature: 33 }));

  h.test("390 px, the wake-up: while the bell rings the girl stands clear of the donkey", async (p) => {
    await install(p);
    await where(p);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url("ting")), null, 60000);
    const r = await p.evaluate(() => [__at("girl"), __at("donkey")]);
    assert.ok(Math.abs(r[0].x - r[1].x) >= 24, JSON.stringify(r));
  }, phone(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }));

  h.test("390 px, after the wake-up: the boy walks off behind the donkey, not inside it", async (p) => {
    await install(p);
    await where(p);
    await until(p, () => __at("boy") && __at("donkey"), null, 60000);
    const near = await p.evaluate(() => new Promise((res) => {
      const end = performance.now() + 5000;
      let least = Infinity;
      const tick = () => {
        const b = __at("boy"), k = __at("donkey");
        if (b && k && Math.abs(b.y - k.y) < 4) least = Math.min(least, Math.abs(b.x - k.x));
        if (performance.now() < end) requestAnimationFrame(tick); else res(Math.round(least));
      };
      tick();
    }));
    assert.ok(near >= 30 && near < 200, `${near} px`);
  }, phone(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }));

  h.test("390 px, the round: at an open door the boy in broom stands beside it, the girl on the same card", async (p) => {
    await install(p, 0.9);
    await where(p);
    const seen = [];
    for (let i = 0; i < 2; i++) {
      await until(p, () => __doors().some((b) => __doorF(b) % 3 === 1) && __at("maio") && __at("girl"), null, 60000);
      seen.push(await p.evaluate(() => {
        const door = __mid(__doors().find((b) => __doorF(b) % 3 === 1)), m = __at("maio"), g = __at("girl");
        return { off: Math.round(Math.abs(m.x - door)), feet: Math.round(Math.abs(m.y - g.y)) };
      }));
      await until(p, () => __shut(), null, 15000);
    }
    assert.ok(seen.every((s) => s.off >= 14 && s.off <= 40 && s.feet <= 4), JSON.stringify(seen));
  }, phone(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }));

  h.test("390 px, the eve's evening: he hops for the crown from right under it", async (p) => {
    await install(p, 0.9);
    await where(p);
    // in the air: the hop's frame (reach)
    await until(p, () => { const a = __seen("boy")[0]; return a && __frame(a.querySelector("img.st")) === sfTest.season("maias-pt").internals.BF.reach; }, null, 60000);
    const off = await p.evaluate(() => Math.abs(__at("boy").x - __mid(__doors()[0])));
    assert.ok(off <= 6, `${off} px`);
  }, phone(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }));

  // The second round of the same fault: who stands where around a stop, and the hops between cards.
  const slow = (pv, wx, extra) => ({ ...phone(pv, wx), timeout: 150000, ...extra });

  h.test("390 px, the eve's evening, he hops in vain: she does not come out on top of him", async (p) => {
    await install(p, 0);
    await where(p);
    await until(p, () => __at("girl") && __at("boy"), null, 90000);
    const r = await p.evaluate(() => [__at("girl"), __at("boy")]);
    assert.ok(Math.abs(r[0].x - r[1].x) >= 24, JSON.stringify(r));
  }, slow(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("390 px, the chestnuts at dawn, walking left: the donkey stands clear of both children", async (p) => {
    await install(p);
    await where(p);
    // the second sequence of the dawn enters from the right
    await until(p, () => { const i = __door0() && __door0().querySelector(".ma-b img"); return i && __frame(i) >= 1 && __at("donkey") && __at("boy") && __at("girl"); }, null, 120000);
    const r = await p.evaluate(() => [__at("girl"), __at("boy"), __at("donkey")]);
    assert.ok(Math.abs(r[2].x - r[0].x) >= 44 && Math.abs(r[2].x - r[1].x) >= 44, JSON.stringify(r));
  }, slow(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }));

  h.test("390 px, a storm: the boy ties his sprig from beside its door, as she does", async (p) => {
    await install(p);
    await where(p);
    await until(p, () => { const a = __seen("boy")[0]; return a && __st().loose2 != null && __frame(a.querySelector("img.st")) === sfTest.season("maias-pt").internals.BF.reach; }, null, 90000);
    const off = await p.evaluate(() => {
      const boy = __at("boy"), loose = __doors().filter((b) => { const s = b.querySelector(".ma-s"); return s && s.style.transform; });
      loose.sort((a, b) => Math.abs(__rect(a).bottom - boy.y) - Math.abs(__rect(b).bottom - boy.y));
      return Math.round(boy.x - __mid(loose[0]));
    });
    // 21 px left of the middle, 14 px towards where he came from
    assert.ok(Math.abs(off + 21) <= 18, `${off} px`);
  }, slow(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }));

  // Every hop of the leader between cards: where it took off, where it landed, and the way it walked before and after.
  const hops = (p, name, ms) => p.evaluate(([name, ms]) => new Promise((res) => {
    const log = [], end = performance.now() + ms;
    const tick = () => {
      const a = __seen(name)[0];
      if (a) { const r = __rect(a); log.push({ t: performance.now(), x: r.left + r.width / 2, y: r.bottom }); }
      if (performance.now() < end) return requestAnimationFrame(tick);
      // the stretches with level feet, 200 ms or longer: what lies between two of them is a hop
      const level = [];
      for (let i = 0, k; i < log.length; i = k) {
        for (k = i + 1; k < log.length && Math.abs(log[k].y - log[i].y) < 1; k++);
        if (log[k - 1].t - log[i].t >= 200) level.push(log.slice(i, k));
      }
      // the way first walked (more than 6 px) from the first of the samples
      const way = (xs) => { const q = xs.find((v) => Math.abs(v.x - xs[0].x) > 6); return q ? Math.sign(q.x - xs[0].x) : 0; };
      const out = [];
      for (let i = 1; i < level.length; i++) {
        const before = level[i - 1], after = level[i], from = before[before.length - 1], to = after[0], d = -way([...before].reverse());
        const e = way(after);
        // turning round after a hop is no step back: 0
        if (to.t - from.t < 2500 && d && e) out.push(d === e ? Math.round((to.x - from.x) * d) : 0);
      }
      res(out);
    };
    tick();
  }), [name, ms]);
  // the page's chance fixed, so the same route is walked each time
  const seeded = (seed) => { let a = seed; Math.random = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  for (const seed of SEEDS) h.test(`390 px, the round: no hop between cards goes far backwards (route ${seed})`, async (p) => {
    await install(p, 0.9);
    const r = await hops(p, "maio", 45000);
    assert.ok(r.length >= 1, "no hop seen");
    assert.ok(r.every((x) => x >= -40), `hops, px forward: ${r}`);
  }, slow(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }, { init: seeded, initArg: seed }));

  h.test("no cards: they stroll along the bottom of the screen; no doors", async (p) => {
    await install(p);
    await until(p, () => __seen("maio").length + __seen("girl").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __doors().length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });
});
