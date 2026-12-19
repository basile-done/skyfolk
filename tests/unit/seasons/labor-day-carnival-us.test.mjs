// Labor Day Carnival (United States, New York): the first Monday of
// September, one main day; the scene per time of day (the afternoon's
// parade and flags in turn); the seven flags (their pictures, one size,
// each leading in turn); paint never on a face; no truck, masquerader or
// bearer at J'Ouvert; no powder in rain or a storm; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "labor-day-carnival-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", phase: "morning", rising: true, wet: 0, date: new Date(2027, 8, 6), ...extra });

describe("Labor Day Carnival on the calendar", () => {
  // the design's table: the first Monday of September
  const DATES = { 2027: 6, 2028: 4, 2029: 3, 2030: 2, 2031: 1 };
  test("2027 to 2031: the first Monday of September, one day, nothing before or after", () => {
    for (const [y, d] of Object.entries(DATES)) {
      assert.deepEqual(beat(+y, 9, d), [ID, "day", 0], `${y}`);
      const n = T.DAY.num(+y, 9, d);
      assert.equal(T.DAY.weekday(n), 1, `${y}: a Monday`);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: nothing the day before`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: nothing the day after`);
    }
  });
  test("every year 2000–2100: a Monday from 1 to 7 September", () => {
    for (let y = 2000; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end, o.start);
      assert.equal(T.DAY.weekday(o.start), 1);
      const [, m, d] = T.DAY.ymd(o.start);
      assert.ok(m === 9 && d >= 1 && d <= 7, `${y}: ${T.DAY.iso(o.start)}`);
    }
  });
  test("the facts: the United States, New York (regional), 0.3.2, no lead-up or afterglow, its other names", () => {
    assert.deepEqual(S.date.how, ["nthWeekday", 9, 1, 1, 1]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["New York", "Caribbean American communities"]);
    assert.equal(S.since, "0.3.2");
    assert.deepEqual(S.aka, ["West Indian Day Parade", "West Indian American Day Carnival"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    const b = T.seasonFor(card({ shows: { cultures: ["usa"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the scene table: J'Ouvert before dawn and at dawn, the parade, then parade and flags in turn, the walk home, the pan", () => {
    const row = CELLS.map(([phase, rising]) => { const p = I.plan(ctx({ phase, rising })); return p.opener ? [p.opener, p.scene] : p.scene; });
    assert.deepEqual(row, ["jouvert", "jouvert", "parade", ["parade", "flags"], "homeward", "pan"]);
    const aft = ctx({ phase: "afternoon", rising: false });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.sceneOf(aft, { n })), ["parade", "flags", "parade", "flags"]);
    assert.equal(I.sceneOf(aft), "parade", "a fresh date opens with the parade");
  });
  test("every cell, family and band plans a scene the show plays", () => {
    for (const [fam, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) for (const n of [0, 1, 2]) {
      const p = I.plan(ctx({ phase, rising, family: fam, condition: cond, band }), { n });
      assert.ok(["jouvert", "parade", "flags", "homeward", "pan"].includes(p.now), p.now);
      for (const phone of [false, true]) assert.ok(I.castOf(p, phone, fam).walkers.length >= 1);
    }
  });
  test("J'Ouvert is steel pan only: no truck, no masquerader, no flag bearer", () => {
    for (const [fam, cond] of Object.entries(FAMILIES)) for (const [phase, rising] of CELLS.slice(0, 2)) for (const n of [0, 1]) for (const phone of [false, true]) {
      const p = I.plan(ctx({ phase, rising, family: fam, condition: cond }), { n }), k = I.castOf(p, phone, fam);
      assert.equal(p.now, "jouvert");
      assert.notEqual(k.vehicle, "truck");
      assert.ok(!k.walkers.includes("mas") && !k.walkers.includes("bearer"), JSON.stringify(k.walkers));
      assert.ok(!k.mas);
    }
  });
  test("the powder: thrown in dry weather (also just after rain), never in rain, a storm or exceptional weather", () => {
    const small = { phase: "night", rising: true };
    assert.equal(I.plan(ctx(small)).powder, true);
    assert.equal(I.plan(ctx({ ...small, family: "snow", condition: "snowy" })).powder, true);
    assert.equal(I.plan(ctx({ ...small, wet: 3, family: "cloudy", condition: "cloudy" })).powder, true);
    for (const [fam, cond] of [["rain", "rainy"], ["storm", "lightning-rainy"], ["exceptional", "exceptional"]]) assert.equal(I.plan(ctx({ ...small, family: fam, condition: cond })).powder, false, fam);
    assert.equal(I.plan(ctx({ ...small, family: "storm", condition: "lightning-rainy" }), { n: 1 }).iron, false, "no iron beat in a storm");
    assert.equal(I.plan(ctx(small), { n: 1 }).iron, true, "the iron on every second sequence");
    assert.equal(I.plan(ctx(small), { n: 2 }).iron, false);
  });
  test("paint starts at one level in the small hours and two at dawn", () => {
    assert.equal(I.paintStart(ctx({ phase: "night", rising: true })), 1);
    assert.equal(I.paintStart(ctx({ phase: "dawn", rising: true })), 2);
  });
  test("the truck: on the parade, out in exceptional weather, faster in a storm, no stop in wild weather; the fan stays out in the wet", () => {
    const m = ctx();
    assert.equal(I.plan(m).vehicle, "truck");
    assert.equal(I.plan(m).speed, 30);
    assert.equal(I.plan(ctx({ family: "exceptional", condition: "exceptional" })).vehicle, null);
    assert.equal(I.plan(ctx({ phase: "night", rising: true, family: "exceptional", condition: "exceptional" })).vehicle, null, "no rack either");
    const st = I.plan(ctx({ family: "storm", condition: "lightning-rainy" }));
    assert.equal(st.speed, 45);
    assert.equal(st.stop, false);
    assert.equal(st.fan, false);
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy" })).fan, false);
    assert.equal(I.plan(ctx({ family: "snow", condition: "snowy" })).fan, true);
    assert.equal(I.castOf(st, false, "storm").crowd, 2, "two in the crowd in a storm");
    const fl = I.plan(ctx({ phase: "afternoon", rising: false, family: "storm", condition: "lightning-rainy" }), { n: 1 });
    assert.equal(fl.now, "flags");
    assert.equal(I.castOf(fl, false, "storm").crowd, 2, "two in the flags' crowd in a storm");
    assert.equal(I.castOf(I.plan(ctx({ phase: "afternoon", rising: false }), { n: 1 }), false, "clear").crowd, 5);
    assert.equal(I.castOf(I.plan(m), false, "clear").crowd, 4);
    assert.equal(I.castOf(I.plan(m), true, "clear").crowd, 2, "two on a phone");
    assert.deepEqual(I.castOf(I.plan(m), true, "clear").walkers, ["bearer", "mas", "mas"], "on a phone the bearer and two masqueraders");
  });
});

describe("the flags", () => {
  // the design's table, rows top to bottom, hoist on the left
  const DESIGN = [
    ["UUUYYYYYUUU", "UUUKYKYKUUU", "UUUYKKKYUUU", "UUUYYKYYUUU", "UUUYYKYYUUU", "UUUYYYYYUUU"],
    ["RRYRRYRRYRR", "REYYYYYYYER", "REYERYREEER", "REEERRREEER", "REYYYYYYYER", "RRYRRYRRYRR"],
    ["UUUUUUUUUUU", "UUUUUUUUUUU", "UUUUWEWUUUU", "RRRRWWWRRRR", "RRRRRRRRRRR", "RRRRRRRRRRR"],
    ["YYEEEEEEEYY", "KKYYEEEYYKK", "KKKKYYYKKKK", "KKKKYYYKKKK", "KKYYEEEYYKK", "YYEEEEEEEYY"],
    ["WWWWWRRRRR.", "WWUWWRRRRR.", "WWWWWRRRRR.", "UUUUUWWWWW.", "UUUUUWWRWW.", "UUUUUWWWWW."],
    ["VVVYYYYYEEE", "VVVYYYYYEEE", "VVVYEYEYEEE", "VVVYYEYYEEE", "VVVYYYYYEEE", "VVVYYYYYEEE"],
    ["KKWRRRRRRRR", "RWKKWRRRRRR", "RRRWKKWRRRR", "RRRRWKKWRRR", "RRRRRRWKKWR", "RRRRRRRRWKK"],
  ];
  test("seven flags, in alphabetical order, each the design's picture (the front), 11 × 6", () => {
    assert.deepEqual(I.FLAG_NAMES, ["Barbados", "Grenada", "Haiti", "Jamaica", "Panama", "St. Vincent and the Grenadines", "Trinidad and Tobago"]);
    assert.deepEqual(I.FLAGS.map((f) => [...f]), DESIGN);
    for (const f of I.FLAGS) { assert.equal(f.length, 6); for (const r of f) assert.equal(r.length, 11); }
  });
  test("each flag in its own colours, every colour of its letters given", () => {
    const hex = (i, ch) => I.FLAG_PAL[I.FLAG_INK[i][ch]];
    for (let i = 0; i < 7; i++) for (const ch of new Set(I.FLAGS[i].join("").replace(/\./g, ""))) assert.match(hex(i, ch) || "", /^#[0-9a-f]{6}$/, `${I.FLAG_NAMES[i]} ${ch}`);
    assert.equal(hex(0, "U"), "#1f367c"); assert.equal(hex(0, "Y"), "#f3b100");
    assert.equal(hex(2, "U"), "#00209f"); assert.equal(hex(2, "R"), "#d21034");
    assert.equal(hex(3, "E"), "#009b3a"); assert.equal(hex(3, "Y"), "#fed100");
    assert.equal(hex(4, "R"), "#da121a"); assert.equal(hex(4, "U"), "#072357");
    assert.equal(hex(6, "R"), "#da1a35");
  });
  test("waved and pole flags only: the stub at a costume's shoulder is off, and no band plans one", () => {
    assert.equal(I.STUB_FLAG, false);
    for (const phone of [false, true]) assert.ok(!I.castOf(I.plan(ctx()), phone, "clear").stub);
  });
  test("one size everywhere: the hand flag, the pole and the stub carry the same 6-row picture at the top of the stick, hoist at the stick", () => {
    for (const [sheet, len] of [[I.HAND_FLAG, 12], [I.POLE_FLAG, 18], [I.STUB_SHEET, 10]]) {
      assert.equal(sheet.length, 7);
      sheet.forEach((f, i) => {
        assert.equal(f.length, len);
        assert.deepEqual(f.slice(0, 6).map((r) => r.slice(1)), I.flagRows(i));
        for (const r of f) assert.notEqual(r[0], ".", "the stick at the hoist");
        for (const r of f.slice(6)) assert.equal(r.slice(1), "...........", "nothing below the flag but the stick");
      });
    }
  });
  test("no nation above another: over seven sequences each flag takes every place once, and leads once", () => {
    for (const year of [2027, 2028, 2031]) for (let k = 0; k < 7; k++) {
      const seen = new Set([0, 1, 2, 3, 4, 5, 6].map((n) => I.flagAt(year, n, k)));
      assert.equal(seen.size, 7, `${year} place ${k}`);
    }
    for (let n = 0; n < 7; n++) assert.equal(new Set(I.plan(ctx(), { n }).flags).size, 7, "the seven places hold the seven flags");
    assert.notEqual(I.plan(ctx({ date: new Date(2028, 8, 4) })).flags[0], I.plan(ctx()).flags[0], "another year, another leader");
  });
  test("everyone who stands still with a flag faces right (the flag's front); the pan player faces his pan", () => {
    assert.equal(I.FACE_STILL, 1);
    for (const k of ["crowd", "judging", "together", "homeward", "listener"]) assert.equal(I.STILL[k], 1, k);
    assert.equal(I.STILL.player, -1);
  });
});

describe("the sprites", () => {
  test("every frame of a sprite has its size; only the palette's colours", () => {
    for (const [k, d] of Object.entries(I.ART)) {
      const h = d.frames[0].length, w = d.frames[0][0].length;
      for (const f of d.frames) { assert.equal(f.length, h, k); for (const r of f) { assert.equal(r.length, w, k); for (const ch of r) assert.ok(ch === "." || ch in d.pal, `${k}: ${ch}`); } }
    }
    assert.equal(I.ADULT.length, 16); assert.equal(I.ADULT[0].length, 18); assert.equal(I.ADULT[0][0].length, 12);
    assert.equal(I.MAS.length, 10); assert.equal(I.MAS[0].length, 22); assert.equal(I.MAS[0][0].length, 14);
    assert.equal(I.TRUCK[0].length, 24); assert.equal(I.TRUCK[0][0].length, 48);
    assert.equal(I.RACK[0].length, 13); assert.equal(I.RACK[0][0].length, 24);
  });
  test("one skin set for every role", () => {
    for (const k of Object.keys(I.PEOPLE)) {
      const skins = [0, 1, 2].map((s) => [...new Set(I.ART[k + s].frames[6].join("").replace(/[^sxz]/g, ""))].join(""));
      assert.deepEqual(skins, ["s", "x", "z"], k);
    }
  });
  test("paint never on a face: no paint pixel on the rows of hair, face and neck (0–7) in any frame, at most two on skin", () => {
    for (const [k, d] of Object.entries(I.ART)) {
      if (!k.startsWith("paint")) continue;
      d.frames.forEach((f, i) => {
        f.slice(0, 9).forEach((r) => assert.match(r, /^\.+$/, `${k} frame ${i}`)); // the outlined grid: frame rows 0–7 are rows 1–8
        let skin = 0;
        f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "." && I.ADULT[i][y - 1] && I.ADULT[i][y - 1][x - 1] === "s") skin++; }));
        assert.ok(skin <= 2, `${k} frame ${i}: ${skin} on skin`);
      });
    }
    const lv = (n) => I.ART[`paintrevA${n}`].frames[6].join("").replace(/\./g, "").length;
    assert.ok(lv(1) < lv(2) && lv(2) < lv(3), "more paint at each level");
  });
  test("no sprite or name for a cape, a devil, horns, a mask, a cup or a bottle", () => {
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /cape|devil|jab|horn|tail|fork|chain|mask|lorraine|cup|bottle|glass|drink|police|siren/i, k);
  });
});
