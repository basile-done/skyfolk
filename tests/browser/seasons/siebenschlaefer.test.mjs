// Siebenschläfertag on the mock dashboard: the dormouse woken in its nest by
// day (the reading, the seven weeks, back to bed under cloud), its rounds on
// a clear evening (over the cards, the moon in its bubble, off the screen),
// rain (the umbrella, the leaf roof), snow (caps, snowed in, the peek),
// a storm (home in every phase), fog (the glow, the weeks fading), wind (the
// tail streaming, the weeks swaying), no cards (the bottom edge) and its
// real date. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "siebenschlaefer", NEST = "siebenschlaefer-nest", WEEKS = "siebenschlaefer-weeks";
const cfg = (wx, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-06-27", temperature: 18, ...wx }, ...o });
// Record, every 50 ms in the page: the dormouse while it can be seen
// (opacity over 0.5, on the screen), the cards it stood on, the frames its
// bubble showed, the umbrella, the glow, its sheet, whether it left the
// screen; the nest's frames; the most weeks seen, faded weeks, swaying weeks.
const record = (p) => p.evaluate(({ NEST, WEEKS, ID }) => {
  const r = window.__ss = { seen: 0, cards: [], bubble: [], umbrella: false, glow: false, sheets: [], left: false, nest: [], weeks: 0, faded: 0, sway: false, decor: 0, onBottom: false, seq: 0 };
  const frameOf = (img, w) => { const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-parseFloat(m[1]) / w) + 0 : null; };
  const add = (list, v) => { if (v != null && !list.includes(v)) list.push(v); };
  let was = false, last = null;
  const sp = sfTest.season(ID).internals.sprites();
  setInterval(() => {
    const a = document.querySelector('#skyfolk-show [data-sf-actor="dormouse"]');
    const shown = a && +getComputedStyle(a).opacity > 0.5;
    if (a && !was) r.seq++;
    // gone: off the screen if it was last seen at (or past) an edge
    if (!a && was && last && (last.left > innerWidth - 80 || last.right < 80 || last.top > innerHeight - 40)) r.left = true;
    if (!a) last = null;
    was = !!a;
    if (a) {
      const q = __rect(a);
      if (shown && q.right > 0 && q.left < innerWidth && q.bottom > 0 && q.top < innerHeight) {
        r.seen++;
        last = q;
        const x = q.left + q.width / 2, c = T.cards().findIndex((k) => Math.abs(q.bottom - 2 - k.t) < 5 && x >= k.l && x <= k.r);
        if (c >= 0) add(r.cards, c);
        if (Math.abs(q.bottom - innerHeight) < 6) r.onBottom = true;
        const b = a.querySelector('[data-look="bubble"]');
        if (b && +getComputedStyle(b).opacity > 0.5) add(r.bubble, frameOf(b.querySelector("img"), parseFloat(b.style.width)));
        if (a.querySelector('[data-look="umbrella"]')) r.umbrella = true;
        if (a.querySelector(".glow")) r.glow = true;
        const src = a.querySelector("img.st").src;
        add(r.sheets, Object.keys(sp).find((k) => sp[k].url === src));
      }
    }
    const n = T.decor(NEST)[0];
    if (n) { const f = +n.dataset.frame; if (r.nest[r.nest.length - 1] !== f) r.nest.push(f); }
    for (const w of T.decor(WEEKS)) {
      const icons = [...w.querySelectorAll("[data-week]")];
      r.weeks = Math.max(r.weeks, icons.length);
      r.faded = Math.max(r.faded, icons.filter((e) => +getComputedStyle(e).opacity < 0.05).length);
      if (icons.some((e) => e.getAnimations().some((an) => an.effect.getKeyframes().some((k) => /rotate/.test(k.transform || ""))))) r.sway = true;
    }
    r.decor = Math.max(r.decor, document.querySelectorAll("#skyfolk-decor [data-sf-decor]:not([data-sf-weather])").length);
  }, 50);
}, { NEST, WEEKS, ID });
const rec = (p) => p.evaluate(() => JSON.parse(JSON.stringify(__ss)));
// the first sequence is over: the dormouse came and went
const firstDone = async (p, timeout = 60000) => {
  await until(p, () => __ss.seen > 0 && !document.querySelector('#skyfolk-show [data-sf-actor="dormouse"]'), null, timeout);
  await p.waitForTimeout(300); // the recorder's next look
};

describe("Siebenschläfertag", () => {
  h.test("a cloudy morning: the nest on a card, the dormouse wakes and reads, seven weeks of cloud, back to bed", async (p) => {
    await record(p);
    await until(p, (id) => T.decor(id).length === 1, NEST, 15000);
    await firstDone(p);
    const r = await rec(p);
    assert.equal(r.nest[0], 1, "asleep in the nest at first");
    assert.ok(r.nest.includes(0), `it climbs out (${r.nest})`);
    assert.equal(r.nest[r.nest.length - 1], 1, `occupied again at the end (${r.nest})`);
    assert.ok(r.seen > 0 && r.cards.length >= 1, "the dormouse shown on a card");
    assert.equal(r.weeks, 7, "seven weeks");
    assert.deepEqual(r.bubble, [3], "a cloud in its bubble");
    assert.deepEqual(r.sheets, ["dormouse"]);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "morning" }), timeout: 90000 });

  h.test("a clear evening: over more than one card, the moon in its bubble, then off the screen", async (p) => {
    await record(p);
    await firstDone(p, 70000);
    const r = await rec(p);
    assert.ok(r.cards.length > 1, `more than one card (${r.cards})`);
    assert.deepEqual(r.bubble, [1], "the moon");
    assert.ok(r.left, "it leaves the screen");
    assert.deepEqual(r.sheets, ["dormouseNight"], "shining eyes");
    assert.ok(r.nest.every((f) => f === 0), `the nest stays empty (${r.nest})`);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 100000 });

  h.test("rain: under the umbrella; the nest ends under its leaf roof", async (p) => {
    await record(p);
    await firstDone(p);
    const r = await rec(p);
    assert.ok(r.umbrella, "the umbrella");
    assert.deepEqual(r.bubble, [4]);
    assert.equal(r.nest[r.nest.length - 1], 2, `the leaf roof (${r.nest})`);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning" }), timeout: 90000 });

  h.test("snow: caps on the cards, snowed in at the end; a later sequence: it peeks out again", async (p) => {
    await record(p);
    await until(p, () => T.match().ok, null, 20000);
    await firstDone(p);
    let r = await rec(p);
    assert.equal(r.nest[r.nest.length - 1], 3, `snowed over (${r.nest})`);
    assert.equal(r.weeks, 7);
    await until(p, () => __ss.seq >= 2 && __ss.seen > 0 && __ss.nest.includes(4), null, 40000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="dormouse"]'), null, 30000);
    r = await rec(p);
    assert.ok(r.nest.includes(4), "an ear and an eye peek out");
    assert.equal(r.nest[r.nest.length - 1], 3);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -2 }, { seasonal_run: 3 }), timeout: 120000 });

  for (const [phase, rising] of [["morning", true], ["dusk", false], ["night", false]]) {
    h.test(`a storm, ${phase}: it dashes home to the nest under its leaf roof`, async (p) => {
      await record(p);
      await firstDone(p, 70000);
      const r = await rec(p);
      assert.equal(r.nest[r.nest.length - 1], 2, `home (${r.nest})`);
      assert.ok(!r.left, "never off the screen");
      assert.deepEqual(r.bubble, [5]);
    }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase, rising }), timeout: 100000 });
  }

  h.test("fog: a soft glow on the dormouse; the weeks fade before the sequence ends", async (p) => {
    await record(p);
    await firstDone(p);
    const r = await rec(p);
    assert.ok(r.glow, "the glow");
    assert.equal(r.faded, 7, "every week faded");
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "afternoon" }), timeout: 90000 });

  h.test("wind: the tail streams (the wind's sheet), the weeks sway, the wind in its bubble", async (p) => {
    await record(p);
    await firstDone(p);
    const r = await rec(p);
    assert.deepEqual(r.sheets, ["dormouseWind"]);
    assert.ok(r.sway, "the weeks sway");
    assert.deepEqual(r.bubble, [8]);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "afternoon" }), timeout: 90000 });

  h.test("no cards: the dormouse and its bubble along the bottom edge; nothing on the cards", async (p) => {
    await record(p);
    await until(p, () => __ss.onBottom && __ss.bubble.length > 0, null, 30000);
    const r = await rec(p);
    assert.equal(r.decor, 0, "no decoration");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-06-27", true], ["2027-06-28", false]]) {
    h.test(`on its real date (this show alone): ${date} ${want ? "plays" : "nothing"}`, async (p) => {
      const got = await p.evaluate(() => { const b = sfTest.seasonFor(wb); return b ? [b.id, b.part] : null; });
      assert.deepEqual(got, want ? [ID, "day"] : null);
      if (want) await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="dormouse"]'), null, 20000);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  }
});
