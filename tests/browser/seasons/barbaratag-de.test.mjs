// Barbaratag on the mock dashboard: the twigs cut and stood in the vase one a
// sequence, no twig in two places at once, a scroll in mid-cut, never two
// windows or trees after a scroll, the tree clear of the window, the vase with
// its bare twigs really on the page at 1280 and 390 px, the tags, the jug at
// dusk and in the small hours, one bud at night, the quiet sequences after the
// last step, the weather behind the glass and on the figure, a change of the
// part of day in one window, the bottom edge without cards and the real date.
// Dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "barbaratag-de";
const cfg = (condition, phase, extra = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...extra } });
// In the page: what the window and the tree show now (null without them).
const install = (p) => p.evaluate(() => {
  // Every window (or tree) on the page counts: more than one is a fault, noted in window.__two.
  const groups = (id) => [...document.querySelectorAll(`[data-sf-decor="${id}"]`)];
  window.__two = [];
  window.__count = () => { const n = ["barbara-window", "barbara-tree"].map((id) => groups(id).length); if (n.some((k) => k > 1)) __two.push(n.join(" windows, ") + " trees"); return n; };
  const one = (id, sel) => T.decor(id).flatMap((g) => [...g.querySelectorAll(sel)]).pop() || null; // (a cross-fade keeps the old picture under the new one in the one group)
  window.__win = () => {
    const v = one("barbara-window", "[data-vase]"), t = one("barbara-window", "[data-twigs]"), g = one("barbara-window", "[data-tags]"), s = one("barbara-window", "[data-sky]");
    return t && { water: +v.dataset.vase, twigs: +t.dataset.twigs, bud: +t.dataset.bud, tags: +g.dataset.tags, sky: s.dataset.sky };
  };
  window.__tree = () => { const t = one("barbara-tree", "[data-tree]"); return t && +t.dataset.tree; };
  // What the hands hold: [[thing, its frame]] (the weather's wear left out).
  window.__hands = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="gardener"] [data-look]')].filter((e) => ["bunch", "jug", "tag", "held"].includes(e.dataset.look)).map((e) => [e.dataset.look, +e.dataset.f]);
  // From now on, every state the page passes through (a change is one task, so an observer sees each): window.__log.
  window.__log = [];
  let last = "";
  const note = () => {
    __count();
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
    return img.complete && img.naturalWidth > 0 && r.width >= 50 && r.height >= 44 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && op > 0.9;
  });
});
const win = (p, want, ms = 100000) => until(p, (want) => { const w = window.__win && __win(); return w && Object.entries(want).every(([k, v]) => w[k] === v); }, want, ms);
const log = async (p) => {
  assert.deepEqual(await p.evaluate(() => __two), [], "one window and one tree at any time");
  return p.evaluate(() => __log);
};
const setSky = (p, preview) => p.evaluate((v) => wb.setPreview(v), preview);
// Of the three twigs, those off the tree are in the vase or in the one bunch in the hands, at every moment.
const oneThing = (states) => {
  for (const s of states) assert.ok(s.hands.length <= 1, `one thing in the hands: ${JSON.stringify(s)}`);
  for (const s of states) if (s.tree != null && s.tags === 0 && !s.hands.some(([k]) => k === "tag")) { // (from the afternoon the tree fades away)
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
    await win(p, { twigs: 0, water: 3 }, 20000);
    assert.equal(await p.evaluate(() => __tree()), 0, "the tree still has its three");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="gardener"] [data-look="bunch"]'), null, 30000);
    await heart(p);
    assert.equal(await p.evaluate(() => __tree()), 3, "all three cut");
    assert.equal((await state(p)).tags, 0);
    const seen = await log(p);
    oneThing(seen);
    // one twig a sequence: cut, carried, stood in the vase, three times
    assert.deepEqual(seen.map((s) => s.hands.length ? s.hands[0][1] + 1 : 0).filter((n, i, l) => n !== l[i - 1]), [0, 1, 0, 1, 0, 1, 0]);
    assert.deepEqual(seen.map((s) => s.tree).filter((n, i, l) => n !== l[i - 1]), [0, 1, 2, 3], "the tree gives them one by one");
    assert.deepEqual(seen.at(-1).hands, [], "empty hands once the third twig stands in the vase");
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 180000 });

  h.test("the morning at 390 px: the heart on the page; the figure, the window and the tree stay whole", async (p) => {
    await install(p);
    await win(p, { twigs: 0 }, 20000);
    const bad = await p.evaluate(async () => {
      const out = [], t0 = performance.now();
      let seen = 0;
      while (performance.now() - t0 < 90000 && !(__win().twigs === 3 && seen > 20)) {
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
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "morning"), timeout: 180000 });

  h.test("the afternoon: the heart on the page, then a tag on two of the twigs", async (p) => {
    await install(p);
    await win(p, { twigs: 3, tags: 0 }, 20000);
    await heart(p);
    await win(p, { tags: 2 });
    const seen = await log(p);
    oneThing(seen);
    assert.deepEqual(seen.map((s) => s.tags).filter((n, i, l) => n !== l[i - 1]), [0, 1, 2], "one by one");
    for (const [i, s] of seen.entries()) if (i && s.tags > seen[i - 1].tags) assert.deepEqual(seen[i - 1].hands, [["tag", 0]], "it was in the hand before");
    // the steps are done: the next sequences are quiet, the same person comes back and nothing is undone
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="gardener"]'), null, 30000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="gardener"]'), null, 30000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="gardener"]'), null, 40000);
    assert.deepEqual((await log(p)).slice(seen.length).filter((s) => s.tags !== 2 || s.hands.length), []);
  }, { mode: "window", cfg: cfg("cloudy", "afternoon"), timeout: 180000 });

  h.test("the night at 390 px: the dark window, the heart, one bud swells", async (p) => {
    await install(p);
    await win(p, { twigs: 3, bud: 0, sky: "stars" }, 20000);
    await heart(p);
    await win(p, { bud: 1 });
    await win(p, { bud: 2, twigs: 3, tags: 2 });
  }, { mode: "window", viewport: PHONE, cfg: cfg("clear-night", "night"), timeout: 180000 });

  // The water rises only while a tipped jug is held over the vase; the jug goes away in the hands.
  const poured = (seen) => {
    oneThing(seen);
    const rises = seen.filter((s, i) => i && s.water > seen[i - 1].water);
    assert.ok(rises.length, "the water rises");
    for (const s of rises) assert.deepEqual(s.hands, [["jug", 1]], "from a tipped jug");
    assert.ok(seen.slice(seen.indexOf(rises.at(-1))).some((s) => s.hands.some(([k, f]) => k === "jug" && f === 0)), "upright again, carried away");
  };
  const jugUp = (p) => until(p, () => __hands().some(([k, f]) => k === "jug" && f === 0), null, 10000);
  h.test("dusk: the vase is topped up from a jug, before a dark window", async (p) => {
    await install(p);
    await win(p, { water: 2, twigs: 3, tags: 2, sky: "greyDark" }, 20000);
    await win(p, { water: 3 });
    await jugUp(p);
    poured(await log(p));
  }, { mode: "window", cfg: cfg("cloudy", "dusk"), timeout: 180000 });

  h.test("the small hours: no twigs in yet, the empty vase is filled in two trips, the tree is whole", async (p) => {
    await install(p);
    await win(p, { water: 0, twigs: 0 }, 20000);
    assert.equal(await p.evaluate(() => __tree()), 0);
    await win(p, { water: 1 });
    await until(p, () => !__hands().length, null, 30000);
    assert.equal((await state(p)).water, 1, "half full between the trips");
    await win(p, { water: 3, twigs: 0 });
    await jugUp(p);
    poured(await log(p));
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 180000 });

  for (const [name, viewport] of [["1280", undefined], ["390", PHONE]]) {
    h.test(`the window's card scrolled away for a sequence and back, at ${name} px: one window, one tree, both on one card`, async (p) => {
      await install(p);
      const place = () => p.evaluate(() => {
        const at = (id) => T.decor(id).map((b) => b.getBoundingClientRect()).filter((r) => r.width).map((r) => ({ l: r.left, r: r.right, b: Math.round(r.bottom) }));
        return { groups: __count(), win: at("barbara-window"), tree: at("barbara-tree") };
      });
      const check = (q, when) => {
        assert.deepEqual(q.groups.map((n) => Math.min(n, 1)), q.groups, `${when}: ${JSON.stringify(q)}`);
        assert.equal(q.win.length, 1, `${when}: one window with a box`);
        assert.ok(q.tree.length <= 1, `${when}: one tree at most`);
        if (q.tree[0]) {
          assert.ok(Math.max(q.tree[0].l - q.win[0].r, q.win[0].l - q.tree[0].r) >= 56, `${when}: garden between them: ${JSON.stringify(q)}`);
          assert.ok(Math.abs(q.tree[0].b - q.win[0].b) <= 2, `${when}: on one card`);
        }
      };
      const shows = () => until(p, () => T.decor("barbara-window").some((b) => b.getBoundingClientRect().width), null, 40000);
      await shows();
      check(await place(), "at first");
      for (const [dy, when] of [[700, "scrolled away"], [-700, "scrolled back"], [700, "away again"]]) {
        await p.evaluate((dy) => T.scrollBy(dy), dy);
        await until(p, () => !T.decor("barbara-window").some((b) => b.getBoundingClientRect().width), null, 10000); // its card left the screen
        await shows();
        check(await place(), when);
      }
      await log(p);
    }, { mode: "window", viewport, cfg: cfg("cloudy", "morning"), query: { demo: "home" }, timeout: 240000 });
  }

  h.test("the tree and the one who cuts keep clear of the window, wherever it ended up", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const box = (e) => { const q = e && e.getBoundingClientRect(); return q && q.width ? { l: q.left, r: q.right } : null; };
      const t0 = performance.now(), out = { cuts: 0, near: [] };
      while (performance.now() - t0 < 60000 && out.cuts < 5) {
        await new Promise((r) => setTimeout(r, 100));
        const w = box(T.decor("barbara-window")[0]), t = box(T.decor("barbara-tree")[0]), a = document.querySelector('#skyfolk-show [data-sf-actor="gardener"]');
        if (!w || !t || !a) continue;
        const gap = (m, n) => Math.max(m.l - n.r, n.l - m.r), body = box(a), at = gap(t, body) < 4 && gap(t, body) > -30;
        if (gap(w, t) < 56) out.near.push(`tree ${Math.round(gap(w, t))}`);
        if (__tree() === 0 && at) { out.cuts++; if (gap(w, body) < 8) out.near.push(`person ${Math.round(gap(w, body))}`); }
      }
      return out;
    });
    assert.ok(r.cuts >= 5, "seen at the tree");
    assert.deepEqual(r.near, []);
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "morning"), query: { demo: "home" }, timeout: 120000 });

  const umbrella = () => { const u = document.querySelector('#skyfolk-show [data-sf-actor="gardener"] [data-look="umbrella"]'); return u ? getComputedStyle(u).visibility : null; };
  h.test("a rainy morning: the umbrella is up at the tree and put away at the window; the rain falls outside the glass", async (p) => {
    await install(p);
    await until(p, umbrella, null, 30000);
    assert.equal(await p.evaluate(umbrella), "visible", "up on the way to the tree");
    // the moment the twig stands in the vase
    const at = p.evaluate((src) => new Promise((ok) => {
      const u = eval(`(${src})`), o = new MutationObserver(() => { if (__win() && __win().twigs === 1) { o.disconnect(); ok(u()); } });
      o.observe(document.documentElement, { childList: true, subtree: true });
    }), String(umbrella));
    assert.equal(await at, "hidden", "put away at the window");
    assert.equal(await p.evaluate(() => T.decor("barbara-window")[0].querySelector("[data-fall]").dataset.fall), "rain");
  }, { mode: "window", cfg: cfg("rainy", "morning"), timeout: 90000 });

  h.test("an afternoon at the window: no umbrella, snow or shades; the weather outside changes in one window, the falling rain is one movement", async (p) => {
    await install(p);
    const worn = await p.evaluate(async () => {
      const bad = new Set();
      while (__win() == null || __win().tags < 2) {
        for (const e of document.querySelectorAll('#skyfolk-show [data-sf-actor="gardener"] [data-look]')) if (["umbrella", "snow", "shades"].includes(e.dataset.look)) bad.add(e.dataset.look);
        await new Promise((r) => setTimeout(r, 100));
      }
      return [...bad];
    });
    assert.deepEqual(worn, []);
    const falls = () => p.evaluate(() => ({ kind: T.decor("barbara-window").flatMap((b) => [...b.querySelectorAll("[data-fall]")]).map((e) => e.dataset.fall), moving: document.getAnimations().filter((a) => a.effect && a.effect.getComputedTiming().iterations === Infinity && a.effect.getKeyframes().some((k) => k.transform === "translateY(38px)" || k.transform === "translateY(76px)")).length }));
    assert.deepEqual(await falls(), { kind: ["rain"], moving: 1 }, "after two tags (two redraws)");
    await setSky(p, { condition: "snowy", phase: "afternoon" });
    await until(p, () => T.decor("barbara-window").some((b) => b.querySelector('[data-fall="flakes"]')) && T.decor("barbara-window").length === 1, null, 60000);
    assert.deepEqual(await falls(), { kind: ["flakes"], moving: 1 });
    await setSky(p, { condition: "sunny", phase: "afternoon" });
    await win(p, { sky: "day" });
    await until(p, () => T.decor("barbara-window").length === 1, null, 10000);
    assert.deepEqual(await falls(), { kind: [], moving: 0 });
    await log(p);
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 240000 });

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
    assert.ok(seen.some((s) => s.tree === 2 && s.twigs === 1 && !s.hands.length), "the scroll did send the figure off in mid-cut");
    oneThing(seen);
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 180000 });

  h.test("the part of day changes with the bunch in the hands: the next scene opens without it", async (p) => {
    await install(p);
    await until(p, () => __hands().some(([k]) => k === "bunch"), null, 30000);
    await p.evaluate(() => wb.setPreview({ condition: "cloudy", phase: "afternoon" }));
    await win(p, { twigs: 3, tags: 1 }, 60000);
    assert.equal(await p.evaluate(() => __tree()), null, "the tree is gone");
    const seen = await log(p);
    oneThing(seen);
    assert.ok(seen.filter((s) => s.tags || s.hands.some(([k]) => k === "tag")).every((s) => s.twigs === 3 && !s.hands.some(([k]) => k === "bunch")), "no twig in the hands beside the tags");
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 180000 });

  h.test("no cards: the vase with its twigs carried along the bottom edge", async (p) => {
    await until(p, () => {
      const v = document.querySelector('#skyfolk-show [data-sf-actor="gardener"] [data-look="held"]');
      if (!v) return false;
      const r = v.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.width > 0 && innerHeight - r.bottom < 60;
    }, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("barbara-window").length), 0, "no window without a card");
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "afternoon"), query: { tiles: "0", stack: "0" }, timeout: 180000 });
  h.test("no cards at 1280 px, in the morning: the cut twigs carried along the bottom edge", async (p) => {
    await until(p, () => {
      const v = document.querySelector('#skyfolk-show [data-sf-actor="gardener"] [data-look="bunch"]');
      if (!v) return false;
      const r = v.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.width > 0 && innerHeight - r.bottom < 60;
    }, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("barbara-window").length + T.decor("barbara-tree").length), 0);
  }, { mode: "window", cfg: cfg("cloudy", "morning"), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  for (const [date, want] of [["2027-12-03", false], ["2027-12-04", true], ["2027-12-05", false]]) {
    h.test(`on its real date (this show alone): ${date} ${want ? "plays" : "nothing"}`, async (p) => {
      const got = await p.evaluate(() => { const b = sfTest.seasonFor(wb); return b ? [b.id, b.part] : null; });
      assert.deepEqual(got, want ? [ID, "day"] : null);
      if (want) await until(p, () => T.decor("barbara-window").length, null, 20000);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  }
});
