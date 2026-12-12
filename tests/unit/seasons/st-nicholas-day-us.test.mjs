// St. Nick's Day (United States): 6 December with St. Nicholas Eve before
// it; one scene per part and time of day, the opener each date plays once
// (set out, filled, found) and what the date remembers; the shoes on the
// step as each window opens (bare, shiny, full, what is left); every
// weather; the art (two children and nobody else, the shoes and the treats).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "st-nicholas-day-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const EVE = { part: "lead", dayIndex: 0, daysToDay: 1 };
// The scenes a date plays in a cell, from fresh, each leaving its mark.
function chain(c) {
  const out = [];
  let st = {};
  for (let i = 0; i < 4; i++) {
    const p = I.plan(c, st);
    if (out.includes(p.now)) break;
    out.push(p.now);
    const nx = I.marked(st, p.now);
    if (nx === st || Object.entries(nx).every(([k, v]) => st[k] === v)) break;
    st = nx;
  }
  return out;
}

describe("St. Nick's Day on the calendar", () => {
  test("2027 to 2031: the eve on 5 December, the day on 6 December, as the design's table and the research's sample dates; nothing after", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      const at = (d) => { const b = T.resolveDate(T.DAY.num(y, 12, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(at(4), null, `${y}`);
      assert.deepEqual(at(5), [ID, "lead", 0], `${y}: St. Nicholas Eve`);
      assert.deepEqual(at(6), [ID, "day", 0], `${y}: St. Nick's Day`);
      assert.equal(at(7), null, `${y}: no afterglow`);
    }
    // the weekdays of the design's table
    const wd = (y, d) => new Date(Date.UTC(y, 11, d)).getUTCDay();
    assert.deepEqual([2027, 2028, 2029, 2030, 2031].map((y) => [wd(y, 5), wd(y, 6)]), [[0, 1], [2, 3], [3, 4], [4, 5], [5, 6]]);
  });
  test("the facts: a fixed date, lead 1 and after 0, the United States, Wisconsin and Ohio (a regional holiday), 0.3.1", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Wisconsin", "Ohio"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "St. Nick's Day");
    assert.deepEqual(S.aka, ["St. Nicholas Day"]);
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the eve and the day; the real date through the card", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:lead`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "lead"]);
    const d = T.seasonFor(card({ ...only(ID), preview: { date: "2028-12-06" } }));
    assert.deepEqual([d.id, d.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("one scene, or an opener and its scene, per part and time of day", () => {
    assert.deepEqual(cells(EVE).map((c) => [I.plan(c).opener, I.plan(c).scene]), [[null, "bare"], [null, "polish"], [null, "polish"], [null, "polish"], ["setout", "wait"], ["setout", "wait"]]);
    assert.deepEqual(cells().map((c) => [I.plan(c).opener, I.plan(c).scene]), [["fill", "peek"], ["find", "treats"], ["find", "treats"], ["find", "play"], ["find", "keep"], ["find", "keep"]]);
    assert.equal(I.plan(ctx({ ...EVE, phase: "night", rising: null })).now, "setout", "an unknown rising at night is the evening");
    assert.deepEqual(Object.keys(I.SCENES).sort(), ["bare", "fill", "find", "keep", "peek", "play", "polish", "setout", "treats", "wait"]);
  });
  test("each opener plays once a date, then its scene: set out, then wait; filled, then peek; found, then the day's scene", () => {
    assert.deepEqual(chain(ctx({ ...EVE, phase: "dusk" })), ["setout", "wait"]);
    assert.deepEqual(chain(ctx({ phase: "night", rising: true })), ["fill", "peek"]);
    assert.deepEqual(chain(ctx({ phase: "dawn", rising: true })), ["find", "treats"]);
    assert.deepEqual(chain(ctx({ phase: "afternoon" })), ["find", "play"]);
    assert.deepEqual(chain(ctx({ phase: "night", rising: false })), ["find", "keep"]);
    assert.deepEqual(chain(ctx({ ...EVE, phase: "morning", rising: true })), ["polish"]);
    assert.deepEqual(I.marked({}, "polish"), { polished: true });
    assert.deepEqual(I.marked({}, "keep"), { in: true });
  });
  test("the shoes as a window opens: none on the eve until set out; shiny with the carrot until filled; full from then; what is left once found; none once taken in", () => {
    const P = (c, st) => { const p = I.plan(c, st); return [p.shoes, p.carrot]; };
    for (const c of cells(EVE)) assert.deepEqual(P(c), [-1, false], `${c.phase}: the step bare on the eve`);
    assert.deepEqual(P(ctx({ ...EVE, phase: "dusk" }), { out: true }), [I.SHINY, true], "set out");
    const small = ctx({ phase: "night", rising: true });
    assert.deepEqual(P(small), [I.SHINY, true], "the small hours of the 6th, before the filling");
    assert.deepEqual(P(small, { filled: true }), [I.FULL, false], "full, the carrot gone");
    for (const c of cells().slice(1)) {
      assert.deepEqual(P(c), [I.FULL, false], `${c.phase}: a 6th that never saw the eve opens on full shoes`);
      assert.deepEqual(P(c, { found: true }), [I.REST, false]);
      assert.deepEqual(P(c, { found: true, in: true }), [-1, false]);
    }
  });
  test("the polishing turns the shoes shiny once a date; the picking up happens once", () => {
    const m = ctx({ ...EVE, phase: "morning", rising: true });
    assert.deepEqual([I.plan(m).first, I.plan(m).shiny], [true, false]);
    assert.deepEqual([I.plan(m, { polished: true }).first, I.plan(m, { polished: true }).shiny], [false, true]);
    const d = ctx({ phase: "dusk" });
    assert.equal(I.plan(d, { found: true }).first, true);
    assert.equal(I.plan(d, { found: true, in: true }).first, false);
  });
  test("the pane follows the light: dark in the small hours, lit from dusk and in fog, else by day", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).wall), [1, 0, 0, 0, 2, 2]);
    assert.deepEqual(cells({ family: "fog", condition: "fog" }).map((c) => I.plan(c).wall), [1, 2, 2, 2, 2, 2]);
  });
  test("the four kinds of day tell the story", () => {
    // a night only
    assert.deepEqual([I.plan(ctx({ ...EVE, phase: "night", rising: true })).now, I.plan(ctx({ ...EVE, phase: "night" })).now], ["bare", "setout"]);
    assert.deepEqual([I.plan(ctx({ phase: "night", rising: true })).now, I.plan(ctx({ phase: "night" })).now], ["fill", "find"]);
    // morning and afternoon only: the shoes are never set out on screen; the 6th opens on full shoes
    assert.equal(I.plan(ctx({ ...EVE, phase: "morning", rising: true })).now, "polish");
    assert.deepEqual(I.plan(ctx({ phase: "morning", rising: true })).shoes, I.FULL);
    // dawn to dusk: set out at dusk; on the day full at dawn, taken in at dusk
    assert.equal(I.plan(ctx({ ...EVE, phase: "dusk" })).now, "setout");
    assert.equal(I.plan(ctx({ phase: "dusk" }), { found: true }).now, "keep");
  });
  test("rain, a storm, snow and the exceptional keep the ball game in: the treats under the hood", () => {
    for (const [f, condition] of Object.entries(FAMILIES)) {
      const p = I.plan(ctx({ family: f, condition }), { found: true });
      assert.equal(p.now, I.KEEPS_IN.has(f) ? "treats" : "play", f);
    }
    assert.deepEqual([...I.KEEPS_IN].sort(), ["exceptional", "rain", "snow", "storm"]);
  });
  test("every weather, band, part and time of day has a plan for a written scene", () => {
    for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const e of [EVE, {}]) for (const c of cells({ ...e, family: f, condition, band })) {
      for (const st of [{}, { polished: true, out: true }, { filled: true }, { found: true }, { found: true, in: true }]) {
        const p = I.plan(c, st);
        assert.ok(I.SCENES[p.now], p.now);
        assert.ok(p.shoes >= -1 && p.shoes <= I.REST);
        assert.ok(!p.carrot || p.shoes === I.SHINY, "the carrot waits only beside the shiny, empty shoes");
      }
    }
  });
  test("the house's state from the plan: the snow on the hood only in snow; the door shut as a window opens", () => {
    const p = I.plan(ctx());
    assert.equal(I.stateOf(p, ctx({ family: "snow" })).snow, true);
    assert.equal(I.stateOf(p, ctx()).snow, false);
    assert.equal(I.stateOf(p, ctx()).door, 0);
    assert.deepEqual(I.SLOTS, ["wall", "snow", "door", "carrot", "shoes"]);
  });
});

describe("the art", () => {
  test("two children and nobody else: the older 11 × 16, the younger 9 × 13, seventeen frames each", () => {
    for (const [k, w, h] of [["kid", 11, 16], ["tot", 9, 13]]) {
      assert.equal(I.KIDS[k].length, 17);
      for (const f of I.KIDS[k]) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
    }
    assert.deepEqual(Object.keys(I.ART).sort(), ["carrot", "door", "hoodSnow", "house", "kid", "kidSnow", "pair", "shoes", "tot", "totSnow", "treat", "zed"]);
    for (const k of ["kidSnow", "totSnow"]) assert.equal(I.ART[k].ring, false, `${k}: a strip worn over the child out of doors`);
  });
  test("the younger child's places on the step are under the hood (art x 1 to 31), beside its own small shoes", () => {
    const f = I.house(0), hood = [...f[4]].map((c, x) => (c === "." ? -1 : x)).filter((x) => x >= 0);
    assert.ok(hood[0] <= 1 && hood[hood.length - 1] >= 31);
    for (const x of I.TOT_AT) assert.ok(x - 4.5 >= 1 && x + 4.5 <= 31, `${x}`);
  });
  test("the house front: 46 × 30, the step under the hood, the window clear of the hood, the shoes on the step", () => {
    const f = I.house(0);
    assert.equal(f.length, 30);
    assert.ok(f.every((r) => r.length === 46));
    assert.equal(f[0], ".".repeat(46), "row 0 free for snow");
    const hood = [...f[4]].map((ch, x) => (ch === "K" ? x : -1)).filter((x) => x >= 0), step = [...f[28]].map((ch, x) => (ch === "S" ? x : -1)).filter((x) => x >= 0);
    assert.ok(hood[0] <= step[0] && hood[hood.length - 1] >= step[step.length - 1], "the hood covers the whole step");
    assert.ok(I.PANE.x0 > hood[hood.length - 1], "the window beside the hood");
    assert.ok(I.SHOES_AT[0] >= step[0] && I.SHOES_AT[0] + 15 <= step[step.length - 1], "the shoes on the step");
    assert.equal(I.SHOES_AT[1] + 10, 28, "standing on it");
  });
  test("the shoes: dull has no glint, shiny one a shoe; full holds an orange, gold coins, candy canes, nuts and the ball; the rest no orange and no ball", () => {
    const [dull, shiny, full, rest] = [I.DULL, I.SHINY, I.FULL, I.REST].map((f) => I.shoes(f).join(""));
    assert.doesNotMatch(dull, /n/);
    assert.equal((shiny.match(/n/g) || []).length, 4);
    for (const ch of ["c", "Y", "r", "n", "b", "u"]) assert.ok(full.includes(ch), ch);
    assert.doesNotMatch(rest, /[cu]/);
    for (const ch of ["Y", "r", "b"]) assert.ok(rest.includes(ch), ch);
  });
  test("every colour of the art is in its palette; the door opens on a dark or a lit room", () => {
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(a.pal[ch], `${k}: ${ch}`);
    assert.equal(I.door(0).join("").replace(/\./g, ""), "");
    assert.match(I.door(2).join(""), /2/);
    assert.match(I.door(4).join(""), /I/);
  });
});
