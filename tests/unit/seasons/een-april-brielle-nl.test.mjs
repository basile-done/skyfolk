// 1 april in Brielle: 1 April with its chalk night on the evening of 31 March
// (dusk and night only), no afterglow; the story's choices per part, hour and
// weather, what the date remembers, and the sprite rules (the chalk marks are
// six pictures).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const ID = "een-april-brielle-nl";
const S = T.season(ID);
const I = S.internals;
const PAL = T.PAL;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const COND = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
// the six cells: the small hours, dawn … the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (part, c, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[c][0], rising: CELLS[c][1], wet: 0, dark: false, ...extra });
// the core's evening(ctx) and smallHours(ctx), as dev/SEASONS.md defines them
const evening = (x) => x.phase === "dusk" || (x.phase === "night" && x.rising !== true);
const smallHours = (x) => x.phase === "night" && x.rising === true;
const every = (fn) => { for (const part of ["lead", "day"]) for (let c = 0; c < 6; c++) for (const family of FAMILIES) for (const band of BANDS) for (const wet of [0, 2]) fn(part, c, { family, condition: COND[family], band, wet }); };

describe("1 april in Brielle on the calendar", () => {
  test("2027 to 2031: 31 March is the lead-up, 1 April the day; nothing on 30 March or 2 April", () => {
    // the design's table: Wed/Thu, Fri/Sat, Sat/Sun, Sun/Mon, Mon/Tue
    const days = { 2027: [3, 4], 2028: [5, 6], 2029: [6, 0], 2030: [0, 1], 2031: [1, 2] };
    for (const [y, [w31, w1]] of Object.entries(days).map(([y, v]) => [+y, v])) {
      assert.equal(beat(y, 3, 30), null, `${y}-03-30`);
      assert.deepEqual(beat(y, 3, 31), [ID, "lead", 0], `${y}-03-31`);
      assert.deepEqual(beat(y, 4, 1), [ID, "day", 0], `${y}-04-01`);
      assert.equal(beat(y, 4, 2), null, `${y}-04-02`);
      assert.equal(new Date(Date.UTC(y, 2, 31)).getUTCDay(), w31);
      assert.equal(new Date(Date.UTC(y, 3, 1)).getUTCDay(), w1);
    }
  });
  test("the facts: Zuid-Holland, the Netherlands, since 0.3.1, the lead at dusk and night only, no afterglow, no other name", () => {
    assert.deepEqual(S.region, ["Zuid-Holland"]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "1 april in Brielle");
    assert.equal(S.parts.lead.days, 1);
    assert.deepEqual(S.parts.lead.phases, ["dusk", "night"]);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.parts.day.phases, undefined);
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("2029: 1 April is Easter Sunday and takes turns with Pasen; 31 March is both lead-ups at one day, in turn", () => {
    const pasen = T.season("pasen-nl");
    const ids = (m, d) => T.resolveAll(T.DAY.num(2029, m, d), [S, pasen]).map((b) => `${b.id}:${b.part}`).sort();
    assert.deepEqual(ids(4, 1), [`${ID}:day`, "pasen-nl:day"]);
    assert.deepEqual(ids(3, 31), [`${ID}:lead`, "pasen-nl:lead"]);
    assert.deepEqual(ids(4, 2), ["pasen-nl:day"]);
  });
});

describe("the story", () => {
  test("the table: 31 March stil before dawn, kalk at dusk and in the evening; 1 April kalk, lezen, lezen, markt, wassen, wassen", () => {
    assert.equal(I.sceneOf(ctx("lead", 0)), "stil");
    assert.equal(I.sceneOf(ctx("lead", 4)), "kalk");
    assert.equal(I.sceneOf(ctx("lead", 5)), "kalk");
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((c) => I.sceneOf(ctx("day", c))), ["kalk", "lezen", "lezen", "markt", "wassen", "wassen"]);
  });
  test("kalk only on the lead's evening or the day's small hours; a night whose rising is unknown counts as the evening", () => {
    every((part, c, wx) => {
      const x = ctx(part, c, wx), k = I.sceneOf(x);
      if (k === "kalk") assert.ok(part === "lead" ? evening(x) : smallHours(x), JSON.stringify([part, c]));
    });
    assert.equal(I.sceneOf(ctx("lead", 5, { rising: null })), "kalk");
    assert.equal(I.startOf(ctx("lead", 5, { rising: null })), 3);
  });
  test("lead small hours: stil, and the page starts with no mark", () => {
    for (const family of FAMILIES) {
      const p = I.plan(ctx("lead", 0, { family, condition: COND[family] }));
      assert.equal(p.scene, "stil");
      assert.equal(p.opener, null);
      assert.equal(p.start, 0);
    }
    assert.equal(I.SCENES.stil.toString().includes("seeMarks"), false, "stil sets no mark");
  });
  test("where a date's page starts: lead dusk 0, evening 3; day small hours 4, the rest 6; a window's count at each", () => {
    assert.deepEqual([4, 5].map((c) => I.startOf(ctx("lead", c))), [0, 3]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((c) => I.startOf(ctx("day", c))), [4, 6, 6, 6, 6, 6]);
    assert.deepEqual([0, 3, 4, 6].map(I.raamOf), [0, 1, 1, 2]);
  });
  test("on the day the scene opens and the spectacles follow in turn; once washed only the spectacles", () => {
    for (let c = 0; c < 6; c++) {
      assert.deepEqual([0, 1, 2].map((seq) => { const p = I.plan(ctx("day", c), {}, seq); return [p.opener, p.scene]; }),
        [[I.DAY_OF[c], "bril"], [null, "bril"], [I.DAY_OF[c], "bril"]], `cell ${c}`);
    }
    for (const c of [4, 5]) assert.equal(I.plan(ctx("day", c), { washed: true }, 0).opener, null);
    assert.equal(I.plan(ctx("day", 1), { washed: true }, 0).opener, "lezen");
  });
  test("the weather: rain and a rainy storm run the chalk, just after rain streaks, snow and exceptional keep it; freezing: no wash; storm and exceptional: the stall covered", () => {
    every((part, c, wx) => {
      const p = I.plan(ctx(part, c, wx)), f = wx.family;
      if (f === "rain" || (f === "storm" && wx.condition !== "lightning")) assert.equal(p.chalk, "run");
      else if (wx.wet > 0 && f !== "snow" && f !== "exceptional") assert.equal(p.chalk, "streaks");
      else assert.equal(p.chalk, "keep");
      assert.equal(p.wash, wx.band !== "freezing");
      assert.equal(p.covered, f === "storm" || f === "exceptional");
      assert.equal(p.hurry, f === "storm" || f === "exceptional");
    });
    assert.equal(I.plan(ctx("lead", 5, { wet: 2, family: "cloudy" })).start, 0, "the lead after rain starts from streaks");
    assert.equal(I.plan(ctx("day", 2, { family: "storm", condition: "lightning" })).chalk, "keep", "a dry thunderstorm");
    assert.equal(I.plan(ctx("day", 2, { family: "storm", condition: "lightning" })).covered, true);
    assert.equal(I.kOf(0, { chalk: "streaks" }), 13);
    assert.equal(I.kOf(0, { chalk: "keep" }), 0);
    assert.equal(I.kOf(4, { chalk: "streaks" }), 4);
  });
  test("the spectacles: in every day cell, in no lead cell; a youngster finds them before dawn, a passer-by otherwise; their look follows the weather", () => {
    every((part, c, wx) => {
      const p = I.plan(ctx(part, c, wx));
      assert.equal(p.bril, part === "day");
      if (part === "day") assert.equal(p.scene, "bril");
      else assert.notEqual(p.scene, "bril");
      assert.ok(["jongA", "passant"].includes(p.by));
      if (part === "day") assert.equal(p.by, c === 0 ? "jongA" : "passant");
    });
    assert.equal(I.brilFrame(ctx("day", 2, { family: "snow", band: "freezing" })), 3);
    assert.equal(I.brilFrame(ctx("day", 2, { family: "rain" })), 1);
    assert.equal(I.brilFrame(ctx("day", 2, { band: "freezing" })), 2);
    assert.equal(I.brilFrame(ctx("day", 2, { band: "hot" })), 0, "clear glass in the heat");
  });
  test("lit windows at dusk and in the evening and in fog, never before dawn", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((c) => I.plan(ctx("day", c)).lit), [false, false, false, false, true, true]);
    assert.equal(I.plan(ctx("day", 2, { family: "fog" })).lit, true);
  });
  test("the spectacles go in the hand and lie on the card", () => {
    const src = readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /wear(?:Frame)?\([^)]*\bbril\b/);
    assert.doesNotMatch(src, /\.wear\([^)]*S\.bril/);
  });
});

describe("the art", () => {
  const used = (frames) => new Set(frames.flatMap((f) => f.flatMap((r) => [...r])).filter((ch) => ch !== "."));
  test("the sprite list is pinned: people, the shop and its chalk, the house window, the spectacles, the stall, the bucket, the chalk", () => {
    assert.deepEqual(Object.keys(I.ART).sort(), [
      "bril", "emmer", "jongA", "jongAShades", "jongASnow", "jongB", "jongBShades", "jongBSnow", "kalk", "kraam", "krijt", "luifel", "luifelSnow",
      "passant", "passantB", "passantBShades", "passantBSnow", "passantShades", "passantSnow", "raam", "raamSnow", "winkel", "winkelSnow",
      "winkelier", "winkelierShades", "winkelierSnow",
    ]);
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /flag|vlag|sword|zwaard|gun|ship|schip|boat|poorter|soldier|armour|cannon/i, k);
  });
  test("the chalk marks: exactly six pictures, a sun, a heart, a star, a wave, a spiral and spectacles", () => {
    assert.deepEqual(I.ORDER, ["zon", "hart", "ster", "golf", "spiraal", "bril"]);
    assert.deepEqual(Object.keys(I.GLYPHS).sort(), [...I.ORDER].sort());
    for (const [k, g] of Object.entries(I.GLYPHS)) for (const r of g) assert.match(r, /^[c.]+$/, k);
    assert.equal(I.SLOTS.length, I.MAX);
  });
  test("the chalk layer and the house windows' marks hold only chalk colours (and the dark edge that keeps them readable on a lit pane)", () => {
    for (const f of I.KRIJT) for (const r of f) assert.match(r, /^[.cCO]*$/);
    assert.equal(I.KRIJT.length, 14);
    for (let k = 1; k <= 6; k++) assert.equal(used([I.KRIJT[k]]).has("c"), true, `${k} marks`);
    for (let k = 1; k <= 6; k++) {
      // every drawn mark is edged: each chalk pixel with a clear neighbour has the dark edge there instead
      const f = I.KRIJT[k];
      f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "c") for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) assert.notEqual((f[y + dy] || "")[x + dx], ".", `krijt ${k} (${x}, ${y})`); }));
    }
    for (const lit of [0, 1]) for (let k = 1; k < 6; k++) {
      const a = I.RAAM[lit * 6], b = I.RAAM[lit * 6 + k];
      b.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== a[y][x]) assert.ok("cCO".includes(ch), `raam ${lit * 6 + k} (${x}, ${y}) ${ch}`); }));
    }
  });
  test("colours: the set's colour pairs; every face is the core's skin", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      const pal = a.pal || I.ART.bril.pal, cols = new Set([...used(a.frames)].map((ch) => (pal[ch] || "").toLowerCase()));
      const has = (list) => list.some((c) => cols.has(c.toLowerCase()));
      assert.ok(!(has([PAL.r, PAL.d]) && has([PAL.y, pal.Y])), `${k}: red and yellow`);
      assert.ok(!(has([pal.M, "#f08a24"]) && has([PAL.n, PAL.w]) && has([PAL.u, PAL.v, PAL.g])), `${k}: orange, white and blue`);
    }
    for (const k of ["jongA", "jongB", "winkelier", "passant", "passantB", "kraam", "winkel"]) {
      assert.equal(I.ART[k].pal.s, PAL.s, k);
      assert.ok(used(I.ART[k].frames).has("s"), k);
    }
  });
  test("the figures: 17 frames each, the same size, eyes in every frame but the bend", () => {
    for (const F of [I.JONG, I.JONG_B, I.WINKELIER, I.PASSANT, I.PASSANT_B]) {
      assert.equal(F.length, 17);
      for (const f of F) { assert.equal(f.length, 21); for (const r of f) assert.equal(r.length, 18); }
      F.forEach((f, i) => assert.ok(f.some((r) => r.includes("sksks")) || i === I.FR.bend, `frame ${i}`));
      assert.ok(F[I.FR.peer].some((r) => r.includes("kikik")), "the spectacles held up");
    }
  });
});
