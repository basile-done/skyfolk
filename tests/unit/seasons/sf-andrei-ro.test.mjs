// Sfântul Andrei: the window on the calendar (lead-up 28–29 Nov, the day
// 30 Nov, afterglow 1–2 Dec), the story's pure choices (which beat by
// phase, the ghosts' way round the garlic, where a ghost shelters, where the
// dish goes) and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, seeded } from "../env.mjs";

const S = T.season("sf-andrei-ro");
const I = S.internals;
// Its own beat on a local date, this season alone (other holidays must not change this test).
const beat = (y, m, d, list = [S]) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };

describe("Sfântul Andrei on the calendar", () => {
  test("lead-up 28–29 Nov, the day 30 Nov, afterglow 1–2 Dec", () => {
    assert.equal(beat(2026, 11, 27), null);
    assert.deepEqual(beat(2026, 11, 28), ["sf-andrei-ro", "lead", 0]);
    assert.deepEqual(beat(2026, 11, 29), ["sf-andrei-ro", "lead", 1]);
    assert.deepEqual(beat(2026, 11, 30), ["sf-andrei-ro", "day", 0]);
    assert.deepEqual(beat(2026, 12, 1), ["sf-andrei-ro", "after", 0]);
    assert.deepEqual(beat(2026, 12, 2), ["sf-andrei-ro", "after", 1]);
    assert.equal(beat(2026, 12, 3), null);
  });
  test("countdown and count-up in the context", () => {
    const l = T.resolveDate(T.DAY.num(2026, 11, 28), [S]);
    assert.deepEqual([l.partDays, l.daysToDay, l.daysFromDay], [2, 2, 0]);
    const a = T.resolveDate(T.DAY.num(2026, 12, 2), [S]);
    assert.deepEqual([a.partDays, a.daysToDay, a.daysFromDay], [2, 0, 2]);
  });
  test("every year the same dates (2026–2040)", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 11, 27), null, `${y}-11-27`);
      assert.deepEqual(beat(y, 11, 30), ["sf-andrei-ro", "day", 0], `${y}-11-30`);
      assert.equal(beat(y, 12, 3), null, `${y}-12-03`);
    }
  });
  test("next to a holiday on 1 Dec (a stand-in for National Day): it keeps 28–30 Nov and yields 1 Dec", () => {
    const nd = T.makeSeason({ id: "x-national-day", name: "x", date: T.DATE.fixed(12, 1), play() {}, art: {}, selftest: {} });
    const both = [S, nd];
    assert.deepEqual(beat(2026, 11, 28, both), ["sf-andrei-ro", "lead", 0]);
    assert.deepEqual(beat(2026, 11, 29, both), ["sf-andrei-ro", "lead", 1], "its own lead-up: our day is nearer");
    assert.deepEqual(beat(2026, 11, 30, both), ["sf-andrei-ro", "day", 0]);
    assert.deepEqual(beat(2026, 12, 1, both), ["x-national-day", "day", 0]);
  });
  test("seasonal_preview picks each part whatever the date", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-07-01" } })); return b && [b.part, b.dayIndex, b.daysToDay, b.daysFromDay]; };
    assert.deepEqual(pick("sf-andrei-ro:lead"), ["lead", 0, 2, 0]);
    assert.deepEqual(pick("sf-andrei-ro:lead:1"), ["lead", 1, 1, 0]);
    assert.deepEqual(pick("sf-andrei-ro"), ["day", 0, 0, 0]);
    assert.deepEqual(pick("sf-andrei-ro:after:1"), ["after", 1, 0, 2]);
  });
  test("snow caps in snow (wolf tracks), though the day is in November", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    for (const f of ["clear", "partly", "cloudy", "rain", "storm", "fog"]) assert.equal(S.caps({ family: f }), false, f);
  });
  test("no phase limits: the day plays all day, the story changes with the phase", () => {
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
  });
});

describe("the story's choices", () => {
  test("spooky from dusk through the night; the howl under a clear or partly clear night sky", () => {
    const sp = (phase) => I.spooky({ phase });
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map(sp), [false, false, false, true, true]);
    assert.equal(I.moonlit({ phase: "night", family: "clear" }), true);
    assert.equal(I.moonlit({ phase: "night", family: "partly" }), true);
    assert.equal(I.moonlit({ phase: "night", family: "cloudy" }), false);
    assert.equal(I.moonlit({ phase: "dusk", family: "clear" }), false);
    assert.equal(I.moonlit({ phase: "night", family: "fog" }), false);
  });
  // every phase of a day, the night split at solar midnight
  const PHASES = [["small", "night", true], ["dawn", "dawn", true], ["morning", "morning", true], ["afternoon", "afternoon", false], ["dusk", "dusk", false], ["night", "night", false]];
  const lead = (dayIndex) => Object.fromEntries(PHASES.map(([k, phase, rising]) => [k, I.leadPlan({ part: "lead", dayIndex, phase, rising, family: "cloudy", band: "cool" })]));
  test("garlic goes up on the evening of 29 November only: never on the 28th, by day or in the small hours", () => {
    const on = (d) => Object.entries(lead(d)).filter(([, p]) => p.garlic).map(([k]) => k);
    assert.deepEqual(on(0), [], "28 November: none");
    assert.deepEqual(on(1), ["dusk", "night"], "29 November: from dusk");
    assert.deepEqual([lead(1).dusk.up, lead(1).night.up], [0, 2], "none up at dusk, the first two by night");
    for (const p of [...Object.values(lead(0)), ...Object.values(lead(1))]) {
      assert.equal(p.ghost, p.garlic, "the first ghost comes with the garlic");
      if (!p.garlic) assert.equal(p.up, 0);
    }
  });
  test("28 November: the dish is filled with earth by day and stands from dusk; it stands all of the 29th; a wolf by day on the 29th and in the dark on both", () => {
    const get = (d, k) => Object.values(lead(d)).map((p) => p[k]);
    assert.deepEqual(get(0, "dish"), [null, "fill", "fill", "fill", "stands", "stands"]);
    assert.deepEqual(get(1, "dish"), Array(6).fill("stands"));
    assert.deepEqual(get(0, "wolf"), ["dark", null, null, null, "dark", "dark"]);
    assert.deepEqual(get(1, "wolf"), ["dark", "day", "day", "day", "dark", "dark"]);
  });
  test("a ghost keeps its distance from every garlic braid, and shuts its eyes once per braid it passes", () => {
    const garlic = [{ x: 300, y: 200 }, { x: 700, y: 210 }];
    const { pts, shy } = I.ghostPath({ x: -20, y: 205 }, { x: 1020, y: 205 }, garlic, 10, 0, 80);
    for (const p of pts) for (const g of garlic) assert.ok(Math.hypot(p.x - g.x, p.y - g.y) >= I.SHY_R - 0.5, `(${p.x},${p.y}) too near the garlic at ${g.x}`);
    assert.equal(shy.length, 2, "one shy moment per braid");
    assert.ok(shy[0] < shy[1]);
    assert.ok(pts.every((p, i) => !i || p.x > pts[i - 1].x), "keeps going the same way");
  });
  test("two braids one above the other, too close to slip between: the ghost goes round both", () => {
    const garlic = [{ x: 400, y: 200 }, { x: 405, y: 320 }];
    for (const y0 of [150, 255, 262, 380]) {
      const { pts } = I.ghostPath({ x: -20, y: y0 }, { x: 1020, y: y0 }, garlic, 8, 1, 80);
      for (const p of pts) for (const g of garlic) assert.ok(Math.hypot(p.x - g.x, p.y - g.y) >= I.SHY_R - 0.5, `from y ${y0}: (${Math.round(p.x)},${Math.round(p.y)}) too near ${g.x},${g.y}`);
    }
  });
  test("no garlic in the way: a gentle wave, no shy moments; a stop point is reached", () => {
    const free = I.ghostPath({ x: 0, y: 300 }, { x: 1000, y: 300 }, [{ x: 500, y: 700 }], 16, 0);
    assert.deepEqual(free.shy, []);
    assert.ok(free.pts.every((p) => Math.abs(p.y - 300) <= 16.001));
    const stop = I.ghostPath({ x: 0, y: 300 }, { x: 400, y: 120, stop: true }, [], 16, 1);
    const last = stop.pts[stop.pts.length - 1];
    assert.deepEqual([Math.round(last.x), Math.round(last.y)], [400, 120]);
  });
  const k = (left, top, width, height, el = {}) => ({ left, top, width, height, el, l: left, r: left + width });
  test("a sheltering ghost hangs under a card bottom with free space below, never under a card it may not use", () => {
    const a = k(0, 150, 300, 100), below = k(0, 258, 300, 100), b = k(320, 150, 300, 100), farBelow = k(320, 400, 300, 60);
    const all = [a, below, b, farBelow];
    for (let seed = 1; seed < 30; seed++) {
      const spot = I.shelterSpot(all, new Set(), 24, 26, 800, seeded(seed));
      assert.notEqual(spot.c, a, "a has a card right under it");
      assert.ok(spot.x >= spot.c.left && spot.x <= spot.c.left + spot.c.width);
    }
    assert.equal(I.shelterSpot(all, new Set([b.el]), 24, 26, 800, () => 0).c, below, "b is taken");
    assert.equal(I.shelterSpot(all, new Set([b.el, below.el, farBelow.el]), 24, 26, 800, seeded(3)).c, a, "only a crowded spot left: still a card bottom");
    assert.equal(I.shelterSpot([k(0, 150, 300, 700), k(320, 150, 300, 700)], new Set(), 24, 26, 800), null, "bottoms out of view");
  });
  test("the dish goes on a wide card in the upper part of the screen", () => {
    const rnd = Math.random;
    try {
      Math.random = () => 0;
      const wide = k(0, 200, 300, 80), narrow = k(320, 150, 120, 80), low = k(0, 700, 300, 80);
      assert.equal(I.dishCard([wide, narrow, low]), wide);
      const other = { ...wide, el: {} };
      assert.equal(I.dishCard([{ ...wide, el: 1 }, other], [1]), other, "not the card with the garlic");
      assert.equal(I.dishCard([narrow, low]), null);
      assert.equal(I.dishCard([wide]), null, "fewer than two cards: no card pass either, no dish");
    } finally {
      Math.random = rnd;
    }
  });
});

describe("wolf tracks", () => {
  test("a print where one already is (within PRINT_NEAR px) is not added again", () => {
    const { list, added } = I.addPrints([10, 16], [11, 16 + I.PRINT_NEAR, 30]);
    assert.deepEqual(added, [16 + I.PRINT_NEAR, 30]);
    assert.deepEqual(list, [10, 16, 16 + I.PRINT_NEAR, 30]);
    assert.deepEqual(I.addPrints([10], [10, 12]).added, [], "both on the one already there");
  });
  test("a card keeps its last PRINT_MAX prints however many passes walk it", () => {
    let list = [];
    for (let pass = 0; pass < 20; pass++) for (let x = 4; x < 400; x += I.PRINT_GAP) list = I.addPrints(list, [x + pass * 0.5, x + pass * 0.5 - I.PAW]).list;
    assert.ok(I.PRINT_MAX >= 20 && list.length === I.PRINT_MAX, `bounded: ${list.length}`);
    for (const v of list) assert.ok(list.every((o) => o === v || Math.abs(o - v) >= I.PRINT_NEAR), "no two on one spot");
    // the same walk again adds nothing
    const again = I.addPrints(list, list.slice(0, 2));
    assert.deepEqual(again.added, []);
    assert.equal(again.list.length, I.PRINT_MAX);
  });
});

describe("sprite data", () => {
  const size = (f) => [f[0].length, f.length];
  const ink = (f, re = /[^.]/g) => (f.join("").match(re) || []).length;
  test("the wolf: 6 frames of 20 × 14 (walk 1–4, jump, slip); the walk only moves the legs", () => {
    assert.equal(I.WOLF.length, 6);
    for (const f of I.WOLF) assert.deepEqual(size(f), [20, 14]);
    for (let i = 1; i < 4; i++) assert.deepEqual(I.WOLF[i].slice(0, 11), I.WOLF[0].slice(0, 11), `frame ${i}: same body`);
    assert.notDeepEqual(I.WOLF[0].slice(11), I.WOLF[1].slice(11));
    assert.notDeepEqual(I.WOLF[4], I.WOLF[0]);
    assert.notDeepEqual(I.WOLF[5], I.WOLF[0]);
  });
  test("friendly, not frightening: no red on the wolves or the ghosts (no blood, no red eyes)", () => {
    for (const [name, frames] of [["WOLF", I.WOLF], ["HOWL", I.HOWL], ["GHOST", I.GHOST]]) for (const f of frames) assert.equal(ink(f, /[rd]/g), 0, name);
  });
  test("three coats of the same wolf: grey, pale, and a one-ink night silhouette with warm eyes", () => {
    const { wolf, wolfPale, wolfShadow } = I.ART;
    assert.equal(wolf.frames, wolfPale.frames);
    assert.equal(wolfShadow.frames, wolf.frames);
    const p = wolfShadow.pal;
    assert.equal(new Set(["G", "H", "J", "P", "n"].map((c) => p[c])).size, 1, "one ink");
    assert.notEqual(p.k, p.G, "the eyes stay visible");
    assert.notEqual(wolfPale.pal.G, wolf.pal.G);
  });
  test("the howl: 16 × 19, the head goes up", () => {
    assert.equal(I.HOWL.length, 2);
    for (const f of I.HOWL) assert.deepEqual(size(f), [16, 19]);
    const topInk = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(topInk(I.HOWL[1]) < topInk(I.HOWL[0]), "the snout points up when howling");
    assert.deepEqual(I.HOWL[0].slice(8), I.HOWL[1].slice(8), "the body stays");
  });
  test("the girl: 6 frames of 14 × 18, Santa's scale; the snow overlay sits on her outlined 16 × 20 grid", () => {
    assert.equal(I.GIRL.length, 6);
    for (const f of I.GIRL) assert.deepEqual(size(f), [14, 18]);
    assert.equal(I.GIRL_SNOW.length, 6);
    for (const f of I.GIRL_SNOW) { assert.deepEqual(size(f), [16, 20]); assert.equal(ink(f, /[^.n]/g), 0, "only snow"); }
  });
  test("garlic: one braid of 8 × 19", () => {
    assert.deepEqual(size(I.GARLIC), [8, 19]);
    assert.ok(ink(I.GARLIC, /W/g) >= 40);
  });
  test("ghost: 6 frames of 14 × 13 (float, float, shy, wave up, wave out, peek last)", () => {
    assert.equal(I.GHOST.length, 6);
    for (const f of I.GHOST) assert.deepEqual(size(f), [14, 13]);
    assert.notDeepEqual(I.GHOST[0], I.GHOST[1]);
    assert.notDeepEqual(I.GHOST[2], I.GHOST[0]);
    assert.equal(I.PEEK, I.GHOST.length - 1, "the shelter shows the strip's last frame");
    assert.deepEqual(I.WAVE, [3, 4]);
  });
  test("the goodbye wave: an arm stands off the body's right side (an empty column between), up, then out", () => {
    const col = (f, x) => f.map((r) => r[x]);
    const [up, out] = I.WAVE.map((i) => I.GHOST[i]);
    // the arm in the last column, beside rows where the column before it is empty (outlined between)
    const free = (f) => f.filter((r) => r[13] === "n" && r[12] === ".").length;
    assert.ok(free(up) >= 3, "raised: at least 3 pixels of arm off the body");
    assert.ok(free(out) >= 1, "held out");
    assert.ok(col(up, 13).indexOf("n") < col(out, 13).indexOf("n"), "the hand is higher on the first");
    for (const i of [0, 1, 2, I.PEEK]) assert.equal(col(I.GHOST[i], 13).join("").replace(/\./g, ""), "", `frame ${i}: no arm`);
    assert.deepEqual(up.slice(5), I.GHOST[1].slice(5), "the body under the arm is the floating one");
  });
  test("breath: a small white cloud with a soft outline (not the sprites' dark one)", () => {
    assert.deepEqual(size(I.BREATH[0]), [5, 3]);
    const { breath } = I.ART;
    assert.notEqual(breath.pal.o, I.AND_PAL.o, "a soft outline that reads on a white card");
    assert.equal(breath.pal.n.toLowerCase().slice(0, 3), "#f4");
  });
  test("the wheat dish: bare soil, sown, short sprouts, tall wheat, and empty before the earth goes in", () => {
    assert.equal(I.WHEAT.length, 5);
    for (const f of I.WHEAT) assert.deepEqual(size(f), [16, 12]);
    assert.ok(ink(I.WHEAT[1], /y/g) > ink(I.WHEAT[0], /y/g), "sown: seeds in the soil");
    const green = I.WHEAT.map((f) => ink(f, /[EF]/g));
    assert.deepEqual(green.slice(0, 2), [0, 0]);
    assert.ok(green[3] > green[2] && green[2] > 0, "taller on the second day");
    assert.equal(ink(I.WHEAT[4], /[MEF]/g), 0, "empty: no soil, nothing green");
  });
});
