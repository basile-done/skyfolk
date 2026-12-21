// Mariä Himmelfahrt on the mock dashboard: the morning of the day (the
// walkers carry their bundles over the cards to the church, queue by the
// priest at the door, go in, he follows, all come out again), the same on a
// phone, on a row of wide cards and with no cards, the dusk of the day (home,
// the bundles in the jug), the afternoon before (the bundles bound in her hands by the
// table and put in the jug), the dawn before (herbs picked into the basket),
// the morning before with only two tufts, the morning after (a bundle hung
// on the rail) and a thunderstorm the day after (the pinch for the hearth).
// In every one nobody stands on a decoration or on another figure, and no
// bundle is in a hand and in the jug at once. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mariae-himmelfahrt-de";
const DATES = { lead: "2027-08-14", day: "2027-08-15", after: "2027-08-16" };
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: DATES[part], temperature: 20, ...wx } });
// one wide card per section (a row, and one card under it), two wide cards, none; the gap leaves room above them to walk
const ROW = { sections: "4", tiles: "1", cols: "1", stack: "0", gap: "90" }, TWO = { sections: "1", tiles: "2", cols: "1", stack: "0", gap: "90" }, NONE = { tiles: "0", stack: "0" };
// Record every 50 ms: the figures seen (opacity over 0.5, on the screen),
// the house's parts and the priest seen, the decorations, the most px a
// figure stood over a decoration's picture or over another figure, the
// px each walker walked on cards other than the church's, a bundle shown in
// a hand while the same one stands in the jug, the stretches with nobody
// seen, and how many tufts are picked.
const record = (p) => p.evaluate(() => {
  const r = window.__mh = { kinds: [], parts: [], priestGone: false, priest: false, decor: [], basket: false, bundle: false, pinch: false, pinchAt: 0, onDecor: 0, onFigure: 0, seen: 0, other: {}, twice: 0, bindFrames: [], bindAlone: false, bindOnJug: 0, gaps: [], tufts: 0, pickMin: 9, pickMax: -1 };
  const add = (k, v) => { if (!r[k].includes(v)) r[k].push(v); };
  const over = (p, q) => (Math.abs(p.bottom - q.bottom) < 10 ? Math.max(0, Math.min(p.right, q.right) - Math.max(p.left, q.left)) : 0);
  // a figure's body (its sprite less the outline and what it holds)
  const body = (a) => { const q = __rect(a.querySelector("img.st").parentElement); return { left: q.left + 6, right: q.right - 6, bottom: q.bottom, top: q.top }; };
  const key = (k) => (k ? `${Math.round(k.l)},${Math.round(k.t)}` : null);
  const cardOf = (el) => { const q = T.rect(el); return key(T.cards().find((k) => q.b >= k.t - 1 && q.b <= k.t + 4 && q.x >= k.l && q.x <= k.r)); };
  const frameOf = (box) => { const i = box.querySelector("img"), m = /translateX\((-?[\d.]+)px\)/.exec(i.style.transform); return m ? Math.round(-parseFloat(m[1]) / parseFloat(box.style.width)) : 0; };
  const walks = new Map(), t0 = performance.now();
  let last = 0;
  setInterval(() => {
    const now = performance.now() - t0;
    const shown = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5 && a.querySelector("img.st"));
    const pics = [...document.querySelectorAll("#skyfolk-decor [data-sf-decor^='mh-']")].flatMap((g) => [...g.querySelectorAll("[data-k],[data-spot]")]).filter((e) => !e.closest("[data-sf-weather]")).map((e) => __rect(e));
    const ch = document.querySelector('#skyfolk-decor [data-k="church"]'), cr = ch && __rect(ch);
    const church = cr && key(T.cards().find((k) => Math.abs(k.t + 2 - cr.bottom) < 4 && cr.left + cr.width / 2 >= k.l && cr.left + cr.width / 2 <= k.r));
    const jugged = [...document.querySelectorAll('#skyfolk-decor [data-k="jugged"], #skyfolk-decor [data-k="jugged2"]')].map((e) => e.offsetWidth);
    if (shown.length) {
      if (last && now - last > 1000) r.gaps.push({ len: Math.round(now - last), end: Math.round(now) });
      last = now;
    }
    for (const a of shown) {
      r.seen++;
      add("kinds", a.dataset.sfActor);
      if (a.querySelector('[data-look="basket"]')) r.basket = true;
      const held = a.querySelector('[data-look="bundle"]');
      if (held) r.bundle = true;
      if (held && +getComputedStyle(held).opacity > 0.1 && jugged.includes(held.offsetWidth)) r.twice++;
      // the bundle being bound, in her hands: its frames, the mullein alone
      // while a bound one stands in the jug, and how far it covers the jug
      const bd = a.querySelector('[data-look="binding"]');
      if (bd && +getComputedStyle(bd).opacity > 0.1) {
        const f = frameOf(bd), q = __rect(bd);
        add("bindFrames", f);
        if (f === 0 && jugged.length) r.bindAlone = true;
        for (const e of document.querySelectorAll('#skyfolk-decor [data-k="jug"], #skyfolk-decor [data-k="jugged"], #skyfolk-decor [data-k="jugged2"]')) { const j = __rect(e); if (Math.min(q.bottom, j.bottom) > Math.max(q.top, j.top)) r.bindOnJug = Math.max(r.bindOnJug, Math.round(Math.min(q.right, j.right) - Math.max(q.left, j.left))); }
      }
      const q = body(a);
      for (const d of pics) r.onDecor = Math.max(r.onDecor, over(q, d));
      for (const b of shown) if (b !== a) r.onFigure = Math.max(r.onFigure, over(q, body(b)) - 4);
      // px walked on a card that is not the church's
      const k = cardOf(a), x = T.rect(a).x, w = walks.get(a) || { px: 0 };
      if (k && k !== church && w.k === k) w.px += Math.abs(x - w.x);
      Object.assign(w, { k, x });
      walks.set(a, w);
      r.other[a.dataset.sfActor] = Math.max(r.other[a.dataset.sfActor] || 0, Math.round(w.px));
    }
    for (const g of document.querySelectorAll("#skyfolk-decor [data-sf-decor^='mh-']")) add("decor", g.dataset.sfDecor);
    for (const e of document.querySelectorAll("#skyfolk-decor [data-k]")) add("parts", e.dataset.k);
    // the hung bundle's frame (2: the pinch taken)
    const hung = document.querySelector('#skyfolk-decor [data-k="hung"]');
    if (hung && frameOf(hung) === 2 && !r.pinch) { r.pinch = true; r.pinchAt = Math.round(now); }
    const pr = document.querySelector('#skyfolk-decor [data-k="priest"]');
    if (pr && +getComputedStyle(pr).opacity > 0.5) r.priest = true;
    if (r.priest && (!pr || +getComputedStyle(pr).opacity < 0.2)) r.priestGone = true;
    // the tufts (frame 1: picked)
    const tufts = [...document.querySelectorAll("#skyfolk-decor [data-sf-decor^='mh-tuft-'] [data-spot]")];
    if (tufts.length) {
      const n = tufts.filter((e) => frameOf(e) === 1).length;
      r.tufts = Math.max(r.tufts, tufts.length);
      r.pickMin = Math.min(r.pickMin, n);
      r.pickMax = Math.max(r.pickMax, n);
    }
  }, 50);
});
const rec = (p) => p.evaluate(() => JSON.parse(JSON.stringify(__mh)));
const clear = (r) => {
  assert.ok(r.onDecor <= 2, `nobody stands on a decoration (${r.onDecor} px)`);
  assert.ok(r.onFigure <= 2, `nobody stands on another figure (${r.onFigure} px)`);
  assert.equal(r.twice, 0, "no bundle in a hand while the same one stands in the jug");
};
// each walker walked at least px on cards other than the church's
const overCards = (r, kinds, px) => { for (const k of kinds) assert.ok((r.other[k] || 0) >= px, `${k} carried the bundle over the cards (${r.other[k] || 0} px)`); };
const churchDone = () => __mh.priestGone && __mh.priest && document.querySelector('#skyfolk-decor [data-k="priest"]') && __mh.kinds.length >= 3;

describe("Mariä Himmelfahrt", () => {
  h.test("the day, morning: woman, girl and elder carry their bundles over the cards to the church; the priest goes in after them and is back", async (p) => {
    await record(p);
    await until(p, churchDone, null, 60000);
    const r = await rec(p);
    assert.ok(r.decor.includes("mh-church"), `the church (${r.decor})`);
    assert.deepEqual([...r.kinds].sort(), ["child", "elder", "woman"]);
    assert.ok(r.bundle, "the bundles in their hands");
    overCards(r, ["woman", "child", "elder"], 200);
    clear(r);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day, morning on a phone (one column of cards): the walk to church over the cards", async (p) => {
    await record(p);
    await until(p, churchDone, null, 60000);
    const r = await rec(p);
    overCards(r, ["woman", "child", "elder"], 100);
    clear(r);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day, dawn on a row of wide cards: the first walkers come over the cards and go in", async (p) => {
    await record(p);
    await until(p, () => __mh.kinds.includes("woman") && __mh.gaps.length >= 1, null, 60000);
    const r = await rec(p);
    assert.ok(r.decor.includes("mh-church"), `the church (${r.decor})`);
    overCards(r, ["woman", "child"], 100);
    clear(r);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dawn" }), query: ROW, timeout: 90000 });

  h.test("the day with no cards: the woman and the girl stroll along the bottom with their bundles", async (p) => {
    await record(p);
    await until(p, () => __mh.bundle && __mh.kinds.includes("woman") && __mh.kinds.includes("child"), null, 40000);
    const r = await rec(p);
    assert.deepEqual(r.decor, [], "nothing laid without cards");
    clear(r);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: NONE, timeout: 60000 });

  h.test("the day, dusk: home, the bundles stand in the jug and nobody holds one too", async (p) => {
    await record(p);
    await until(p, () => __mh.parts.includes("jugged") && __mh.parts.includes("jugged2") && __mh.seen > 40, null, 60000);
    const r = await rec(p);
    assert.ok(r.kinds.includes("woman"));
    clear(r);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the lead-up, afternoon: the bundle bound in her hands by the table, then in the jug, and the second one seen from the mullein alone", async (p) => {
    await record(p);
    await until(p, () => __mh.bindAlone && __mh.bindFrames.includes(7) && !!document.querySelector('#skyfolk-decor [data-k="jugged2"]'), null, 75000);
    const r = await rec(p);
    assert.deepEqual([...r.bindFrames].sort(), [0, 1, 2, 3, 4, 5, 6, 7], `every step of the binding seen (${r.bindFrames})`);
    assert.ok(r.bindOnJug <= 0, `the bundle being bound covers no jug or bundle in it (${r.bindOnJug} px)`);
    assert.ok(r.decor.includes("mh-house"), `the house (${r.decor})`);
    assert.ok(r.kinds.includes("woman"), `the woman (${r.kinds})`);
    clear(r);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the lead-up, dawn: herbs picked into the basket from the tufts", async (p) => {
    await record(p);
    await until(p, () => __mh.basket && __mh.seen > 40 && !document.querySelector('#skyfolk-show [data-sf-actor="woman"]'), null, 60000);
    const r = await rec(p);
    assert.ok(r.decor.some((d) => d.startsWith("mh-tuft-")), `the tufts (${r.decor})`);
    assert.deepEqual(r.kinds, ["woman"], "the woman alone");
    clear(r);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "dawn" }), timeout: 90000 });

  h.test("the lead-up, morning on two wide cards: two tufts, and she really picks one", async (p) => {
    await record(p);
    await until(p, () => __mh.pickMax > __mh.pickMin && __mh.basket, null, 60000);
    const r = await rec(p);
    assert.equal(r.tufts, 2, "one herb card, two tufts");
    assert.ok(r.pickMin < r.tufts, "a tuft still standing when the morning starts");
    clear(r);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), query: TWO, timeout: 90000 });

  h.test("the afterglow, morning: a bundle hung on the rail, blossoms down", async (p) => {
    await record(p);
    await until(p, () => __mh.parts.includes("hung") && __mh.seen > 40, null, 60000);
    const r = await rec(p);
    assert.ok(r.kinds.includes("woman"));
    clear(r);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the afterglow in a thunderstorm: the hearth's embers, a pinch taken from the hung bundle, and soon someone again", async (p) => {
    await record(p);
    await until(p, () => __mh.decor.includes("mh-hearth") && __mh.pinch && __mh.gaps.some((g) => g.len > 1500 && g.end > __mh.pinchAt), null, 75000);
    const r = await rec(p);
    assert.ok(r.kinds.includes("woman"));
    for (const g of r.gaps) assert.ok(g.len < 7000, `nobody on screen for ${g.len} ms`);
    clear(r);
  }, { mode: "window", cfg: cfg("after", { condition: "lightning-rainy", phase: "afternoon" }), timeout: 100000 });
});
