// Dia di Rincon (30 April, Bonaire): the date, which scene plays in which part
// of the day, what the date remembers, the weather's choices, the parade's
// line and the sprite rules (one plain pennant, no umbrella, no hat).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "dia-di-rincon-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", temperature: 24, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, extra) => ctx({ phase: CELLS[i][0], rising: CELLS[i][1], ...extra });
const turns = (i, st, n = 3) => Array.from({ length: n }, (_, k) => I.cellPlan(at(i), { ...st, [`n${i}`]: k }).scene);

describe("Dia di Rincon on the calendar", () => {
  test("30 April every year, no day before or after", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 4, 29), null);
      assert.deepEqual(beat(y, 4, 30), [ID, "day", 0]);
      assert.equal(beat(y, 5, 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.version, S.cultures, S.region], ["Dia di Rincon", ["Rincon Day"], "0.3.4", 2, ["netherlands"], ["Bonaire"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the table of the day, and what takes turns", () => {
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(at(i))), [["setup"], ["tray"], ["pennant", "stall", "parade"], ["parade", "stage"], ["parade", "stage"], ["stage", "stall"]]);
    assert.deepEqual(turns(2, {}), ["pennant", "pennant", "pennant"]);
    assert.deepEqual(turns(2, { pennant: true }), ["stall", "parade", "stall"]);
    assert.deepEqual(turns(3, {}), ["parade", "stage", "parade"]);
    assert.deepEqual(turns(4, {}), ["parade", "stage", "parade"]);
    assert.deepEqual(turns(5, {}), ["stage", "stall", "stage"]);
  });
  test("the pennant and the table come from the part of the day, not from what was played", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => I.cellPlan(at(i)).flies), [false, false, false, true, true, true]);
    assert.equal(I.cellPlan(at(2), { pennant: true }).flies, true);
    assert.equal(I.cellPlan(at(1), { pennant: true }).flies, false);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => I.cellPlan(at(i)).laid), [false, true, true, true, true, true]);
  });
  test("lamps: dusk, night and fog; one lamp only in the small hours", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => I.cellPlan(at(i)).lamps), [false, false, false, false, true, true]);
    assert.equal(I.cellPlan(at(0)).stallLamp, true);
    assert.equal(I.cellPlan(at(2, { family: "fog", condition: "fog" })).lamps, true);
  });
  test("the weather", () => {
    const w = (family, condition, extra) => I.cellPlan(ctx({ family, condition, ...extra }));
    assert.deepEqual([w("rain", "rainy").variant, w("rain", "rainy").pennant], ["W", "hang"]);
    const storm = w("storm", "lightning-rainy");
    assert.deepEqual([storm.players, storm.couples, storm.variant, storm.pennant], [["drummer"], 1, "WB", "hang"]);
    assert.deepEqual([w("cloudy", "windy").pennant, w("cloudy", "windy").variant], ["taut", "B"]);
    assert.equal(w("snow", "snowy", { band: "freezing" }).variant, "C");
    assert.equal(w("clear", "sunny", { band: "hot" }).hot, true);
  });
  test("the parade's line: two rows from 260 px, one row under it, the band ahead", () => {
    const wide = I.paradeLine(360), small = I.paradeLine(220);
    assert.equal(I.paradeLine(180), null);
    assert.deepEqual(wide.map((m) => m.k), ["drummer", "guitarist", "d0", "d1", "d2", "d3", "d4", "d5"]);
    assert.deepEqual(small.map((m) => m.k), ["drummer", "d0", "d1", "d2"]);
    const first = wide.filter((m) => m.row === 1), second = wide.filter((m) => m.row === 2);
    assert.ok(second.every((m, i) => m.back > first[i].back && m.lift > 0), "a step behind and to one side");
  });
});

describe("coming and going", () => {
  // cards 230, 343, 374 px and a wide one, somewhere on the screen
  const cards = [230, 343, 374, 900].map((w) => ({ l: 40, r: 40 + w, width: w }));
  test("a walk starts and ends with the whole body inside the card", () => {
    for (const c of cards) {
      const at = I.span(c);
      assert.deepEqual([at.lo, at.hi], [c.l + 18, c.r - 18]);
      const stage = I.stagePlaces(c.l + (c.width - 196) / 2, 2);
      for (const side of [1, -1]) {
        for (const e of I.entries(at, side, [...stage.dancers, stage.child])) assert.ok(e.to >= at.lo && e.to <= at.hi, `${c.width}: ${e.to}`);
      }
    }
  });
  test("people from one end come one after another, never on the same spot", () => {
    for (const c of cards) {
      for (const couples of [1, 2]) {
        const at = I.span(c), stage = I.stagePlaces(c.l + (c.width - 196) / 2, couples);
        const way = I.entries(at, 1, [...stage.dancers, stage.child]).sort((a, b) => a.after - b.after);
        for (let i = 1; i < way.length; i++) {
          const gap = way[i].after - way[i - 1].after;
          assert.ok(gap >= 800, `${c.width}: ${gap} ms`);
          assert.ok((way[i].speed * gap) / 1000 >= 36, "a body's width behind");
          assert.equal(way[i].speed, way[0].speed, "nobody catches up");
          assert.ok(way[i].to >= way[i - 1].to, "the farthest bound goes first, so nobody walks through anybody");
        }
      }
    }
  });
});

describe("the sprites", () => {
  const src = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
  test("six dancers, three women and three men; the players in white", () => {
    const d = Object.entries(I.PEOPLE).filter(([k]) => /^d\d$/.test(k));
    assert.equal(d.filter(([, o]) => o.woman).length, 3);
    assert.equal(d.length, 6);
    assert.ok(Object.values(I.BAND).every((o) => o.top === "W"));
    assert.ok(new Set(Object.values({ ...I.PEOPLE, ...I.BAND }).map((o) => o.skin)).size >= 4);
  });
  test("in the wind a woman's sheet holds each pose twice, so her skirt blows one way on screen whichever way she faces", () => {
    const n = Object.keys(I.POSE).length;
    assert.equal(I.ART.d0.frames.length, n);
    for (const k of ["d0B", "d2WB", "vwomanCB"]) assert.equal(I.ART[k].frames.length, 2 * n, k);
    assert.equal(I.ART.shades.frames.length, 2 * n);
  });
  test("the child has a jacket and long trousers in the cold", () => {
    const skin = (k) => I.ART[k].frames[0].slice(13, 16).join("").includes("4");
    assert.deepEqual([skin("kid"), skin("kidC"), skin("kidWC")], [true, false, false]);
  });
  test("no umbrella, and the pennant is one plain colour with its own darker edge", () => {
    assert.match(src, /umbrella: null/);
    assert.doesNotMatch(src, /umbrella: \[/);
    for (const k of ["fly", "taut", "bundle", "folded"]) assert.ok(I.ART[k].frames.every((f) => new Set(f.join("").replace(/[.o]/g, "")).size <= 2), k);
  });
});
