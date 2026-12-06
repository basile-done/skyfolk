// São João on the mock dashboard: the night of the 23rd (taps with a squeak,
// the embers glowing, the jump over the embers, paper balloons rising as
// steady lights, none launched in wind or heat, none at all in rain, snow or
// a storm, the hammer on the umbrella), the fire lit at dusk by cross-fades,
// the lead-up (the hill built stage by stage, the water set running, the
// flags in the pots, never a fire or a balloon), the 24th (sitting down for
// the sunrise only in a fair sky, the fire dying then gone, the last lights
// of the small hours), a stroll without cards, and the real dates with the
// show switched on. And: nothing raised above the line on a card with only
// 64 px of room, the sunrise glow gone after a scroll cuts the dawn short,
// the pots neither multiplying nor coming back, and the hill on a phone (the
// cast on its roomier side, nobody on another's spot, the leek's tap away
// from the hill). In every test: the hill and its saint never move, no
// actor stands or walks over the top of the hill (a jump passing by aside)
// and no hammer or leek comes into its upper part.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sao-joao-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (pv, wx) => ({ ...ON, seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 18, ...wx } });
const night = (extra) => ({ condition: "clear-night", phase: "night", rising: false, ...extra });
// Page helpers: the actors that can be seen, the frame a window shows, a
// decoration's first box, the fire's frame and glow, and a watch on the hill.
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
  window.__fire = () => { const b = __box("fogueira"), fr = b && b.querySelector(".ember-f img"); return fr ? __frame(fr) : null; };
  window.__glow = () => { const b = __box("fogueira"), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : null; };
  window.__held = (what) => [...document.querySelectorAll(`#skyfolk-show [data-look="${what}"]`)].filter((e) => +getComputedStyle(e.closest(".a")).opacity > 0.5);
  window.__balloons = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="balloon"]')];
  // the hill's watch, every 100 ms: the picture unmoved in its box, no actor
  // standing or walking over its top 24 px (a jump or a drop-in passing by
  // aside), no hammer or leek in its upper 36 px; and the child's jumps over the
  // fire, by the fire's frame then
  window.__hill = { bad: [], seen: 0 };
  window.__jump = { over4: false, overFlame: false };
  const tick = () => {
    const fb = __box("fogueira"), fw = fb && fb.querySelector(".ember-w");
    if (fw) for (const k of __seen("kid")) {
      const r = __rect(fw), s = __rect(k), f = __fire();
      if (s.right > r.left + 4 && s.left < r.right - 4 && s.bottom <= r.bottom - 6 && __actorFrame(k) === 4) { if (f >= 1 && f <= 3) __jump.overFlame = true; else __jump.over4 = true; }
    }
    const b = __box("cascata"), pic = b && b.querySelector("[data-hill]");
    if (pic) {
      __hill.seen++;
      const r = __rect(b), q = __rect(pic);
      if (Math.abs(q.left - r.left) > 1 || Math.abs(q.top - r.top) > 1) __hill.bad.push("the hill moved");
      if (+getComputedStyle(b).opacity > 0.5) {
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          if ("sfFixed" in a.dataset || +getComputedStyle(a).opacity <= 0.5 || __actorFrame(a) === 4) continue;
          const s = __rect(a);
          if (s.right > r.left + 1 && s.left < r.right - 1 && s.bottom > r.top + 1 && s.top < r.top + 24) __hill.bad.push(`${a.dataset.sfActor} over the hill${window.__dbg ? ` f${__actorFrame(a)} a${[s.left, s.top, s.right, s.bottom].map(Math.round)} h${[r.left, r.top, r.right, r.bottom].map(Math.round)}` : ""}`);
        }
        for (const e of document.querySelectorAll('#skyfolk-show [data-look="hammer"], #skyfolk-show [data-look="leek"]')) {
          if (+getComputedStyle(e.closest(".a")).opacity <= 0.5 || __actorFrame(e.closest(".a")) === 4) continue;
          const s = __rect(e), x = (s.left + s.right) / 2, y = (s.top + s.bottom) / 2;
          if (x > r.left && x < r.right && y > r.top && y < r.top + 36) __hill.bad.push(`a ${e.dataset.look} in the hill's box${window.__dbg ? ` f${__actorFrame(e.closest(".a"))} p${[x, y].map(Math.round)} h${[r.left, r.top, r.right, r.bottom].map(Math.round)} op${getComputedStyle(b).opacity} ${new DOMMatrixReadOnly(getComputedStyle(e.closest(".a")).transform).m42}` : ""}`);
        }
      }
    }
    setTimeout(tick, 50);
  };
  tick();
});
const hillOk = async (p) => assert.deepEqual(await p.evaluate(() => [...new Set(__hill.bad)]), []);
// Sample fn() every 150 ms for ms; → the list of values.
const sample = (p, fn, ms) => p.evaluate(async ({ fn, ms }) => {
  const f = new Function(`return (${fn})()`), out = [];
  for (let t = 0; t < ms; t += 150) { out.push(f()); await new Promise((r) => setTimeout(r, 150)); }
  return out;
}, { fn: fn.toString(), ms });
// Sample, every 150 ms for ms: the live sills spots, max and every change.
const spotCounts = (p, ms) => sample(p, () => { const d = sfTest.DECOR.list.find((x) => x.id === "sills" && !x.dead); return d ? d.data.spots.length : 0; }, ms);
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });

describe("São João", () => {
  h.test("the night of the 23rd: embers glow, taps squeak, the child jumps the embers, balloons rise as steady lights", async (p) => {
    await install(p);
    await until(p, () => __fire() === 4 && __glow() > 0.5, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("reveller").length >= 1 && __seen("kid").length === 1, null, 30000);
    // a balloon: fixed to the screen, fading in from 0, only ever going up
    await until(p, () => __balloons().some((b) => "sfFixed" in b.dataset && +getComputedStyle(b).opacity < 0.3), null, 30000);
    const path = await p.evaluate(async () => {
      const b = __balloons().find((e) => +getComputedStyle(e).opacity < 0.3), ys = [], ops = [];
      for (let t = 0; t < 4000 && b.isConnected; t += 150) { ys.push(new DOMMatrixReadOnly(getComputedStyle(b).transform).m42); ops.push(+getComputedStyle(b).opacity); await new Promise((r) => setTimeout(r, 150)); }
      return { ys, ops };
    });
    assert.ok(Math.max(...path.ops) > 0.8, `fades in: ${path.ops}`);
    assert.ok(path.ys.every((y, i) => i === 0 || y <= path.ys[i - 1] + 0.5), `rises: ${path.ys}`);
    // the hammer strikes (its squashed frame), a squeak rises
    await until(p, () => __held("hammer").some((e) => [1, 4].includes(__frame(e.querySelector("img")))), null, 30000);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === sfTest.season("sao-joao-pt").internals.sprites().squeak.url && !i.closest("[data-sf-actor]")), null, 30000);
    // the jump: the child's box over the fire's box, only while it shows embers
    await until(p, () => __jump.over4, null, 60000);
    assert.equal(await p.evaluate(() => __jump.overFlame), false);
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), timeout: 180000 });

  h.test("the night in the wind: lights fly, none is launched from the hands", async (p) => {
    await install(p);
    await until(p, () => __balloons().length > 0, null, 30000);
    const held = await sample(p, () => __held("balloon").length, 30000);
    assert.ok(held.every((n) => n === 0), "no balloon in anyone's hands");
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ condition: "windy" })), timeout: 90000 });

  h.test("the night in the heat: far lights, no launch", async (p) => {
    await install(p);
    await until(p, () => __balloons().length > 0, null, 30000);
    const held = await sample(p, () => __held("balloon").length, 30000);
    assert.ok(held.every((n) => n === 0));
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ temperature: 36 })), timeout: 90000 });

  h.test("the night in rain: umbrellas, the hammer on the umbrella, an unlit heap, no balloon", async (p) => {
    await install(p);
    await until(p, () => __seen("reveller").some((r) => r.querySelector('[data-look="umbrella"]')), null, 30000);
    const r = await sample(p, () => [__fire(), __balloons().length], 30000);
    assert.ok(r.every(([f]) => f === 0 || f === null), `fire ${r.map((x) => x[0])}`);
    assert.ok(r.every(([, n]) => n === 0), "no balloon");
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ condition: "rainy" })), timeout: 90000 });

  for (const condition of ["snowy", "lightning-rainy"]) h.test(`the night in ${condition}: no balloon`, async (p) => {
    await install(p);
    await until(p, () => __seen("reveller").length >= 1, null, 30000);
    const n = await sample(p, () => __balloons().length, 25000);
    assert.ok(n.every((k) => k === 0));
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ condition, temperature: condition === "snowy" ? -2 : 14 })), timeout: 90000 });

  h.test("the afternoon of the 23rd: hammer and leek, no balloon", async (p) => {
    await install(p);
    await until(p, () => __held("hammer").length > 0 && __held("leek").length > 0, null, 40000);
    await until(p, () => __held("leek").some((e) => __frame(e.querySelector("img")) === 1), null, 40000);
    assert.equal(await p.evaluate(() => __balloons().length), 0);
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk on the 23rd: the basil pot stroked; the heap lit by cross-fades, then embers", async (p) => {
    await install(p);
    await until(p, () => __fire() === 0 && __glow() < 0.1, null, 15000);
    await until(p, () => __held("pot").some((e) => __frame(e.querySelector("img")) === 2), null, 40000);
    const seen = await p.evaluate(async () => {
      const fr = new Set(), op = [];
      for (let t = 0; t < 30000; t += 100) {
        const b = __box("fogueira");
        for (const i of b ? b.querySelectorAll(".ember-w > div:not(.ember-g) img") : []) fr.add(__frame(i));
        op.push(__glow());
        if (__fire() === 4 && fr.has(2)) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      return { fr: [...fr], op };
    });
    assert.ok(seen.fr.some((f) => f >= 1 && f <= 3) && seen.fr.includes(4), `frames ${seen.fr}`);
    assert.ok(seen.op.some((o) => o > 0.05 && o < 0.95), "the glow came up by a fade");
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("the lead-up's morning: the houses go on the hill; never a fire or a balloon", async (p) => {
    await install(p);
    await until(p, () => !!__box("cascata"), null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    assert.equal(await p.evaluate(() => !!__box("cascata").querySelector('[data-ov="houses"]')), false, "bare first");
    await until(p, () => !!(__box("cascata") && __box("cascata").querySelector('[data-ov="houses"]')), null, 40000);
    assert.equal(await p.evaluate(() => !!__box("fogueira") || __balloons().length > 0), false);
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the lead-up's dusk: the water runs and steps, the lamp glows, the flags go into the pots; no fire, no balloon", async (p) => {
    await install(p);
    await until(p, () => T.decor("sills").length > 0, null, 15000);
    await until(p, () => !!(__box("cascata") && __box("cascata").querySelector('[data-ov="water"]')), null, 40000);
    const steps = await sample(p, () => __frame(__box("cascata").querySelector('[data-ov="water"] img')), 2000);
    assert.ok(new Set(steps).size >= 2, `the water steps: ${steps}`);
    await until(p, () => +getComputedStyle(__box("cascata").querySelector(".sj-glow")).opacity > 0.9, null, 10000);
    await until(p, () => T.decor("sills").some((b) => __frame(b.querySelector("[data-spot] img")) === 1), null, 20000);
    assert.equal(await p.evaluate(() => !!__box("fogueira") || __balloons().length > 0), false);
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("dawn on the 24th, fair: three sit down, the sunrise glow comes and goes", async (p) => {
    await install(p);
    await until(p, () => [...__seen("reveller"), ...__seen("kid")].filter((a) => __actorFrame(a) === 13).length === 3, null, 60000);
    await until(p, () => { const b = __box("nascer"); return !!(b && b.querySelector(".glow") && +getComputedStyle(b).opacity > 0.5); }, null, 15000);
    await until(p, () => !__box("nascer"), null, 30000);
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  for (const condition of ["cloudy", "fog", "rainy"]) h.test(`dawn on the 24th, ${condition}: no sunrise glow`, async (p) => {
    await install(p);
    await until(p, () => __seen("reveller").length >= 1, null, 30000);
    if (condition === "rainy") await until(p, () => __seen("reveller").some((r) => r.querySelector('[data-look="umbrella"]')), null, 10000);
    const n = await sample(p, () => !!__box("nascer"), 20000);
    assert.ok(n.every((x) => !x));
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition, phase: "dawn", rising: true }), timeout: 90000 });

  h.test("the 24th's small hours: the dying fire and the last lights", async (p) => {
    await install(p);
    await until(p, () => __fire() === 5, null, 15000);
    await until(p, () => __balloons().length > 0, null, 30000);
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, night({ rising: true })), timeout: 60000 });

  h.test("the 24th's afternoon: children at the hill, no fire", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => !!__box("fogueira")), false);
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("the 24th's evening: a passer-by, no fire, no balloon", async (p) => {
    await install(p);
    await until(p, () => __seen("reveller").length >= 1, null, 40000);
    const r = await sample(p, () => !!__box("fogueira") || __balloons().length > 0, 10000);
    assert.ok(r.every((x) => !x));
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, night()), timeout: 90000 });

  h.test("no cards: they stroll along the bottom; no fire; balloons still rise at night", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").length >= 1, null, 20000);
    await until(p, () => __balloons().length > 0, null, 30000);
    assert.equal(await p.evaluate(() => !!__box("fogueira")), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("a first row with 64 px of room: nobody plays there; no leek, hammer or balloon above the line", async (p) => {
    await install(p);
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.owner, null, 15000);
    await p.evaluate(() => window.scrollTo(0, 48));
    await until(p, () => sfTest.DECOR.forPass(sfTest.SHOW.run.owner).some((c) => c.room >= 64 && c.room < 72), null, 10000);
    const r = await p.evaluate(async () => {
      const out = { above: [], low: [], seen: 0 };
      for (let t = 0; t < 45000; t += 100) {
        const y = sfTest.KEEP.y, cards = sfTest.DECOR.forPass(sfTest.SHOW.run.owner);
        for (const e of document.querySelectorAll('#skyfolk-show [data-look="hammer"], #skyfolk-show [data-look="leek"], #skyfolk-show [data-look="balloon"]')) {
          const a = e.closest(".a");
          if ("sfFixed" in a.dataset || +getComputedStyle(a).opacity <= 0.5 || __rect(a).bottom <= y) continue; // (not yet dropped in)
          out.seen++;
          const top = __rect(e).top, b = __rect(a).bottom, c = cards.find((k) => Math.abs(k.top - b) < 4 && __rect(a).left < k.r && __rect(a).right > k.l);
          if (top < y - sfTest.KEEP_TOL) out.above.push(`${e.dataset.look} ${Math.round(top)} < ${y}`);
          if (c && c.room < 72) out.low.push(`${a.dataset.sfActor} on a card with ${c.room} px`);
        }
        await new Promise((res) => setTimeout(res, 100));
      }
      return { above: [...new Set(out.above)], low: [...new Set(out.low)], seen: out.seen };
    });
    assert.ok(r.seen > 0, "props were seen");
    assert.deepEqual(r.above, []);
    assert.deepEqual(r.low, []);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night()), query: { above: "16" }, timeout: 120000 });

  h.test("dawn on the 24th: a scroll during the sunrise leaves no glow behind", async (p) => {
    await install(p);
    const live = () => sfTest.DECOR.list.filter((d) => d.id === "nascer" && !d.dead).length;
    await until(p, () => !!__box("nascer"), null, 60000);
    await p.evaluate(() => { window.scrollBy(0, 30); });
    await until(p, `(${live})() === 0`, null, 4000);
    await p.evaluate(() => { window.scrollBy(0, -30); });
    await until(p, () => !__box("nascer"), null, 5000);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("the 23rd's morning: a third pot is brought, never a fourth", async (p) => {
    await install(p);
    await until(p, () => T.decor("sills").length > 0, null, 15000);
    const n = await spotCounts(p, 75000);
    assert.ok(Math.max(...n) <= 3, `pots ${[...new Set(n)]}`);
    await hillOk(p);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the 24th's dusk: the basil goes home and does not come back", async (p) => {
    await install(p);
    await until(p, () => T.decor("sills").length > 0, null, 15000);
    const n = await spotCounts(p, 90000);
    assert.ok(n.every((k, i) => i === 0 || k <= n[i - 1]), `pots ${n.filter((k, i) => i === 0 || k !== n[i - 1])}`);
    assert.ok(n[n.length - 1] < n[0], "at least one pot carried home");
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "clear-night", phase: "dusk", rising: false }), timeout: 150000 });

  // On a phone: the cast stands where it has room; nobody on another's spot;
  // a leek's tap at the hill's card lands 40 px or more from the hill's box.
  // A figure wholly off the screen is not counted: those who have walked out
  // wait there, side by side, until the scene ends (a kid at 404..432 and a
  // reveller at 406..438 on a 390 px page were once taken for a stack).
  const crowd = (p, ms) => p.evaluate(async (ms) => {
    const out = { stack: [], near: Infinity, still: 0 }, last = new Map();
    for (let t = 0; t < ms; t += 200) {
      const now = new Map();
      for (const a of document.querySelectorAll('#skyfolk-show [data-sf-actor="reveller"], #skyfolk-show [data-sf-actor="kid"]')) {
        if (+getComputedStyle(a).opacity <= 0.5) continue;
        const r = __rect(a);
        if (r.right <= 0 || r.left >= innerWidth) continue;
        now.set(a, [(r.left + r.right) / 2, r.bottom]);
      }
      const still = [...now].filter(([a, [x, y]]) => last.has(a) && Math.abs(last.get(a)[0] - x) < 0.5 && Math.abs(last.get(a)[1] - y) < 0.5);
      if (still.length >= 2) out.still++;
      for (let i = 0; i < still.length; i++) for (let j = i + 1; j < still.length; j++) {
        const [, [x1, y1]] = still[i], [, [x2, y2]] = still[j];
        if (Math.abs(y1 - y2) < 2 && Math.abs(x1 - x2) < 10) out.stack.push(`${Math.round(x1)},${Math.round(x2)}`);
      }
      const hb = __box("cascata");
      if (hb) {
        const h = __rect(hb);
        for (const e of document.querySelectorAll('#skyfolk-show [data-look="leek"]')) {
          const s = __rect(e);
          if (__frame(e.querySelector("img")) !== 1 || s.bottom < h.top || s.top > h.bottom + 4) continue;
          const x = (s.left + s.right) / 2;
          out.near = Math.min(out.near, x < h.left ? h.left - x : x > h.right ? x - h.right : 0);
        }
      }
      last.clear();
      for (const [a, v] of now) last.set(a, v);
      await new Promise((res) => setTimeout(res, 200));
    }
    return out;
  }, ms);
  h.test("on a phone, the lead-up's dusk: three at the hill, each on a spot of its own", async (p) => {
    await install(p);
    await until(p, () => __seen("reveller").length + __seen("kid").length >= 2, null, 40000);
    const r = await crowd(p, 20000);
    assert.ok(r.still > 0, "they stood");
    assert.deepEqual([...new Set(r.stack)], []);
    await hillOk(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("on a phone, the 24th's afternoon: the leek's tap 40 px or more from the hill", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").length >= 1, null, 40000);
    const r = await crowd(p, 30000);
    assert.deepEqual([...new Set(r.stack)], []);
    assert.ok(r.near < Infinity, "a tap was seen");
    assert.ok(r.near >= 40, `the tap ${r.near} px from the hill`);
    await hillOk(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  for (const [date, want] of [["2027-06-22", "lead"], ["2027-06-23", 0], ["2027-06-24", 1]]) h.test(`on its real dates, switched on: ${date}`, async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "sao-joao-pt"); }, null, 15000);
    const [, part, i] = await ctxOf(p);
    assert.deepEqual(want === "lead" ? part : [part, i], want === "lead" ? "lead" : ["day", want]);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("25 June 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "sao-joao-pt") || document.querySelector("#skyfolk-show [data-sf-actor]")) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-06-25", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
