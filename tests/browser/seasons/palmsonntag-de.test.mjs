// Palmsonntag on the mock dashboard, its one day: the morning (children carry
// their bundles from another card to the church, in through the doorway behind
// its far side, out again and back; nobody passes over the priest), the same in
// rain, storm, wind, snow, fog and heat, mirrored, on a phone and with no cards;
// the afternoon (a twig from the bundle goes behind the cross; one short visit,
// the decorated stick and the sweets from hand to hand; then only quiet looks at
// the twig), dawn and small hours (the bundle waits by the door), dusk and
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
// Text on the right of every tile, so what stands on a card slides left and
// turns its door the other way.
const textRight = (p) => p.evaluate(() => {
  const card = (n) => { if (n.localName === "ha-card") return n; for (const k of [...((n.shadowRoot && n.shadowRoot.children) || []), ...n.children]) { const r = card(k); if (r) return r; } return null; };
  for (const t of window.mock.tiles) {
    const c = card(t), d = document.createElement("div");
    if (!c) continue;
    c.style.position = "relative";
    d.style.cssText = "position:absolute;right:6px;top:0;bottom:0;width:45%;overflow:hidden;font:13px/15px sans-serif";
    d.textContent = "text ".repeat(120);
    c.appendChild(d);
  }
});
const MIRRORED = { cols: "1", stack: "0" };
const gone = (p, sel) => p.evaluate((s) => !document.querySelector(s), sel);

// One walk to church and back, frame by frame, until its last walker has left:
// → { kids: { name: [{ t (ms), x, l, r, y, h (its height), op, src, f (its frame) }] }, front, church, priest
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
      if (r.r < -500) continue; // made, but not yet anywhere on the page
      const img = e.querySelector("img.st");
      out.kids[k].push({ t: performance.now() - t0, h: r.b - r.t, f: Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / (r.r - r.l)), x: (r.l + r.r) / 2, l: r.l, r: r.r, y: r.b, op, src: sheet(img.src) });
      const P = out.priest;
      if (op > 0.05 && P && r.l < P.r && r.r > P.l && r.t < P.b && r.b > P.t && !(front && front.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING)) out.over++;
    }
    if (n) seen = true;
    else if (seen) return out;
  }
  return out;
}, KIDS);
// What every morning must show, whatever the weather.
function wentIn(t, names, { away = true } = {}) {
  assert.ok(t.front, "the church stands");
  assert.ok(t.priestOpacity > 0.9, "the priest is to be seen");
  assert.ok(t.front.l <= t.priest.l && t.front.r >= t.priest.r, "he stands in front of whoever is inside");
  assert.equal(t.over, 0, "nobody is drawn over him");
  for (const k of names) {
    const w = t.kids[k], shown = w.filter((q) => q.op > 0.9), hid = w.findIndex((q, i) => i && q.op < 0.05 && w[i - 1].op > 0.9);
    if (away) assert.ok(shown.some((q) => Math.abs(q.y - t.church.b) > 20), `${k}: starts on another card`);
    assert.ok(hid > 0, `${k}: goes in`);
    assert.ok(w[hid].l >= t.front.l - 4 && w[hid].r <= t.front.r + 4, `${k}: vanishes only behind the church (${w[hid].l}…${w[hid].r}, front ${t.front.l}…${t.front.r})`);
    assert.ok(w.slice(hid).some((q) => q.op > 0.9 && (q.r < t.church.l || q.l > t.church.r)), `${k}: comes out again`);
  }
}
// The frame of a walker whose umbrella is folded or whose bundle is lowered
// at the church door (7 on); on the way there and back it is not.
function loweredAtDoor(t, names) {
  for (const k of names) {
    const w = t.kids[k], hid = w.findIndex((q, i) => i && q.op < 0.05 && w[i - 1].op > 0.9), out = w.findIndex((q, i) => i > hid && q.op > 0.9);
    const far = (q) => q.op > 0.9 && (q.r < t.church.l - 20 || q.l > t.church.r + 20);
    assert.ok(w[hid - 1].f >= 7, `${k}: goes in with it down (${w[hid - 1].f})`);
    assert.ok(w[out + 1].f >= 7, `${k}: comes out with it down (${w[out + 1].f})`);
    for (const [part, name] of [[w.slice(0, hid), "there"], [w.slice(out), "back"]]) {
      const way = part.filter(far);
      assert.ok(way.length > 20 && way.every((q) => q.f < 7), `${k}: up on the way ${name}`);
    }
  }
}
// How fast a walker goes along a card, px/s: the middle of its paces.
function pace(w) {
  const v = [];
  for (let i = 0, j = 0; i < w.length; i++) {
    while (j < w.length && w[j].t - w[i].t < 400) j++;
    if (j < w.length && w[j].t - w[i].t < 700 && w.slice(i, j + 1).every((q) => q.y === w[i].y && q.op > 0.9) && Math.abs(w[j].x - w[i].x) > 8) v.push((Math.abs(w[j].x - w[i].x) / (w[j].t - w[i].t)) * 1000);
  }
  return v.sort((a, b) => a - b)[Math.floor(v.length / 2)];
}

describe(ID, () => {
  h.test("morning: three children come from another card, go in at the church door past nobody, and come out again", async (p) => {
    await there(p, part("priest"), 15000);
    const t = await church(p);
    wentIn(t, KIDS);
    assert.ok(pace(t.kids.boy) < 66, `an easy pace (${pace(t.kids.boy)})`);
  }, { cfg: cfg("morning"), timeout: 90000 });

  h.test("mirrored: the door on the church's other side, the same walk in and out, nobody over the priest", async (p) => {
    await textRight(p);
    const t = await church(p);
    assert.ok(t.priest.l + t.priest.r < t.church.l + t.church.r, "the priest is left of the door");
    wentIn(t, KIDS, { away: false });
    const w = t.kids.boy, hid = w.findIndex((q, i) => i && q.op < 0.05 && w[i - 1].op > 0.9);
    assert.ok(w[hid - 20].x > w[hid - 1].x, "in from the right");
  }, { cfg: cfg("morning"), query: MIRRORED, timeout: 90000 });

  h.test("mirrored afternoon: the visit meets at the door on the right, the twig behind the cross", async (p) => {
    await textRight(p);
    await there(p, actor("grandparent") + ' [data-look="stick"]', 60000);
    const at = await p.evaluate((s) => s.map((q) => { const r = document.querySelector(q).getBoundingClientRect(); return (r.left + r.right) / 2; }), [actor("child"), actor("grandparent"), part("house"), part("twig")]);
    assert.ok(at[0] > at[1] && at[1] > at[2] && at[3] < at[2], JSON.stringify(at));
    assert.ok(at[0] - at[1] < 40, "within reach");
  }, { cfg: cfg("afternoon"), query: MIRRORED, timeout: 90000 });

  h.test("rain: the walkers come under the umbrella (the wider sheet), fold it at the door and go in beside the priest, not over him", async (p) => {
    const t = await church(p);
    wentIn(t, KIDS);
    assert.equal(t.kids.boy[0].r - t.kids.boy[0].l, 64, "30 art px and the outline, at scale 2");
    loweredAtDoor(t, KIDS);
  }, { cfg: cfg("morning", "rainy", 9), timeout: 90000 });

  h.test("wind: the ribbons stream the way it blows, so the picture changes when a child turns back", async (p) => {
    const t = await church(p);
    wentIn(t, KIDS);
    const on = t.kids.boy, i = on.findIndex((q, k) => k && q.op < 0.05 && on[k - 1].op > 0.9), j = on.findIndex((q, k) => k > i && q.op > 0.9);
    assert.ok(i > 0 && j > i);
    assert.notEqual(on[i - 1].src, on[j + 5].src, "ahead on the way in, behind on the way out");
  }, { cfg: cfg("morning", "windy", 12), timeout: 90000 });

  h.test("storm: the umbrella walk, hurried", async (p) => {
    const t = await church(p);
    wentIn(t, KIDS);
    assert.equal(t.kids.boy[0].r - t.kids.boy[0].l, 64);
    assert.ok(pace(t.kids.boy) > 72, `${pace(t.kids.boy)} px/s`);
  }, { cfg: cfg("morning", "lightning-rainy", 9), timeout: 90000 });

  h.test("snow: the children walk with the bundle held up, lower it at the door and go in", async (p) => {
    const t = await church(p);
    wentIn(t, KIDS);
    for (const k of KIDS) assert.equal(t.kids[k][0].h, 76, `${k}: the snow picture, taller than the 68 px of a clear day`);
    loweredAtDoor(t, KIDS);
  }, { cfg: cfg("morning", "snowy", -2), timeout: 90000 });

  h.test("fog: a glow round every walker", async (p) => {
    await seen(p, "boy");
    assert.ok(await p.evaluate((s) => document.querySelector(s + " .glow"), actor("boy")));
  }, { cfg: cfg("morning", "fog", 7) });

  h.test("heat: the sweat is on the walker's brow and stays there as it walks", async (p) => {
    await seen(p, "boy");
    const off = await p.evaluate(async (s) => {
      const out = [], t0 = performance.now();
      let x0 = null, far = 0;
      while (performance.now() - t0 < 20000 && far < 60) {
        await new Promise((r) => requestAnimationFrame(r));
        const e = document.querySelector(s);
        if (!e) break;
        const a = e.getBoundingClientRect(), d = new DOMMatrix(getComputedStyle(e.querySelector("img.st").parentElement.closest(".fl") || e).transform).a < 0 ? -1 : 1;
        if (x0 === null) x0 = a.left;
        far = Math.max(far, Math.abs(a.left - x0));
        for (const w of e.querySelectorAll('[data-look="sweat"]')) if (+getComputedStyle(w).opacity > 0.3) { const b = w.getBoundingClientRect(); out.push([d * ((b.left + b.right) / 2 - (a.left + a.right) / 2), b.top - a.top]); }
      }
      return { out, far };
    }, actor("boy"));
    assert.ok(off.far >= 60 && off.out.length > 20, JSON.stringify([off.far, off.out.length]));
    // the face: 18 to 6 px behind the picture's middle, 36 to 50 px down
    for (const [x, y] of off.out) assert.ok(x > -14 && x < 2 && y > 34 && y < 52, `${x}, ${y}`);
  }, { cfg: cfg("morning", "sunny", 33) });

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

  h.test("without cards in the small hours a grown-up carries the bundle as the children do, in both hands", async (p) => {
    await seen(p, "mother");
    const r = await p.evaluate((s) => { const e = document.querySelector(s), b = e.getBoundingClientRect(); return [b.width, b.height, e.querySelectorAll('[data-look="bundle"], [data-look="twig"]').length]; }, actor("mother"));
    assert.deepEqual(r, [56, 76, 0], "one picture, nothing pinned on");
  }, { cfg: { ...cfg("night"), preview: { ...cfg("night").preview, rising: true } }, query: { tiles: "0", stack: "0" } });

  h.test("the afternoon is the twig's: one visit, shorter than the twig's own scene, then only looks at the twig", async (p) => {
    // who is there, and when, until two more people have come after the visit
    const log = await p.evaluate(async ([who, twig]) => {
      const out = [], on = {}, t0 = performance.now();
      while (performance.now() - t0 < 110000) {
        await new Promise((r) => requestAnimationFrame(r));
        const t = performance.now() - t0;
        for (const k of who) {
          const e = document.querySelector(`#skyfolk-show [data-sf-actor="${k}"]`);
          if (e && !on[k]) out.push((on[k] = { k, from: t, to: null, twig: !!document.querySelector(twig) }));
          else if (!e && on[k]) { on[k].to = t; on[k] = null; }
        }
        const v = out.find((o) => o.k === "child");
        if (v && out.filter((o) => o.from > v.from && o.to && o.k !== "child" && o.k !== "grandparent").length >= 3) break;
      }
      return out;
    }, [["mother", "girl", "child", "grandparent"], part("twig")]);
    const names = log.map((o) => o.k), kid = log.filter((o) => o.k === "child"), len = (o) => o.to - o.from;
    assert.equal(names[0], "mother", "the twig comes first");
    assert.ok(!log[0].twig, "and goes up in that scene");
    assert.equal(kid.length, 1, `one visit: ${names}`);
    assert.ok(kid[0].twig, "with the twig already behind the cross");
    assert.ok(len(kid[0]) < 9000 && len(kid[0]) < 0.75 * len(log[0]), `short: ${len(kid[0])} against ${len(log[0])}`);
    const rest = log.slice(names.lastIndexOf("child") + 1).filter((o) => o.k !== "grandparent");
    assert.ok(rest.length >= 3 && rest.every((o) => o.twig), names.join());
    assert.ok(new Set(rest.map((o) => o.k)).size === 2, "a grown-up and a child, by turns");
  }, { cfg: { ...cfg("afternoon"), breaks: false }, timeout: 150000 });

  h.test("afternoon: a twig from the bundle goes behind the cross; the stick and the sweets go from hand to hand", async (p) => {
    await there(p, part("cross"), 15000);
    assert.ok(await gone(p, part("twig")), "not yet");
    const lean = () => p.evaluate((s) => document.querySelector(s + " img").style.transform, part("lean")), whole = await lean();
    // the twig: first in the grown-up's hand, then on the wall under the cross
    await there(p, actor("mother") + ' [data-look="twig"]');
    assert.ok(await gone(p, part("twig")), "still in the hand");
    assert.notEqual(await lean(), whole, "the bundle is thinner as soon as the twig is out of it");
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
