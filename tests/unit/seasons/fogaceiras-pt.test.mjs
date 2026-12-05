// Festa das Fogaceiras: the one day on the calendar (20 January), the scene
// of every phase, the plan in every weather, and the sprite rules (the head
// and the loaf carried level, the loaf never off its tray, the dress rule,
// four peaks on the loaf and four cones on the castle).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const ID = "fogaceiras-pt";
const S = T.season(ID);
const I = S.internals;
const SRC = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const wx = (family, condition = FAMILIES[family]) => ({ family, condition });
// the wind family's rule, as dev/SEASONS.md gives it
const windOf = (c) => (c.family === "storm" ? 3 : c.condition === "windy" || c.condition === "windy-variant" ? 2 : c.family === "rain" ? 0 : 1);
const ALL = [];
for (const [family, condition] of [...Object.entries(FAMILIES), ["partly", "windy"], ["cloudy", "windy-variant"]]) for (const band of BANDS) for (const phase of PHASES) for (const rising of [true, false, null]) ALL.push(ctx({ family, condition, band, phase, rising }));

describe("Festa das Fogaceiras on the calendar", () => {
  test("2027 to 2031: the day on 20 January; nothing on 18, 19, 21 or 22 January", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 1, 20), [ID, "day", 0], `${y}`);
      for (const d of [18, 19, 21, 22]) assert.equal(beat(y, 1, d), null, `${y}-01-${d}`);
    }
  });
  test("the facts: fixed 20 Jan, no lead-up or afterglow, Portugal, Aveiro and Santa Maria da Feira, snow caps", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 1, 20]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Aveiro", "Santa Maria da Feira"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Festa das Fogaceiras");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual(b && [b.id, b.part], [ID, "day"]);
  });
});

describe("the story: a scene for every phase", () => {
  test("the six rows, and the castle in every one", () => {
    const want = [["night", true, "bake", ["castle", "bakery"]], ["dawn", true, "firstLoaf", ["castle", "bakery"]], ["morning", true, "parade", ["castle", "church"]],
      ["afternoon", false, "procession", ["castle"]], ["dusk", false, "home", ["castle", "bakery"]], ["night", false, "quiet", ["castle", "bakery"]], ["night", null, "quiet", ["castle", "bakery"]]];
    for (const [phase, rising, scene, set] of want) {
      const p = I.plan(ctx({ phase, rising }));
      assert.equal(p.scene, scene, `${phase} ${rising}`);
      assert.deepEqual(p.set, set, `${phase} ${rising}`);
    }
    for (const c of ALL) assert.ok(I.plan(c).set.includes("castle"));
  });
  test("the shelf: empty in the small hours and the evening, two at dawn, one at dusk; the oven dark only in the evening", () => {
    const at = (phase, rising) => I.plan(ctx({ phase, rising }));
    assert.deepEqual([at("night", true), at("dawn", true), at("dusk", false), at("night", false)].map((p) => [p.stock, p.oven]), [[0, "lit"], [2, "lit"], [1, "lit"], [0, "dark"]]);
  });
});

describe("weather and temperature", () => {
  test("the halt, the glint and the hold", () => {
    for (const c of ALL) {
      const p = I.plan(c), f = c.family;
      assert.equal(p.halt, !["rain", "storm", "exceptional"].includes(f), `${f}`);
      assert.equal(p.glint, p.halt && f === "clear" && c.phase === "afternoon", `${f} ${c.phase}`);
      assert.equal(p.hold, windOf(c) >= 2, `${c.condition}`);
      if (p.hold) assert.equal(p.holdSheet, true);
    }
  });
  test("the flags: limp in the rain family, a breeze, stepping fast in wind, streaming in a storm", () => {
    for (const c of ALL) {
      const p = I.plan(c), w = windOf(c);
      if (c.family === "rain") assert.equal(p.flags, 0);
      assert.deepEqual(p.flags, I.flagsOf(w));
    }
    assert.deepEqual([0, 1, 2, 3].map(I.flagsOf), [0, [1, 2, 1400], [2, 2, 520], 3]);
  });
  test("the file: 3 in a storm and exceptional weather and on a phone, never above 5; the gap 34 only in rain", () => {
    for (const c of ALL) for (const w of [390, 1280]) {
      const p = I.plan(c, w);
      assert.ok(p.file >= 2 && p.file <= 5);
      if (["storm", "exceptional"].includes(c.family) || w < 600) assert.ok(p.file <= 3, `${c.family} ${w}`);
      assert.equal(p.gap === 34, c.family === "rain" && p.scene !== "home");
    }
    assert.equal(I.plan(ctx({ phase: "dusk" })).file, 3);
    assert.equal(I.plan(ctx({ phase: "night" })).file, 2);
    assert.deepEqual([0.2, 0.8].map((r) => I.plan(ctx({ phase: "morning" }), 1280, r).file), [4, 5]);
  });
  test("lit at night, at dusk and in fog; steam only when freezing or cold; the baker steps back in the heat", () => {
    for (const c of ALL) {
      const p = I.plan(c);
      assert.equal(p.lit, c.phase === "night" || c.phase === "dusk" || c.family === "fog");
      assert.equal(p.steam, c.band === "freezing" || c.band === "cold");
      assert.equal(p.back, c.band === "hot" ? 10 : 0);
      assert.equal(p.glow, c.family === "fog" ? 44 : 36);
    }
  });
  test("the litter keeps more room in the file", () => {
    const M = [{ kind: "fogaceira" }, { kind: "fogaceira" }, { kind: "andor" }, { kind: "fogaceira" }];
    assert.deepEqual(I.backsOf(M, 28), [0, 28, 92, 156]);
  });
  test("the halt: the litter by the castle, every member on the route behind the leader, on a later leg when the first is short", () => {
    const leg = (x0, x1) => ({ c: {}, x0, x1, y: 100 });
    const backs = I.backsOf([{ kind: "fogaceira" }, { kind: "fogaceira" }, { kind: "fogaceira" }, { kind: "andor" }, { kind: "fogaceira" }, { kind: "fogaceira" }], 28);
    assert.deepEqual(backs, [0, 28, 56, 120, 184, 212]);
    const total = (legs) => legs.reduce((s, L) => s + Math.abs(L.x1 - L.x0), 0);
    // the castle past the end of a short first leg (136 px): the leader goes on to the next leg
    let legs = [leg(26, 162), leg(300, 500), leg(600, 900)];
    let s = I.haltSpot(legs, 0, 220, backs, 3);
    assert.equal(s.leg, 1);
    assert.equal(I.distOf(legs, s.leg, s.x), 136 + 120, "the litter at the leg's end, by the castle");
    // walking away from it: never a member before the route's start
    s = I.haltSpot(legs, 0, 0, backs, 3);
    assert.ok(I.distOf(legs, s.leg, s.x) >= backs[5]);
    for (let jit = 0; jit <= 16; jit += 8) for (let k = 0; k < 3; k++) for (const x of [0, 400, 1000]) {
      const p = I.haltSpot(legs, k, x, backs, 3, jit);
      if (!p) { assert.ok(k === 2 && x > 900, "no room past the castle at the route's end: no halt"); continue; }
      const d = I.distOf(legs, p.leg, p.x);
      assert.ok(d >= backs[5] && d <= total(legs), `${k} ${x} ${jit}`);
    }
    // a route too short for the file standing: no halt
    assert.equal(I.haltSpot([leg(26, 120), leg(300, 380)], 0, 100, backs, 3), null);
    // spotAt inverts distOf
    for (const d of [0, 50, 136, 137, 336, 500]) { const p = I.spotAt(legs, d); assert.equal(I.distOf(legs, p.leg, p.x), d); }
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  const loaded = ["girlA", "girlB", "holdA", "holdB"], sheets = [...loaded, "emptyA", "emptyB"];
  test("sizes and frame counts", () => {
    const want = { girlA: [12, 24, 9], girlB: [12, 24, 9], holdA: [12, 24, 9], holdB: [12, 24, 9], emptyA: [12, 24, 9], emptyB: [12, 24, 9], andor: [30, 26, 8], baker: [14, 20, 11], peel: [16, 12, 2], loaf: [8, 5, 1], flags: [10, 5, 4], steam: [3, 4, 1], glint: [3, 3, 1], castle: [30, 24, 2], church: [20, 26, 4], bakery: [44, 18, 2], bakeryL: [44, 18, 2] };
    for (const [n, w] of Object.entries(want)) assert.deepEqual(size(n), w, n);
    for (const [n, body] of [["girlSnow", "girlA"], ["emptySnow", "emptyA"], ["andorSnow", "andor"], ["bakerSnow", "baker"]]) {
      assert.deepEqual(size(n), [size(body)[0] + 2, size(body)[1] + 2, size(body)[2]], n);
      assert.equal(A[n].ring, false, n);
    }
  });
  test("upright: the head and the loaf do not bob in the walk; the litter is carried level", () => {
    for (const n of loaded) {
      const f = A[n].frames;
      for (let i = 1; i < 4; i++) assert.deepEqual(f[i].slice(0, 10), f[0].slice(0, 10), `${n} ${i}`);
    }
    for (let i = 1; i < 4; i++) assert.deepEqual(I.ANDOR[i].slice(0, 13), I.ANDOR[0].slice(0, 13), `andor ${i}`);
    assert.deepEqual(I.ANDOR[5].slice(0, 13), I.ANDOR[0].slice(0, 13), "the slip keeps the litter level");
  });
  test("the loaf never falls: rows 0-5 the same in every frame of every loaded sheet (the slip and the jump too); no loaf in the empty sheets; nothing thrown in the source", () => {
    const top = A.girlA.frames[0].slice(0, 6);
    assert.deepEqual(top.slice(0, 5), I.LOAF.map((r) => `..${r}..`));
    assert.equal(top[5], ".bllllllllb.");
    for (const n of loaded) A[n].frames.forEach((f, i) => assert.deepEqual(f.slice(0, 6), top, `${n} ${i}`));
    for (const n of ["emptyA", "emptyB"]) A[n].frames.forEach((f, i) => assert.ok(!f.join("").includes("Q"), `${n} ${i}`));
    assert.ok(!SRC.includes("C.lob(") && !SRC.includes("dropOnCards"));
    const tosses = SRC.match(/C\.toss\(.*\)/g) || [];
    assert.equal(tosses.length, 1, "one way a loaf moves on the stage");
    assert.match(tosses[0], /\}, 0, 500,/, "placed level: no lift");
  });
  test("the dress rule: white, a sash and skin only below the head; one sash colour; no glasses anywhere", () => {
    for (const n of loaded) A[n].frames.forEach((f, i) => {
      const cols = new Set(f.slice(10).join("").replace(/\./g, ""));
      const sash = [...cols].filter((c) => c === "U" || c === "P");
      assert.equal(sash.length, 1, `${n} ${i}`);
      for (const c of cols) assert.ok("nGsUP".includes(c), `${n} ${i}: ${c}`);
    });
    assert.ok(!Object.keys(A).some((k) => /shades/i.test(k)));
    assert.ok(!SRC.includes("shadesOn"));
  });
  test("content: four peaks on the loaf, four cones on the castle; the flags plain silver paper on sticks, standing clear of the peaks", () => {
    const peaks = [...I.LOAF[0]].map((c, x) => c !== "." || I.LOAF[1][x] !== ".").filter(Boolean).length;
    assert.equal(peaks, 4);
    for (const f of I.CASTLE) assert.equal([...f[0]].filter((c) => c === "T").length, 4);
    for (const f of I.FLAGS) assert.match(f.join(""), /^[.SRT]+$/);
    assert.equal(A.flags.ring, false, "no outline: the silver reads, not a dark tuft");
    for (const f of I.FLAGS) { assert.equal(f[4][3], "T"); assert.equal(f[4][9], "T"); assert.ok(!/[SR]/.test(f.slice(3).join("")), "silver only in the top three rows"); }
    assert.equal([...I.MODEL[0]].filter((c) => c === "T").length, 4, "the model castle's four towers");
  });
  test("the oven: lit only on its lit frame (the ember colours), the mirrored bakery the same", () => {
    const LIT = /[EF]/;
    assert.deepEqual(I.BAKERY.map((f) => LIT.test(f.join(""))), [true, false]);
    assert.deepEqual(A.bakeryL.frames.map((f) => LIT.test(f.join(""))), [true, false]);
    assert.deepEqual(I.OVEN, { lit: 0, dark: 1 });
    for (const n of Object.keys(A)) if (!/^bakery/.test(n)) A[n].frames.forEach((f, i) => assert.ok(!LIT.test(f.join("")), `${n} ${i}`));
  });
  test("the church: a door shut and open, a bell that swings, a small cross on the gable", () => {
    const [shut, open, left, right] = I.CHURCH;
    assert.notDeepEqual(shut, open);
    assert.notDeepEqual(left, right);
    assert.deepEqual(shut.slice(0, 4), ["..........T.........", ".........TTT........", "..........T.........", "..........T........."]);
  });
});
