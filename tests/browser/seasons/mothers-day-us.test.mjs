// mothers-day-us on the mock dashboard: at dawn the child at the table draws
// the heart on the card stage by stage, the carnation in its glass beside it
// (in wind the glass stands on the card's other half and the card flutters);
// in the morning the mother kneels, the card is handed over first, then the
// single carnation, which she keeps, and in the next sequence the child pins
// it on her, no face ever covered; in the afternoon the family sits with the
// carnation in the middle and the grown child holds the bunch out to the
// mother, under a raincoat on the way when it rains; at dusk and in the
// evening the lamp is lit and the mother and the child come to the card on
// the shelf; in the small hours the child comes alone, the card still blank.
// Each scene also plays with no cards, with narrow ones, and again after a
// scroll took its card out of view; a scroll while the flowers arrive hands
// nothing over; on narrow cards the two at the shelf stand apart; what is on
// the shelf is never in somebody's hands along the bottom as well.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, LATER } from "../lib/helpers.mjs";

const h = harness();
const ID = "mothers-day-us";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });

// Samples the show from now on, each change once, until the condition `done`
// holds (a function of the samples so far, as text) or ms are over.
const film = (p, ms, done = "() => false") => p.evaluate(async ([ms, done]) => {
  const out = [], t0 = performance.now(), end = (0, eval)(done);
  let last = "";
  const q = (sel) => [...document.querySelectorAll(sel)], md = (n) => document.querySelector(`[data-md="${n}"]`);
  const shown = (e) => { const r = e.getBoundingClientRect(); return +getComputedStyle(e).opacity > 0.5 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight; };
  while (performance.now() - t0 < ms) {
    const s = { actors: q("#skyfolk-show [data-sf-actor]").filter(shown).map((e) => e.dataset.sfActor).sort().join("+") };
    for (const who of ["child", "mother", "grown"]) s[who] = q(`#skyfolk-show [data-sf-actor="${who}"] [data-look]`).filter((e) => e.style.visibility !== "hidden").map((e) => e.dataset.look).sort().join("+");
    s.heart = q(".md-heart").length > 0;
    s.glow = q("#skyfolk-show [data-sf-actor] .glow").length > 0;
    s.table = md("table") ? +md("table").dataset.frame : null;
    s.card = md("card") ? +md("card").dataset.frame : null;
    s.sky = md("window") ? md("window").dataset.sky : null;
    for (const n of ["vase", "tree", "lamp", "flat", "childsit"]) s[n] = !!md(n);
    const k = JSON.stringify(s);
    if (k !== last) { out.push(s); last = k; }
    if (end(out)) break;
    await T.sleep(60);
  }
  return out;
}, [ms, String(done)]);
const firstAt = (f, ok) => f.findIndex(ok);
const holds = (s, who, what) => s[who].split("+").includes(what);
const pic = (p, n, timeout = LATER) => until(p, (n) => document.querySelector(`[data-md="${n}"]`), n, timeout);
// A frame of the story by hand: the screen box of an actor or a part.
const boxOf = (p, sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }, sel);

describe("mothers-day-us", () => {
  h.test("dawn: the child at the table draws the heart stage by stage; the carnation waits in its glass", async (p) => {
    await pic(p, "childsit");
    const f = await film(p, 25000, (o) => o.some((s) => s.card === 3 && s.heart));
    assert.ok(f.at(-1).heart, "a heart once it is done");
    assert.ok(f.every((s) => s.vase && s.childsit && !s.flat), "the glass stands all along, not on the card");
    const stages = f.map((s) => s.card).filter((v, i, a) => v !== a[i - 1]);
    assert.deepEqual(stages.slice(0, 4), [0, 1, 2, 3], `${stages}`);
  }, { mode: "window", cfg: cfg("sunny", "dawn"), timeout: 60000 });

  h.test("dawn, wind: the glass stands on the card's other half, clear of the drawing, and the card flutters", async (p) => {
    await pic(p, "flat");
    const [flat, vase, card] = [await boxOf(p, '[data-md="flat"]'), await boxOf(p, '[data-md="vase"]'), await boxOf(p, '[data-md="card"]')];
    assert.ok(Math.min(flat.r, vase.r) - Math.max(flat.l, vase.l) >= 12 && vase.b > flat.t && vase.b <= flat.b, `the glass on the flat half: ${JSON.stringify([flat, vase])}`);
    assert.ok(Math.abs(flat.l - card.r) <= 6 && vase.l >= card.r - 4, "which is the card's, beside its drawing");
    assert.ok(await p.evaluate(() => document.querySelector('[data-md="card"]').getAnimations().length > 0), "it flutters");
    // the card is drawn anew at each stroke: the new one goes on where the old one was, never from the start
    const jumps = await p.evaluate(async () => {
      const out = [], t0 = performance.now();
      let was = document.querySelector('[data-md="card"]');
      while (performance.now() - t0 < 20000 && out.length < 5) {
        const c = document.querySelector('[data-md="card"]');
        if (c && c !== was) { const a = c.getAnimations()[0]; out.push(a ? Math.round(document.timeline.currentTime - a.currentTime) : null); was = c; }
        await new Promise(requestAnimationFrame);
      }
      return out;
    });
    assert.ok(jumps.length === 5 && jumps.every((x) => x !== null && Math.abs(x - jumps[0]) <= 1), `one beat over ${jumps.length} redraws: ${jumps}`);
  }, { mode: "window", cfg: cfg("windy", "dawn"), timeout: 60000 });

  h.test("morning: the card first, then the carnation, which she keeps; the next time the child pins it on her", async (p) => {
    const f = await film(p, 60000, (o) => { const i = o.findIndex((s) => s.mother.split("+").includes("pin")); return i >= 0 && o.length > i + 1; });
    const card = firstAt(f, (s) => holds(s, "child", "card"));
    const taken = firstAt(f, (s) => holds(s, "mother", "card"));
    const flower = firstAt(f, (s) => holds(s, "child", "flower") && holds(s, "mother", "card"));
    const kept = firstAt(f, (s) => holds(s, "mother", "flower"));
    const pinned = firstAt(f, (s) => holds(s, "mother", "pin"));
    assert.ok(card >= 0 && card < taken && taken <= flower && flower < kept, `card ${card}, taken ${taken}, flower ${flower}, kept ${kept}`);
    assert.ok(pinned > kept, `pinned on a later visit (${pinned})`);
    assert.ok(f.slice(kept, pinned).some((s) => s.heart) && !f.slice(0, kept).some((s) => s.heart), "a heart as she has it");
    assert.ok(f.slice(taken).some((s) => holds(s, "mother", "card") && holds(s, "mother", "flower")), "she keeps the card with it");
    assert.ok(f.every((s) => s.table === null && !holds(s, "child", "umbrella")), "no table in the morning, no umbrella in the sun");
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 90000 });

  h.test("morning, rain: both under umbrellas, and the giving goes on", async (p) => {
    const f = await film(p, 30000, (o) => o.some((s) => s.mother.includes("flower")));
    assert.ok(f.some((s) => holds(s, "mother", "flower")), "the carnation is given");
    for (const s of f) for (const who of ["child", "mother"]) if (s.actors.includes(who)) assert.ok(holds(s, who, "umbrella"), `${who}: ${JSON.stringify(s)}`);
  }, { mode: "window", cfg: cfg("rainy", "morning"), timeout: 60000 });

  h.test("morning, snow: snow on both their heads; morning, fog: a glow; wind: the card flutters in the hands", async (p) => {
    let f = await film(p, LATER, (o) => o.some((s) => s.actors === "child+mother"));
    assert.ok(f.some((s) => holds(s, "child", "snow") && holds(s, "mother", "snow")), JSON.stringify(f.at(-1)));
    await p.evaluate(() => wb.setPreview({ condition: "fog", phase: "morning" }));
    f = await film(p, 45000, (o) => o.some((s) => s.glow));
    assert.ok(f.some((s) => s.glow), "a glow in the fog");
    await p.evaluate(() => wb.setPreview({ condition: "windy", phase: "morning" }));
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-look="card"]')].some((e) => e.getAnimations().length > 0), null, 45000);
  }, { mode: "window", cfg: cfg("snowy", "morning"), timeout: 150000 });

  h.test("a mild sunny afternoon: the table in the garden, the bunch held out next to the mother, on the table once they sit", async (p) => {
    await pic(p, "table");
    const f = film(p, 30000, (o) => o.some((s) => s.table === 2));
    // held out: the picture in the giver's hand ends at the mother's side, and the next frame has it there
    await until(p, () => document.querySelector('#skyfolk-show [data-look="bunch"]') && document.querySelector('[data-sf-actor="grown"] img.st').style.transform === `translateX(${-7 * 28}px)`, null, LATER);
    const held = await boxOf(p, '#skyfolk-show [data-look="bunch"]'), table = await boxOf(p, '[data-md="table"]');
    const beside = table.l + 2 + 2 * (52 + 5.5); // the bunch's middle on the table's picture (BUNCH_X)
    assert.ok(Math.abs((held.l + held.r) / 2 - beside) <= 10, `held out at ${(held.l + held.r) / 2}, hers at ${beside}: it does not jump`);
    const s = await f;
    assert.equal(s[0].table, 0, "three at the table, a chair free");
    assert.ok(s.every((x) => x.vase && x.tree && x.sky === null), "the carnation in the middle, in the garden");
    const came = firstAt(s, (x) => holds(x, "grown", "bunch")), handed = firstAt(s, (x) => x.table === 1), sat = firstAt(s, (x) => x.table === 2);
    assert.ok(came >= 0 && came < handed && handed < sat, `came ${came}, handed ${handed}, sat ${sat}`);
    assert.ok(s.slice(handed, sat).some((x) => x.heart), "a heart as she has it");
    assert.ok(s.every((x) => !holds(x, "grown", "coat")), "no coat in the sun");
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 21 }), timeout: 60000 });

  h.test("a rainy afternoon: indoors, the rain in the window, and the bunch comes under a raincoat that is opened to hand it over", async (p) => {
    await pic(p, "table");
    const f = await film(p, 30000, (o) => o.some((s) => s.table === 2));
    assert.ok(f.every((s) => s.sky === "day-rain" && !s.tree), "rain at the window");
    const covered = firstAt(f, (s) => holds(s, "grown", "coat")), open = firstAt(f, (s) => holds(s, "grown", "bunch") && !holds(s, "grown", "coat") && s.table === 0);
    assert.ok(covered >= 0 && open > covered, `under the coat ${covered}, held out ${open}`);
    assert.ok(f.every((s) => !(holds(s, "grown", "coat") && holds(s, "grown", "bunch"))), "hidden until then");
    assert.ok(f.some((s) => s.table === 2), "then they sit");
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 60000 });

  h.test("a snowy afternoon: snow on who comes in, none at the table indoors", async (p) => {
    await pic(p, "table");
    const f = await film(p, 30000, (o) => o.some((s) => s.table === 1));
    const outside = firstAt(f, (s) => holds(s, "grown", "coat") && holds(s, "grown", "snow")), inside = firstAt(f, (s) => holds(s, "grown", "bunch"));
    assert.ok(outside >= 0 && inside > outside, `${outside}, ${inside}`);
    assert.ok(f.slice(inside).every((s) => !holds(s, "grown", "snow")), "stepped in");
  }, { mode: "window", cfg: cfg("snowy", "afternoon"), timeout: 60000 });

  h.test("dusk and the evening: the lamp, the card and the carnation on the shelf; the mother and the child come to look", async (p) => {
    for (const [condition, phase, sky] of [["partlycloudy", "dusk", "low-partly"], ["rainy", "night", "night-rain"]]) {
      await p.evaluate(([condition, phase]) => wb.setPreview({ condition, phase, rising: false }), [condition, phase]);
      await until(p, (sky) => { const w = document.querySelector('[data-md="window"]'); return w && w.dataset.sky === sky; }, sky, 45000);
      const f = await film(p, 30000, (o) => o.some((s) => s.actors === "child+mother"));
      assert.ok(f.every((s) => s.card === 3 && s.vase && s.lamp), `${phase}: the finished card, the flower and the lamp`);
      assert.ok(f.some((s) => s.actors === "child+mother"), `${phase}: both come`);
      assert.ok(f.every((s) => !holds(s, "mother", "umbrella")), "indoors");
      await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="mother"] .md-heart'), null, LATER); // the heart over her
    }
  }, { mode: "window", cfg: cfg("partlycloudy", "dusk"), timeout: 150000 });

  h.test("the small hours: the card still blank, no lamp; the child alone comes to look", async (p) => {
    await pic(p, "shelf");
    const f = await film(p, 30000, (o) => o.some((s) => s.actors === "child"));
    assert.ok(f.every((s) => s.card === 0 && s.vase && !s.lamp && s.sky === "night-clear"), JSON.stringify(f[0]));
    assert.ok(f.some((s) => s.actors === "child") && f.every((s) => !s.actors.includes("mother")), "the child comes");
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 60000 });

  // Every phase, where a thing for the cards cannot stand: with what they
  // carry along the bottom of the screen; the giving is played there too.
  const PHASES = [["dawn", {}, "child", "card"], ["morning", {}, "mother", "flower"], ["afternoon", {}, "mother", "bunch"], ["dusk", {}, "mother", "flower"], ["night", { rising: true }, "child", "flower"]];
  for (const [phase, o, who, what] of PHASES) h.test(`no cards: ${phase} plays along the bottom of the screen (${who}, ${what})`, async (p) => {
    await until(p, ([who, what]) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${who}"] [data-look="${what}"]`)].some((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom > innerHeight - 60; }), [who, what], 45000);
  }, { mode: "window", viewport: { width: 390, height: 800 }, query: { tiles: 0 }, cfg: cfg("sunny", phase, o), timeout: 70000 });

  h.test("a phone with two columns of narrow cards: every phase plays on a card, the giving too", async (p) => {
    for (const [phase, o, sel] of [["afternoon", {}, '[data-md="table"][data-frame="1"]'], ["dawn", {}, '[data-md="childsit"]'], ["dusk", {}, '[data-sf-actor="mother"][data-sf-tied]'], ["morning", {}, '[data-sf-actor="mother"][data-sf-tied] [data-look="flower"]']]) {
      await p.evaluate(([phase, o]) => wb.setPreview({ condition: "sunny", phase, ...o }), [phase, o]);
      await until(p, (sel) => { const e = document.querySelector(sel); if (!e) return false; const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && T.cards().some((c) => (r.left + r.right) / 2 > c.l && (r.left + r.right) / 2 < c.r); }, sel, 60000).catch(() => assert.fail(`${phase}: ${sel} not seen on a card`));
    }
  }, { mode: "window", viewport: { width: 360, height: 800 }, query: { cols: 2, stack: 0 }, cfg: cfg("sunny", "afternoon", { temperature: 21 }), timeout: 260000 });

  for (const width of [320, 360]) h.test(`dusk on narrow cards (${width} px, two columns): the mother and the child stand apart at the shelf`, async (p) => {
    await until(p, () => document.querySelector('[data-sf-actor="mother"][data-sf-tied] .md-heart') && document.querySelector('[data-sf-actor="child"][data-sf-tied]'), null, 45000);
    const [m, c, shelf] = [await boxOf(p, '[data-sf-actor="mother"]'), await boxOf(p, '[data-sf-actor="child"]'), await boxOf(p, '[data-md="shelf"]')];
    assert.ok(m.l >= shelf.r - 4, `beside the shelf, not before it: ${JSON.stringify([shelf, m])}`);
    assert.ok(m.r <= c.l + 4 || c.r <= m.l + 4, `apart: ${JSON.stringify([m, c])}`);
  }, { mode: "window", viewport: { width, height: 800 }, query: { cols: 2, stack: 0 }, cfg: cfg("sunny", "dusk"), timeout: 70000 });

  // One row of cards right under the strip: the thing stands there, and nobody
  // can walk on its card.
  for (const [phase, o, who, thing] of [["night", { rising: true }, "child", "shelf"], ["dusk", {}, "child+mother", "shelf"], ["afternoon", {}, "grown", "table"]]) h.test(`one row of cards, ${phase}: ${who} along the bottom, nothing shown twice`, async (p) => {
    await pic(p, thing);
    const f = await film(p, 45000, `(o) => { const i = o.findIndex((s) => s.actors === "${who}"); return i >= 0 && o.slice(i).some((s) => !s.actors); }`);
    assert.ok(f.some((s) => s.actors === who), `${who} come past: ${JSON.stringify(f.at(-1))}`);
    if (thing === "shelf") assert.ok(f.every((s) => ["child", "mother"].every((w) => !holds(s, w, "card") && !holds(s, w, "flower"))), "the card and the carnation are on the shelf only");
    else assert.ok(f.some((s) => holds(s, "grown", "bunch")) && f.every((s) => s.table === null || s.table === 0), "the bunch is on its way, and not on the table as well");
  }, { mode: "window", query: { tiles: 2, stack: 0, cols: 2 }, cfg: cfg("sunny", phase, o), timeout: 80000 });

  h.test("a scroll while the grown child arrives: nobody has the flowers, the chair stays free; then they are brought", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="grown"][data-sf-tied] [data-look="coat"]'), null, LATER);
    await p.evaluate(() => scrollBy(0, 40));
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="grown"]'), null, 5000);
    // until the next one comes: the table as it was
    let f = await film(p, LATER, (o) => o.some((s) => s.actors === "grown"));
    assert.ok(f.some((s) => s.table === 0) && f.every((s) => s.table === null || s.table === 0), `the table: ${f.map((s) => s.table)}`);
    f = await film(p, LATER, (o) => o.some((s) => s.table === 2));
    assert.ok(f.some((s) => s.table === 1) && f.at(-1).table === 2, "then the flowers are handed over");
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 100000 });

  for (const [phase, thing] of [["dawn", "desk"], ["afternoon", "table"], ["dusk", "shelf"]]) h.test(`${phase}: its card scrolled out of view, the scene plays on on another`, async (p) => {
    await pic(p, thing);
    await until(p, (n) => { const r = document.querySelector(`[data-md="${n}"]`).getBoundingClientRect(); return r.top > 0; }, thing);
    await p.evaluate(() => scrollTo(0, 1200));
    await until(p, () => !document.querySelector("[data-md]"), null, LATER);
    await until(p, (n) => { const e = document.querySelector(`[data-md="${n}"]`); if (!e) return false; const r = e.getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight; }, thing, 40000);
    assert.ok(await p.evaluate(() => scrollY > 600), "still scrolled");
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg("sunny", phase), timeout: 90000 });

  h.test("a scroll in the middle of the giving: the two go, and nothing of theirs stays in the air; then it plays again", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="mother"] [data-look="flower"]'), null, LATER);
    await p.evaluate(() => scrollBy(0, 200));
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor], #skyfolk-show > [data-md]"), null, 3000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="card"]'), null, LATER);
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 90000 });
});
