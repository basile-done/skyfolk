// Poisson d'avril on the mock dashboard (1 April 2027): the reader gets a
// fish on the back and the cards wear paper fish on their faces (under the
// top edge); dawn's pile of paper; the postie, the letterbox and the cry in
// the afternoon; the fish coming down at dusk; the sleeper and the keepsake
// at night; the fish on the umbrella and the shoal in rain; the stroll along
// the bottom edge without cards; a scroll during a press; the cap on a phone
// at dawn; the cry under the strip; the wind and the end of a window.
// Dialogs, teardown and every weather: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const ID = "poisson-d-avril-fr";
const cfg = (wx) => ({ ...only(ID), preview: { date: "2027-04-01", temperature: 14, ...wx } });
const KID = '#skyfolk-show [data-sf-actor="kid"]', READER = '#skyfolk-show [data-sf-actor="reader"]', POSTIE = '#skyfolk-show [data-sf-actor="postie"]';
const INIT = () => {
  // actors matching sel seen now: shown and on the screen
  window.__vis = (sel) => [...document.querySelectorAll(sel)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the frame an actor's body shows now
  window.__af = (a) => {
    const img = a.querySelector("img.st"), t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / parseFloat(a.style.width)) + 0;
  };
  // count each picture of the show that appears from now on (by sprite name)
  window.__seen = {};
  const watch = () => {
    const s = window.sfTest && sfTest.season && sfTest.season("poisson-d-avril-fr");
    if (!s || !s.internals) return false;
    const S = s.internals.sprites(), urls = Object.fromEntries(["cry", "paper", "postcard", "giggle"].map((k) => [S[k].url, k]));
    new MutationObserver((ms) => {
      for (const m of ms) for (const n of m.addedNodes) for (const img of n.querySelectorAll ? n.querySelectorAll("img") : []) {
        const k = urls[img.getAttribute("src")];
        if (k) window.__seen[k] = (window.__seen[k] || 0) + 1;
      }
    }).observe(document.documentElement, { subtree: true, childList: true });
    // the highest the cry has risen, px under the strip's bottom (min over the page's life)
    window.__cryTop = Infinity;
    (function f() {
      for (const img of document.querySelectorAll(`#skyfolk-show img[src="${S.cry.url}"]`)) {
        const r = __rect(img);
        if (r.width && +getComputedStyle(img.closest("[style]")).opacity !== 0) window.__cryTop = Math.min(window.__cryTop, r.top - sfTest.KEEP.bottom);
      }
      requestAnimationFrame(f);
    })();
    return true;
  };
  const t = setInterval(() => { if (watch()) clearInterval(t); }, 5);
};
const opts = (wx, extra = {}) => ({ mode: "window", cfg: cfg(wx), init: INIT, timeout: 120000, ...extra });
const seen = (p, sel, n = 1, timeout = 30000) => until(p, ({ sel, n }) => __vis(sel).length >= n, { sel, n }, timeout);
const boxes = (p, id) => p.evaluate((id) => T.decor(id).length, id);
const fishOn = (sel) => `${sel} [data-look="fish"]`;
// card fish not on the right half of their card's face
const offRight = (p) => p.evaluate(() => T.decor("fish").map((b) => __rect(b.querySelector("[data-spot]"))).filter((r) => !T.cards().some((c) => r.left >= c.l - 1 && r.right <= c.r + 1 && r.left + r.width / 2 >= c.l + c.w / 2)).length);
const cryClear = async (p) => { const v = await p.evaluate(() => [window.__cryTop, sfTest.KEEP_TOL]); assert.ok(v[0] >= -v[1], `the cry stays under the strip (${v[0]} px)`); };

describe("Poisson d'avril", () => {
  h.test("morning, sunny: the child and the reader on the cards; a fish on the reader's back; paper fish hang on the card faces, under the top edge", async (p) => {
    await seen(p, KID);
    await seen(p, READER);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, (s) => document.querySelector(s), fishOn(READER), 40000);
    await until(p, () => T.decor("fish").length >= 2, null, 40000);
    const bad = await p.evaluate(() => T.decor("fish").map((b) => __rect(b)).filter((r) => !T.cards().some((c) => r.left >= c.l - 1 && r.right <= c.r + 1 && r.top > c.t + 2 && r.top < c.t + 14)).length);
    assert.equal(bad, 0, "every fish hangs on a card face, a few px under its top edge");
    assert.equal(await offRight(p), 0, "on the right half of the face");
  }, opts({ condition: "sunny", phase: "morning" }));

  h.test("dawn: the pile of paper on a card, the child sitting beside it cutting, then a fish taped on a card", async (p) => {
    await until(p, () => T.decor("pile").length === 1, null, 20000);
    const n0 = await boxes(p, "fish");
    await until(p, (s) => __vis(s).some((a) => [12, 13].includes(__af(a))), KID, 30000);
    await until(p, (n) => T.decor("fish").length > n, n0, 40000);
  }, opts({ condition: "sunny", phase: "dawn" }));

  h.test("afternoon: the letterbox, the postie, and over two sequences the cry of a fish found", async (p) => {
    await until(p, () => T.decor("letterbox").length === 1, null, 20000);
    await seen(p, POSTIE);
    await until(p, () => (window.__seen.postcard || 0) >= 1, null, 40000);
    await until(p, () => (window.__seen.cry || 0) >= 1, null, 90000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="reader"]'), null, 40000);
    await cryClear(p);
  }, opts({ condition: "partlycloudy", phase: "afternoon" }, { timeout: 180000 }));

  h.test("dusk: the card fish come down (four at first), and the reader's fish is found", async (p) => {
    await until(p, () => T.decor("fish").length >= 4, null, 20000);
    await until(p, () => T.decor("fish").length < 4, null, 60000);
    await until(p, () => (window.__seen.cry || 0) >= 1, null, 60000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="reader"]'), null, 40000);
    await cryClear(p);
  }, opts({ condition: "cloudy", phase: "dusk" }));

  h.test("dusk on a phone: never more than 3 card fish; the cry stays under the strip", async (p) => {
    await until(p, () => T.decor("fish").length >= 1, null, 20000);
    assert.ok(await p.evaluate(() => T.decor("fish").length) <= 3);
    await until(p, () => (window.__seen.cry || 0) >= 1, null, 60000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="reader"]'), null, 40000);
    await cryClear(p);
  }, opts({ condition: "cloudy", phase: "dusk" }, { viewport: PHONE }));

  h.test("dawn on a phone, three sequences: never more than 3 card fish, each on the right half of its card", async (p) => {
    await p.evaluate(() => { window.__most = 0; window.__off = 0; setInterval(() => { window.__most = Math.max(window.__most, T.decor("fish").length); }, 50); });
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.pda && sfTest.SHOW.run.pda.turn >= 4, null, 200000);
    assert.ok(await p.evaluate(() => window.__most) <= 3, "the phone's cap");
    assert.ok(await p.evaluate(() => window.__most) >= 1, "a fish was taped");
    assert.equal(await offRight(p), 0);
  }, opts({ condition: "sunny", phase: "dawn" }, { viewport: PHONE, cfg: { ...cfg({ condition: "sunny", phase: "dawn" }), breaks: true, play_minutes: 10 }, timeout: 240000 }));

  h.test("the small hours: the reader asleep sitting on a card gets a fish on the back", async (p) => {
    await until(p, (s) => __vis(s).some((a) => __af(a) === 11), READER, 30000);
    await until(p, (s) => document.querySelector(s), fishOn(READER), 40000);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("the evening: the last fish is found and kept on a card", async (p) => {
    await seen(p, READER);
    const n0 = await boxes(p, "fish");
    await until(p, () => (window.__seen.cry || 0) >= 1, null, 40000);
    await until(p, (n) => T.decor("fish").length > n, n0, 40000);
  }, opts({ condition: "clear-night", phase: "night", rising: false }));

  h.test("rain: the fish goes on top of the umbrella; the shoal of paper fish swims across", async (p) => {
    const above = await (await until(p, (s) => {
      const a = document.querySelector(s), f = a && a.querySelector('[data-look="fish"]');
      return f ? __rect(f).bottom < __rect(a).top : false;
    }, READER, 60000)).jsonValue();
    assert.ok(above, "over the reader's head, on the umbrella");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="shoal"]'), null, 90000);
    // the shoal swims head first: its sprite faces right, mirrored when it travels left
    const way = await p.evaluate(async () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="shoal"]'), x0 = __rect(a).left;
      await T.sleep(1500);
      return { dx: __rect(a).left - x0, facing: /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1 };
    });
    assert.ok(Math.abs(way.dx) > 5, "it moves");
    assert.equal(Math.sign(way.dx), way.facing, "facing the way it swims");
  }, opts({ condition: "rainy", phase: "morning" }, { timeout: 150000 }));

  h.test("no cards: the child and the reader stroll along the bottom edge, and the fish is still pressed on", async (p) => {
    await seen(p, READER);
    assert.equal(await p.evaluate((s) => "sfFixed" in document.querySelector(s).dataset, READER), true, "fixed to the screen");
    await until(p, (s) => document.querySelector(s), fishOn(READER), 40000);
  }, opts({ condition: "sunny", phase: "morning" }, { query: { tiles: "0" } }));

  h.test("wind: a card fish blows away; when the window ends no fish and no copy of one is left", async (p) => {
    await until(p, () => T.decor("fish").length >= 1, null, 20000);
    const urls = await p.evaluate(() => { const S = sfTest.season("poisson-d-avril-fr").internals.sprites(); return [0, 1, 2, 3, 4].map((i) => S[`cardFish${i}`].url); });
    await until(p, (u) => [...document.querySelectorAll("#skyfolk-show > div img")].some((i) => u.includes(i.getAttribute("src"))), urls, 30000);
    await until(p, () => !sfTest.SHOW.run, null, 90000);
    await until(p, () => T.decor("fish").length === 0, null, 5000);
    assert.equal(await p.evaluate((u) => [...document.querySelectorAll("img")].filter((i) => u.includes(i.getAttribute("src"))).length, urls), 0, "no card fish anywhere");
  }, opts({ condition: "windy", phase: "afternoon" }, { cfg: { ...cfg({ condition: "windy", phase: "afternoon" }), ...rhythm(0.25) }, timeout: 150000 }));

  h.test("a scroll during a press: the pass hops out and the card fish fade", async (p) => {
    await until(p, (s) => document.querySelector(s), fishOn(READER), 40000);
    await until(p, () => T.decor("fish").length >= 1, null, 20000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, (s) => __vis(s).length === 0, `${KID}, ${READER}`, 10000);
    await until(p, () => { const g = document.querySelector('[data-sf-decor="fish"]'); return !g || +getComputedStyle(g.parentNode).opacity < 0.5 || +getComputedStyle(g).opacity < 0.5; }, null, 10000);
  }, opts({ condition: "sunny", phase: "morning" }));
});
