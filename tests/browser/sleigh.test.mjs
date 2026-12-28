// The sleigh helper family (src/helpers/sleigh.js) on a real page, through
// the test-only show that uses it (tests/fixtures/seasons/test-tree-sleigh.js,
// the fixtures build):
//   - the bringer (a plain stand-in figure) walks the card tops, card-tied,
//     stops at the show's baskets and fills them; it needs no sleigh (the
//     lead-up has none); a scroll hops it out and fades the baskets;
//   - on the day it walks to a stop the show placed at the tree's foot,
//     with no picture of the family's, and waits there while the show's
//     own beat (a second figure of the cast taking a present) is awaited;
//   - the sleigh is fixed to the screen (data-sf-fixed), stays under the
//     weather strip all the way, its glow and trail too, and keeps flying
//     through a scroll; the gifts it drops land on card tops, card-tied;
//   - the far sleigh of the afterglow is small and fixed too;
//   - nothing is left when the window ends;
//   - screenshots show the bringer and the sleigh with its reindeer.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, decodePng } from "./lib/browser.mjs";
import { SRC } from "./lib/conformance.mjs";
import { LATER, until } from "./lib/helpers.mjs";

const h = harness();
const ID = "test-tree-sleigh";
const O = { query: { src: SRC }, mode: "inner", timeout: 150000 };
const CLEAR_DAY = { condition: "sunny", phase: "afternoon" };

// In the page: no automatic windows; the weather w; then one window of the
// part (ms long: one sequence with 1). Page helpers for the checks below.
const play = (p, part, w, ms = 600000) => p.evaluate(async ([id, part, w, ms]) => {
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => ms;
  wb.setPreview(w);
  await T.until(T.decorSettled, 30000, 50);
  T.actor = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
  T.zoneHits = () => {
    const s = __rect(wb.shadowRoot.querySelector("ha-card"));
    return sfTest.zoneHits(sfTest.showRects(__rect), { bottom: Math.max(56, s.bottom), under: Infinity, strip: { left: s.left, top: s.top, right: s.right, bottom: s.bottom } }, innerWidth).map((x) => `${x.why}:${x.kind}:${x.name}`);
  };
  T.done = false;
  wb.playSeasonal(`${id}:${part}`).then(() => { T.done = true; });
}, [ID, part, w, ms]);
// Pause the actor's animations, count the pixels of its screenshot that
// pass ok([r, g, b]), and let it go on. Given a list of tests, it counts each
// on the same screenshot, so a moving actor is measured at one place.
async function actorPixels(p, name, ok) {
  const r = await p.evaluate((n) => {
    const a = T.actor(n);
    if (!a) return null;
    T.paused = [a, ...a.querySelectorAll("*")].flatMap((e) => e.getAnimations());
    T.paused.forEach((x) => x.pause());
    const q = __rect(a);
    return { x: q.left, y: q.top, w: q.width, h: q.height };
  }, name);
  if (!r) return Array.isArray(ok) ? ok.map(() => -1) : -1;
  const x = Math.max(0, r.x), y = Math.max(0, r.y), w = Math.min(r.w, 1280 - x), hh = Math.min(r.h, 800 - y);
  const img = decodePng(await p.screenshot({ clip: { x, y, width: Math.ceil(w), height: Math.ceil(hh) } }));
  await p.evaluate(() => T.paused.forEach((a) => a.play()));
  const oks = Array.isArray(ok) ? ok : [ok], n = oks.map(() => 0);
  for (let j = 0; j < img.height; j++) for (let i = 0; i < img.width; i++) { const c = img.px(i, j); oks.forEach((f, k) => { if (f(c)) n[k]++; }); }
  return Array.isArray(ok) ? n : n[0];
}
const near = (want, tol = 40) => ([r, g, b]) => Math.abs(r - want[0]) + Math.abs(g - want[1]) + Math.abs(b - want[2]) <= tol;

describe("the bringer", () => {
  h.test("the lead-up: it walks on card tops (card-tied), stops at the show's baskets and fills them, with no sleigh at all; nothing in the keep-clear zone", async (p) => {
    await play(p, "lead", CLEAR_DAY, 1);
    const r = await p.evaluate(async () => {
      const out = { walking: 0, off: 0, tied: true, sleigh: false, hits: new Set(), filled: 0 };
      await T.until(() => T.actor("bringer"), 30000, 20);
      while (!T.done) {
        const a = T.actor("bringer");
        if (T.actor("sleigh") || T.actor("sleigh-far")) out.sleigh = true;
        if (a) {
          out.tied = out.tied && "sfTied" in a.dataset;
          const q = __rect(a), x = q.left + q.width / 2, walk = a.querySelector("img.st").getAnimations().length > 0;
          if (walk && q.bottom > 0 && q.bottom < innerHeight) {
            out.walking++;
            if (!T.cards().some((c) => q.bottom >= c.t - 1 && q.bottom <= c.t + 3 && x >= c.l - 1 && x <= c.r + 1)) out.off++;
          }
        }
        for (const x of T.zoneHits()) out.hits.add(x);
        out.filled = Math.max(out.filled, document.querySelectorAll('[data-sf-decor="tts-baskets"] [data-stop="filled"]').length);
        await T.sleep(50);
      }
      return { ...out, hits: [...out.hits] };
    });
    assert.ok(r.walking > 20, `${r.walking} walking samples`);
    assert.ok(r.off <= Math.max(2, r.walking * 0.05), `feet on a card top while walking (${r.off} of ${r.walking} off: the mock's cards move now and then)`);
    assert.equal(r.tied, true, "card-tied");
    assert.ok(r.filled >= 1, "a basket filled");
    assert.equal(r.sleigh, false, "no sleigh in the lead-up: the bringer needs none");
    assert.deepEqual(r.hits, []);
  }, O);

  h.test("a scroll hops it out at once and fades the baskets; it comes back for a new pass", async (p) => {
    await play(p, "lead", CLEAR_DAY);
    await until(p, () => T.actor("bringer") && document.querySelector('[data-sf-decor="tts-baskets"] [data-stop]') && +getComputedStyle(T.actor("bringer")).opacity > 0.9, null, LATER);
    const r = await p.evaluate(async () => {
      const a = T.actor("bringer"), t0 = await T.scrollBy(120);
      let gone = null, low = 1;
      while (performance.now() - t0 < 700) {
        low = Math.min(low, T.capOpacity());
        if (gone === null && (!a.isConnected || +getComputedStyle(a).opacity < 0.05)) gone = performance.now() - t0;
        await T.sleep(5);
      }
      const back = await T.until(() => T.actor("bringer") && T.actor("bringer") !== a, 45000);
      return { gone, low, back: !!back };
    });
    assert.ok(r.gone !== null && r.gone < 600, `hopped out in ${r.gone} ms`);
    assert.ok(r.low < 0.05, "the baskets faded");
    assert.equal(r.back, true, "a new pass");
  }, O);

  h.test("the day: it walks to a stop the show placed at the tree's foot (no picture of the family's) and waits there while the show's own beat plays: a second figure, of the same cast, takes a present from it in person", async (p) => {
    await play(p, "day", CLEAR_DAY);
    const r = await p.evaluate(async () => {
      const box = () => { const b = document.querySelector('[data-sf-decor="tree-under"] .db'); return b ? __rect(b) : null; };
      await T.until(() => T.actor("receiver"), 90000, 20);
      const out = { xs: [], at: null, foot: null, gifts: 0, tied: false, sameCard: false };
      const a = T.actor("bringer"), k = T.actor("receiver");
      if (!a || !k) return out;
      const q = __rect(a), u = box();
      out.foot = u && { l: u.left, r: u.right, b: u.bottom };
      out.at = { x: q.left + q.width / 2, b: q.bottom };
      out.tied = "sfTied" in k.dataset;
      out.sameCard = !!u && T.cards().some((c) => Math.abs(q.bottom - c.t) <= 3 && u.left >= c.l - 1 && u.right <= c.r + 1 && out.at.x >= c.l && out.at.x <= c.r);
      while (k.isConnected && +getComputedStyle(k).opacity > 0.05) {
        out.xs.push(Math.round(__rect(a).left));
        out.gifts = Math.max(out.gifts, document.querySelectorAll('[data-sf-decor="tree-under"] [data-under]').length);
        await T.sleep(40);
      }
      return out;
    });
    assert.ok(r.at && r.foot, "the second figure came while the bringer was there");
    assert.ok(r.sameCard, `on the card of the tree's foot (${JSON.stringify(r)})`);
    assert.ok(Math.abs(r.at.x - (r.foot.l + r.foot.r) / 2) < 60, `beside the presents (${r.at.x} by ${r.foot.l}–${r.foot.r})`);
    assert.ok(r.xs.length > 5 && r.xs.every((x) => Math.abs(x - r.xs[0]) <= 1), "the bringer waits while the show's beat plays (awaited)");
    assert.equal(r.tied, true, "the second figure is one of the cast: card-tied, hopped out with it");
    assert.equal(r.gifts, 4, "one more present under the tree");
  }, O);

  h.test("the screenshot shows the figure (its coat)", async (p) => {
    await play(p, "lead", CLEAR_DAY);
    await until(p, () => T.actor("bringer") && +getComputedStyle(T.actor("bringer")).opacity > 0.99 && __rect(T.actor("bringer")).top > 60, null, LATER);
    const coat = await actorPixels(p, "bringer", near([0x5a, 0x8f, 0xd6]));
    assert.ok(coat > 40, `${coat} coat pixels`);
  }, O);
});

describe("the sleigh", () => {
  h.test("at night: fixed to the screen, under the strip all the way (its glow and trail too), flying on through a scroll; its gifts land on card tops, card-tied", async (p) => {
    await play(p, "day", { condition: "clear-night", phase: "night" });
    await until(p, () => T.actor("sleigh"), null, 90000);
    const r = await p.evaluate(async () => {
      const s = T.actor("sleigh"), out = { fixed: "sfFixed" in s.dataset, hits: new Set(), xs: [], gifts: [] };
      let i = 0;
      while (s.isConnected) {
        for (const x of T.zoneHits()) out.hits.add(x);
        out.xs.push(__rect(s).left);
        if (i++ === 6) T.scrollBy(80);
        for (const g of document.querySelectorAll('#skyfolk-show [data-sf-actor="gift"]')) out.gifts.push("sfTied" in g.dataset);
        await T.sleep(60);
      }
      // the gifts that landed: on a card top
      const landed = await T.until(() => {
        const gs = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="gift"]')].filter((g) => !g.getAnimations().some((a) => a.playState === "running" && a.effect.getKeyframes().some((k) => /translate/.test(k.transform || ""))));
        return gs.length ? gs.map((g) => __rect(g)) : null;
      }, 3000);
      out.onCards = landed ? landed.every((q) => T.cards().some((c) => Math.abs(q.bottom - c.t) <= 3 && q.left + q.width / 2 >= c.l && q.left + q.width / 2 <= c.r)) : null;
      return { ...out, hits: [...out.hits] };
    });
    assert.equal(r.fixed, true, "data-sf-fixed");
    assert.deepEqual(r.hits, [], "nothing in the keep-clear zone, glow and trail included");
    const steps = r.xs.slice(1).map((x, i) => Math.sign(x - r.xs[i])), dir = Math.sign(r.xs.at(-1) - r.xs[0]);
    assert.ok(dir !== 0 && steps.every((d) => d === dir || d === 0), "it crosses the screen one way, the scroll changing nothing");
    assert.ok(r.gifts.every(Boolean), "what it drops is card-tied");
    if (r.onCards !== null) assert.equal(r.onCards, true, "gifts on card tops");
  }, O);

  h.test("the screenshot shows the sleigh, its rider and the reindeer", async (p) => {
    // A gift that has just left the sleigh falls in front of it and hides its
    // body for a moment: not drawn here (the test above looks at the gifts).
    await p.addStyleTag({ content: '[data-sf-actor="gift"] { visibility: hidden !important; }' });
    await play(p, "day", CLEAR_DAY);
    await until(p, () => { const s = T.actor("sleigh"); if (!s) return false; const q = __rect(s); return q.left > 100 && q.right < innerWidth - 100; }, null, 90000);
    const [deer, body] = await actorPixels(p, "sleigh", [near([0x8b, 0x5a, 0x2e]), near([0xd6, 0x3a, 0x33])]);
    assert.ok(deer > 80, `${deer} reindeer pixels`);
    // 52 as drawn; the tilt blends its edges, down to 26 at some places of the arc
    assert.ok(body > 15, `${body} sleigh-body pixels`);
  }, O);

  h.test("the afterglow: the far sleigh, small and fixed to the screen; when the window ends nothing of the family is left", async (p) => {
    await play(p, "after", CLEAR_DAY, 1);
    await until(p, () => T.actor("sleigh-far"), null, LATER);
    const r = await p.evaluate(() => { const s = T.actor("sleigh-far"); return { fixed: "sfFixed" in s.dataset, w: s.offsetWidth, hits: T.zoneHits() }; });
    assert.deepEqual(r, { fixed: true, w: 50, hits: [] });
    await until(p, () => T.done, null, 60000);
    const left = await p.evaluate(async () => {
      await T.until(() => !T.stage() && !document.querySelector('[data-sf-decor="tts-baskets"]'), 10000);
      return { stage: !!T.stage(), baskets: !!document.querySelector('[data-sf-decor="tts-baskets"]'), run: __count_by("run") };
    });
    assert.deepEqual(left, { stage: false, baskets: false, run: 0 });
  }, O);
});
