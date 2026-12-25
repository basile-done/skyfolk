// Ivanjdan on the mock dashboard: on the eve the old wreath over the door and
// the wheat sown in the pot (once a date, a scroll never un-sows it), and at
// dusk the hill fire, low in rain, with the singers clear of the hill and
// their notes beside them; on the day the picking at dawn with the sun's three
// moves on a clear one, the dry wreath taken down and the new one hung (once a
// date, umbrellas down, a scroll never leaves the door bare), the household
// under it; on the after days the drier wreath and the green wheat, by day and
// by night; rain's shawl and drops, the wind on the thread, snow on the roof;
// house and figures always on one card, also after a scroll that takes it out
// of view; the scenery kept while its scene runs on into the next time of day;
// with one row of cards the door, the fire and the pot all the same, with
// nobody at them; without cards the walk along the bottom edge. (Scrolling, dialogs,
// teardown, reduced motion, the keep-clear zone: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ivanjdan-rs";
const ONLY = only(ID);
const cfg = (pick, wx) => ({ ...ONLY, seasonal_preview: `${ID}:${pick}`, preview: { date: "2026-12-01", temperature: 16, ...wx } });
const T_OUT = 90000;
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const DOOR = '#skyfolk-decor [data-sf-decor="ivanjdan-door"]';
const wreathIs = (p, n) => until(p, ([sel, n]) => document.querySelector(`${sel} [data-wreath="${n}"]`), [DOOR, n], 45000);
const seen = (p, sel, ms = 20000) => until(p, (s) => document.querySelector(s), sel, ms);
const potIs = (p, n) => until(p, ([sel, n]) => document.querySelector(`${sel} [data-pot="${n}"]`), [DOOR, n], 45000);
// drops or smoke moving in a decoration's own group
const particles = (p, id) => seen(p, `#skyfolk-decor [data-sf-decor="ivanjdan-${id}"] .pt`, 30000);
// a drop falling from the wreath, big enough to be seen
const drops = (p) => until(p, () => [...document.querySelectorAll("#skyfolk-decor [data-drop]")].some((e) => { const r = __rect(e); return +getComputedStyle(e).opacity > 0.8 && r.width >= 4 && r.height >= 6; }), null, 30000);
// The figures with their feet on a card's top (not in a hop, nor along the
// bottom edge), and how many of them stand elsewhere than on the scenery's card.
const placed = (p) => p.evaluate(() => {
  window.__placed = () => {
    const d = ["door", "hill", "meadow"].flatMap((k) => T.decor(`ivanjdan-${k}`)).map((e) => __rect(e)).filter((r) => r.width);
    const feet = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => __rect(a)).filter((r) => T.cards().some((c) => Math.abs(r.bottom - c.t) < 6 && r.right > c.l && r.left < c.r));
    const card = d.length && T.cards().find((c) => Math.abs(c.t - d[0].bottom) < 8 && c.l <= d[0].left && c.r >= d[0].right);
    return { feet: feet.length, off: feet.filter((r) => !card || Math.abs(r.bottom - card.t) >= 6 || r.right < card.l - 4 || r.left > card.r + 4).length };
  };
});
// Watch them until stop() holds: the most samples in a row (100 ms each)
// with somebody off the scenery's card (a hop may pass another for a moment).
const longestOff = (p, stop, ms = 45000) => p.evaluate(async ([stop, ms]) => {
  const done = eval(stop);
  let on = 0, off = 0, with_ = 0;
  for (let t = 0; t < ms; t += 100, await new Promise((r) => setTimeout(r, 100))) {
    const w = window.__placed();
    off = Math.max(off, (on = w.off ? on + 1 : 0));
    if (w.feet && !w.off) with_++;
    if (done()) break;
  }
  return { off, with: with_, done: !!done() };
}, [`(${stop})`, ms]);
// A scroll that takes the scenery's card out of view, up past the strip.
const scrolledAway = (p, id) => p.evaluate((id) => T.scrollBy(__rect(T.decor(id)[0]).bottom - 40), id);
const nextPhase = (p, wx) => p.evaluate((wx) => wb.setPreview({ date: "2026-12-01", temperature: 16, ...wx }), wx);
const ROW = { tiles: "2", cols: "2", stack: "0" };
const scrolled = (p) => p.evaluate(() => T.scrollBy(60));
// a note clearly shown is beside a singer: near the head, not at or under the feet
const noteAtSinger = (p) => until(p, () => {
  const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => __rect(a));
  return [...document.querySelectorAll(".iv-note")].some((n) => {
    if (+getComputedStyle(n).opacity < 0.6) return false;
    const r = __rect(n), x = (r.left + r.right) / 2;
    return all.some((a) => Math.abs(x - (a.left + a.right) / 2) < 40 && r.bottom < a.bottom - 10 && r.bottom > a.top - 30);
  });
}, null, 45000);

describe(ID, () => {
  h.test("the eve by day: last year's wreath over the door; the girl comes and the grains go into the pot", async (p) => {
    await wreathIs(p, 4);
    await potIs(p, 0);
    await seen(p, `${actor("girl")} [data-look="pouch"]`);
    await seen(p, '#skyfolk-decor [data-grain]');
    await potIs(p, 1);
    // cut off just after the sowing: the grains stay, and the next visit is a look
    await p.evaluate((sel) => {
      window.unsown = 0;
      setInterval(() => { if (document.querySelector(`${sel} [data-pot="0"]`)) window.unsown++; }, 40);
    }, DOOR);
    await scrolled(p);
    await until(p, (a) => !document.querySelector(a), actor("girl"));
    await seen(p, actor("girl"), 30000);
    await until(p, (a) => !document.querySelector(a), actor("girl"), 30000);
    assert.equal(await p.evaluate(() => window.unsown), 0, "never bare earth again");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="pouch"]').length), 0);
    await potIs(p, 1);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("the eve at dusk: the fire with its steady glow; the singers stand clear of the hill; no door", async (p) => {
    await until(p, () => T.decor("ivanjdan-hill").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-decor [data-sf-decor="ivanjdan-hill"] [data-glow]')));
    // all four landed: feet by the foot of the hill, nobody over it
    const landed = () => {
      const hill = __rect(T.decor("ivanjdan-hill")[0]);
      const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => __rect(a)).filter((r) => Math.abs(r.bottom - hill.bottom) < 10);
      return { n: all.length, over: all.filter((r) => r.right > hill.left + 4 && r.left < hill.right - 4).length };
    };
    await p.evaluate(`window.landed = ${landed}`);
    await until(p, () => window.landed().n >= 4, null, 20000);
    const over = await p.evaluate(() => window.landed());
    assert.equal(over.over, 0);
    await noteAtSinger(p);
    await particles(p, "hill");
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-hill="0"]')));
    assert.equal(await p.evaluate(() => T.decor("ivanjdan-door").length), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: T_OUT });

  h.test("the eve in the rain: the fire low, umbrellas", async (p) => {
    await seen(p, '#skyfolk-decor [data-hill="1"]');
    await seen(p, `${actor("girl")} [data-look="umbrella"]`);
    await noteAtSinger(p);
  }, { mode: "window", cfg: cfg("lead", { condition: "rainy", phase: "dusk", rising: false }), timeout: T_OUT });

  h.test("a clear dawn on the day: meadow clumps, the sun, two girls who pick, and one wreath plaited", async (p) => {
    await until(p, () => T.decor("ivanjdan-meadow").length === 1 && T.decor("ivanjdan-sun").length === 1, null, 15000);
    // the sun: it comes up, then its rim rises three times
    await p.evaluate(() => {
      window.sun = { low: 0, tops: 0, up: false };
      const f = () => {
        const el = document.querySelector("[data-sun]"), m = el && new DOMMatrixReadOnly(getComputedStyle(el).transform).m42;
        if (el) { window.sun.low = Math.max(window.sun.low, m); if (m < 2) { if (!window.sun.up) window.sun.tops++; window.sun.up = true; } else if (m > 4) window.sun.up = false; }
        requestAnimationFrame(f);
      };
      f();
    });
    await until(p, () => window.sun.low > 9);
    await seen(p, actor("friend"));
    // empty hands until the first clump is picked, flowers in them after
    const clumps = () => { const s = [...document.querySelectorAll("[data-herb] img")].map((i) => i.style.transform); return { cut: s.length - new Set(s).size, posies: [...document.querySelectorAll('[data-look="posy"]')].filter((e) => getComputedStyle(e).visibility !== "hidden").length }; };
    await p.evaluate(`window.clumps = ${clumps}`);
    assert.equal(await p.evaluate(() => window.clumps().posies), 0);
    await until(p, () => window.clumps().cut >= 3 && window.clumps().posies === 2, null, 30000);
    await seen(p, `${actor("girl")} [data-look="wreath"]`, 45000);
    await p.evaluate(() => { window.most = 0; setInterval(() => { window.most = Math.max(window.most, document.querySelectorAll('#skyfolk-show [data-look="wreath"]').length); }, 40); });
    await noteAtSinger(p);
    await until(p, () => window.sun.tops === 3, null, 20000);
    // the friend's flowers have all gone into the one wreath
    await until(p, (a) => document.querySelector(a) && !document.querySelector(`${a} [data-look="posy"]`), actor("friend"), 20000);
    assert.equal(await p.evaluate(() => window.most), 1, "an odd number: one wreath");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn" }), timeout: T_OUT });

  h.test("a rainy dawn: shawls, no umbrellas, no sun", async (p) => {
    await seen(p, `${actor("girl")} [data-look="shawl"]`);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    assert.equal(await p.evaluate(() => T.decor("ivanjdan-sun").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dawn" }), timeout: T_OUT });

  h.test("the morning of the day: the dry wreath comes down and the new one goes up, and stays up", async (p) => {
    await wreathIs(p, 4);
    await seen(p, `${actor("woman")} [data-look="wreath"]`);
    await seen(p, `${actor("child")} [data-look="wreath"]`, 30000);
    await wreathIs(p, 0);
    // the next sequence of the same date: the household's, the new wreath still up
    await until(p, ([a, sel]) => !document.querySelector(a), [actor("woman")], 30000);
    await seen(p, actor("woman"), 30000);
    assert.equal(await p.evaluate((sel) => !!document.querySelector(`${sel} [data-wreath="0"]`), DOOR), true);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="wreath"]').length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("a rainy morning: the wreath drips, the umbrellas are down while it is changed; a scroll never leaves the door bare", async (p) => {
    await wreathIs(p, 4);
    await drops(p);
    await until(p, (d) => document.querySelector(`${d} [data-pot]`) && !document.querySelector(`${d} [data-wreath]`), DOOR, 30000);
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')].map((u) => getComputedStyle(u).visibility)), ["hidden", "hidden"]);
    // a scroll so small that the house still fits where it stands: it fades
    // out, and the wreath is back over the door before it shows again
    await p.evaluate(() => T.scrollBy(4));
    await until(p, () => T.capOpacity() < 0.05, null, 5000);
    await until(p, () => T.decor("ivanjdan-door").length === 1 && T.capOpacity() > 0.1, null, 5000);
    assert.equal(await p.evaluate((d) => document.querySelectorAll(`${d} [data-wreath]`).length, DOOR), 1);
    // and the next pass hangs the new one, then the umbrellas come out again
    await wreathIs(p, 0);
    await until(p, (a) => { const u = document.querySelector(`${a} [data-look="umbrella"]`); return u && getComputedStyle(u).visibility !== "hidden"; }, actor("woman"), 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("a scroll while the woman and the child both walk to the door: no error, and they come again", async (p) => {
    await p.evaluate(() => {
      const at = (n) => { const a = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return a && +getComputedStyle(a).opacity > 0.9 && a.getBoundingClientRect(); };
      let was = null;
      window.bothWalk = new Promise((ok) => {
        const f = () => {
          const w = at("woman"), k = at("child"), now = w && k && [w.x, w.y, k.x, k.y];
          if (now && was && now[0] !== was[0] && now[2] !== was[2] && now[1] === was[1] && now[3] === was[3]) { T.scrollBy(60); return ok(true); }
          was = now;
          setTimeout(f, 60);
        };
        f();
      });
    });
    assert.equal(await p.evaluate(() => window.bothWalk), true);
    await until(p, (a) => !document.querySelector(a), actor("woman"));
    await seen(p, actor("woman"), 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("snow on the day: on the roof and on the heads", async (p) => {
    await seen(p, `${DOOR} [data-snow]`);
    await seen(p, `${actor("woman")} [data-look="snow"]`);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "afternoon" }), timeout: T_OUT });

  h.test("the afternoon of the day, windy: the woman and the child under the new wreath, its thread blowing", async (p) => {
    await wreathIs(p, 0);
    await until(p, (d) => { const i = document.querySelector(`${d} [data-wreath] img`); return i && i.getAnimations().length === 1; }, DOOR);
    await seen(p, actor("woman"));
    await seen(p, actor("child"));
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon" }), timeout: T_OUT });

  h.test("the first day after: the wreath a little drier, the wheat green, a girl looks", async (p) => {
    await wreathIs(p, 1);
    await potIs(p, 2);
    await seen(p, actor("girl"));
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("the second day after, at night: the wreath drier, the wheat taller, someone stops at the door", async (p) => {
    await wreathIs(p, 2);
    await potIs(p, 3);
    await seen(p, actor("woman"));
  }, { mode: "window", cfg: cfg("after:1", { condition: "clear-night", phase: "night", rising: false }), timeout: T_OUT });

  h.test("the small hours of the eve: last year's wreath, no pot yet, a quiet stop", async (p) => {
    await wreathIs(p, 4);
    await seen(p, actor("woman"));
    assert.equal(await p.evaluate((d) => document.querySelectorAll(`${d} [data-pot]`).length, DOOR), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: true }), timeout: T_OUT });

  h.test("a scroll takes the house out of view before the hanging: the new wreath still goes up where the house and its people are", async (p) => {
    await placed(p);
    await wreathIs(p, 4);
    await seen(p, `${actor("woman")} [data-look="wreath"]`);
    await scrolledAway(p, "ivanjdan-door");
    await p.waitForTimeout(600); // those on their way hop off
    const r = await longestOff(p, () => (wb.ivDay.st || {}).hung);
    assert.ok(r.done && r.off < 5 && r.with > 10, JSON.stringify(r));
    // the date remembers the hanging because it was seen on a door in view
    assert.equal(await p.evaluate((d) => document.querySelectorAll(`${d} [data-wreath="0"]`).length, DOOR), 1);
    // back up: one house, and its people at it
    await p.evaluate(() => T.scrollBy(-scrollY));
    await p.waitForTimeout(600);
    const back = await longestOff(p, () => { window.__at = (window.__at || 0) + (window.__placed().feet ? 1 : 0); return window.__at > 40; });
    assert.ok(back.done && back.off < 5, JSON.stringify(back));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: { cols: "1" }, timeout: 120000 });

  h.test("dusk comes while the girl sows: the house stays under her to the end of the scene, then the hill", async (p) => {
    await placed(p);
    await until(p, () => window.__placed().feet > 0, null, 20000);
    await nextPhase(p, { condition: "sunny", phase: "dusk", rising: false });
    const r = await longestOff(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="girl"]'), 30000);
    assert.ok(r.done && r.off < 5 && r.with > 30, JSON.stringify(r));
    await until(p, () => T.decor("ivanjdan-hill").length === 1 && !T.decor("ivanjdan-door").length, null, 15000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("one row of cards, the morning of the day: the dry wreath over the door, then the new one, and nobody on the cards", async (p) => {
    await placed(p);
    await wreathIs(p, 4);
    await seen(p, actor("woman"));
    await wreathIs(p, 0);
    assert.equal(await p.evaluate(() => wb.ivDay.st.hung), true);
    assert.equal(await p.evaluate(() => window.__placed().feet), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: ROW, timeout: T_OUT });

  h.test("one row of cards, the eve: the wheat sown in the pot by day, the hill fire at dusk", async (p) => {
    await wreathIs(p, 4);
    await potIs(p, 0);
    await potIs(p, 1);
    await nextPhase(p, { condition: "sunny", phase: "dusk", rising: false });
    await seen(p, '#skyfolk-decor [data-hill="0"]', 45000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), query: ROW, timeout: T_OUT });

  h.test("no cards: the woman and the child walk along the bottom edge", async (p) => {
    await seen(p, actor("woman"));
    await seen(p, actor("child"));
    assert.equal(await p.evaluate(() => T.decor("ivanjdan-door").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });
});
