// Palmsonntag on the mock dashboard, its one day: the morning (children carry
// their bundles from another card to the church, in through the doorway behind
// its far side, out again and back; nobody passes over the priest), the same in
// rain, wind and snow, on a phone and with no cards; the afternoon (a twig from
// the bundle goes behind the cross, the decorated stick and the sweets go from
// hand to hand), dawn and small hours (the bundle waits by the door), dusk and
// evening (the twig in the lamp light). Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "palmsonntag-de";
const cfg = (phase, condition = "sunny", temperature = 13) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-21", condition, phase, temperature } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const part = (k) => `#skyfolk-decor [data-k="${k}"]`;
const seen = (p, name, timeout = 30000) => until(p, (s) => { const e = document.querySelector(s); return e && +getComputedStyle(e).opacity > 0.9; }, actor(name), timeout);
const there = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
const KIDS = ["boy", "girl", "lad"];
const gone = (p, sel) => p.evaluate((s) => !document.querySelector(s), sel);

// One walk to church and back, frame by frame, until its last walker has left:
// → { kids: { name: [{ x, l, r, y, d, op, src }] }, front, church, priest
// (boxes), over (frames in which a walker was drawn over the priest) }.
const church = (p) => p.evaluate(async (KIDS) => {
  const q = (s) => document.querySelector(s), box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; };
  const out = { kids: Object.fromEntries(KIDS.map((k) => [k, []])), front: null, over: 0 }, t0 = performance.now();
  const sheets = [], sheet = (u) => (sheets.includes(u) ? sheets.indexOf(u) : sheets.push(u) - 1); // which picture a walker shows, as a number
  let seen = false;
  while (performance.now() - t0 < 60000) {
    await new Promise((r) => requestAnimationFrame(r));
    const front = q('#skyfolk-show [data-k="front"]'), pr = q('#skyfolk-decor [data-k="priest"]'), ch = q('#skyfolk-decor [data-k="church"]');
    if (front && pr) Object.assign(out, { front: box(front), priest: box(pr), church: box(ch), priestOpacity: +getComputedStyle(pr).opacity });
    let n = 0;
    for (const k of KIDS) {
      const e = q(`#skyfolk-show [data-sf-actor="${k}"]`);
      if (!e) continue;
      n++;
      const r = box(e), op = +getComputedStyle(e).opacity;
      out.kids[k].push({ x: (r.l + r.r) / 2, l: r.l, r: r.r, y: r.b, op, src: sheet(e.querySelector("img.st").src) });
      const P = out.priest;
      if (op > 0.05 && P && r.l < P.r && r.r > P.l && r.t < P.b && r.b > P.t && !(front && front.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING)) out.over++;
    }
    if (n) seen = true;
    else if (seen) return out;
  }
  return out;
}, KIDS);
// What every morning must show, whatever the weather.
function wentIn(t, names) {
  assert.ok(t.front, "the church stands");
  assert.ok(t.priestOpacity > 0.9, "the priest is to be seen");
  assert.ok(t.front.l <= t.priest.l && t.front.r >= t.priest.r, "he stands in front of whoever is inside");
  assert.equal(t.over, 0, "nobody is drawn over him");
  for (const k of names) {
    const w = t.kids[k], shown = w.filter((q) => q.op > 0.9), hid = w.findIndex((q, i) => i && q.op < 0.05 && w[i - 1].op > 0.9);
    assert.ok(shown.some((q) => Math.abs(q.y - t.church.b) > 20), `${k}: starts on another card`);
    assert.ok(hid > 0, `${k}: goes in`);
    assert.ok(w[hid].l >= t.front.l - 2 && w[hid].r <= t.front.r + 26 || w[hid].r <= t.front.r + 2 && w[hid].l >= t.front.l - 26, `${k}: vanishes only behind the church (${w[hid].l}…${w[hid].r}, front ${t.front.l}…${t.front.r})`);
    assert.ok(w.slice(hid).some((q) => q.op > 0.9 && (q.r < t.church.l || q.l > t.church.r)), `${k}: comes out again`);
  }
}

describe(ID, () => {
  h.test("morning: three children come from another card, go in at the church door past nobody, and come out again", async (p) => {
    await there(p, part("priest"), 15000);
    wentIn(await church(p), KIDS);
  }, { cfg: cfg("morning"), timeout: 90000 });

  h.test("rain: the walkers come under the umbrella (the wider sheet) and go in beside the priest, not over him", async (p) => {
    const t = await church(p);
    wentIn(t, KIDS);
    assert.equal(t.kids.boy[0].r - t.kids.boy[0].l, 64, "30 art px and the outline, at scale 2");
  }, { cfg: cfg("morning", "rainy", 9), timeout: 90000 });

  h.test("wind: the ribbons stream the way it blows, so the picture changes when a child turns back", async (p) => {
    const t = await church(p);
    wentIn(t, KIDS);
    const on = t.kids.boy, i = on.findIndex((q, k) => k && q.op < 0.05 && on[k - 1].op > 0.9), j = on.findIndex((q, k) => k > i && q.op > 0.9);
    assert.ok(i > 0 && j > i);
    assert.notEqual(on[i - 1].src, on[j + 5].src, "ahead on the way in, behind on the way out");
  }, { cfg: cfg("morning", "windy", 12), timeout: 90000 });

  h.test("snow: on the church's roof in the morning", async (p) => {
    await there(p, part("church"), 15000);
    assert.match(await p.evaluate((s) => document.querySelector(s).querySelector("img").style.transform, part("church")), /translateX\(-\d+px\)/);
    await seen(p, "boy");
  }, { cfg: cfg("morning", "snowy", -2) });

  h.test("snow in the afternoon: on the visiting child's head, not on those at home", async (p) => {
    await there(p, actor("child") + ' [data-look="snow"]', 40000);
    assert.ok(await gone(p, actor("grandparent") + ' [data-look="snow"]'));
  }, { cfg: cfg("afternoon", "snowy", -2), timeout: 90000 });

  h.test("on a phone two children walk, and the church stands on a card", async (p) => {
    await there(p, part("church"), 15000);
    await seen(p, "boy");
    assert.ok(await gone(p, actor("lad")));
  }, { cfg: cfg("morning"), viewport: PHONE });

  h.test("without cards the children walk along the bottom of the screen", async (p) => {
    await seen(p, "boy");
    const gap = await p.evaluate((s) => innerHeight - document.querySelector(s).getBoundingClientRect().bottom, actor("boy"));
    assert.ok(Math.abs(gap) < 6, `at the bottom edge (${gap})`);
  }, { cfg: cfg("morning"), query: { tiles: "0", stack: "0" } });

  h.test("without cards in the evening a grown-up carries a twig home, no child with a bundle", async (p) => {
    await there(p, actor("mother") + ' [data-look="twig"]');
    assert.ok(await gone(p, actor("boy")));
  }, { cfg: cfg("night"), query: { tiles: "0", stack: "0" } });

  h.test("afternoon: a twig from the bundle goes behind the cross; the stick and the sweets go from hand to hand", async (p) => {
    await there(p, part("cross"), 15000);
    assert.ok(await gone(p, part("twig")), "not yet");
    // the twig: first in the grown-up's hand, then on the wall under the cross
    await there(p, actor("mother") + ' [data-look="twig"]');
    assert.ok(await gone(p, part("twig")), "still in the hand");
    await there(p, part("twig"));
    assert.ok(await gone(p, actor("mother") + ' [data-look="twig"]'), "and no longer in the hand");
    assert.ok(await p.evaluate(([a, b]) => {
      const t = document.querySelector(a), c = document.querySelector(b), r = t.getBoundingClientRect(), q = c.getBoundingClientRect();
      return !!(t.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING) && r.left < q.left && r.right > q.right;
    }, [part("twig"), part("cross")]), "behind the cross, to be seen on both sides of it");
    // each thing, frame by frame: always on somebody, and in place as it changes hands
    const moves = await p.evaluate(async ([kid, gran]) => {
      const out = {}, t0 = performance.now(), last = {};
      while (performance.now() - t0 < 40000) {
        await new Promise((r) => requestAnimationFrame(r));
        for (const k of ["stick", "sweets"]) {
          const all = [...document.querySelectorAll(`#skyfolk-show [data-look="${k}"]`)];
          if (all.length > 1) return { error: `${all.length} × ${k}` };
          if (!all.length) continue;
          const who = all[0].closest("[data-sf-actor]")?.dataset.sfActor || "nobody", r = all[0].getBoundingClientRect();
          if (last[k] && last[k].who !== who) (out[k] = out[k] || []).push([last[k].who, who, Math.abs(r.left - last[k].x), Math.abs(r.top - last[k].y)]);
          last[k] = { who, x: r.left, y: r.top };
        }
        if (out.stick && out.sweets) return out;
      }
      return out;
    }, ["child", "grandparent"]);
    assert.deepEqual(moves.stick?.map((m) => m.slice(0, 2)), [["child", "grandparent"]], JSON.stringify(moves));
    assert.deepEqual(moves.sweets?.map((m) => m.slice(0, 2)), [["grandparent", "child"]], JSON.stringify(moves));
    for (const m of [...moves.stick, ...moves.sweets]) assert.ok(m[2] <= 3 && m[3] <= 3, `it does not fly: ${m}`);
  }, { cfg: cfg("afternoon"), timeout: 90000 });

  h.test("windy afternoon: the leaning bundle's ribbons move, its pole does not", async (p) => {
    await there(p, part("lean"), 15000);
    const kinds = await p.evaluate((s) => { const e = document.querySelector(s); return [e.getAnimations().length, e.querySelector("img").getAnimations().length]; }, part("lean"));
    assert.deepEqual(kinds, [0, 1]);
  }, { cfg: cfg("afternoon", "windy", 14) });

  h.test("dawn: the bundle leans by the door, a child looks up at it, no twig yet", async (p) => {
    await there(p, part("lean"), 15000);
    await seen(p, "girl");
    assert.ok(await gone(p, part("twig")));
    assert.ok(await gone(p, part("light")), "the lamp is out");
  }, { cfg: cfg("dawn") });

  h.test("small hours: the bundle waits, a grown-up looks, the lamp is the only light", async (p) => {
    await there(p, part("lean"), 15000);
    await seen(p, "mother");
    await there(p, part("light"));
    assert.ok(await gone(p, part("twig")));
    assert.ok(await gone(p, actor("mother") + " .glow"), "no glow on somebody at home");
  }, { cfg: { ...cfg("night"), preview: { ...cfg("night").preview, rising: true } } });

  for (const phase of ["dusk", "night"]) h.test(`${phase === "dusk" ? "dusk" : "evening"}: the twig behind the cross in the lamp light, the bundle gone`, async (p) => {
    await there(p, part("twig"), 15000);
    await seen(p, "mother");
    assert.ok(await gone(p, part("lean")));
    // the light falls inside the room, over cross and twig
    assert.ok(await p.evaluate(([a, b]) => {
      const l = document.querySelector(a).getBoundingClientRect(), c = document.querySelector(b).getBoundingClientRect(), g = document.querySelector(a).querySelector(".glow").getBoundingClientRect();
      return l.left <= c.left && l.right >= c.right && l.top <= c.top && g.left < c.left && g.top < c.top;
    }, [part("light"), part("cross")]));
  }, { cfg: cfg(phase) });
});
