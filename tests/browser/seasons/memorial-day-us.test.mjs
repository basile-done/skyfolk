// Memorial Day on the mock dashboard: the flag carried to the pole at dawn,
// run up and at once lowered to half-staff; the morning's small flag, flowers
// and poppy at half-staff; the change at solar noon from the sun entity; the
// afternoon's pause; the flag taken down at dusk; the night's flowers alone;
// rain, a narrow screen and a page without cards. Scrolling, dialogs, the
// keep-clear zone and teardown: the conformance suites.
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
  return {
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
const near = (a, b) => Math.abs(a - b) <= 2;

describe(ID, () => {
  h.test("dawn: carried to the pole, run to the top, at once down to half-staff; it stays there the next time", async (p) => {
    const first = await watch(p, 45000, goneAfterSeen), f = flags(first);
    assert.ok(near(f[0], AT.down), `it starts in the visitor's hands: ${f[0]}`);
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
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn" }), timeout: T_OUT });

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
    assert.ok(seen.length * 0.1 >= 9, `a sequence long enough: ${seen.length / 10} s`);
    const next = await watch(p, 40000, goneAfterSeen);
    assert.ok(next.every((s) => s.graveFlag === 1 && s.flowers === 1), "done once a window");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("solar noon, from the sun entity: half-staff before it, raised to the top at it, and it stays", async (p) => {
    const sun = (rising, noonIn) => p.evaluate(([rising, noonIn]) => mock.setSun({ elevation: 40, rising, next_noon: new Date(Date.now() + noonIn).toISOString() }), [rising, noonIn]);
    await sun(true, 3600e3);
    await until(p, (s) => document.querySelector(`${s} [data-flag][data-at="half"]`), SCENE, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().noon), false);
    await sun(false, 864e5 - 60e3); // noon was a minute ago
    const list = await watch(p, 60000, (l) => l.length > 20 && near(l[l.length - 1].flag, AT.top) && !l[l.length - 1].actor && l.some((s) => s.actor));
    assert.ok(near(flags(list)[0], AT.half), "at half as noon comes");
    assert.ok(near(flags(list).at(-1), AT.top), "then at the top");
    assert.ok(list.some((s) => s.v && s.flag > AT.half + 4 && s.flag < AT.top - 4), "raised by the visitor, not jumping");
    const after = flags(await watch(p, 15000));
    assert.ok(after.length && after.every((x) => near(x, AT.top)), "never dropped again in the noon hour");
  }, { mode: "window", cfg: { ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-31", condition: "sunny", temperature: 18 } }, timeout: T_OUT });

  h.test("a redraw in the middle of the raising shows the flag where it ends", async (p) => {
    await until(p, (s) => document.querySelector(`${s} [data-flag][data-at="top"]`), SCENE, 30000);
    await p.evaluate(() => dispatchEvent(new Event("resize")));
    await p.waitForTimeout(1500);
    assert.ok(near((await state(p)).flag, AT.top));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", noon: true }), timeout: T_OUT });

  h.test("opened later in the afternoon: at the top at once; two people stop and stand quiet, once", async (p) => {
    await until(p, (sel) => document.querySelector(sel), OTHER, 30000);
    const first = await watch(p, 45000, (l) => l.length > 20 && !l[l.length - 1].actor);
    assert.ok(flags(first).every((x) => near(x, AT.top)), "at the top all along, no raising");
    let still = 0, best = 0;
    for (let i = 1; i < first.length; i++) {
      const a = first[i - 1], b = first[i];
      still = a.v && b.v && a.o && b.o && a.v.x === b.v.x && a.o.x === b.o.x ? still + 1 : 0;
      best = Math.max(best, still);
    }
    assert.ok(best >= 60, `both stand still for ${best / 10} s`);
    const next = await watch(p, 40000, goneAfterSeen);
    assert.ok(next.some((s) => s.v) && next.every((s) => !s.o), "then quiet visits of one");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("dusk: the flag comes down into the visitor's hands and is taken away; the pole stays bare", async (p) => {
    await until(p, (sel) => document.querySelector(sel), VISITOR, 20000);
    const list = await watch(p, 45000, goneAfterSeen), f = flags(list);
    assert.ok(near(f[0], AT.top) && f.every((x) => x >= AT.down - 2), "from the top, never to the ground");
    assert.ok(f.some((x) => near(x, AT.down)));
    assert.ok(list.some((s) => s.flag == null && s.v && s.v.look.includes("flag")), "carried in the hand");
    const next = await watch(p, 40000, goneAfterSeen);
    assert.ok(next.every((s) => s.pole && s.flag == null), "bare afterwards");
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: T_OUT });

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

  h.test("on a phone: the visitor never stands in the pole's flag or a stone", async (p) => {
    await until(p, (sel) => document.querySelector(sel), VISITOR, 30000);
    const worst = await p.evaluate(async ([v, o, s]) => {
      let worst = 0;
      for (let i = 0; i < 200; i++) {
        const flag = document.querySelector(`${s} [data-flag]`), stone = document.querySelector(`${s} [data-grave="1"] [data-grave-flag]`);
        const people = [v, o].map((q) => document.querySelector(q)).filter((a) => a && +getComputedStyle(a).opacity > 0.5).map(__rect);
        for (const r of people) {
          // the figure is the box without its outline
          if (stone) worst = Math.max(worst, r.right - 2 - __rect(stone).left);
          // standing or walking, clear of the nearest grave flag too (the hand may hold one while arriving)
          const first = document.querySelector(`${s} [data-grave="0"] [data-grave-flag]`);
          if (first) worst = Math.max(worst, r.right - 4 - __rect(first).left);
          if (flag) { const f = __rect(flag); if (r.top + 2 < f.bottom - 2) worst = Math.max(worst, Math.min(r.right - f.left, f.right - r.left) - 4); }
        }
        const [a, b] = people;
        if (a && b) worst = Math.max(worst, Math.min(a.right, b.right) - Math.max(a.left, b.left));
        await T.sleep(100);
      }
      return worst;
    }, [VISITOR, OTHER, SCENE]);
    assert.ok(worst <= 0, `${worst} px into each other`);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("no cards: the same scene at the bottom of the screen, at half-staff in the morning", async (p) => {
    await until(p, (sel) => document.querySelector(sel), VISITOR, 30000);
    const s = await state(p);
    assert.ok(near(s.flag, AT.half));
    const r = await p.evaluate(() => { const e = document.querySelector("#skyfolk-show [data-memorial]"); return { bottom: __rect(e).bottom, vh: innerHeight, decor: T.decor("memorial").length }; });
    assert.equal(r.decor, 0);
    assert.ok(Math.abs(r.bottom - r.vh) < 6, JSON.stringify(r));
    await until(p, (sc) => document.querySelector(`${sc} [data-grave="0"][data-flowers="1"]`), SCENE, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("on its real date (31 May 2027, this show alone)", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("memorial").length === 1, null, 20000);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["usa"] }, preview: { date: "2027-05-31", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });
});
