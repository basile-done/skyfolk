// sveti-trifun-rs on the mock dashboard. The morning: the loaf carried in on
// moving legs and set on its cloth before the shears open, nobody walking
// over it, the vine cut cane by cane and given wine, heads shaken at a clear
// sky, a smile and nods in snow and in rain, hurried in a thunderstorm; the
// next sequence afresh, without a blink; wind and fog. The afternoon: glasses
// in hand all the while, a player by the stone wall, the growers walking on
// in front of him; umbrellas in the rain. The rest of the day the vineyard
// stands empty with its pruned vine. On a phone's two narrow columns the
// whole story, on cards too narrow for it the pruned vine alone, until there
// is a card with room.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sveti-trifun-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (preview) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
const vineyard = (p) => until(p, () => T.decor("vineyard").length === 1, null, 20000);
const GROWERS = ["host", "pruner", "pourer"];
// Watch until the growers have come and gone (times: that often), and the
// player and his notes with them, or ms pass: every 50 ms who
// is on the screen (opacity over 0.5), by name: x the middle, feet, f the
// frame, n the drawing order, has the things in the hands that can be seen;
// and the rects of the heart vine (f its frame), the cloth, the loaf on it,
// the wine in the air, the vineyard (the newest of two while they change
// over; shown: the opacity of all its pictures together) and the wall; the
// number of notes in the air; pass: which visit it is.
const watch = (p, ms, times = 1) => p.evaluate(async ([ms, times]) => {
  const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; };
  const q = (s) => document.querySelector(s), out = [], t0 = performance.now();
  let came = false, pass = 0;
  while (performance.now() - t0 < ms) {
    const s = { a: {}, t: performance.now() - t0 }, all = [...document.querySelectorAll('[data-sf-decor="vineyard"] .db')], db = all[all.length - 1];
    const part = (sel) => (db ? db.querySelector(sel) : null);
    let n = 0;
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const r = box(a), img = a.querySelector("img.st");
      n++;
      if (+getComputedStyle(a).opacity <= 0.5 || r.r < 0 || r.l > innerWidth) continue;
      s.a[a.dataset.sfActor] = { x: (r.l + r.r) / 2, feet: r.b - 2, n, f: Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / (r.r - r.l)), has: [...a.querySelectorAll("[data-look]")].filter((e) => e.style.visibility !== "hidden").map((e) => e.dataset.look) };
    }
    const v = part("[data-vine]");
    s.vine = v && { ...box(v), f: +v.dataset.vine };
    s.cloth = box(part("[data-cloth]"));
    s.loaf = box(part("[data-loaf]"));
    s.wine = box(q('#skyfolk-show [data-look="wine"]'));
    s.box = box(db);
    s.shown = all.reduce((sum, e) => sum + +getComputedStyle(e).opacity, 0);
    s.notes = document.querySelectorAll('[data-sf-decor="cellar"] .tune').length;
    s.wall = box(q('[data-sf-decor="cellar"] .db'));
    const here = ["host", "pruner", "pourer"].some((n) => s.a[n]);
    if (here && !came) pass++;
    s.pass = pass;
    out.push(s);
    if (came && !here && pass >= times && !s.a.fiddler && !s.notes) break;
    came = here;
    await T.sleep(50);
  }
  return { out, F: sfTest.season("sveti-trifun-rs").internals.F, cards: T.cards() };
}, [ms, times]);
const steps = (w, name, ok = () => true) => w.out.filter((s) => s.a[name] && ok(s.a[name], s)).map((s) => ({ ...s.a[name], s }));
const framesOf = (w, name) => new Set(steps(w, name).map((a) => a.f));
const vines = (w) => w.out.filter((s) => s.vine).map((s) => s.vine.f).filter((f, i, all) => f !== all[i - 1]);
// Whoever moves along a card does it on moving legs.
function legsMove(w, name, least = 30) {
  let far = 0, slid = 0;
  const used = new Set();
  for (let i = 1; i < w.out.length; i++) {
    const a = w.out[i - 1].a[name], b = w.out[i].a[name];
    if (!a || !b || Math.abs(a.feet - b.feet) > 0.5 || Math.abs(a.x - b.x) < 1.5) continue;
    if (a.f !== w.F.JUMP && b.f !== w.F.JUMP) { far += Math.abs(a.x - b.x); used.add(b.f); if (a.f > 3 && b.f > 3) slid += Math.abs(a.x - b.x); }
  }
  assert.ok(slid < 12, `${name} slides ${slid} px on still legs`);
  assert.ok(far >= least, `${name} walked ${far} px`);
  assert.ok([0, 1, 2, 3].filter((f) => used.has(f)).length >= 3, `${name} walks in the frames ${[...used]}`);
}
// The loaf comes in the host's hands, on foot, and then lies on the cloth;
// the feet of all three stay off the cloth (the shoes reach 12 px behind
// and 8 px ahead of the middle).
function loafCarried(w) {
  const held = steps(w, "host", (a) => a.has.includes("loaf"));
  const afoot = held.filter((a) => a.f < 4).map((a) => a.x);
  assert.ok(afoot.length > 10 && Math.max(...afoot) - Math.min(...afoot) > 60, `the loaf carried in on foot: ${afoot}`);
  assert.ok(framesOf(w, "host").has(w.F.SET), "bent to set it down");
  const first = w.out.findIndex((s) => s.loaf), { loaf, cloth } = w.out[first];
  assert.ok(first > w.out.indexOf(held[0].s), "on the cloth only once it was carried there");
  assert.ok(loaf.l >= cloth.l && loaf.r <= cloth.r && loaf.b <= cloth.b, "the loaf lies on the cloth");
  assert.ok(steps(w, "host", (a, s) => s.loaf && a.has.includes("loaf")).length <= 1, "one loaf");
  for (const n of GROWERS) for (const a of steps(w, n, (a, s) => s.cloth && Math.abs(a.feet - s.cloth.b) < 20)) {
    assert.ok(n === "host" ? a.x + 8 <= a.s.cloth.l + 4 : a.x - 12 >= a.s.cloth.r - 4, `${n} at ${a.x} treads on the cloth ${a.s.cloth.l}–${a.s.cloth.r}`);
  }
}
// The bread first, whatever the way in: the shears open over the vine only
// once the loaf has lain on its cloth for a moment.
function breadFirst(w) {
  const laid = w.out.find((s) => s.loaf), open = w.out.find((s) => s.a.pruner && [w.F.OPEN, w.F.SNIP].includes(s.a.pruner.f));
  assert.ok(laid && open, "a loaf on its cloth and shears at the vine");
  assert.ok(open.t - laid.t >= 400, `the loaf on its cloth at ${Math.round(laid.t)} ms, the shears open at ${Math.round(open.t)} ms`);
}
// The shears at the vine, cane by cane, then wine out of the jug onto it.
function prunedAndWatered(w) {
  assert.deepEqual(vines(w).slice(0, 6), [0, 1, 2, 3, 4, 5], "uncut, four canes one by one, wine");
  for (const f of ["OPEN", "SNIP"]) {
    const cut = steps(w, "pruner", (a) => a.f === w.F[f]);
    assert.ok(cut.length, `shears ${f}`);
    for (const a of cut) assert.ok(a.x + 22 > a.s.vine.l + 6 && a.x + 22 < a.s.vine.r - 6, "the blades at the vine");
  }
  const pours = steps(w, "pourer", (a, s) => s.wine);
  assert.ok(pours.length > 5, "wine poured");
  for (const { f, has, s } of pours) {
    assert.ok(f === w.F.POUR && has.includes("jug"), "from the jug in the hand");
    const mid = (s.vine.l + s.vine.r) / 2;
    assert.ok(s.wine.l < mid + 8 && s.wine.r > mid - 8 && s.wine.b > s.vine.t + 20 && s.wine.t < s.vine.b, "over the vine that was cut");
  }
}
const pleased = (w) => { for (const n of GROWERS) { const f = framesOf(w, n); assert.ok(f.has(w.F.GLAD) && f.has(w.F.BOW), `${n} smiles and nods: ${[...f]}`); assert.ok(!f.has(w.F.UP) && !f.has(w.F.SHAKE), `${n} shakes no head`); } };
const worried = (w) => { for (const n of GROWERS) { const f = framesOf(w, n); assert.ok(f.has(w.F.UP) && f.has(w.F.SHAKE) && f.has(w.F.SHAKE + 1), `${n} looks up and shakes the head: ${[...f]}`); assert.ok(!f.has(w.F.GLAD), `${n} is not pleased`); } };
const PAGE = { mode: "window", timeout: 90000 };

describe("sveti-trifun-rs", () => {
  h.test("the morning: the loaf carried in and set on its cloth, the vine cut and given wine; heads shaken at the clear sky", async (p) => {
    await vineyard(p);
    const w = await watch(p, 32000);
    loafCarried(w);
    breadFirst(w);
    prunedAndWatered(w);
    worried(w);
    for (const n of GROWERS) legsMove(w, n);
    assert.ok(!w.out.some((s) => Object.values(s.a).some((a) => a.has.includes("glass"))), "no glass in the morning's work");
  }, { ...PAGE, cfg: cfg({ condition: "sunny", phase: "morning" }) });

  for (const [condition, temperature] of [["snowy", -3], ["rainy", 6]]) h.test(`the morning, ${condition}: the work goes ahead, the growers smile and nod`, async (p) => {
    await vineyard(p);
    const w = await watch(p, 32000);
    pleased(w);
    breadFirst(w);
    prunedAndWatered(w);
    for (const n of GROWERS) assert.equal(steps(w, n).every((a) => a.has.includes("snow")), condition === "snowy", `snow on the ${n}`);
    assert.equal(await p.evaluate(() => !!document.querySelector('[data-sf-decor="vineyard"] [data-vine-snow]')), condition === "snowy", "snow on the vine");
  }, { ...PAGE, cfg: cfg({ condition, phase: "morning", temperature }) });

  h.test("the next sequence starts afresh, an empty cloth and an uncut vine, without a blink", async (p) => {
    await vineyard(p);
    const w = await watch(p, 70000, 2), next = w.out.filter((s) => s.pass === 2);
    const from = w.out.findIndex((s) => s.pass === 1), last = w.out.findLastIndex((s) => s.pass === 1 && GROWERS.some((n) => s.a[n])), end = w.out[last];
    assert.ok(end.loaf && end.vine.f === 5, "the loaf on its cloth and the wine on the vine to the end");
    assert.ok(next.length && !next[0].loaf && !next[0].wine && next[0].vine.f === 0, "afresh");
    breadFirst({ ...w, out: next });
    const low = Math.min(...w.out.slice(from).map((s) => s.shown));
    assert.ok(low > 0.9, `the old picture fades out over the new one: ${low} at the least`);
  }, { ...PAGE, cfg: cfg({ condition: "cloudy", phase: "morning" }) });

  h.test("the morning in wind: stones on the cloth; in fog the far row fades", async (p) => {
    await vineyard(p);
    const look = () => p.evaluate(() => [document.querySelector("[data-cloth]").dataset.cloth, +getComputedStyle(document.querySelector("[data-far]")).opacity]);
    const [stones, near] = await look();
    assert.equal(stones, "1");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="vineyard"] [data-flap]').length), 2, "the corners of the cloth lift");
    await p.evaluate(() => wb.setPreview({ condition: "fog", phase: "morning" }));
    await until(p, () => document.querySelector("[data-cloth]") && document.querySelector("[data-cloth]").dataset.cloth === "0", null, 60000);
    const [, far] = await look();
    assert.ok(far < near / 2, `${far} in fog, ${near} in wind`);
  }, { ...PAGE, cfg: cfg({ condition: "windy", phase: "morning" }) });

  h.test("the afternoon: glasses in hand all the while, a player by the stone wall, and on along the wall's card in front of him", async (p) => {
    await until(p, () => T.decor("vineyard").length === 1 && T.decor("cellar").length === 1, null, 20000);
    const w = await watch(p, 32000);
    assert.equal(vines(w)[0], 5, "the vine pruned and given wine");
    assert.ok(w.out.every((s) => !s.loaf && !s.cloth), "no bread");
    worried(w);
    for (const n of GROWERS) {
      assert.ok(steps(w, n).every((a) => a.has.includes("glass")), `the glass stays in the ${n}'s hand`);
      assert.ok(steps(w, n, (a, s) => a.x > s.box.l && a.x < s.box.r && Math.abs(a.feet - s.box.b) < 6).length, `${n} among the vines`);
      const on = steps(w, n, (a, s) => s.wall && a.x > s.wall.l && a.x < s.wall.r && Math.abs(a.feet - s.wall.b) < 6).map((a) => a.x);
      assert.ok(Math.max(...on) - Math.min(...on) > 60, `${n} walks along the wall: ${on}`);
      legsMove(w, n, 80);
    }
    const played = steps(w, "fiddler", (a, s) => s.wall && a.x > s.wall.l && a.x < s.wall.r);
    assert.ok(played.length && new Set(played.map((a) => a.f)).size === 2, "the player draws the bow");
    for (const n of GROWERS) for (const a of steps(w, n, (a, s) => s.a.fiddler && s.wall && a.f < 4 && Math.abs(a.feet - s.wall.b) < 6)) assert.ok(a.n > a.s.a.fiddler.n && a.feet - a.s.a.fiddler.feet >= 3, `the ${n} passes in front of the player`);
    assert.ok(w.out.some((s) => s.notes), "music");
    assert.ok(w.out.every((s) => !s.notes || s.a.fiddler), "no note without the player");
  }, { ...PAGE, cfg: cfg({ condition: "sunny", phase: "afternoon" }) });

  h.test("the afternoon in rain: under umbrellas, a smile and nods", async (p) => {
    await seen(p, `${actor("host")} [data-look="umbrella"]`);
    const w = await watch(p, 32000);
    for (const n of GROWERS) assert.ok(steps(w, n).every((a) => a.has.includes("umbrella") && a.has.includes("grip")), `${n} holds an umbrella`);
    pleased(w);
  }, { ...PAGE, cfg: cfg({ condition: "rainy", phase: "afternoon" }) });

  for (const [when, wx] of [["dawn", { phase: "dawn" }], ["dusk", { phase: "dusk" }], ["night", { phase: "night", rising: false }], ["the small hours", { phase: "night", rising: true }]]) h.test(`${when}: the vineyard stands empty, the pruned vine with its cuts`, async (p) => {
    await vineyard(p);
    const w = await watch(p, 3000);
    assert.ok(w.out.every((s) => !Object.keys(s.a).length), "nobody");
    assert.deepEqual(vines(w), [4]);
    assert.equal(await p.evaluate(() => T.decor("cellar").length), 0);
  }, { ...PAGE, cfg: cfg({ condition: "cloudy", ...wx }) });

  // Two columns of tiles about 170 px wide, no wider card on the page.
  const NARROW = { ...PAGE, viewport: PHONE, query: { cols: 2, stack: 0 } };
  const fits = async (p) => assert.ok(await p.evaluate(() => { const b = T.decor("vineyard")[0].getBoundingClientRect(); return T.cards().every((c) => c.r - c.l < 192) && T.cards().some((c) => b.left >= c.l && b.right <= c.r && Math.abs(b.bottom - c.t) < 4); }), "inside a narrow card");
  h.test("a phone with narrow cards only: the whole morning", async (p) => {
    await vineyard(p);
    await fits(p);
    const w = await watch(p, 32000);
    loafCarried(w);
    breadFirst(w);
    prunedAndWatered(w);
    worried(w);
  }, { ...NARROW, cfg: cfg({ condition: "sunny", phase: "morning" }) });
  h.test("a phone with narrow cards only, a thunderstorm with rain: the bread first though they hurry, a smile and nods", async (p) => {
    await vineyard(p);
    await fits(p);
    const w = await watch(p, 32000);
    loafCarried(w);
    breadFirst(w);
    prunedAndWatered(w);
    pleased(w);
  }, { ...NARROW, cfg: cfg({ condition: "lightning-rainy", phase: "morning", temperature: 6 }) });
  h.test("a phone with one column: the bread first", async (p) => {
    await vineyard(p);
    breadFirst(await watch(p, 32000));
  }, { ...PAGE, viewport: PHONE, cfg: cfg({ condition: "cloudy", phase: "morning" }) });
  h.test("a phone with narrow cards only: the pruned vine at night", async (p) => {
    await vineyard(p);
    await fits(p);
    assert.deepEqual(vines(await watch(p, 500)), [4]);
  }, { ...NARROW, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }) });
  h.test("cards too narrow to work on: the pruned vine alone, the growers with the loaf along the bottom", async (p) => {
    await vineyard(p);
    await fits(p);
    await until(p, (s) => { const e = document.querySelector(s); return e && "sfFixed" in e.dataset && e.getBoundingClientRect().left > 0; }, actor("host"), 30000);
    const w = await watch(p, 2000);
    assert.deepEqual(vines(w), [4]);
    assert.ok(w.out.every((s) => !s.cloth && !s.loaf), "no cloth without room");
    assert.ok(steps(w, "host").every((a) => a.has.includes("loaf")));
  }, { ...NARROW, query: { cols: 3, stack: 0 }, cfg: cfg({ condition: "sunny", phase: "morning" }) });

  h.test("cards too narrow to work on, the afternoon: glasses along the bottom, no wall; given room, the vineyard and the wall", async (p) => {
    await vineyard(p);
    await fits(p);
    await until(p, (s) => { const e = document.querySelector(s); return e && "sfFixed" in e.dataset && e.getBoundingClientRect().left > 0; }, actor("host"), 30000);
    const w = await watch(p, 2000);
    assert.deepEqual(vines(w), [5]);
    assert.ok(w.out.every((s) => !s.wall && !s.a.fiddler), "no wall and no player without a vineyard to walk from");
    assert.ok(steps(w, "host").every((a) => a.has.includes("glass")));
    // the page laid out anew, a card to a row: the vine alone makes way
    await p.evaluate(() => { for (const g of T.deepAll((n) => n.localName === "hui-grid-section")) g.shadowRoot.appendChild(Object.assign(document.createElement("style"), { textContent: ":host{grid-template-columns:1fr!important}" })); });
    await until(p, () => { const b = T.decor("vineyard")[0]; return b && b.getBoundingClientRect().width >= 150 && T.decor("cellar").length === 1; }, null, 60000);
  }, { ...NARROW, query: { cols: 3, stack: 0 }, cfg: cfg({ condition: "sunny", phase: "afternoon" }) });

  h.test("on its real date, 14 February 2027", async (p) => {
    await until(p, () => T.decor("vineyard").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { ...PAGE, cfg: { ...only(ID), preview: { date: "2027-02-14", condition: "sunny", phase: "morning" } } });
});
