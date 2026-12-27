// Sfânta Maria and Ziua Marinei on the mock dashboard: the lead-up (walkers
// set out left to right to the monastery, set candles by its gate on the
// eve, bunting goes up, a paper boat), the day (the brig on
// the waves with gulls, sailors on the cards, flowers and grapes; calm heat:
// towed; fog: a lighthouse and only ripples; night: lanterns, flowers laid,
// the ship far off; the straw hat changed for the cap) and the afterglow (the bunting comes down,
// swallows on a wire, the walkers go home right to left). Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sf-maria-ro";
const MILD = { condition: "partlycloudy", phase: "afternoon", temperature: 22 };
const cfg = (pv, wx = MILD) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-07-01", ...wx } });
const sel = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// an actor standing on a card top (feet within a few px of a card's top edge)
const onCard = (p, name, timeout) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => {
  const r = T.rect(a);
  return T.cards().some((c) => r.b >= c.t - 4 && r.b <= c.t + 6 && r.x >= c.l && r.x <= c.r);
}), sel(name), timeout);
// Watch the walkers in the page for ms: per walker, the largest step back
// against `dir` (px) and how many were seen.
const watchWalkers = (p, dir, ms) => p.evaluate(async ({ dir, ms }) => {
  const last = new Map(), out = { back: 0, seen: 0 };
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    for (const a of document.querySelectorAll('#skyfolk-show [data-sf-actor="pilgrim"]')) {
      const r = T.rect(a);
      if (r.x < -50 || r.x > innerWidth + 50 || +getComputedStyle(a).opacity < 0.9) continue;
      if (!last.has(a)) out.seen++;
      else out.back = Math.max(out.back, (last.get(a) - r.x) * dir);
      last.set(a, r.x);
    }
    await T.sleep(60);
  }
  return out;
}, { dir, ms });

describe("Sfânta Maria", () => {
  h.test("lead-up, first day: a walker sets out left to right; bunting on 2 cards; a paper boat on a card", async (p) => {
    await onCard(p, "pilgrim", 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.daysToDay]; }), ["lead", 0, 2]);
    const w = await watchWalkers(p, 1, 6000);
    assert.ok(w.seen >= 1 && w.back <= 3, JSON.stringify(w));
    const d = await p.evaluate(() => ({ flags: T.decor("flags").length, boat: T.decor("paper-boat").length, pennants: T.decor("flags").map((b) => b.querySelectorAll(".sm-flag").length) }));
    assert.ok(d.flags >= 1 && d.flags <= 2 && d.boat === 1, JSON.stringify(d));
    assert.ok(d.pennants.every((n) => n >= 2));
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("lead-up at dusk, second day: two or three walkers with lanterns, all the same way; bunting on up to 4 cards", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="pilgrim"]').length >= 2, null, 20000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="pilgrim"] [data-look="lantern"]'), null, 10000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="pilgrim"] .glow')));
    const w = await watchWalkers(p, 1, 8000);
    assert.ok(w.seen >= 2 && w.back <= 3, JSON.stringify(w));
    assert.ok(await p.evaluate(() => T.decor("flags").length >= 2 && T.decor("flags").length <= 4));
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "clear-night", phase: "dusk", temperature: 20 }), timeout: 90000 });

  h.test("the eve at night: the walkers set candles in the monastery's tray and go in at its gate", async (p) => {
    await until(p, () => T.decor("monastery").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("shrine").length), 0, "no wayside shrine");
    const mon = await p.evaluate(() => { const r = T.decor("monastery")[0].getBoundingClientRect(); return { l: r.left, r: r.right, b: r.bottom }; });
    await until(p, () => T.decor("monastery")[0].querySelectorAll(".sm-candle").length >= 1, null, 60000);
    const c = await p.evaluate(() => {
      const b = T.decor("monastery")[0];
      return { n: b.querySelectorAll(".sm-candle").length, glow: [...b.querySelectorAll('[data-look="candle-glow"]')].filter((g) => getComputedStyle(g).animationName === "none").length, flicker: [...b.querySelectorAll(".sm-flicker")].map((f) => f.getAnimations().length) };
    });
    assert.ok(c.n >= 1 && c.glow === c.n && c.flicker.every((n) => n === 1), JSON.stringify(c));
    // a walker stood by the tray when the candle came: one is on the monastery's card now
    const near = await p.evaluate((m) => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="pilgrim"]')].some((a) => { const r = T.rect(a); return r.x >= m.l - 30 && r.x <= m.r && Math.abs(r.b - m.b) < 12; }), mon);
    assert.ok(near, "a walker by the monastery");
    // they go in at the gate: a walker fades out on the monastery's card
    await until(p, (m) => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="pilgrim"]')].some((a) => { const r = T.rect(a); return r.x >= m.l && r.x <= m.r && +getComputedStyle(a).opacity < 0.3; }), mon, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "clear-night", phase: "night", temperature: 18 }), timeout: 120000 });

  h.test("the day in rain at night: the candles are set in glass jars", async (p) => {
    await until(p, () => T.decor("monastery").length === 1 && T.decor("monastery")[0].querySelectorAll(".sm-candle").length >= 1, null, 60000);
    assert.equal(await p.evaluate(() => T.decor("monastery")[0].querySelector(".sm-candle").src === sfTest.season("sf-maria-ro").internals.sprites().candleJar.url), true);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "night", temperature: 18 }), timeout: 120000 });

  h.test("the day: the brig sails on the waves along the bottom with gulls; a sailor on the cards; bunting, flowers and grapes", async (p) => {
    const ship = await until(p, () => {
      const b = document.querySelector('#skyfolk-show [data-sf-actor="brig"]');
      if (!b) return false;
      const r = b.getBoundingClientRect();
      return r.left > 0 && r.right < innerWidth && { b: r.bottom, w: r.width, fixed: "sfFixed" in b.dataset, sea: !!document.querySelector("#skyfolk-show .sm-sea") };
    }, null, 20000).then((x) => x.jsonValue());
    assert.ok(ship.fixed && ship.sea && ship.b > 760 && ship.w >= 90, JSON.stringify(ship));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="gull"]').length), 3);
    await onCard(p, "sailor", 20000);
    const d = await p.evaluate(() => ({ flags: T.decor("flags").length, offering: T.decor("offering").length, imgs: T.decor("offering")[0] && T.decor("offering")[0].querySelectorAll("img").length }));
    assert.ok(d.flags >= 2 && d.flags <= 6 && d.offering === 1 && d.imgs === 3, JSON.stringify(d));
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("the day, third sequence: two sailors play tug-of-war across the gap between two cards", async (p) => {
    await until(p, () => {
      const s = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="sailor"]')];
      return s.length === 2 && s[0].querySelector(":scope > div:not(.sq)");
    }, null, 90000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pass), 3);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 120000 });

  // the frame the hat post shows: 0 the cap waits, 1 both, 2 the straw hat hangs
  const post = (p) => p.evaluate(() => { const i = T.decor("hat-post")[0] && T.decor("hat-post")[0].querySelector("img"); return i ? Math.abs(Math.round(new DOMMatrix(getComputedStyle(i).transform).m41 / i.parentNode.offsetWidth)) : null; });
  h.test("the day, second sequence: a man hangs his straw hat on the post and leaves in the fur cap", async (p) => {
    await until(p, () => T.decor("hat-post").length === 1, null, 15000);
    assert.equal(await post(p), 0, "the cap waits");
    await onCard(p, "hatman", 60000);
    const look = () => p.evaluate(() => { const S = sfTest.season("sf-maria-ro").internals.sprites(), i = document.querySelector('#skyfolk-show [data-sf-actor="hatman"] img.st'); return i && ["man", "man0", "manCap"].find((k) => S[k].url === i.src); });
    assert.equal(await look(), "man", "he comes in his straw hat");
    await until(p, () => { const i = document.querySelector('#skyfolk-show [data-sf-actor="hatman"] img.st'); return i && i.src === sfTest.season("sf-maria-ro").internals.sprites().manCap.url; }, null, 20000);
    assert.equal(await post(p), 2, "the straw hat hangs on the post");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pass), 2);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 120000 });

  h.test("the day in calm heat: slack sails, a rowing boat tows the ship", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="rowboat"]') && document.querySelector('#skyfolk-show [data-sf-actor="brig"]'), null, 20000);
    const url = await p.evaluate(() => [document.querySelector('#skyfolk-show [data-sf-actor="brig"] img.st').src === sfTest.season("sf-maria-ro").internals.sprites().shipSlack.url, sfTest.SHOW.run.ctx().band]);
    assert.deepEqual(url, [true, "hot"]);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", temperature: 33 }), timeout: 90000 });

  h.test("the day in a storm: reefed sails, no gulls, the sailors in oilskins", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="brig"]'), null, 20000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="sailor"]'), null, 20000);
    const r = await p.evaluate(() => {
      const S = sfTest.season("sf-maria-ro").internals.sprites();
      return { reef: document.querySelector('#skyfolk-show [data-sf-actor="brig"] img.st').src === S.shipReef.url, gulls: document.querySelectorAll('#skyfolk-show [data-sf-actor="gull"]').length,
        oilskin: document.querySelector('#skyfolk-show [data-sf-actor="sailor"] img.st').src === S.sailorRain.url };
    });
    assert.deepEqual(r, { reef: true, gulls: 0, oilskin: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon", temperature: 20 }), timeout: 90000 });

  h.test("the day in fog: a lighthouse on a card sweeps a soft beam; the ship is only a shadow with ripples", async (p) => {
    await until(p, () => T.decor("lighthouse").length === 1 && T.decor("lighthouse")[0].querySelector(".sm-beam"), null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="brig"]'), null, 20000);
    await until(p, () => document.querySelector("#skyfolk-show .sm-ripple"), null, 10000);
    const r = await p.evaluate(() => ({ faint: +document.querySelector('#skyfolk-show [data-sf-actor="brig"] .sq').style.opacity, beam: document.querySelector('[data-sf-decor="lighthouse"] .sm-beam').getAnimations().length }));
    assert.ok(r.faint > 0 && r.faint < 0.3 && r.beam === 1, JSON.stringify(r));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "morning", temperature: 18 }), timeout: 90000 });

  h.test("the lighthouse's beam reads (#4): a wide warm band that turns slowly, steady in its light, under the weather strip", async (p) => {
    await until(p, () => T.decor("lighthouse").length === 1 && T.decor("lighthouse")[0].querySelector(".sm-beam"), null, 15000);
    const r = await p.evaluate(async () => {
      const beam = document.querySelector('[data-sf-decor="lighthouse"] .sm-beam'), lamp = document.querySelector('[data-sf-decor="lighthouse"] [data-part="lamp"]');
      const zone = sfTest.keepClear(wb), out = { long: 0, tall: 0, top: Infinity, opacities: new Set(), y: zone.y };
      const t0 = performance.now();
      while (performance.now() - t0 < 7000) {
        const q = __rect(beam);
        out.long = Math.max(out.long, q.width);
        out.tall = Math.max(out.tall, q.height);
        out.top = Math.min(out.top, q.top);
        out.opacities.add(getComputedStyle(beam).opacity);
        await T.sleep(40);
      }
      const keys = beam.getAnimations().flatMap((a) => a.effect.getKeyframes()).flatMap((k) => Object.keys(k)).filter((k) => !["offset", "easing", "composite", "computedOffset"].includes(k));
      return { ...out, opacities: [...out.opacities], keys: [...new Set(keys)], lamp: !!lamp && getComputedStyle(lamp).animationName };
    });
    assert.ok(r.long >= 240, `reaches ${Math.round(r.long)} px`);
    assert.ok(r.tall >= 40, `a band ${Math.round(r.tall)} px tall at its end`);
    assert.ok(r.top >= r.y, `under the keep-clear line (${Math.round(r.top)} / ${r.y})`);
    assert.deepEqual(r.keys, ["transform"], "it only turns");
    assert.equal(r.opacities.length, 1, "its light never changes");
    assert.equal(r.lamp, "none", "a steady glow round the lamp");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "morning", temperature: 18 }), timeout: 90000 });

  h.test("the day at night: walkers with lanterns, flowers laid on a card, the ship far off and small with lit portholes", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="pilgrim"] [data-look="lantern"]'), null, 20000);
    const ship = await until(p, () => { const b = document.querySelector('#skyfolk-show [data-sf-actor="brig"]'); return b && b.getBoundingClientRect().width; }, null, 20000).then((x) => x.jsonValue());
    assert.ok(ship < 60, `far off: ${ship} px`);
    assert.equal(await p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="brig"] img.st').src === sfTest.season("sf-maria-ro").internals.sprites().shipFar.url), true);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="gull"]').length), 0);
    assert.equal(await post(p), 2, "the straw hat already hangs on the post");
    assert.ok(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="pilgrim"] img.st')].some((i) => i.src === sfTest.season("sf-maria-ro").internals.sprites().manCap.url)), "the man in his cap");
    await until(p, () => T.decor("laid-flowers").length >= 1, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", temperature: 20 }), timeout: 90000 });

  h.test("afterglow, first day: a sailor takes the bunting down card by card; no hat is hung up; swallows arrive on a wire; the paper boat", async (p) => {
    await until(p, () => T.decor("flags").length >= 2, null, 15000);
    const n0 = await p.evaluate(() => T.decor("flags").length);
    await onCard(p, "sailor", 20000);
    // The sailor starts on a card with bunting, so his first pass takes some
    // down (taken down by him, not cleared at the end of the window).
    await until(p, (n0) => { const r = sfTest.SHOW.run, f = r && r.sm && r.sm.flags; return f && f.data.down.size >= 1 && T.decor("flags").length < n0; }, n0, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pass), 1, "the first pass took bunting down");
    const d = await p.evaluate(() => ({ hat: T.decor("hat").length + T.decor("hat-post").length, boat: T.decor("paper-boat").length, birds: T.decor("swallows").map((b) => b.querySelectorAll(".sm-bird").length) }));
    assert.ok(d.hat === 0 && d.boat === 1 && d.birds.length === 1 && d.birds[0] >= 2, JSON.stringify(d));
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 90000 });

  h.test("afterglow, second day: no bunting; more swallows on the wire; the walkers leave the monastery and go home right to left, the man in his cap", async (p) => {
    await until(p, () => T.decor("swallows").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("flags").length), 0);
    assert.ok(await p.evaluate(() => T.decor("swallows")[0].querySelectorAll(".sm-bird").length >= 5));
    assert.equal(await p.evaluate(() => T.decor("monastery").length), 1);
    await onCard(p, "pilgrim", 20000);
    assert.equal(await p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="pilgrim"] img.st').src === sfTest.season("sf-maria-ro").internals.sprites().manCap.url), true);
    const w = await watchWalkers(p, -1, 6000);
    assert.ok(w.seen >= 1 && w.back <= 3, JSON.stringify(w));
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 90000 });

  h.test("on its real date (15 Aug 2026, this season alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("flags").length >= 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-08-15", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
