// Sternsinger: 5, 6 and 7 January (2027 to 2031 and the edge days), the scene
// of every part and time of day (no children in the small hours), the chalk
// standing at each time (never falling, one bare door left while the children
// sing), the year in the chalk line, the places before a doorway (at the left
// end, the middle and the right end of a card, in both directions), the plan
// in every weather, and the sprite rules (plainly children in gold crowns,
// every face the project's one face, glyphs that differ from each other).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "sternsinger-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (part, extra = {}) => CELLS.map(([phase, rising]) => ctx({ part, phase, rising, ...extra }));
const all = [];
for (const part of ["lead", "day", "after"]) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of [...CELLS, ["night", null]]) all.push(ctx({ part, phase, rising, band, family: f, condition: FAMILIES[f] }));

describe("Sternsinger on the calendar", () => {
  test("2027 to 2031: the lead-up on 5 Jan, the day on 6 Jan (Wed, Thu, Sat, Sun, Mon), the afterglow on 7 Jan; nothing on 4 or 8 Jan", () => {
    const want = { 2027: 3, 2028: 4, 2029: 6, 2030: 0, 2031: 1 };
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 4), null, `${y}`);
      assert.deepEqual(beat(y, 1, 5), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 1, 7), [ID, "after", 0], `${y}`);
      assert.equal(beat(y, 1, 8), null, `${y}`);
      assert.equal(new Date(y, 0, 6).getDay(), want[y], `${y}`);
    }
  });
  test("the facts: fixed 6 Jan, a day before and a day after, no part limited to phases; Germany, nationwide, snow caps", () => {
    assert.deepEqual(S.date.how, ["fixed", 1, 6, 1, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 1]);
    assert.equal(S.parts.lead.phases, undefined);
    assert.equal(S.parts.day.phases, undefined);
    assert.equal(S.parts.after.phases, undefined);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Sternsinger");
    assert.equal(S.since, "0.3.3");
  });
  test("seasonal_preview picks each part", () => {
    for (const part of ["lead", "day", "after"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-12-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story: a scene for every part and time of day", () => {
  test("the small hours are a grown-up looking at the chalk, in every part; the rounds in daylight; the walk home in the evening", () => {
    assert.deepEqual(cells("lead").map((c) => I.plan(c).scene), ["lookup", "walk", "walk", "walk", "walk", "home"]);
    assert.deepEqual(cells("day").map((c) => I.plan(c).scene), ["lookup", "visit", "visit", "visit", "visit", "home"]);
    assert.deepEqual(cells("after").map((c) => I.plan(c).scene), Array(6).fill("lookup"));
    for (const part of ["lead", "day", "after"]) assert.equal(I.sceneOf(ctx({ part, phase: "night", rising: true })), "lookup", part);
    assert.equal(I.sceneOf(ctx({ part: "day", phase: "night", rising: null })), "home", "an unknown rising is the evening");
  });
  test("a child of the house points up at the chalk on the 7th, in the morning and the afternoon only", () => {
    const kid = (part) => cells(part).map((c) => I.plan(c).child);
    assert.deepEqual(kid("after"), [false, false, true, true, false, false]);
    assert.deepEqual(kid("day"), Array(6).fill(false));
    assert.deepEqual(kid("lead"), Array(6).fill(false));
  });
  test("every cell, part and weather has a scene that exists", () => {
    for (const c of all) assert.ok(["lookup", "walk", "visit", "home"].includes(I.plan(c).scene));
  });
});

describe("the chalk that stands", () => {
  const order = [];
  for (const part of ["lead", "day", "after"]) for (let ci = 0; ci < 6; ci++) order.push([part, ci]);
  test("it never falls from one time of day to the next, nor from one part to the next, with one, two or three doors", () => {
    for (let n = 1; n <= 3; n++) {
      const seq = order.map(([p, ci]) => I.chalkCount(p, ci, n));
      for (let i = 1; i < seq.length; i++) assert.ok(seq[i] >= seq[i - 1], `${n} doors: ${seq.join(",")}`);
    }
  });
  test("one bare door is always left while the children sing; every door is chalked in the evening of the 6th and on the 7th", () => {
    for (let n = 1; n <= 3; n++) {
      for (const [p, ci] of order) {
        const k = I.chalkCount(p, ci, n);
        assert.ok(k >= 0 && k <= n, `${p} ${ci}`);
        if (p !== "after" && !(p === "day" && ci === 5)) assert.ok(k <= n - 1, `${n} doors, ${p} ${ci}: a bare door`);
        if (p === "after" || (p === "day" && ci === 5)) assert.equal(k, n);
      }
    }
  });
  test("with three doors: one from an earlier round, two from the afternoon of the 6th, all in the evening", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((ci) => I.chalkCount("day", ci, 3)), [1, 1, 1, 2, 2, 3]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((ci) => I.chalkCount("lead", ci, 3)), Array(6).fill(1));
  });
});

describe("the blessing", () => {
  test("20*C+M+B+27 in 2027, and the year of the date played in every other year", () => {
    for (let y = 2027; y <= 2031; y++) assert.equal(I.chalkOf(y).join(""), `20*C+M+B+${String(y).slice(2)}`, `${y}`);
    assert.equal(I.chalkOf(2027).length, 11);
  });
  test("the year comes from the date; a preview's date in December gives the coming January's year", () => {
    for (let y = 2027; y <= 2031; y++) for (const d of [5, 6, 7]) assert.equal(I.yearOf(new Date(y, 0, d)), y);
    assert.equal(I.yearOf(new Date(2026, 11, 21)), 2027);
    assert.equal(I.chalkOf(I.yearOf(new Date(2026, 11, 21))).join(""), "20*C+M+B+27");
  });
  test("the line fits the lintel, every glyph in its own place, in order, with a clear column between", () => {
    for (let y = 2027; y <= 2031; y++) {
      const lay = I.chalkLayout(y);
      assert.equal(lay.length, 11);
      assert.ok(lay[0].x >= 2 && lay[10].x + lay[10].w <= 50, `${y}: on the board`);
      for (let i = 1; i < lay.length; i++) assert.ok(lay[i].x >= lay[i - 1].x + lay[i - 1].w + 1, `${y} ${i}`);
    }
  });
  test("the font: fifteen distinct 5 x 5 frames, the digits 0 to 9 then the star, the cross, C, M and B", () => {
    assert.equal(I.GLYPHS.length, 15);
    for (const g of I.GLYPHS) { assert.equal(g.length, 5); assert.ok(g.every((r) => r.length === 5 && /^[n.]+$/.test(r))); }
    assert.equal(new Set(I.GLYPHS.map((g) => g.join("|"))).size, 15);
    const lay = I.chalkLayout(2027);
    assert.deepEqual(lay.map((g) => g.f), [2, 0, 10, 12, 11, 13, 11, 14, 11, 2, 7]);
  });
});

describe("the places before a doorway", () => {
  const WALL = 108, card = { l: 100, r: 500 }; // a 400 px card; the legs run 26 px in from its ends
  const legs = (side) => ({ x0: side > 0 ? card.l + 26 : card.r - 26, x1: side > 0 ? card.r - 26 : card.l + 26 });
  const KID = I.KIDW;
  test("walking right and walking left, with the wall at the left end, the middle and the right end: every place is on the leg, clear of the wall and of each other", () => {
    for (const x0 of [card.l + 6, (card.l + card.r - WALL) / 2, card.r - 6 - WALL]) for (const side of [1, -1]) {
      const L = legs(side), xs = I.slots(L, x0, WALL, 3);
      xs.forEach((x, i) => {
        assert.ok((x - L.x0) * side >= 0 && (L.x1 - x) * side >= 0, `on the leg ${x0} ${side}`);
        assert.ok(x + KID / 2 <= x0 || x - KID / 2 >= x0 + WALL, `clear of the wall ${x0} ${side}`);
        if (i) assert.ok(Math.abs(x - xs[i - 1]) >= KID + 2, `clear of each other ${x0} ${side}`);
      });
    }
  });
  test("the group comes from the side that has room: a wall at the left end has none when walking right, and three places when walking left", () => {
    const x0 = card.l + 6;
    assert.equal(I.slots(legs(1), x0, WALL, 3).length, 0);
    assert.equal(I.slots(legs(-1), x0, WALL, 3).length, 3);
    const y0 = card.r - 6 - WALL;
    assert.equal(I.slots(legs(-1), y0, WALL, 3).length, 0);
    assert.equal(I.slots(legs(1), y0, WALL, 3).length, 3);
  });
  test("the nearest place is first, and a narrow card has fewer places, never one inside the wall", () => {
    const L = legs(1), xs = I.slots(L, 300, WALL, 3);
    assert.ok(xs[0] > xs[1] && xs[1] > xs[2]);
    const narrow = { x0: 126, x1: 200 };
    assert.ok(I.slots(narrow, 150, WALL, 3).length < 3);
  });
});

describe("a card that can hold the beat", () => {
  const WALL = 108, leg = (c, side) => ({ x0: side > 0 ? c.l + 26 : c.r - 26, x1: side > 0 ? c.r - 26 : c.l + 26 });
  const most = (w) => {
    const c = { l: 100, r: 100 + w };
    let best = 0;
    for (let x0 = c.l + 6; x0 <= c.r - 6 - WALL; x0++) for (const side of [1, -1]) best = Math.max(best, I.slots(leg(c, side), x0, WALL, 3).length);
    return best;
  };
  test("a 200 px card never has the three places, wherever the wall stands and from either side, so no doorway stands on it", () => {
    assert.ok(most(200) < 3);
    assert.ok(I.MIN_W > 200);
  });
  test("the narrowest card a doorway stands on has the three places with the wall at its far end", () => {
    assert.equal(most(I.MIN_W), 3);
  });
});

describe("the street through the day", () => {
  const A = {}, B = {}, C = {}, E = {};
  test("a window keeps each house the date has seen on its card, its colour and every glyph, and chalks up to the time of day's count", () => {
    const had = [{ el: A, v: 2, g: 11, n: 0 }, { el: B, v: 0, g: 5, n: 1 }];
    const { houses, made } = I.streetOf(had, [A, B, C], 1, 2);
    assert.deepEqual(houses.map((h) => [h.v, h.g, h.n]), [[2, 11, 0], [0, 5, 1], [3, 0, 2]], "the new house's door is neither of the others'");
    assert.equal(made, 3);
    const up = I.streetOf(had, [A, B, C], 2, 2).houses;
    assert.deepEqual(up.map((h) => h.g), [11, 11, 0], "raised in order, never lowered");
    for (let k0 = 0; k0 <= 3; k0++) I.streetOf(had, [A, B, C], k0, 2).houses.forEach((h, i) => assert.ok(h.g >= (had[i] ? had[i].g : 0)));
  });
  test("new houses on one street differ in door colour, and a new house never has a door colour the date has seen chalked on its card", () => {
    const { houses } = I.streetOf([], [A, B, C], 1, 0);
    assert.equal(new Set(houses.map((h) => I.doorOf(h.v))).size, 3);
    const seen = [{ el: C, v: 0, n: 9 }, { el: C, v: 1, n: 10 }, { el: C, v: 2, n: 11 }];
    const later = I.streetOf([{ el: A, v: 3, g: 11, n: 12 }], [A, B, C], 1, 13, seen).houses;
    assert.ok(![0, 1, 2, 3].includes(I.doorOf(later[2].v)), `${later[2].v}`);
    assert.notEqual(I.doorOf(later[1].v), 3);
  });
  test("on to the next door: with every door chalked, a house from an earlier round makes room before any the children wrote, then the one written longest ago; the new bare house has another door colour, on a free card when there is one; the others keep their chalk", () => {
    const full = [{ el: A, v: 0, g: 11, n: 3, w: 1 }, { el: B, v: 1, g: 11, n: 1, w: 2 }, { el: C, v: 2, g: 11, n: 2 }];
    const on = I.nextHouseOf(full, [E], 4);
    assert.equal(on.i, 2, "the earlier round's house goes first, though it is not the oldest");
    assert.deepEqual(on.houses.map((h) => [h.el, h.g]), [[A, 11], [B, 11], [E, 0]]);
    assert.ok(![0, 1, 2].includes(I.doorOf(on.houses[2].v)));
    assert.equal(on.made, 5);
    const written = full.map((h) => ({ ...h, w: h.w || 3 }));
    assert.equal(I.nextHouseOf(written, [], 4).i, 0, "then the one the children wrote longest ago");
    const same = I.nextHouseOf(full, [], 4);
    assert.equal(same.houses[2].el, C, "no free card: a new house in its place");
    assert.notEqual(I.doorOf(same.houses[2].v), 2, "in another colour");
  });
  // A day of visits on cards: the bare door is chalked at each visit, every
  // chalked house is marked as the show marks it (by its card and look).
  const day = (nh, nc, visits) => {
    const cards = Array.from({ length: nc }, () => ({})), log = [];
    let { houses, made } = I.streetOf([], cards.slice(0, nh), I.chalkCount("day", 1, nh), 0), seen = [], wn = 0;
    const mark = () => { for (const h of houses) if (h.g > 0 && !seen.some((q) => q.n === h.n)) seen.push({ el: h.el, v: h.v, n: h.n }); };
    mark();
    for (let visit = 0; visit < visits; visit++) {
      if (houses.every((h) => h.g >= 11)) {
        const free = cards.filter((c) => !houses.some((h) => h.el === c)), was = seen.slice();
        const on = I.nextHouseOf(houses, free, made, seen), gone = houses[on.i], nu = on.houses[on.i];
        log.push({ visit, was, houses, gone, nu, after: on.houses });
        ({ houses, made } = on);
      }
      const bare = houses.find((h) => h.g < 11);
      assert.ok(bare, `${nh} houses, ${nc} cards, visit ${visit + 1}: a bare door`);
      bare.g = 11; bare.w = ++wn; mark();
    }
    return log;
  };
  test("twelve visits with two and three houses on three and four cards: a door seen chalked never comes back bare on its card in its colour, the houses standing differ in colour, and the earlier round's house makes room first", () => {
    for (const [nh, nc] of [[2, 3], [2, 4], [3, 3], [3, 4], [2, 2]]) {
      const log = day(nh, nc, 12);
      assert.ok(log.length >= 10, `${nh} ${nc}: a new house nearly every visit`);
      for (const { visit, was, houses, gone, nu, after } of log) {
        const at = `${nh} houses, ${nc} cards, visit ${visit + 1}`;
        if (!(nh === 2 && nc === 2)) assert.ok(!was.some((q) => q.el === nu.el && I.doorOf(q.v) === I.doorOf(nu.v)), `${at}: no door colour seen chalked on that card`);
        assert.ok(!was.some((q) => q.el === nu.el && q.v === nu.v), `${at}: not the look of a house chalked there`);
        assert.equal(new Set(after.map((h) => I.doorOf(h.v))).size, after.length, `${at}: standing houses differ in colour`);
        if (houses.some((h) => h.w == null)) assert.equal(gone.w, undefined, `${at}: the earlier round's house goes first`);
        else assert.equal(gone.w, Math.min(...houses.map((h) => h.w)), `${at}: then the one written longest ago`);
        for (const h of after) if (h !== nu) assert.equal(h.g, 11, `${at}: the others keep their chalk`);
      }
    }
  });
  test("a long day on two cards: past every fresh look, the new house takes the look chalked there longest ago, never a standing one's", () => {
    const log = day(2, 2, 60);
    for (const { after } of log) assert.equal(new Set(after.map((h) => I.doorOf(h.v))).size, 2);
    const firstReuse = log.findIndex((e) => e.was.some((q) => q.el === e.nu.el && q.v === e.nu.v));
    assert.ok(firstReuse < 0 || firstReuse >= I.NL, `fresh looks for ${firstReuse} visits`);
  });
});

describe("the plan in every weather", () => {
  test("hurry only in wild weather; a short song in rain and wild weather; the door ajar in the hot band; cold hands in the two cold bands; lamps as the core lights them, the panes dark in the small hours but in fog", () => {
    for (const c of all) {
      const p = I.plan(c), wild = c.family === "storm" || c.family === "exceptional";
      assert.equal(p.hurry, wild);
      assert.equal(p.short, wild || c.family === "rain");
      assert.equal(p.ajar, c.band === "hot");
      assert.equal(p.cold, c.band === "freezing" || c.band === "cold");
      assert.equal(p.lamp, c.family === "fog");
      const small = c.phase === "night" && c.rising === true;
      assert.equal(p.lit, small ? c.family === "fog" : T.TOOLKIT.lampsLit(c) || c.family === "storm", "the panes: dark over the door in the small hours, but in fog");
      assert.equal(p.wind, T.TOOLKIT.windOf(c));
    }
  });
  test("a lantern in the small hours and from dusk", () => {
    assert.deepEqual(cells("after").map((c) => I.plan(c).lantern), [true, false, false, false, true, true]);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts", () => {
    const want = { kreide: [12, 15, 11], ster: [12, 15, 11], dose: [12, 15, 11], haus: [12, 15, 11], neighbour: [12, 18, 11], crown: [9, 4, 2], star: [11, 20, 3], tin: [5, 6, 2], glyph: [5, 5, 15] };
    for (const [n, w] of Object.entries(want)) if (w) assert.deepEqual(size(n), w, n);
    for (let v = 0; v < I.NL; v++) assert.deepEqual(size(I.wallName(v)), [52, 24, 6], I.wallName(v));
    assert.deepEqual(size("kidSnow"), [14, 17, 11]);
  });
  test("every face is the project's one face: skin and a dark eye, the same skin for everybody; nothing else on a face", () => {
    for (const n of Object.keys(I.KIDS)) {
      assert.equal(A[n].pal.s, T.PAL.s, n);
      I.BODY[n].forEach((f, i) => {
        assert.equal(f[5][7], "k", `${n} ${i}: the eye`);
        assert.equal(f[5].slice(4, 7), "sss", `${n} ${i}: plain skin`);
        for (let y = 4; y <= 6; y++) for (let x = y === 4 ? 5 : 4; x <= 8; x++) assert.match(f[y][x], /[sk]/, `${n} ${i} (${x}, ${y})`);
      });
    }
    assert.ok(Object.values(I.ART).every((a) => a.pal.s === I.ART.kreide.pal.s));
  });
  test("the children are children: shorter than the grown-up; three robe colours that differ; the crown gold with three points and a band", () => {
    const h = (n) => I.BODY[n][6].filter((r) => /[^.]/.test(r)).length;
    for (const n of ["kreide", "ster", "dose"]) assert.ok(h(n) < h("neighbour"), n);
    const robes = new Set(["kreide", "ster", "dose"].map((n) => I.KIDS[n].C));
    assert.equal(robes.size, 3);
    assert.ok(I.CROWN[0][0].split("y").length - 1 === 3, "three points");
    assert.match(I.CROWN[0][3], /j/);
    assert.ok(I.CROWN[0].length >= 4 && I.CROWN[0][0].length >= 8);
    for (const f of I.CROWN) assert.match(f.join(""), /^[yjrn.]+$/);
    assert.ok(I.BODY.kreide.every((f) => f.slice(0, 3).every((r) => r === ".".repeat(12))), "rows 0-2 free for the crown");
  });
  test("the star: the pole leans away from the door on frame 2 (its head to the left of the pole's foot)", () => {
    const head = (f) => I.STAR[f][2].indexOf("y"), foot = (f) => I.STAR[f][19].indexOf("b");
    assert.ok(head(2) < head(0));
    assert.ok(foot(2) - head(2) > foot(0) - head(0) - 1);
    assert.notDeepEqual(I.STAR[0], I.STAR[1]);
  });
  test("the doorway: the lintel board holds the chalk, the door opens on frame 2 with a householder, the hands come out on 3 and 4, a wave on 5", () => {
    const W = I.WALL, n = (f, c) => W[f].join("").split(c).length - 1;
    assert.equal(n(0, "q"), 0);
    for (let f = 2; f <= 5; f++) assert.ok(n(f, "s") >= 6, `${f}: a face and hands`);
    assert.ok(new Set(W.map((f) => f.join("|"))).size === 6);
    for (let y = 3; y <= 8; y++) assert.match(W[0][y].slice(1, 51), /^a+$/, "the board is clear of anything but board");
    assert.notEqual(W[3][18], W[4][18]);
  });
  test("pointing up: the raised hand straight above the arm; the child who writes holds a white chalk stick in it", () => {
    const f = (n) => I.BODY[n][I.FR.reach];
    for (const n of Object.keys(I.KIDS)) { assert.equal(f(n)[6][10], "s", n); assert.notEqual(f(n)[7][10], "."); }
    assert.equal(f("kreide")[5][10], "n");
    assert.equal(f("dose")[5][10], ".");
  });
});
