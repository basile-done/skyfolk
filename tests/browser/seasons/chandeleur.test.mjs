// La Chandeleur on the mock dashboard: Mamie and the child at the kitchen,
// the toss, and the sky reading after it (the punchline: the sign settles on
// the snowflake in the sun, on the bud in rain and fog, on nothing under
// cloud, and does not come in exceptional weather); the stir at dawn, the
// candles lit at dusk and the first crêpe on the wardrobe; the child alone
// in the small hours; the walk along the bottom without cards; the real
// dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "chandeleur";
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
    const s = window.sfTest && sfTest.season && sfTest.season("chandeleur");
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

  h.test("on its real dates (this show alone): 2 February 2027 is the day, 1 February nothing", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-02-01", condition: "cloudy", phase: "morning" }));
    await until(p, () => sfTest.seasonFor(wb) === null, null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-02", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
