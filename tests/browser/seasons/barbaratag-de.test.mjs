// Barbaratag on the mock dashboard: the twigs cut and stood in the vase, no
// twig in two places at once, a scroll in mid-cut, the vase with its bare
// twigs really on the page at 1280 and 390 px, the tags, the jug poured and
// set down at dusk and in the small hours, one bud at night, a change of the
// part of day in one window, the figure whole on a phone, the bottom edge
// without cards and the real date. Dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "barbaratag-de";
const cfg = (condition, phase, extra = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...extra } });
// In the page: what the window and the tree show now (null without them).
const install = (p) => p.evaluate(() => {
  const one = (id, sel) => T.decor(id).flatMap((g) => [...g.querySelectorAll(sel)]).pop() || null;
  window.__win = () => {
    const v = one("barbara-window", "[data-vase]"), t = one("barbara-window", "[data-twigs]"), g = one("barbara-window", "[data-tags]"), s = one("barbara-window", "[data-sky]");
    return t && { jug: one("barbara-window", "[data-jug]") ? 1 : 0, water: +v.dataset.vase, twigs: +t.dataset.twigs, bud: +t.dataset.bud, tags: +g.dataset.tags, sky: s.dataset.sky };
  };
  window.__tree = () => { const t = one("barbara-tree", "[data-tree]"); return t && +t.dataset.tree; };
  // What the hands hold: [[thing, its frame]] (the weather's wear left out).
  window.__hands = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="gardener"] [data-look]')].filter((e) => ["bunch", "jug", "tag", "held"].includes(e.dataset.look)).map((e) => [e.dataset.look, +e.dataset.f]);
  // From now on, every state the page passes through (a change is one task, so an observer sees each): window.__log.
  window.__log = [];
  let last = "";
  const note = () => {
    const w = __win();
    if (!w) return;
    const s = { ...w, tree: __tree(), hands: __hands() }, k = JSON.stringify(s);
    if (k !== last) { last = k; __log.push(s); }
  };
  new MutationObserver(note).observe(document.documentElement, { childList: true, subtree: true });
  note();
  // The vase with bare twigs as it stands on the page: drawn, not faded, inside the screen.
  window.__heart = () => ["[data-window]", "[data-vase]", "[data-twigs]"].map((sel) => {
    const el = one("barbara-window", sel);
    if (!el) return false;
    const r = el.getBoundingClientRect(), img = el.querySelector("img");
    let op = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) op *= parseFloat(getComputedStyle(n).opacity);
    return img.complete && img.naturalWidth > 0 && r.width >= 50 && r.height >= 50 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && op > 0.9;
  });
});
const win = (p, want, ms = 45000) => until(p, (want) => { const w = window.__win && __win(); return w && Object.entries(want).every(([k, v]) => w[k] === v); }, want, ms);
const log = (p) => p.evaluate(() => __log);
// Of the three twigs, those off the tree are in the vase or in the one bunch in the hands, at every moment.
const oneThing = (states) => {
  for (const s of states) assert.ok(s.hands.length <= 1, `one thing in the hands: ${JSON.stringify(s)}`);
  for (const s of states) if (s.tree != null && s.tags === 0) {
    const inHand = s.hands.filter(([k]) => k === "bunch").reduce((n, [, f]) => n + f + 1, 0);
    if (s.hands.length || s.twigs === 3) assert.equal(s.twigs + inHand, s.tree, `no twig twice: ${JSON.stringify(s)}`);
  }
};
const state = (p) => p.evaluate(() => __win());
const heart = async (p) => {
  await win(p, { twigs: 3 });
  await until(p, () => __heart().every(Boolean), null, 10000);
  assert.deepEqual(await p.evaluate(() => __heart()), [true, true, true], "window, vase and twigs on the page");
};

describe("barbaratag-de", () => {
  h.test("the morning: three twigs leave the tree and stand in the vase", async (p) => {
    await install(p);
    await win(p, { twigs: 0, water: 2 }, 20000);
    assert.equal(await p.evaluate(() => __tree()), 0, "the tree still has its three");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="gardener"] [data-look="bunch"]'), null, 30000);
    await heart(p);
    assert.equal(await p.evaluate(() => __tree()), 3, "all three cut");
    assert.equal((await state(p)).tags, 0);
    const seen = await log(p);
    oneThing(seen);
    // the bunch grows twig by twig at the tree, shrinks twig by twig at the vase, and is gone with the third
    assert.deepEqual(seen.map((s) => s.hands.length ? s.hands[0][1] + 1 : 0).filter((n, i, l) => n !== l[i - 1]), [0, 1, 2, 3, 2, 1, 0]);
    assert.deepEqual(seen.at(-1).hands, [], "empty hands once the third twig stands in the vase");
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 120000 });

  h.test("the morning at 390 px: the heart on the page; the figure, the window and the tree stay whole", async (p) => {
    await install(p);
    await win(p, { twigs: 0 }, 20000);
    const bad = await p.evaluate(async () => {
      const out = [], t0 = performance.now();
      let seen = 0;
      while (performance.now() - t0 < 25000 && !(__win().twigs === 3 && seen > 20)) {
        for (const a of document.querySelectorAll('#skyfolk-show [data-sf-actor="gardener"]')) {
          if (parseFloat(getComputedStyle(a).opacity) <= 0.5) continue;
          seen++;
          const r = a.getBoundingClientRect();
          if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight) out.push(`gardener ${Math.round(r.left)}..${Math.round(r.right)}`);
        }
        for (const el of [...T.decor("barbara-window"), ...T.decor("barbara-tree")].flatMap((g) => [...g.querySelectorAll("[data-window], [data-tree]")])) {
          const r = el.getBoundingClientRect();
          if (r.width && (r.left < 0 || r.right > innerWidth)) out.push(`prop ${Math.round(r.left)}..${Math.round(r.right)}`);
        }
        await new Promise((r) => setTimeout(r, 100));
      }
      if (seen <= 20) out.push("the gardener was not seen");
      return [...new Set(out)];
    });
    assert.deepEqual(bad, []);
    await heart(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "morning"), timeout: 120000 });

  h.test("the afternoon: the heart on the page, then a tag on each twig", async (p) => {
    await install(p);
    await win(p, { twigs: 3, tags: 0 }, 20000);
    await heart(p);
    await win(p, { tags: 3 });
  }, { mode: "window", cfg: cfg("cloudy", "afternoon"), timeout: 90000 });

  h.test("the night at 390 px: the dark window, the heart, one bud swells", async (p) => {
    await install(p);
    await win(p, { twigs: 3, bud: 0, sky: "stars" }, 20000);
    await heart(p);
    await win(p, { bud: 1 });
  }, { mode: "window", viewport: PHONE, cfg: cfg("clear-night", "night"), timeout: 90000 });

  // The jug: tipped (frame 1) while the water rises, then on the floor and out of the hands.
  const poured = (seen, level) => {
    oneThing(seen);
    assert.ok(seen.some((s) => s.hands.some(([k, f]) => k === "jug" && f === 1)), "a jug is tipped over the vase");
    for (const s of seen) {
      const jugs = s.jug + s.hands.filter(([k]) => k === "jug").length;
      assert.ok(jugs <= 1, "one jug, in the hands or on the floor");
      if (s.water > level) assert.equal(jugs, 1, "it does not vanish");
    }
  };
  h.test("dusk: the vase is topped up from a jug, which is set down before the step back", async (p) => {
    await install(p);
    await win(p, { water: 1, twigs: 3, tags: 3, jug: 0 }, 20000);
    await win(p, { water: 2, jug: 1 });
    assert.deepEqual(await p.evaluate(() => __hands()), [], "empty hands");
    poured(await log(p), 1);
  }, { mode: "window", cfg: cfg("cloudy", "dusk"), timeout: 90000 });

  h.test("the small hours: no twigs in yet, the empty vase is filled, the jug set down, the tree is whole", async (p) => {
    await install(p);
    await win(p, { water: 0, twigs: 0 }, 20000);
    assert.equal(await p.evaluate(() => __tree()), 0);
    await win(p, { water: 2, twigs: 0, jug: 1 });
    assert.deepEqual(await p.evaluate(() => __hands()), [], "empty hands");
    poured(await log(p), 0);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("a scroll in mid-cut: no twig grows back, the rest is cut and all three stand in the vase", async (p) => {
    await install(p);
    // scrolled in the page the moment the second twig is off
    await p.evaluate(() => new Promise((ok) => {
      const o = new MutationObserver(() => { if (__tree() === 2) { o.disconnect(); ok(T.scrollBy(4)); } });
      o.observe(document.documentElement, { childList: true, subtree: true });
    }));
    await win(p, { twigs: 3 }, 60000);
    const seen = await log(p), cuts = seen.map((s) => s.tree).filter((n) => n != null);
    assert.ok(cuts.every((n, i) => !i || n >= cuts[i - 1]), `the tree: ${cuts}`);
    assert.equal(cuts.at(-1), 3);
    assert.ok(seen.some((s) => s.tree === 2 && s.twigs === 0 && !s.hands.length), "the scroll did send the figure off in mid-cut");
    oneThing(seen);
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 120000 });

  h.test("the part of day changes with the bunch in the hands: the next scene opens without it", async (p) => {
    await install(p);
    await until(p, () => __hands().some(([k]) => k === "bunch"), null, 30000);
    await p.evaluate(() => wb.setPreview({ condition: "cloudy", phase: "afternoon" }));
    await win(p, { twigs: 3, tags: 1 }, 60000);
    assert.equal(await p.evaluate(() => __tree()), null, "the tree is gone");
    const seen = await log(p);
    oneThing(seen);
    assert.ok(seen.filter((s) => s.tags || s.hands.some(([k]) => k === "tag")).every((s) => s.twigs === 3 && !s.hands.some(([k]) => k === "bunch")), "no twig in the hands beside the tags");
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 120000 });

  h.test("no cards: the vase with its twigs carried along the bottom edge", async (p) => {
    await until(p, () => {
      const v = document.querySelector('#skyfolk-show [data-sf-actor="gardener"] [data-look="held"]');
      if (!v) return false;
      const r = v.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.width > 0 && innerHeight - r.bottom < 60;
    }, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("barbara-window").length), 0, "no window without a card");
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "afternoon"), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  for (const [date, want] of [["2027-12-03", false], ["2027-12-04", true], ["2027-12-05", false]]) {
    h.test(`on its real date (this show alone): ${date} ${want ? "plays" : "nothing"}`, async (p) => {
      const got = await p.evaluate(() => { const b = sfTest.seasonFor(wb); return b ? [b.id, b.part] : null; });
      assert.deepEqual(got, want ? [ID, "day"] : null);
      if (want) await until(p, () => T.decor("barbara-window").length, null, 20000);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  }
});
