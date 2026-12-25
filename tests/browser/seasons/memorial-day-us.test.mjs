// Memorial Day on the mock dashboard: the flag carried to the pole at dawn,
// run up and at once lowered to half-staff; the morning's small flag, flowers
// and poppy at half-staff; the change at solar noon from the sun entity; the
// afternoon's pause; the flag taken down at dusk; the night's flowers alone;
// what was laid, the flag at the top and the scene's card staying from one
// window to the next; the card gone; a scroll in the middle of a hoist or
// while the scene is drawn; rain, a narrow screen and a page without cards,
// also one that changes size. The general scrolling, dialog, keep-clear and
// teardown rules: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "memorial-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-31", temperature: 18, ...wx } });
const T_OUT = 120000;
const VISITOR = '#skyfolk-show [data-sf-actor="visitor"]';
const OTHER = '#skyfolk-show [data-sf-actor="other"]';
// the scene stands in a decoration on a card, or on the show's stage without cards
const SCENE = ":is(#skyfolk-decor, #skyfolk-show [data-memorial])";
const AT = { top: 78, half: 48, down: 26 };

// What can be seen of the scene now: the height of the pole flag's top over
// the ground (null: none), the nearest stone's flag and flowers, the people.
const state = (p) => p.evaluate(([SCENE, VISITOR, OTHER]) => {
  const pole = document.querySelector(`${SCENE} [data-pole]`), flag = document.querySelector(`${SCENE} [data-flag]`);
  const g = document.querySelector(`${SCENE} [data-grave="0"]`), v = document.querySelector(VISITOR), o = document.querySelector(OTHER);
  const who = (a) => a && +getComputedStyle(a).opacity > 0.5 ? { x: __rect(a).left + __rect(a).width / 2, look: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) } : null;
  const runs = window.mdRuns || (window.mdRuns = []), run = sfTest.SHOW.run;
  if (run && !runs.includes(run)) runs.push(run);
  return {
    t: performance.now(), win: runs.length, // when, and in which window since the first look
    pole: !!pole, flag: pole && flag ? Math.round(__rect(pole).bottom - __rect(flag).top - 4) : null,
    graveFlag: g ? +g.dataset.flagSet : null, flowers: g ? +g.dataset.flowers : null,
    graveFlags: document.querySelectorAll(`${SCENE} [data-grave-flag]`).length,
    allFlowers: document.querySelectorAll(`${SCENE} [data-flower]`).length,
    actor: !!v, v: who(v), o: who(o),
  };
}, [SCENE, VISITOR, OTHER]);
// state() every 100 ms until done(list) or ms pass.
async function watch(p, ms, done = () => false) {
  const out = [], t0 = Date.now();
  while (Date.now() - t0 < ms) {
    out.push(await state(p));
    if (done(out)) break;
    await p.waitForTimeout(100);
  }
  return out;
}
const flags = (list) => list.map((s) => s.flag).filter((f) => f != null);
const goneAfterSeen = (list) => list.some((s) => s.actor) && !list[list.length - 1].actor;
const lasted = (list) => (list.length ? list[list.length - 1].t - list[0].t : 0); // ms
// Notes what the pole's flag does as it happens, however slowly the test
// looks: flagSeen.at, each new data-at with the height it is first drawn at;
// flagSeen.low, the lowest height of any frame. An init script.
const recordFlag = () => {
  const seen = window.flagSeen = { at: [], low: Infinity };
  const flag = () => document.querySelector("[data-flag]");
  const height = (f) => Math.round(__rect(f.parentNode.querySelector("[data-pole]")).bottom - __rect(f).top - 4);
  let last = null;
  new MutationObserver(() => {
    const f = flag(), at = f ? f.dataset.at : null;
    if (at && at !== last) seen.at.push([at, height(f)]);
    last = at;
  }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-at"] });
  (function frame() { const f = flag(); if (f) seen.low = Math.min(seen.low, height(f)); requestAnimationFrame(frame); })();
};
const near = (a, b) => Math.abs(a - b) <= 2;

describe(ID, () => {
  h.test("dawn: carried to the pole, run to the top, at once down to half-staff; it stays there the next time", async (p) => {
    const first = await watch(p, 45000, goneAfterSeen), f = flags(first), rec = await p.evaluate(() => flagSeen);
    assert.deepEqual(rec.at.map((x) => x[0]), ["down", "top", "half"], "its places in turn");
    assert.ok(near(rec.at[0][1], AT.down), `it starts in the visitor's hands: ${rec.at[0][1]}`);
    assert.ok(rec.low >= AT.down - 2, `never near the ground: ${rec.low}`);
    assert.ok(f.some((x) => near(x, AT.top)), "to the top");
    assert.ok(near(f[f.length - 1], AT.half), "and down to half");
    assert.ok(f.every((x) => x >= AT.down - 2), "never near the ground");
    const top = f.findIndex((x) => near(x, AT.top));
    assert.ok(f.slice(top).every((x) => x >= AT.half - 2), "lowered no further than half");
    const drawn = first.find((s) => s.pole);
    assert.ok(drawn.graveFlags >= 1 && drawn.allFlowers >= 1, "the other graves have flags and flowers");
    const next = await watch(p, 40000, goneAfterSeen);
    assert.ok(flags(next).every((x) => near(x, AT.half)), "the next sequence leaves it at half");
    assert.ok(next.some((s) => s.v), "a quiet visit");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn" }), init: recordFlag, timeout: T_OUT });

  h.test("morning: half-staff; the small flag set by the stone, flowers laid, a poppy on the coat", async (p) => {
    await until(p, (sel) => document.querySelector(sel), VISITOR, 20000);
    const list = await watch(p, 45000, goneAfterSeen), seen = list.filter((s) => s.v);
    assert.ok(flags(list).every((x) => near(x, AT.half)), "half-staff all along");
    assert.deepEqual([seen[0].graveFlag, seen[0].flowers], [0, 0], "the stone is bare when the visitor comes");
    assert.ok(seen[0].v.look.includes("flag") && seen[0].v.look.includes("flowers"), "both carried");
    assert.ok(!seen[0].v.look.includes("poppy"), "no poppy yet");
    assert.ok(seen.some((s) => s.graveFlag === 1), "the flag stands");
    const last = seen[seen.length - 1];
    assert.deepEqual([last.graveFlag, last.flowers], [1, 1]);
    assert.ok(last.v.look.includes("poppy") && !last.v.look.includes("flag") && !last.v.look.includes("flowers"), last.v.look.join());
    assert.ok(lasted(seen) >= 9000, `a sequence long enough: ${lasted(seen)} ms`);
    const next = await watch(p, 40000, goneAfterSeen);
    assert.ok(next.every((s) => s.graveFlag === 1 && s.flowers === 1), "what was laid stays");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("solar noon, from the sun entity: half-staff before it, raised to the top at it, and it stays there, in the next window too", async (p) => {
    const sun = (rising, noonIn) => p.evaluate(([rising, noonIn]) => mock.setSun({ elevation: 40, rising, next_noon: new Date(Date.now() + noonIn).toISOString() }), [rising, noonIn]);
    await sun(true, 3600e3);
    await until(p, (s) => document.querySelector(`${s} [data-flag][data-at="half"]`), SCENE, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().noon), false);
    await sun(false, 864e5 - 60e3); // noon was a minute ago
    const list = await watch(p, 60000, (l) => l.length > 20 && near(l[l.length - 1].flag, AT.top) && !l[l.length - 1].actor && l.some((s) => s.actor));
    assert.ok(near(flags(list)[0], AT.half), "at half as noon comes");
    assert.ok(near(flags(list).at(-1), AT.top), "then at the top");
    assert.ok(list.some((s) => s.v && s.flag > AT.half + 4 && s.flag < AT.top - 4), "raised by the visitor, not jumping");
    // on into the next window, whose scene is drawn from what the date has seen, until its first visitor has come and gone
    const win = list[list.length - 1].win, after = await watch(p, 100000, (l) => goneAfterSeen(l.filter((s) => s.win > win)));
    const next = after.filter((s) => s.win > win);
    assert.ok(next.some((s) => s.v) && flags(next).length > 20, "a new window, and a visit in it");
    assert.ok(flags(after).every((x) => near(x, AT.top)), `never dropped again in the noon hour: ${[...new Set(flags(after))]}`);
  }, { mode: "window", cfg: { ...only(ID), breaks: false, test_minute: 40000, seasonal_preview: `${ID}:day`, preview: { date: "2027-05-31", condition: "sunny", temperature: 18 } }, timeout: 240000 });

  h.test("a redraw in the middle of the raising shows the flag where it ends", async (p) => {
    // half-staff seen in the morning, then solar noon from the sun entity: the raising
    const sun = (rising, noonIn) => p.evaluate(([rising, noonIn]) => mock.setSun({ elevation: 40, rising, next_noon: new Date(Date.now() + noonIn).toISOString() }), [rising, noonIn]);
    await sun(true, 3600e3);
    await until(p, (s) => document.querySelector(`${s} [data-flag][data-at="half"]`), SCENE, 30000);
    await sun(false, 864e5 - 60e3);
    const r = await p.evaluate(async (s) => {
      const flag = () => document.querySelector(`${s} [data-flag][data-at="top"]`);
      await T.until(() => flag() && flag().getAnimations().length, 60000, 10);
      const was = flag(), moving = was.getAnimations().length > 0;
      dispatchEvent(new Event("resize"));
      await T.until(() => flag() && flag() !== was && T.capOpacity() > 0.9, 30000, 10); // drawn anew, and in view
      const f = flag();
      return { moving, still: !f.getAnimations().length, h: Math.round(__rect(document.querySelector(`${s} [data-pole]`)).bottom - __rect(f).top - 4) };
    }, SCENE);
    assert.ok(r.moving && r.still, JSON.stringify(r));
    assert.ok(near(r.h, AT.top), `${r.h}`);
  }, { mode: "window", cfg: { ...only(ID), breaks: false, test_minute: 40000, seasonal_preview: `${ID}:day`, preview: { date: "2027-05-31", condition: "sunny", temperature: 18 } }, timeout: 240000 });

  h.test("opened later in the afternoon: at the top at once; two people stop and stand quiet, once", async (p) => {
    await until(p, (sel) => document.querySelector(sel), OTHER, 30000);
    const first = await watch(p, 45000, (l) => l.length > 20 && !l[l.length - 1].actor);
    assert.ok(flags(first).every((x) => near(x, AT.top)), "at the top all along, no raising");
    let from = null, best = 0; // ms
    for (let i = 1; i < first.length; i++) {
      const a = first[i - 1], b = first[i];
      if (!(a.v && b.v && a.o && b.o && a.v.x === b.v.x && a.o.x === b.o.x)) { from = null; continue; }
      if (from == null) from = a.t;
      best = Math.max(best, b.t - from);
    }
    assert.ok(best >= 6000, `both stand still for ${best} ms`);
    const next = await watch(p, 40000, goneAfterSeen);
    assert.ok(next.some((s) => s.v) && next.every((s) => !s.o), "then quiet visits of one");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("dusk: the flag comes down into the visitor's hands and is taken away; the pole stays bare", async (p) => {
    await until(p, (sel) => document.querySelector(sel), VISITOR, 20000);
    const list = await watch(p, 45000, goneAfterSeen), f = flags(list);
    assert.ok(near(f[0], AT.top) && f.every((x) => x >= AT.down - 2), "from the top, never to the ground");
    const rec = await p.evaluate(() => flagSeen);
    assert.deepEqual(rec.at.map((x) => x[0]), ["top", "down"]);
    assert.ok(near(rec.low, AT.down), `down into the hands: ${rec.low}`);
    assert.ok(list.some((s) => s.flag == null && s.v && s.v.look.includes("flag")), "carried in the hand");
    const next = await watch(p, 40000, goneAfterSeen);
    assert.ok(next.every((s) => s.pole && s.flag == null), "bare afterwards");
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), init: recordFlag, timeout: T_OUT });

  for (const [label, rising] of [["evening", false], ["small hours", true]]) h.test(`night (${label}): no flag, no one, only the flowers at the stones`, async (p) => {
    await until(p, (s) => document.querySelector(`${s} [data-grave]`), SCENE, 20000);
    const list = await watch(p, 8000);
    assert.ok(list.every((s) => !s.pole && s.flag == null && s.graveFlags === 0 && !s.actor), "no flag, nobody");
    assert.ok(list.every((s) => s.allFlowers >= 1), "flowers");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising }), timeout: T_OUT });

  h.test("rain, morning: the umbrella is held over the flowers at the stone", async (p) => {
    await until(p, ([v, s]) => {
      const a = document.querySelector(v), u = a && a.querySelector('[data-look="umbrella"]'), f = document.querySelector(`${s} [data-grave="0"] [data-flower]`);
      if (!u || !f) return false;
      const ur = __rect(u), fr = __rect(f), stone = __rect(document.querySelector(`${s} [data-grave="0"] div`)), x = fr.left + fr.width / 2;
      // over the flowers and the canopy above the stone
      return ur.left < x && ur.right > x && ur.top + 14 <= stone.top + 2;
    }, [VISITOR, SCENE], 45000);
    assert.ok(near((await state(p)).flag, AT.half));
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning" }), timeout: T_OUT });

  // The pole's flag at half-staff is low enough to walk into; in the afternoon it is at the top.
  for (const [label, wx] of [["dawn, rain", { condition: "rainy", phase: "dawn" }], ["morning, dry", { condition: "sunny", phase: "morning" }], ["morning, rain", { condition: "rainy", phase: "morning" }], ["afternoon, dry", { condition: "sunny", phase: "afternoon" }]]) h.test(`on a phone (${label}): no visitor and no umbrella in the pole's flag or a stone`, async (p) => {
    await until(p, (sel) => document.querySelector(sel), VISITOR, 30000);
    const r = await p.evaluate(async ([v, o, s]) => {
      const worst = { stone: 0, graveFlag: 0, flag: 0, umbrella: 0, each: 0 }, seen = { n: 0, umbrella: 0, half: 0 };
      const T0 = Date.now();
      let gone = 0;
      while (Date.now() - T0 < 45000 && gone < 5) {
        const flag = document.querySelector(`${s} [data-flag]`), stone = document.querySelector(`${s} [data-grave="1"] [data-grave-flag]`);
        const els = [v, o].map((q) => document.querySelector(q)).filter((a) => a && +getComputedStyle(a).opacity > 0.5), people = els.map(__rect);
        const f = flag && __rect(flag), low = f && flag.dataset.at === "half" && !flag.getAnimations().length;
        if (low) seen.half++;
        for (const r of people) {
          seen.n++;
          // the figure is the box without its outline
          if (stone) worst.stone = Math.max(worst.stone, r.right - 2 - __rect(stone).left);
          // standing or walking, clear of the nearest grave flag too (the one planting it, without a poppy yet, reaches it)
          const first = document.querySelector(`${v} [data-look="poppy"]`) && document.querySelector(`${s} [data-grave="0"] [data-grave-flag]`);
          if (first) worst.graveFlag = Math.max(worst.graveFlag, r.right - 4 - __rect(first).left);
          if (f && r.top + 2 < f.bottom - 2) worst.flag = Math.max(worst.flag, Math.min(r.right - f.left, f.right - r.left) - 4);
        }
        if (low) for (const u of els.flatMap((a) => [...a.querySelectorAll('[data-look="umbrella"]')]).map(__rect)) {
          seen.umbrella++;
          if (u.top < f.bottom && u.bottom > f.top) worst.umbrella = Math.max(worst.umbrella, Math.min(u.right - f.left, f.right - u.left));
        }
        const [a, b] = people;
        if (a && b) worst.each = Math.max(worst.each, Math.min(a.right, b.right) - Math.max(a.left, b.left));
        gone = seen.n && !document.querySelector(v) ? gone + 1 : 0;
        await T.sleep(100);
      }
      return { worst, seen };
    }, [VISITOR, OTHER, SCENE]);
    assert.deepEqual(r.worst, { stone: 0, graveFlag: 0, flag: 0, umbrella: 0, each: 0 }, "px into each other");
    assert.ok(r.seen.n > 60, "a whole sequence");
    if (wx.phase === "morning") assert.ok(r.seen.half > 60, "at half-staff");
    if (wx.condition === "rainy") assert.ok(r.seen.umbrella > 20, "with an umbrella beside the lowered flag");
  }, { mode: "window", viewport: PHONE, cfg: cfg(wx), timeout: T_OUT });

  // Halted in the middle of a hoist, the flag is where the date has it when the scene is back, before anyone comes.
  for (const [phase, during, want] of [["dawn", "top", AT.half], ["dusk", "down", null]]) h.test(`a scroll while the flag moves (${phase}): the scene comes back with it in its place`, async (p) => {
    await until(p, ([s, at]) => { const f = document.querySelector(`${s} [data-flag][data-at="${at}"]`); return f && f.getAnimations().length > 0 && document.querySelector('#skyfolk-show [data-sf-actor="visitor"]'); }, [SCENE, during], 40000);
    const seen = await p.evaluate(async ([s, v]) => {
      await T.scrollBy(40);
      const out = [], t0 = Date.now();
      // the pole's flag each time the scene is in view and nobody is at the pole, until the next visitor
      while (Date.now() - t0 < 15000) {
        await T.sleep(50);
        const d = document.querySelector("#skyfolk-decor"), pole = document.querySelector(`${s} [data-pole]`), f = document.querySelector(`${s} [data-flag]`);
        if (Date.now() - t0 < 500) continue; // the 150 ms fade out, and 280 ms of quiet
        if (document.querySelector(v)) { if (out.length) break; continue; }
        if (pole && +getComputedStyle(d).opacity > 0.9) out.push(f ? Math.round(__rect(pole).bottom - __rect(f).top - 4) : null);
      }
      return out;
    }, [SCENE, VISITOR]);
    assert.ok(seen.length >= 5, `seen ${seen.length} times`);
    assert.ok(seen.every((x) => (want == null ? x == null : x != null && near(x, want))), `${[...new Set(seen)]}, not ${want}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase }), timeout: T_OUT });

  // The scroll comes near the end of the scene's 900 ms build-up, told by the build-up's own animation. On a
  // page so slow that the visitor was there first, nothing was tested: the page is loaded again.
  for (const built of [700, 800]) h.test(`a scroll as the scene is ${built} ms into its build-up: the visitor still stands on its ground`, async (p) => {
    let r = { early: true };
    for (let k = 0; r.early && k < 5; k++) {
      if (k) { await p.reload(); await until(p, () => window.mockReady === true, null, 15000); }
      r = await p.evaluate(async ([s, v, built]) => {
        const box = () => { const e = document.querySelector(`${s} [data-pole]`); return e && e.closest(".db"); };
        await T.until(() => { const b = box(), an = b && b.getAnimations()[0]; return document.querySelector(v) || (an && an.currentTime >= built); }, 30000, 5);
        if (document.querySelector(v)) return { early: true };
        await T.scrollBy(40);
        if (document.querySelector(v)) return { early: true };
        await T.until(() => { const a = document.querySelector(v); return a && +getComputedStyle(a).opacity > 0.9; }, 30000, 20);
        const a = __rect(document.querySelector(v)), pole = __rect(document.querySelector(`${s} [data-pole]`));
        return { off: a.bottom - pole.bottom };
      }, [SCENE, VISITOR, built]);
    }
    assert.ok(!r.early, "the scroll came before the visitor");
    assert.ok(Math.abs(r.off) <= 3, `feet ${r.off} px from the scene's ground`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("what was laid stays: over several windows of the morning no grave loses its flag or flowers, on the same card, then only quiet visits", async (p) => {
    const list = await p.evaluate(async ([s, v]) => {
      const out = [], t0 = Date.now();
      let run = null, windows = 0;
      while (Date.now() - t0 < 150000 && windows < 4) {
        const now = sfTest.SHOW.run, d = document.querySelector("#skyfolk-decor"), a = document.querySelector(v);
        if (now && now !== run) { run = now; windows++; Math.random = () => (windows % 2 ? 0.1 : 0.9); } // chance alone would take another card each time
        const g = [...document.querySelectorAll(`${s} [data-grave]`)].map((e) => +e.dataset.flagSet + +e.dataset.flowers);
        const box = T.decor("memorial")[0], at = box && __rect(box);
        if (g.length && d) out.push({ w: windows, at: at && `${Math.round(at.left)},${Math.round(at.top)}`, g: g.join(""), hands: a ? [...a.querySelectorAll('[data-look="flag"],[data-look="flowers"]')].length : 0 });
        await T.sleep(100);
      }
      return out;
    }, [SCENE, VISITOR]);
    const steps = list.map((x) => x.g).filter((g, i, l) => g !== l[i - 1]);
    assert.ok(steps.length >= 3, steps.join(" "));
    const layouts = new Set(steps.map((g) => g.length));
    assert.equal(layouts.size, 1, "one layout on this dashboard");
    for (let i = 1; i < steps.length; i++) assert.ok([...steps[i]].every((c, k) => c >= steps[i - 1][k]), `a grave was emptied: ${steps.join(" ")}`);
    assert.ok(list.every((x) => x.at), "on a card all along");
    assert.equal(new Set(list.map((x) => x.at)).size, 1, `the graves stay where they are: ${[...new Set(list.map((x) => `${x.w}: ${x.at}`))].join(" | ")}`);
    const last = list.filter((x) => x.w >= 3);
    assert.ok(last.length > 20 && last.every((x) => /^2+$/.test(x.g) && !x.hands), `the third window: every grave dressed, nobody brings anything: ${JSON.stringify(list.filter((x, i, l) => !i || x.w !== l[i - 1].w || x.g !== l[i - 1].g || x.hands !== l[i - 1].hands))}`);
  }, { mode: "window", cfg: { ...cfg({ condition: "sunny", phase: "morning" }), breaks: false, test_minute: 40000 }, query: { cols: "1" }, timeout: 200000 }); // one column: many cards wide enough

  h.test("the card with the scene is taken away: it stands on another one, and what was laid is there", async (p) => {
    await until(p, (s) => document.querySelector(`${s} [data-grave="0"][data-flowers="1"]`), SCENE, 45000);
    const gone = await p.evaluate(() => {
      const box = __rect(T.decor("memorial")[0]), x = box.left + box.width / 2;
      const i = mock.tiles.findIndex((_, k) => { const c = mock.tile(k), q = c && __rect(c); return q && x > q.left && x < q.right && Math.abs(q.top - box.bottom) < 6; });
      if (i < 0) return null;
      window.goneCard = mock.tile(i);
      mock.tiles[i].remove();
      return i;
    });
    assert.ok(gone != null, "the scene's card found");
    await until(p, (s) => {
      const b = T.decor("memorial")[0];
      if (!b || !document.querySelector(`${s} [data-grave]`) || !(T.capOpacity() > 0.9)) return false;
      const q = __rect(b), x = q.left + q.width / 2;
      return !goneCard.isConnected && T.cards().some((c) => x > c.l && x < c.r && Math.abs(c.t - q.bottom) < 6);
    }, SCENE, 60000);
    const s = await state(p);
    assert.deepEqual([s.graveFlag, s.flowers], [1, 1]);
    assert.ok(near(s.flag, AT.half));
    await until(p, (v) => { const a = document.querySelector(v); return a && +getComputedStyle(a).opacity > 0.9; }, VISITOR, 45000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), query: { cols: "1", stack: "0" }, timeout: T_OUT });

  h.test("a page opened in the hour after noon: the flag at the top from the first frame, never at half-staff", async (p) => {
    await until(p, (s) => document.querySelector(`${s} [data-flag]`), SCENE, 30000);
    const first = await watch(p, 45000, goneAfterSeen), rec = await p.evaluate(() => flagSeen);
    assert.deepEqual(rec.at.map((x) => x[0]), ["top"], `its places: ${JSON.stringify(rec.at)}`);
    assert.ok(near(rec.at[0][1], AT.top), `first drawn at ${rec.at[0][1]}`);
    assert.ok(rec.low >= AT.top - 2, `never lower: ${rec.low}`);
    assert.ok(first.some((s) => s.v) && flags(first).every((x) => near(x, AT.top)), "a visit, the flag at the top all along");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", noon: true }), init: recordFlag, timeout: T_OUT });

  h.test("no cards: the same scene at the bottom of the screen, at half-staff in the morning", async (p) => {
    await until(p, (sel) => document.querySelector(sel), VISITOR, 30000);
    const s = await state(p);
    assert.ok(near(s.flag, AT.half));
    const r = await p.evaluate(() => { const e = document.querySelector("#skyfolk-show [data-memorial]"); return { bottom: __rect(e).bottom, vh: innerHeight, decor: T.decor("memorial").length }; });
    assert.equal(r.decor, 0);
    assert.ok(Math.abs(r.bottom - r.vh) < 6, JSON.stringify(r));
    await until(p, (sc) => document.querySelector(`${sc} [data-grave="0"][data-flowers="1"]`), SCENE, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("no cards: after the screen changes size the next visitor finds the scene at its bottom again", async (p) => {
    // the scenes on the screen, from its bottom edge and its middle, and the visitor's feet from the ground
    const at = () => p.evaluate((v) => {
      const a = document.querySelector(v), e = [...document.querySelectorAll("#skyfolk-show [data-memorial]")].map((x) => __rect(x));
      return { off: e.map((q) => Math.round(innerHeight - q.bottom)), mid: e.map((q) => Math.round(Math.abs(innerWidth / 2 - (q.left + q.width / 2)))), feet: a && Math.round(__rect(a).bottom - innerHeight) };
    }, VISITOR);
    const here = (v) => { const a = document.querySelector(v); return a && !a.dataset.seen && +getComputedStyle(a).opacity > 0.9; };
    await until(p, here, VISITOR, 30000);
    const was = await at();
    assert.ok(was.off.length === 1 && was.off[0] >= 0 && was.off[0] < 6 && was.mid[0] <= 1, JSON.stringify(was));
    for (const [width, height] of [[390, 560], [701, 900]]) {
      await p.evaluate((v) => { document.querySelector(v).dataset.seen = "1"; }, VISITOR);
      await p.setViewportSize({ width, height });
      await until(p, here, VISITOR, 60000);
      const now = await at();
      assert.deepEqual([now.off, now.feet], [was.off, was.feet], JSON.stringify([was, now]));
      assert.ok(now.mid[0] <= 1, JSON.stringify(now));
    }
  }, { mode: "window", viewport: PHONE, cfg: { ...cfg({ condition: "sunny", phase: "morning" }), test_minute: 180000 }, query: { tiles: "0", stack: "0" }, timeout: 200000 });

  h.test("on its real date (31 May 2027, this show alone)", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("memorial").length === 1, null, 20000);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["usa"] }, preview: { date: "2027-05-31", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });
});
