// La Chandeleur on the mock dashboard: Mamie and the child at the kitchen,
// the toss, and the sky reading after it (the punchline: the sign settles on
// the snowflake in the sun, on the bud in rain and fog, on nothing under
// cloud, and does not come in exceptional weather); the stir at dawn, the
// candles lit at dusk and the first crêpe on the wardrobe; the crib put away
// in the morning (the santons wrapped one by one, the last one patted, laid
// in the box, the box up on the wardrobe); a forced miss in the morning (the
// box still goes up); the wind and the wardrobe's crêpe;
// the evening's eaten crêpe; the child alone in the small hours; a phone
// with and without cards; the real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "chandeleur-fr";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 8, ...wx } });
// Before the card starts: page helpers, a watch on the sign, and the show's
// test switches (internals.FORCE) when given.
const INIT = (force) => {
  window.__vis = (names) => [...document.querySelectorAll(names.map((n) => `#skyfolk-show [data-sf-actor="${n}"]`).join(","))].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__fr = (img) => {
    if (!img) return null;
    const t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / img.parentNode.offsetWidth) + 0;
  };
  window.__af = (a) => __fr(a.querySelector("img.st"));
  window.__boxes = (id) => T.decor(id).map((b) => __fr(b.querySelector("img")));
  // every sign seen: its frames in order (with the time of each change), and whether it went
  window.__signs = [];
  setInterval(() => {
    const el = document.querySelector('#skyfolk-show [data-sf-actor="sign"]');
    let s = __signs[__signs.length - 1];
    if (el) {
      if (!s || s.el !== el) __signs.push((s = { el, frames: [], at: [], gone: false }));
      const f = __af(el);
      if (f != null && f !== s.frames[s.frames.length - 1]) { s.frames.push(f); s.at.push(performance.now()); }
    } else if (s && !s.gone) { s.gone = true; s.end = performance.now(); }
  }, 30);
  window.__signDone = () => __signs.filter((s) => s.gone).map((s) => ({ frames: s.frames, last: s.frames[s.frames.length - 1], lastChange: s.end - s.at[s.at.length - 1] }));
  if (!force) return;
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("chandeleur-fr");
    if (s && s.internals) { Object.assign(s.internals.FORCE, force); clearInterval(t); }
  }, 5);
};
const opts = (wx, force, extra = {}) => ({ mode: "window", cfg: cfg(wx), init: INIT, initArg: force || null, timeout: 90000, ...extra });
const signDone = (p, timeout = 60000) => until(p, () => __signDone().length > 0 && __signDone()[0], null, timeout).then((r) => r.jsonValue());

describe("La Chandeleur", () => {
  h.test("a sunny afternoon: Mamie and the child on the cards by the crêpes, a toss above her, and the sign settles on the snowflake", async (p) => {
    await until(p, () => T.decor("kitchen").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
    await until(p, () => {
      const cook = __vis(["cook"])[0], kid = __vis(["child"])[0];
      if (!cook || !kid) return false;
      const onCard = (a) => { const q = __rect(a); return T.cards().some((c) => Math.abs(q.bottom - c.t) < 6 && q.right > c.l && q.left < c.r); };
      return onCard(cook) && onCard(kid);
    }, null, 30000);
    await until(p, () => {
      const c = document.querySelector('#skyfolk-show [data-sf-actor="crepe"]'), cook = __vis(["cook"])[0];
      return c && cook && __rect(c).bottom < __rect(cook).top + 20;
    }, null, 30000);
    const s = await signDone(p);
    assert.equal(s.last, 0, `the snowflake: ${s.frames}`);
    assert.ok(s.frames.includes(2), "it spun");
  }, opts({ condition: "sunny", phase: "afternoon" }, { rnd: 0.9 }));

  h.test("in the rain: the child holds the umbrella, Mamie has none; the sign settles on the bud", async (p) => {
    await until(p, () => __vis(["cook"]).length && __vis(["child"]).length, null, 30000);
    const um = await p.evaluate(() => ({
      kid: !!document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="umbrella"]'),
      cook: !!document.querySelector('#skyfolk-show [data-sf-actor="cook"] [data-look="umbrella"]'),
    }));
    assert.deepEqual(um, { kid: true, cook: false });
    const s = await signDone(p);
    assert.equal(s.last, 1, `the bud: ${s.frames}`);
  }, opts({ condition: "rainy", phase: "morning" }));

  h.test("a foggy dawn: Mamie stirs the batter, and the dew reads as the bud", async (p) => {
    await until(p, () => __vis(["cook"]).some((a) => [12, 13].includes(__af(a))), null, 40000);
    const s = await signDone(p);
    assert.equal(s.last, 1, `the bud: ${s.frames}`);
  }, opts({ condition: "fog", phase: "dawn" }));

  h.test("under cloud the sign spins up and fades still turning, settling on nothing", async (p) => {
    const s = await signDone(p);
    assert.ok(s.frames.includes(0) && s.frames.includes(1) && s.frames.includes(2), `${s.frames}`);
    assert.ok(s.lastChange < 500, `still turning as it went (${Math.round(s.lastChange)} ms)`);
  }, opts({ condition: "cloudy", phase: "afternoon" }));

  h.test("exceptional weather: a toss and no sign", async (p) => {
    await until(p, (s) => document.querySelector(s), '#skyfolk-show [data-sf-actor="crepe"]', 40000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="cook"]'), null, 40000);
    assert.equal(await p.evaluate(() => __signs.length), 0);
  }, opts({ condition: "exceptional", phase: "afternoon" }));

  h.test("dusk: the child lights the candles, and the first crêpe goes up onto the wardrobe", async (p) => {
    await until(p, () => T.decor("candles").length >= 1 && T.decor("armoire").length === 1, null, 20000);
    assert.ok((await p.evaluate(() => __boxes("candles"))).every((f) => f === 0), "all unlit at first");
    await until(p, () => __boxes("candles").some((f) => f > 0), null, 40000);
    await until(p, () => __boxes("armoire")[0] === 2, null, 100000);
  }, opts({ condition: "partlycloudy", phase: "dusk" }, null, { timeout: 150000 }));

  h.test("the small hours: no Mamie; the child alone takes one from the plate", async (p) => {
    await until(p, () => T.decor("kitchen").length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => __boxes("kitchen")), [6]);
    await until(p, () => __vis(["child"]).length > 0, null, 30000);
    await until(p, () => __boxes("kitchen")[0] === 5, null, 40000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="cook"]').length), 0);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("on a phone with no cards: the two walk along the bottom and the crêpe still flies", async (p) => {
    await until(p, () => __vis(["cook"]).length && __vis(["child"]).length, null, 30000);
    await until(p, (s) => document.querySelector(s), '#skyfolk-show [data-sf-actor="crepe"]', 40000);
    const fixed = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="cook"]')].every((a) => "sfFixed" in a.dataset));
    assert.ok(fixed);
  }, { ...opts({ condition: "sunny", phase: "afternoon" }), viewport: PHONE, query: { tiles: "0" } });

  h.test("a forced miss in the morning: the box goes up onto the wardrobe, the child eats the fallen crêpe, and never carries with empty hands", async (p) => {
    await p.evaluate(() => {
      window.__bad = 0; window.__ate = false;
      setInterval(() => {
        const k = document.querySelector('#skyfolk-show [data-sf-actor="child"]'), h = k && k.querySelector('[data-look="held"]');
        if (!k) return;
        if (__af(k) === 11 && !h) __bad++;
        if (__af(k) === 9 && h && __fr(h.querySelector("img")) === 0) __ate = true;
      }, 30);
    });
    await until(p, () => T.decor("armoire").length === 1, null, 20000);
    await until(p, () => __boxes("armoire")[0] === 1, null, 60000);
    await until(p, () => __ate, null, 60000);
    assert.equal(await p.evaluate(() => __bad), 0, "the carrying pose always holds a picture");
  }, opts({ condition: "sunny", phase: "morning" }, { miss: true, rnd: 0.9 }, { timeout: 150000 }));

  h.test("the morning: the santons stand by the open box; the child wraps each, pats the last, lays them in; the closed box goes up; no figurine ever flies", async (p) => {
    await p.evaluate(() => {
      window.__pk = { shown: 0, wrapped: 0, pat: false, inBox: 0, flying: [], bad: 0, ticks: 0, off: [], leap: 0, lastX: null };
      setInterval(() => {
        const b = T.decor("santons")[0], k = document.querySelector('#skyfolk-show [data-sf-actor="child"]');
        if (b) {
          const sant = [...b.querySelectorAll(".sn img")], box = b.querySelector(".pk img");
          __pk.shown = Math.max(__pk.shown, sant.length);
          __pk.wrapped = Math.max(__pk.wrapped, sant.filter((img) => __fr(img) >= 4).length);
          if (box) __pk.inBox = Math.max(__pk.inBox, __fr(box));
        }
        // during the packing (from the first wrap until the box is up on the
        // wardrobe) the child stays on the wardrobe's card and never jumps
        // across it between two ticks (a second walker would move it)
        const d = sfTest.DECOR.list.find((x) => x.id === "armoire"), card = d && [...d.boxes.values()][0]?.card;
        if (k && card && __pk.wrapped >= 1 && __boxes("armoire")[0] !== 1) {
          const r = k.getBoundingClientRect(), x = r.left + r.width / 2;
          __pk.ticks++;
          if (x < card.left - 4 || x > card.left + card.width + 4) __pk.off.push(Math.round(x));
          if (__pk.lastX != null) __pk.leap = Math.max(__pk.leap, Math.abs(x - __pk.lastX));
          __pk.lastX = x;
        }
        if (k && [15, 16].includes(__af(k))) __pk.pat = true;
        if (k && __af(k) === 11 && !k.querySelector('[data-look="held"]')) __pk.bad++;
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) if (!["cook", "child", "crepe", "sign", "box"].includes(a.dataset.sfActor)) __pk.flying.push(a.dataset.sfActor);
      }, 30);
    });
    await until(p, () => T.decor("santons").some((b) => b.querySelectorAll(".sn img").length === 4 && b.querySelector(".pk img")), null, 20000);
    await until(p, () => __boxes("armoire")[0] === 1, null, 90000);
    const r = await p.evaluate(() => __pk);
    assert.equal(r.shown, 4, "four santons by the box");
    assert.ok(r.wrapped >= 1, "wrapped in paper");
    assert.equal(r.inBox, 5, "the box filled and closed");
    assert.equal(r.pat, true, "the last one gets a pat");
    assert.deepEqual([...new Set(r.flying)], [], "no figurine is ever an actor (nothing thrown or dropped; only the closed box is set up on the wardrobe)");
    assert.equal(r.bad, 0, "the carrying pose always holds something");
    assert.ok(r.ticks > 100, `the packing watched while it ran (${r.ticks} ticks)`);
    assert.deepEqual(r.off, [], "the child stays on the wardrobe's card all through the packing");
    assert.ok(r.leap <= 24, `the child never jumps along the card between two ticks (${Math.round(r.leap)} px)`);
    assert.equal(await p.evaluate(() => T.decor("santons").every((b) => !b.querySelector(".sn, .pk"))), true, "the row is empty: all in the box, the box gone up");
  }, opts({ condition: "sunny", phase: "morning" }, { rnd: 0.9 }, { timeout: 150000, query: { cols: "1" } })); // full-width cards: room for the row

  h.test("a windy afternoon, the crêpe for the wardrobe: Mamie never steps onto the kitchen, the child reacts to the sign empty-handed, the crêpe goes up", async (p) => {
    await p.evaluate(() => {
      window.__on = 0; window.__carrySign = 0;
      setInterval(() => {
        const ck = __vis(["cook"])[0], kb = T.decor("kitchen")[0], k = __vis(["child"])[0];
        if (ck && kb && __vis(["crepe"]).length) { // during the toss (on the way in she may pass it)
          const q = __rect(ck), b = __rect(kb), x = (q.left + q.right) / 2;
          if (Math.abs(q.bottom - b.bottom) < 8 && x > b.left + 8 && x < b.right - 8) __on++;
        }
        if (k && __vis(["sign"]).length && __af(k) === 11) __carrySign++;
      }, 30);
    });
    await until(p, () => T.decor("armoire").length === 1, null, 20000);
    await signDone(p); // the wind reads undecided
    await until(p, () => __boxes("armoire")[0] === 2, null, 60000);
    assert.deepEqual(await p.evaluate(() => [__on, __carrySign]), [0, 0]);
  }, opts({ condition: "windy", phase: "afternoon" }, { rnd: 0.9, toWardrobe: true }, { timeout: 150000 }));

  h.test("the evening: the candles all lit, a crêpe onto the plate and the child eats one", async (p) => {
    await until(p, () => T.decor("kitchen").length === 1 && T.decor("candles").length >= 1, null, 20000);
    assert.ok((await p.evaluate(() => __boxes("candles"))).every((f) => f > 0), "all lit");
    await until(p, () => __boxes("kitchen")[0] === 6, null, 40000);
    await until(p, () => __boxes("kitchen")[0] === 5, null, 30000);
  }, opts({ condition: "clear-night", phase: "night", rising: false }, { rnd: 0.9 }));

  h.test("on a phone with cards: the two on the cards, a toss, and the sign settles on the snowflake", async (p) => {
    await until(p, () => T.decor("kitchen").length === 1, null, 20000);
    await until(p, (s) => document.querySelector(s), '#skyfolk-show [data-sf-actor="crepe"]', 40000);
    const s = await signDone(p);
    assert.equal(s.last, 0, `the snowflake: ${s.frames}`);
  }, { ...opts({ condition: "sunny", phase: "afternoon" }, { rnd: 0.9 }), viewport: PHONE });

  h.test("on its real dates (this show alone): 2 February 2027 is the day, 1 February nothing", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-02-01", condition: "cloudy", phase: "morning" }));
    await until(p, () => sfTest.seasonFor(wb) === null, null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-02", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
