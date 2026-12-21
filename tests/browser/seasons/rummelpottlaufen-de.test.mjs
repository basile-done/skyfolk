// Rummelpottlaufen on the mock dashboard: at dusk the house front on a card,
// the three masked children beside it, the pot rubbed (the hand on the reed),
// the growl and the song as marks, the door opening and the sweets flying
// into the bag, the troop off at the side opposite the one it came on at; after
// dark the fourth child with the pole and two houses on two cards; the
// small hours: the door shut and the troop only walking away; the day plays
// nothing; hoods, an umbrella and the one-line growl in rain, the door ajar
// in a storm, the marks fainter in fog, the slip on ice; a phone; no cards
// (the house on the bottom edge); the real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "rummelpottlaufen-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 8, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__doors = () => T.decor("rp-house").map((b) => __frame(b.querySelector("[data-spot]")));
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 4 && r.bottom <= c.t + 6); };
  window.__marks = (n) => document.querySelectorAll(`#skyfolk-show .rp-${n}`).length;
  window.__kids = () => ["pot-child", "bag-child", "clapper", "fiddler"].filter((n) => __seen(n).length);
  // The spots of the house fronts (one per card): [the picture's box, the index of the card it stands on].
  window.__spots = () => T.decor("rp-house").flatMap((b) => [...b.querySelectorAll("[data-spot]")]).map((el) => {
    const r = el.getBoundingClientRect(), cx = (r.left + r.right) / 2;
    return [r, T.cards().findIndex((c) => cx >= c.l && cx <= c.r && Math.abs(r.bottom - c.t) <= 10)];
  });
  // A recorder (every 40 ms from now): the frames of the growl marks, the marks' strongest opacity, the
  // children's frames, the doors (the edge house's too), the sweets, the children seen; on which side of the
  // nearest house front (-1 left, 1 right) each child was first seen on its card, last seen there, and first
  // seen in the next round, and how often it crossed that house front; and how far (px) any child was
  // seen beside the card of the nearest house (a flight over the other cards).
  window.__record = () => {
    const R = (window.__rec = { potFrames: new Set(), kidFrames: new Set(), growlFrames: new Set(), names: new Set(), growl: 0, note: 0, door: 0, edge: 0, sweet: 0, top: 0, first: {}, last: {}, next: {}, cross: {}, far: 0, gone: false });
    setInterval(() => {
      for (const a of __seen("pot-child")) R.potFrames.add(__frame(a.querySelector("img.st") || a));
      for (const n of ["pot-child", "bag-child", "clapper", "fiddler"]) for (const a of __seen(n)) {
        R.names.add(n);
        R.kidFrames.add(__frame(a.querySelector("img.st") || a));
        const r = __rect(a), cx = (r.left + r.right) / 2, sp = __spots().map(([b, c]) => [(b.left + b.right) / 2, c]).sort((u, v) => Math.abs(u[0] - cx) - Math.abs(v[0] - cx))[0];
        if (sp == null) continue;
        const card = T.cards()[sp[1]];
        if (card) R.far = Math.max(R.far, card.l - cx, cx - card.r);
        if (!__onCard(a)) continue;
        const side = Math.sign(cx - sp[0]);
        if (!side) continue;
        if (R.gone) { if (!(n in R.next)) R.next[n] = side; continue; }
        if (!(n in R.first)) R.first[n] = side;
        if (n in R.last && R.last[n] !== side) R.cross[n] = (R.cross[n] || 0) + 1;
        R.last[n] = side;
      }
      if (R.door >= 2 && !__kids().length) R.gone = true;
      R.edge = Math.max(R.edge, __frame(document.querySelector("#skyfolk-show .rp-edge")) || 0);
      for (const el of document.querySelectorAll("#skyfolk-show .rp-growl")) R.growlFrames.add(__frame(el));
      for (const el of document.querySelectorAll("#skyfolk-show .rp-growl, #skyfolk-show .rp-note")) R.top = Math.max(R.top, +getComputedStyle(el).opacity);
      R.growl = Math.max(R.growl, __marks("growl")); R.note = Math.max(R.note, __marks("note"));
      R.door = Math.max(R.door, ...__doors().map((f) => f || 0)); R.sweet = Math.max(R.sweet, __seen("sweet").length);
    }, 40);
  };
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; });
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);
// The whole round in one go, as a visitor who opens the page once would see it. A recorder
// (every 40 ms from the start) keeps what has been seen, so the steps can be asserted in order.
const wholeRound = async (p) => {
  await install(p);
  await p.evaluate(() => __record());
  await until(p, () => T.decor("rp-house").length >= 1, null, 15000);
  await until(p, () => __kids().length === 3, null, 25000);
  await until(p, () => __seen("pot-child").some(__onCard), null, 25000);
  await until(p, () => [10, 11, 12].every((f) => __rec.potFrames.has(f)), null, 20000);
  await until(p, () => __rec.growl > 0, null, 10000);
  await until(p, () => __rec.note > 0, null, 15000);
  await until(p, () => __rec.door >= 2, null, 20000);
  await until(p, () => __rec.sweet > 0, null, 20000);
  await until(p, () => __kids().length === 0, null, 40000);
  await until(p, () => __rec.gone, null, 5000);
};

describe("Rummelpottlaufen", () => {
  h.test("dusk: a house front on a card; the whole round: the pot rubbed, the growl in two lines, the song, the door, the sweets, the wish, off at the side opposite the one it came on at (across the house once at most, no flight), and the next round from there", async (p) => {
    await wholeRound(p);
    await until(p, () => "pot-child" in __rec.next, null, 30000);
    const r = await p.evaluate(() => ({ growl: [...__rec.growlFrames], top: __rec.top, first: __rec.first, last: __rec.last, next: __rec.next, cross: __rec.cross, far: __rec.far }));
    assert.ok(r.growl.length && r.growl.every((f) => f === 0 || f === 1), `the dry growl: ${r.growl}`);
    assert.ok(r.top > 0.85, `the marks at full strength: ${r.top}`);
    for (const n of ["pot-child", "bag-child", "clapper"]) {
      assert.ok(r.first[n] && r.last[n], `${n} seen on the card: ${JSON.stringify(r)}`);
      assert.equal(r.last[n], -r.first[n], `${n} goes off at the side opposite the one it came on at: ${JSON.stringify(r)}`);
      assert.ok((r.cross[n] || 0) <= 1, `${n} crosses the house front ${r.cross[n]} times`);
    }
    assert.ok(r.far <= 150, `a child seen ${r.far} px beside the house's card`);
    assert.equal(r.next["pot-child"], r.last["pot-child"], "the next round comes on from the side the troop went off at");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 150000 });

  h.test("dusk: the three children stand on the card top beside the house, none on it", async (p) => {
    await install(p);
    await p.evaluate(() => __record());
    // standing: the pot is rubbed once the whole troop is in its places (on the way in it may walk past the house front)
    await until(p, () => __kids().length === 3 && [10, 11, 12].some((f) => __rec.potFrames.has(f)) && ["pot-child", "bag-child", "clapper"].every((n) => __seen(n).some(__onCard)), null, 40000);
    const r = await p.evaluate(() => {
      const box = T.decor("rp-house")[0].querySelector("[data-spot]").getBoundingClientRect();
      return { door: [box.left, box.right], kids: ["pot-child", "bag-child", "clapper"].flatMap((n) => __seen(n).map((a) => { const b = __rect(a); return [n, b.left, b.right]; })) };
    });
    const kids = r.kids.slice().sort((a, b) => a[1] - b[1]);
    for (const [n, l, rt] of kids) assert.ok(rt <= r.door[0] + 1 || l >= r.door[1] - 1, `${n} on the house: ${l}-${rt} vs ${r.door}`);
    for (let i = 1; i < kids.length; i++) assert.ok(kids[i][1] >= kids[i - 1][2] - 2, `${kids[i][0]} on ${kids[i - 1][0]}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("after dark: two house fronts on two cards; the fourth child with the pole of lids; a round at each house", async (p) => {
    await install(p);
    await until(p, () => __spots().length === 2, null, 15000);
    const cards = await p.evaluate(() => __spots().map(([, c]) => c));
    assert.ok(cards.every((c) => c >= 0) && cards[0] !== cards[1], `the houses on cards ${cards}`);
    await until(p, () => __kids().includes("fiddler"), null, 30000);
    // the troop stands at each house in turn: the pot child on that house's card, beside its picture
    await p.evaluate(() => {
      window.__at = new Set();
      setInterval(() => __spots().forEach(([b, c], i) => { const card = T.cards()[c]; if (__seen("pot-child").some((a) => { const r = __rect(a); return __onCard(a) && card && Math.abs(r.bottom - card.t) <= 6 && Math.min(Math.abs(r.left - b.right), Math.abs(b.left - r.right)) <= 30; })) __at.add(i); }), 40);
    });
    await until(p, () => __at.size === 2, null, 80000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 150000 });

  h.test("the small hours of the 31st: the house with its door shut and the troop only walking away; no pot rubbed, no song, no sweets", async (p) => {
    await install(p);
    await p.evaluate(() => __record());
    await until(p, () => __kids().length === 3 && __spots().length === 1, null, 30000);
    await until(p, () => __kids().length === 0, null, 30000);
    const r = await p.evaluate(() => ({ door: __rec.door, growl: __rec.growl, note: __rec.note, sweet: __rec.sweet, rub: [10, 11, 12].some((f) => __rec.potFrames.has(f)) }));
    assert.deepEqual(r, { door: 0, growl: 0, note: 0, sweet: 0, rub: false });
    const far = await p.evaluate(() => __rec.far);
    assert.ok(far <= 150, `they walk away, never thrown over the other cards: ${far} px beside the house's card`);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  for (const phase of ["dawn", "morning", "afternoon"]) {
    h.test(`the day (${phase}): nothing plays`, async (p) => {
      await install(p);
      assert.equal(await ever(p, () => __kids().length > 0 || T.decor("rp-house").length > 0, 8000), false);
    }, { mode: "window", cfg: cfg({ condition: "sunny", phase, rising: phase !== "afternoon" }), timeout: 40000 });
  }

  h.test("rain: hoods over the masks, one umbrella (the clapper's), the growl in one line, the door opens", async (p) => {
    await install(p);
    await p.evaluate(() => __record());
    await until(p, () => __kids().length === 3, null, 30000);
    const r = await p.evaluate(() => ({
      hoods: ["pot-child", "bag-child", "clapper"].map((n) => __seen(n).some((a) => a.querySelectorAll("img.st").length >= 2)),
      umb: ["pot-child", "bag-child", "clapper"].map((n) => __seen(n).some((a) => a.querySelector('[data-look="umbrella"]'))),
    }));
    assert.deepEqual(r.umb, [false, false, true]);
    assert.ok(r.hoods.every(Boolean), `${r.hoods}`);
    assert.ok(await ever(p, () => __doors().some((f) => f >= 2), 20000));
    const g = await p.evaluate(() => [...__rec.growlFrames]);
    assert.ok(g.length && g.every((f) => f === 2 || f === 3), `the wet growl: ${g}`);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("storm: the door only ajar over a whole round, no fourth child", async (p) => {
    await install(p);
    await p.evaluate(() => __record());
    await until(p, () => __kids().length >= 3, null, 30000);
    await until(p, () => __kids().length === 0, null, 40000);
    const r = await p.evaluate(() => ({ door: __rec.door, fid: __rec.names.has("fiddler"), sweet: __rec.sweet }));
    assert.equal(r.fid, false, "no fourth child");
    assert.ok(r.sweet > 0, "the round was played");
    assert.equal(r.door, 1, "the door stays ajar");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("fog: the growl and the song marks fainter", async (p) => {
    await install(p);
    await p.evaluate(() => __record());
    await until(p, () => __rec.growl > 0 && __rec.note > 0, null, 30000);
    await until(p, () => __doors().some((f) => f >= 2), null, 20000);
    const top = await p.evaluate(() => __rec.top);
    assert.ok(top > 0.2 && top < 0.7, `the marks' strongest opacity: ${top}`);
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("frost, dry: one child slips on the walk in (the slip frame); the round still plays", async (p) => {
    await install(p);
    await p.evaluate(() => __record());
    await until(p, () => __rec.kidFrames.has(5), null, 30000);
    assert.ok(await ever(p, () => __doors().some((f) => f >= 2), 30000));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false, temperature: -5, band: "freezing" }), timeout: 90000 });

  h.test("a phone: one house, the children apart, none on the house", async (p) => {
    await install(p);
    await p.evaluate(() => __record());
    await until(p, () => __kids().length >= 2 && __seen("pot-child").some(__onCard) && [10, 11, 12].some((f) => __rec.potFrames.has(f)), null, 40000);
    const r = await p.evaluate(() => {
      const box = T.decor("rp-house")[0].querySelector("[data-spot]").getBoundingClientRect();
      return { door: [box.left, box.right], kids: ["pot-child", "bag-child", "clapper"].flatMap((n) => __seen(n).map((a) => { const b = __rect(a); return [n, b.left, b.right]; })) };
    });
    for (const [n, l, rt] of r.kids) assert.ok(rt <= r.door[0] + 1 || l >= r.door[1] - 1, `${n} on the house`);
    const kids = r.kids.slice().sort((a, b) => a[1] - b[1]);
    for (let i = 1; i < kids.length; i++) assert.ok(kids[i][1] >= kids[i - 1][2] - 2, `${kids[i][0]} on ${kids[i - 1][0]}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("no cards: the house stands on the bottom edge and the troop plays the round beside it", async (p) => {
    await install(p);
    await p.evaluate(() => __record());
    await until(p, () => !!document.querySelector("#skyfolk-show .rp-edge") && __kids().length === 3 && [10, 11, 12].some((f) => __rec.potFrames.has(f)), null, 40000);
    const r = await p.evaluate(() => {
      const b = document.querySelector("#skyfolk-show .rp-edge").getBoundingClientRect();
      return { decor: T.decor("rp-house").length, house: [b.left, b.right, b.bottom], vh: innerHeight, kids: ["pot-child", "bag-child", "clapper"].flatMap((n) => __seen(n).map((a) => { const q = __rect(a); return [n, q.left, q.right, q.bottom]; })) };
    });
    assert.equal(r.decor, 0, "no house on a card");
    assert.ok(Math.abs(r.house[2] - r.vh) <= 4, `the house on the bottom edge: ${r.house} vh ${r.vh}`);
    assert.equal(r.kids.length, 3);
    for (const [n, l, rt, bt] of r.kids) {
      assert.ok(rt <= r.house[0] + 1 || l >= r.house[1] - 1, `${n} on the house: ${l}-${rt} vs ${r.house}`);
      assert.ok(Math.abs(bt - r.vh) <= 8 && Math.min(Math.abs(l - r.house[1]), Math.abs(r.house[0] - rt)) <= 120, `${n} not beside the house: ${l}-${rt}, ${bt}`);
    }
    await until(p, () => __rec.edge >= 2, null, 20000);
    await until(p, () => __rec.sweet > 0, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real dates (this show alone): dusk on 31 December 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "dusk"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-31", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("1 January 2028 plays nothing of it", async (p) => {
    assert.equal(await ever(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "rummelpottlaufen-de"); }, 6000), false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-01-01", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });
});
