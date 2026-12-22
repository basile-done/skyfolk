// Pinksterbruidjes on the mock dashboard: Friday's bare arches and the binding
// indoors, Saturday's rehearsal, Whit Sunday's dawn (flowers and eggs, once and
// for all), the street (the arch group walks up, the ring, the Rosa's dance,
// the door, the treats), the row with its notes, the great ring, the crown at
// dusk; rain, wind, snow, heat, storm; a phone; and every part without cards.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pinksterbruidjes-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, date, wx = {}) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 17, condition: "sunny", phase: "morning", rising: true, ...wx } });
const FRIDAY = "2027-05-14", SATURDAY = "2027-05-15", SUNDAY = "2027-05-16";
const NOON = { phase: "afternoon", rising: false }, DUSK = { phase: "dusk", rising: false }, DAWN = { phase: "dawn" };
const LONG = 60000;
const STAGE = '[data-sf-decor="pb-stage"]';
// the stage's scene and the pictures on it, once it is up
const stage = (p, scene) => until(p, ([d, s]) => !!document.querySelector(`${d} [data-scene="${s}"]`), [STAGE, scene], LONG);
const count = (p, name) => p.evaluate(([d, n]) => document.querySelectorAll(`${d} [data-pb="${n}"]`).length, [STAGE, name]);
const art = (p, name) => p.evaluate(([d, n]) => { const e = document.querySelector(`${d} [data-pb="${n}"]`); return e && e.dataset.art; }, [STAGE, name]);
// A shower: once a wait has been seen and the dance after it, → the beats.
const waited = async (p) => {
  await until(p, () => __beats.some((b, i) => b.beat === "dance" && i && __beats[i - 1].beat === "wait"), null, LONG);
  return p.evaluate(() => __beats);
};
const inOrder = (beats) => {
  beats.forEach((b, i) => { if (b.beat === "dance" && i) assert.equal(beats[i - 1].beat, "wait", "no dance before the shower is waited out"); });
  const waits = beats.filter((b) => b.beat === "wait").flatMap((b) => b.seen);
  assert.ok(waits.length && waits.every((s) => s.ring && !s.plays), "the ring stands still while they wait");
  return waits;
};
const has = (p, sel) => until(p, ([d, s]) => !!document.querySelector(`${d} ${s}`), [STAGE, sel], LONG);
// In the page: a piece of the stage; the frame it shows now (whole frames);
// is its strip playing; an actor's boxes that can be seen.
const install = (p) => p.evaluate((D) => {
  window.__piece = (n) => document.querySelector(`${D} [data-pb="${n}"]`);
  window.__frame = (n) => { const e = window.__piece(n), i = e && e.querySelector("img"); return i ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / e.offsetWidth) || 0 : -1; };
  window.__plays = (n) => { const e = window.__piece(n), i = e && e.querySelector("img"); return !!i && i.getAnimations().some((a) => a.playState === "running"); };
  window.__here = (n) => { const e = window.__piece(n); return !!e && +getComputedStyle(e).opacity > 0.9; };
  window.__actors = (n) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${n ? `="${n}"` : ""}]`)].filter((e) => { const r = e.getBoundingClientRect(); return +getComputedStyle(e).opacity > 0.9 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.top < innerHeight; });
  // f() every frame for ms → its values
  window.__watch = async (ms, f) => { const out = []; for (const t0 = performance.now(); performance.now() - t0 < ms;) { out.push(f()); await new Promise((r) => requestAnimationFrame(r)); } return out; };
  // f() every frame until enough(what it gave so far), at most a minute → its values
  window.__gather = async (f, enough) => { const out = []; for (const t0 = performance.now(); performance.now() - t0 < 60000;) { out.push(f()); if (enough(out)) break; await new Promise((r) => requestAnimationFrame(r)); } return out; };
  // The stage's beats in the order they came ("wait" out a shower, "dance"),
  // each with what was seen at every change of the stage while it lasted.
  window.__beats = [];
  new MutationObserver(() => {
    const box = document.querySelector(`${D} [data-beat]`), beat = (box && box.dataset.beat) || "";
    let last = window.__beats[window.__beats.length - 1];
    if (!last || last.beat !== beat) window.__beats.push(last = { beat, seen: [] });
    last.seen.push({ plays: window.__plays("ring"), ring: !!window.__piece("ring"), open: !!window.__piece("neighbour") });
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-beat", "data-strip"] });
}, STAGE);

describe("Pinksterbruidjes", () => {
  h.test("lead-up Friday: the bare arches and the hoop wait, a cat beside them", async (p) => {
    await stage(p, "bare");
    assert.equal(await count(p, "arch"), 2);
    assert.equal(await count(p, "hoop"), 1);
    assert.equal(await count(p, "cat"), 1);
  }, { mode: "window", cfg: cfg("lead", FRIDAY, NOON) });

  h.test("lead-up Friday evening: two grown-ups at the arch and the hoop, facing them; the green goes on and stays on", async (p) => {
    await install(p);
    await stage(p, "bind");
    assert.equal(await art(p, "folkA"), "folkA", "indoors nothing for the rain");
    assert.equal(await art(p, "folkB"), "folkB");
    assert.equal(await p.evaluate(() => __frame("hall")), 1, "dark windows");
    // each turned towards the work, a hand's reach from it
    const at = await p.evaluate(() => ["arch", "folkA", "hoop", "folkB"].map((n) => { const e = __piece(n), r = e.getBoundingClientRect(); return { l: r.left, r: r.right, flip: /scaleX\(-1\)/.test(e.firstChild.style.transform) }; }));
    assert.deepEqual([at[1].flip, at[3].flip], [true, true]);
    assert.ok(Math.abs(at[1].l - at[0].r) <= 18 && Math.abs(at[3].l - at[2].r) <= 18, JSON.stringify(at));
    const first = await p.evaluate(() => __frame("arch"));
    assert.ok(first < 2, "not all green at first");
    await until(p, () => __frame("arch") === 2 && __frame("hoop") === 2, null, LONG);
    // into the next sequence: the work is never undone
    const later = await p.evaluate(() => __watch(14000, () => (__piece("arch") ? __frame("arch") : 2)));
    assert.equal(Math.min(...later), 2);
  }, { mode: "window", cfg: cfg("lead", FRIDAY, { ...DUSK, condition: "rainy" }), timeout: 150000 });

  h.test("lead-up Saturday: the ring practised in the hall, a dress tried on", async (p) => {
    await install(p);
    await stage(p, "practice");
    for (const n of ["hall", "ring", "rack", "fitting", "leader"]) assert.equal(await count(p, n), 1, n);
    assert.equal(await p.evaluate(() => __frame("hall")), 0, "daylight in the windows");
    await until(p, () => __plays("ring"), null, LONG);
  }, { mode: "window", cfg: cfg("lead:1", SATURDAY) });

  h.test("Whit Sunday dawn: the flowers and eggs go on, and stay on", async (p) => {
    await install(p);
    await stage(p, "flowers");
    assert.deepEqual([await count(p, "folkA"), await count(p, "folkB")], [1, 1]);
    assert.deepEqual([await art(p, "folkA"), await art(p, "folkB")], ["folkA", "folkB"], "in the hall nothing for the rain");
    assert.equal(await count(p, "hall"), 1);
    assert.equal(await p.evaluate(() => __frame("arch")), 2, "green first");
    await until(p, () => __frame("arch") === 3 && __frame("hoop") === 3, null, LONG);
    const later = await p.evaluate(() => __watch(14000, () => (__piece("arch") ? __frame("arch") : 3)));
    assert.equal(Math.min(...later), 3);
  }, { mode: "window", cfg: cfg("day", SUNDAY, { ...DAWN, condition: "rainy" }), timeout: 150000 });

  h.test("Whit Sunday morning: the Rosa walks up under the carried arch, the ring dances and she turns, treats go from hand to hand", async (p) => {
    await install(p);
    await stage(p, "street");
    const walk = await p.evaluate(() => __gather(() => { const e = __piece("group"); return e ? [Math.round(e.getBoundingClientRect().left), __frame("group"), +getComputedStyle(e).opacity] : [0, 0, 0]; }, (all) => {
      const q = all.filter((s) => s[2] > 0.5), x = q.map((s) => s[0]);
      return new Set(x).size > 20 && Math.max(...x) - Math.min(...x) > 60 && new Set(q.map((s) => s[1])).size >= 4;
    }));
    const xs = new Set(walk.filter((q) => q[2] > 0.5).map((q) => q[0])), feet = new Set(walk.filter((q, i) => i && q[0] !== walk[i - 1][0]).map((q) => q[1]));
    assert.ok(xs.size > 20 && Math.max(...xs) - Math.min(...xs) > 60, `she walks: ${xs.size} places, ${Math.min(...xs)} to ${Math.max(...xs)}`);
    assert.ok(feet.size >= 3, "her feet move");
    await until(p, () => __here("ring") && __plays("ring") && !!__piece("neighbour"), null, LONG);
    const turns = new Set(await p.evaluate(() => __gather(() => __frame("group"), (all) => [6, 7, 8, 9].every((f) => all.includes(f)))));
    assert.deepEqual([6, 7, 8, 9].filter((f) => turns.has(f)), [6, 7, 8, 9], "the Rosa's own dance");
    const path = await p.evaluate(() => __gather(() => { const t = __piece("treat"), g = __piece("group").getBoundingClientRect(), n = __piece("neighbour").getBoundingClientRect(); if (!t) return null; const r = t.getBoundingClientRect(), x = (r.left + r.right) / 2; return [x - g.right, x - n.left, (r.top + r.bottom) / 2 - g.top]; }, (all) => all.filter(Boolean).length > 10 && !all[all.length - 1]));
    const seen = path.filter(Boolean);
    assert.ok(seen.length > 10 && seen.every(([a, b, y]) => a >= -8 && b <= 14 && y > 16 && y < 50), JSON.stringify([seen[0], seen[seen.length - 1]]));
  }, { mode: "window", cfg: cfg("day", SUNDAY), timeout: 150000 });

  // on the demo's cards, wide enough for the whole row
  h.test("Whit Sunday afternoon: the long row close together, each note at its singer; then the great ring, and the public joins", async (p) => {
    await install(p);
    await until(p, () => __actors("rosa").length === 1 && __actors("row").length >= 2, null, LONG);
    const seen = await p.evaluate(() => __watch(9000, () => {
      const cast = [...__actors("rosa"), ...__actors("row")].map((e) => { const r = e.getBoundingClientRect(); return { x: (r.left + r.right) / 2, l: r.left, r: r.right, t: r.top, b: r.bottom, notes: [...e.children].slice(1).map((n) => { const q = n.getBoundingClientRect(); return { x: (q.left + q.right) / 2, b: q.bottom }; }) }; });
      const loose = [...document.querySelectorAll("#skyfolk-show > div:not(.a):not(.pt)")].length;
      const near = cast.flatMap((a) => cast.filter((b) => b !== a && Math.abs(a.b - b.b) < 2 && b.l > a.l).map((b) => b.l - a.r));
      return { cast, loose, gap: near.length ? Math.min(...near) : null };
    }));
    const notes = seen.flatMap((s) => s.cast.flatMap((a) => a.notes.map((n) => [Math.abs(n.x - a.x), a.b - n.b])));
    assert.ok(notes.length > 10, "they sing");
    assert.ok(notes.every(([dx, up]) => dx < 40 && up > 0 && up < 80), "each note beside its singer's head");
    assert.equal(Math.max(...seen.map((s) => s.loose)), 0, "no note loose on the stage");
    const gaps = seen.map((s) => s.gap).filter((g) => g != null);
    assert.ok(gaps.filter((g) => g <= 2).length > gaps.length / 2, `hand in hand: ${gaps.slice(0, 5)}`);
    await stage(p, "square");
    assert.equal(await count(p, "crown"), 1);
    await until(p, () => __piece("ring") && __piece("ring").dataset.ring === "great" && __plays("ring") && __here("ring"), null, LONG);
    assert.equal(await count(p, "player"), 2);
    // the square's notes (its only pieces without a name) rise from the two players
    const rising = (await p.evaluate(() => __gather(() => {
      const men = [...document.querySelectorAll('[data-scene="square"] > [data-pb="player"]')].map((e) => e.getBoundingClientRect());
      return [...document.querySelectorAll('[data-scene="square"] > :not([data-pb])')].map((e) => { const q = e.getBoundingClientRect(), x = (q.left + q.right) / 2; return men.findIndex((r) => x > r.left - 10 && x < r.right + 10 && q.bottom < r.bottom && q.bottom > r.top - 30); });
    }, (all) => new Set(all.flat()).size > 1))).flat();
    assert.deepEqual([...new Set(rising)].sort(), [0, 1], "each note at the accordion or the horn");
    await has(p, '[data-ring="joined"]');
  }, { mode: "window", cfg: cfg("day", SUNDAY, NOON), query: { demo: "home" }, timeout: 200000 });

  h.test("Whit Sunday dusk: the dressed crown over the empty square", async (p) => {
    await install(p);
    await stage(p, "crown");
    assert.equal(await p.evaluate(() => __frame("crown")), 3, "flowers and eggs");
    assert.equal(await count(p, "ring"), 0);
  }, { mode: "window", cfg: cfg("day", SUNDAY, DUSK) });

  h.test("rain in the street: ponchos, everyone under the roof, a shower waited out, an umbrella for the neighbour", async (p) => {
    await install(p);
    await stage(p, "street");
    assert.deepEqual([await art(p, "ring"), await art(p, "group")], ["ring-small-poncho", "group-poncho"]);
    await until(p, () => __here("ring") && !!__piece("neighbour"), null, LONG);
    assert.equal(await art(p, "neighbour"), "neighbour-rain");
    const [roof, ...girls] = await p.evaluate(() => ["roof", "ring", "group"].map((n) => { const r = __piece(n).getBoundingClientRect(), b = __piece(n).parentNode.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top - b.top }; }));
    assert.ok(roof.t >= 0, "the roof is inside the box the card gave it");
    for (const g of girls) assert.ok(g.l >= roof.l && g.r <= roof.r, "under the roof");
    assert.ok(inOrder(await waited(p)).every((s) => s.open), "the neighbour waits with them");
  }, { mode: "window", cfg: cfg("day", SUNDAY, { condition: "rainy" }), timeout: 120000 });

  h.test("rain on the square: the canvas over it, a wait, then the ring", async (p) => {
    await install(p);
    await stage(p, "square");
    assert.equal(await count(p, "canvas"), 2);
    inOrder(await waited(p));
  }, { mode: "window", cfg: cfg("day", SUNDAY, { ...NOON, condition: "rainy" }), timeout: 150000 });

  h.test("wind: the arch in both hands, the crown's eggs swinging", async (p) => {
    await install(p);
    await stage(p, "street");
    assert.equal(await art(p, "group"), "grip-none");
    await p.evaluate(() => wb.setPreview({ condition: "windy", phase: "dusk", rising: false }));
    await stage(p, "crown");
    const eggs = new Set(await p.evaluate(() => __gather(() => __frame("crown"), (all) => all.includes(4) && all.includes(5))));
    assert.ok(eggs.has(4) && eggs.has(5), [...eggs].join());
    await p.evaluate(() => wb.setPreview({ condition: "sunny", phase: "dusk", rising: false }));
    await until(p, () => __frame("crown") === 3 && !__plays("crown"), null, LONG); // the wind drops: they hang still
  }, { mode: "window", cfg: cfg("day", SUNDAY, { condition: "windy" }), timeout: 150000 });

  h.test("snow: capes on the girls, snow on everyone who joins the ring and on the players", async (p) => {
    await install(p);
    await has(p, '[data-ring="joined"]');
    assert.deepEqual([await art(p, "ring"), await art(p, "player")], ["ring-joined-capeSnow", "accordion-snow"]);
  }, { mode: "window", cfg: cfg("day", SUNDAY, { ...NOON, condition: "snowy", temperature: -3 }), timeout: 150000 });

  h.test("cold: warm capes", async (p) => {
    await stage(p, "street");
    assert.deepEqual([await art(p, "ring"), await art(p, "group")], ["ring-small-cape", "group-cape"]);
  }, { mode: "window", cfg: cfg("day", SUNDAY, { condition: "cloudy", temperature: 3 }) });

  h.test("heat: the row rests under the tree, no one walks; then the great ring, the grown-ups in sunglasses", async (p) => {
    await install(p);
    await stage(p, "row");
    assert.equal(await count(p, "rest"), 1);
    const walkers = await p.evaluate(() => __watch(3000, () => document.querySelectorAll('#skyfolk-show [data-sf-actor]').length));
    assert.equal(Math.max(...walkers), 0);
    await stage(p, "square");
    await has(p, '[data-art="ring-joined-hot"]');
  }, { mode: "window", cfg: cfg("day", SUNDAY, { ...NOON, temperature: 34 }), timeout: 150000 });

  h.test("a storm: under the roof they only wait, and no row walks", async (p) => {
    await install(p);
    await stage(p, "street");
    await until(p, () => __here("ring") && __here("group"), null, LONG);
    assert.ok(!(await p.evaluate(() => __watch(6000, () => __plays("ring")))).includes(true));
    await p.evaluate(() => wb.setPreview({ condition: "lightning-rainy", phase: "afternoon", rising: false }));
    await stage(p, "square");
    assert.equal(await count(p, "canvas"), 2);
    const seen = await p.evaluate(() => __watch(6000, () => __plays("ring") || document.querySelectorAll('#skyfolk-show [data-sf-actor]').length > 0));
    assert.ok(!seen.includes(true));
  }, { mode: "window", cfg: cfg("day", SUNDAY, { condition: "lightning-rainy" }), timeout: 150000 });

  for (const [scene, wx] of [["street", {}], ["row", { ...NOON, temperature: 34 }], ["square", NOON]]) h.test(`a phone: the whole ${scene} fits on the screen`, async (p) => {
    await stage(p, scene);
    if (scene === "square") await has(p, '[data-ring="joined"]');
    const out = await p.evaluate((d) => [...document.querySelectorAll(`${d} [data-scene], ${d} [data-pb]:not([data-pb="group"])`)].filter((e) => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth; }).map((e) => e.dataset.pb || "box"), STAGE);
    assert.deepEqual(out, []);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", SUNDAY, wx), timeout: 150000 });

  // Without cards: the part's own people on the bottom edge, their feet moving.
  for (const [what, part, date, wx, names] of [
    ["Friday by day: a cat walks by", "lead", FRIDAY, NOON, ["cat"]],
    ["Friday evening: the folklore members, no brides", "lead", FRIDAY, DUSK, ["grownup", "grownup"]],
    ["Saturday morning: the leader and girls in everyday clothes", "lead:1", SATURDAY, {}, ["grownup", "pupils"]],
    ["Sunday dawn: the folklore members, no brides", "day", SUNDAY, DAWN, ["grownup", "grownup"]],
    ["Sunday morning: the Rosa and the row", "day", SUNDAY, {}, ["rosa", "row", "row", "row"]],
    ["Sunday dusk: a cat walks by", "day", SUNDAY, DUSK, ["cat"]],
  ]) h.test(`no cards, ${what}`, async (p) => {
    await install(p);
    await until(p, (n) => __actors().length === n, names.length, LONG);
    const seen = await p.evaluate(() => __watch(1500, () => __actors().map((e) => [e.dataset.sfActor, "sfFixed" in e.dataset, Math.round(e.getBoundingClientRect().left), e.querySelector("img.st") && getComputedStyle(e.querySelector("img.st")).transform])));
    assert.deepEqual(seen[0].map((a) => a[0]).sort(), names.slice().sort());
    assert.ok(seen[0].every((a) => a[1]), "on the bottom edge");
    assert.ok(new Set(seen.map((s) => s[0] && s[0][2])).size > 5, "they move on");
    assert.ok(new Set(seen.map((s) => s[0] && s[0][3])).size >= 3, "their feet move");
    assert.equal(await p.evaluate((d) => document.querySelectorAll(d).length, STAGE), 0);
  }, { mode: "window", cfg: cfg(part, date, wx), query: { tiles: "0", stack: "0" }, timeout: 90000 });
});
