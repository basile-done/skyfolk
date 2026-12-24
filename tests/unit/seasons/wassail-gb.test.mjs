// Wassailing (17 January): one day on the calendar, the parts from one
// constant, one scene for each time of day, the toast the date has seen, the
// standing places beside the tree and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const ID = "wassail-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", phase: "night", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("Wassailing on the calendar", () => {
  test("2027 to 2031: 17 January only", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 16), null, `${y}`);
      assert.deepEqual(beat(y, 1, 17), [ID, "day", 0]);
      assert.equal(beat(y, 1, 18), null, `${y}`);
    }
  });
  test("the facts: fixed 17 January, the United Kingdom, Somerset and Devon, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 1, 17]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Somerset", "Devon"]);
    assert.equal(S.name, "Wassailing");
    assert.deepEqual(S.aka, ["Old Twelfth Night", "Orchard wassail"]);
  });
  test("the season's parts are the one WA_PARTS constant: one day, dusk and night", () => {
    assert.match(fs.readFileSync(new URL("../../../src/seasons/wassail-gb.js", import.meta.url), "utf8"), /^ {2}parts: WA_PARTS,$/m);
    assert.deepEqual(I.WA_PARTS, { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } });
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [I.WA_PARTS.lead.days, I.WA_PARTS.after.days]);
    assert.deepEqual(S.parts.day.phases, I.WA_PARTS.day.phases);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("one scene for each time of day, every one with somebody", () => {
    assert.deepEqual(cells().map(I.sceneOf), ["quiet", "dawn", "look", "ready", "arrive", "sing"]);
    for (const c of cells()) {
      const P = I.plan(c);
      assert.ok(P.cast.length >= 1 && I.SCENES[P.scene], P.scene);
    }
    assert.ok(!I.plan(cells()[0]).cast.includes("child"), "no child in the small hours");
  });
  test("a slice is hung in the evening only, up to three, and what the date has seen stays", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).tie), [false, false, false, false, false, true]);
    assert.equal(I.plan(ctx(), { toast: [0, 1] }).tie, true);
    assert.equal(I.plan(ctx(), { toast: [0, 1, 2] }).tie, false);
    assert.ok(I.plan(ctx(), { toast: [0, 1] }).cast.includes("bearer"));
    for (const c of cells({ family: "rain", condition: "rainy" })) assert.deepEqual(I.plan(c, { toast: [1] }).toast, [1]);
  });
  test("the slice goes on the bearer's limb, then the other, then the middle, never twice", () => {
    assert.equal(I.slotFor(-1, []), 0);
    assert.equal(I.slotFor(1, []), 1);
    assert.equal(I.slotFor(1, [1]), 0);
    assert.equal(I.slotFor(1, [1, 0]), 2);
    assert.equal(I.slotFor(1, [0, 1, 2]), undefined);
  });
  test("with every slice hung, nobody in the evening carries one", () => {
    const P = I.plan(ctx(), { toast: [0, 1, 2] });
    assert.ok(!P.cast.includes("bearer") && P.cast.includes("bearerBare"), P.cast.join());
    for (const f of I.PEOPLE.bearerBare) assert.doesNotMatch(chars(f), /g/);
  });
  test("no weather or band changes the time of day's scene; frost, snow and the robin follow the weather", () => {
    for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) cells({ family: f, condition, band }).forEach((c, i) => assert.equal(I.plan(c).scene, I.SCENE_OF[i], `${f} ${band}`));
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], ...extra }));
    assert.equal(at("clear").frame, 0);
    assert.equal(at("clear", { band: "freezing" }).frame, 1);
    assert.equal(at("snow", { band: "freezing" }).frame, 2);
    assert.deepEqual([at("rain").robin, at("storm").robin, at("clear").robin], [2, 2, 0]);
    assert.equal(at("clear", { band: "freezing" }).rub, true);
    assert.deepEqual(at("storm").cast, at("clear").cast, "no weather cancels the wassail");
  });
});

describe("the places beside the tree", () => {
  const check = (l, r, tx) => {
    const sp = I.spots(l, r, tx, I.TREE_W), all = [...sp[-1], ...sp[1]].sort((a, b) => a - b);
    for (const x of all) {
      assert.ok(x - I.HALF >= l - 0.5 && x + I.HALF <= r + 0.5, `on the card: ${x} in ${l}..${r}`);
      assert.ok(x + I.HALF <= tx + 0.01 || x - I.HALF >= tx + I.TREE_W - 0.01, `clear of the tree: ${x}, tree at ${tx}`);
    }
    assert.ok(all.every((x, i) => !i || x - all[i - 1] >= 2 * I.HALF), `apart: ${all}`);
    return sp;
  };
  test("the tree at the left end, the middle and the right end: nobody on it or on another", () => {
    const left = check(0, 360, 4), mid = check(0, 360, 140), right = check(0, 360, 276);
    assert.deepEqual([left[-1].length, right[1].length], [0, 0]);
    assert.ok(left[1].length >= 4 && right[-1].length >= 4 && mid[-1].length >= 2 && mid[1].length >= 2);
    for (let w = 116; w <= 700; w += 13) for (const at of [0, 0.3, 0.5, 1]) check(20, 20 + w, 24 + at * (w - I.TREE_W - 8));
  });
  test("places: the bearer innermost on the roomier side, sides in turn, k counting outward; a narrow card keeps the first", () => {
    const kinds = I.CAST.sing, at = (tx) => I.places(kinds, I.spots(0, 360, tx, I.TREE_W), 1);
    const left = at(4);
    assert.ok(left.length === 5 || left.length === 4);
    assert.ok(left.every((m) => m.side === 1));
    assert.deepEqual(left.map((m) => m.k), left.map((_, i) => i));
    const mid = at(140);
    assert.deepEqual(mid.slice(0, 2).map((m) => [m.kind, m.side, m.k]), [["bearer", 1, 0], ["panner", -1, 0]]);
    for (const m of mid) assert.ok(mid.filter((o) => o.side === m.side && o.k < m.k).length === m.k);
    assert.deepEqual(I.places(kinds, I.spots(0, 120, 4, I.TREE_W), 1).map((m) => m.kind), ["bearer"]);
  });
  test("every card the tree can be given has a place beside it, wherever the tree slides", () => {
    for (let w = I.MIN_W; w <= 420; w++) for (let tx = 0; tx <= w - I.TREE_W; tx += 0.5) for (const kinds of Object.values(I.CAST)) {
      assert.ok(I.places(kinds, I.spots(10, 10 + w, 10 + tx, I.TREE_W), 1).length >= 1, `w ${w}, tree at ${tx}`);
    }
    // a 130 px card with the tree in the middle has none: such a card is never chosen
    assert.deepEqual(I.places(I.CAST.sing, I.spots(0, 130, 25, I.TREE_W), 1), []);
    const c = (l, w, top = 300) => ({ el: { l }, l, r: l + w, left: l, width: w, top, height: 100, room: 100 });
    const tiles = [c(0, 115), c(130, 115), c(260, 130)];
    assert.equal(I.cardFor(tiles, null, null), null, "three narrow tiles: the bottom of the screen");
    assert.equal(I.cardFor(tiles, tiles[2].el, null), null, "not kept once too narrow");
    const wide = c(400, I.MIN_W);
    for (let i = 0; i < 20; i++) assert.equal(I.cardFor([...tiles, wide], null, null), wide);
    assert.equal(I.cardFor([...tiles, wide], null, null, new Set([wide.el])), null, "a card found too narrow is skipped");
  });
  test("a walk starts and ends at most IN px from the place, never past the end", () => {
    for (const [x, side, end] of [[600, -1, -20], [600, 1, 1300], [100, -1, -20], [1900, -1, -20], [300, 1, 320]]) {
      const o = I.outFrom(x, side, end);
      assert.ok(Math.abs(o - x) <= I.IN && Math.sign(o - x) !== -side && (side < 0 ? o >= end : o <= end), `${x} ${side} ${end}: ${o}`);
    }
    assert.ok(I.outFrom(500, -1, -20) <= I.outFrom(538, -1, -20) && I.outFrom(538, -1, -20) < 538, "the outer one starts further out");
  });
});

describe("the pictures", () => {
  test("every person has all ten frames, one size, none empty", () => {
    for (const [k, frames] of Object.entries(I.PEOPLE)) {
      assert.equal(frames.length, 10, k);
      for (const f of frames) assert.ok(/[^.]/.test(chars(f)) && f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length), k);
      if (["panner", "lidder", "child"].includes(k)) assert.notDeepEqual(frames[I.POSE.raise], frames[I.POSE.strike], `${k}: the strike is seen in the arm`);
      assert.ok(frames[0][0].length + 2 <= I.HALF, `${k} fits its place`);
    }
    assert.match(chars(I.PEOPLE.bearer[I.POSE.stand]), /g/, "the toast in hand");
    assert.doesNotMatch(chars(I.PEOPLE.bearerBare[I.POSE.stand]), /g/);
    assert.match(chars(I.PEOPLE.panner[I.POSE.strike]), /m/, "a small drawn sound mark");
    assert.doesNotMatch(chars(I.PEOPLE.panner[I.POSE.raise]), /m/);
  });
  test("the tree: bare, rimed, snowed, as wide as its box; the places for toast are inside it", () => {
    const [bare, rime, snow] = I.TREE_FRAMES;
    assert.doesNotMatch(chars(bare), /[fn]/);
    assert.match(chars(rime), /f/);
    assert.match(chars(snow), /n/);
    assert.equal((bare[0].length + 2) * 2, I.TREE_W);
    for (const [x, y] of I.SLOT) assert.ok(x >= 0 && x + 14 <= I.TREE_W && y >= 0 && y + 16 <= (bare.length + 2) * 2);
  });
});
