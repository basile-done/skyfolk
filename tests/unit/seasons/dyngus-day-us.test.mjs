// Dyngus Day (Polish American communities, Easter Monday): the calendar
// (one main day, no lead-up or afterglow), the scenes in turn in each time
// of day, the four shapes of a day, the splashing always both ways, the
// answer to the weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "dyngus-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, wet: 0, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");
const sameSize = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
const every = (fn) => { for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const wet of [0, 2]) for (const c of cells({ family, condition, band, wet })) fn(c); };

describe("Dyngus Day on the calendar", () => {
  test("2027 to 2031: Easter Monday only (the design's date table)", () => {
    const days = { 2027: [3, 29], 2028: [4, 17], 2029: [4, 2], 2030: [4, 22], 2031: [4, 14] };
    for (const [y, [m, d]] of Object.entries(days)) {
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(+y, m, d - 1), null, `${y}: Easter Sunday is not the show's`);
      assert.equal(beat(+y, m, d + 1), null, `${y}: nor the Tuesday`);
      assert.equal(new Date(Date.UTC(+y, m - 1, d)).getUTCDay(), 1, `${y}: a Monday`);
    }
  });
  test("the facts: Western Easter + 1, one day, the United States, Polish American communities (a regional holiday), no other name", () => {
    assert.deepEqual(S.date.how.slice(0, 2), ["westernEaster", 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Polish American communities"]);
    assert.equal(T.holidayKind(S), "regional");
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Dyngus Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.since, "0.3.1");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("the scenes in turn in each time of day; an unknown rising at night is the evening", () => {
    assert.deepEqual(cells().map(I.sceneOf), [["sneak"], ["sneak", "splash"], ["splash", "parade"], ["splash", "parade", "polka", "pierogi"], ["splash", "polka", "pierogi"], ["splash", "polka", "pierogi"]]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: null })), ["splash", "polka", "pierogi"]);
    // the sequences of a window go round the cell's scenes
    const c = ctx({ phase: "afternoon" });
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.beatOf(c, { n }).scene), ["splash", "parade", "polka", "pierogi", "splash"]);
    assert.deepEqual(Object.keys(I.NEED).sort(), ["parade", "pierogi", "polka", "sneak", "splash"]);
    assert.deepEqual(Object.keys(I.DASH).sort(), Object.keys(I.NEED).sort());
    assert.deepEqual(Object.keys(I.STROLL).sort(), Object.keys(I.NEED).sort());
  });
  test("the four day shapes each have water and willow both ways; the walk only by daylight", () => {
    const run = (list) => list.flatMap(([phase, rising]) => I.sceneOf(ctx({ phase, rising })));
    const shapes = [
      [["night", true], ["night", false]],
      [["morning", true], ["afternoon", false]],
      [["night", true], ["dawn", true], ["dusk", false], ["night", false]],
      [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]],
    ];
    for (const s of shapes) assert.ok(run(s).some((k) => k === "sneak" || k === "splash"), JSON.stringify(s));
    assert.ok(!run(shapes[0]).includes("parade"));
    assert.ok(!run(shapes[2]).includes("parade"));
    assert.ok(run(shapes[1]).includes("parade") && run(shapes[3]).includes("parade"));
    assert.deepEqual([...new Set(run(shapes[3]))].sort(), ["parade", "pierogi", "polka", "sneak", "splash"]);
  });
  test("mutual: the first thrower alternates each time the same scene comes round in a window, in every weather; over any two plays each child throws once and is soaked once", () => {
    // the window's sequences as the show counts them: n, and the plays of the sneak and the splash so far
    const window = (c, flip, k = 12) => {
      const st = { n: 0, flip, sp: 0, sn: 0 }, out = [];
      for (let i = 0; i < k; i++) {
        const P = I.beatOf(c, st);
        out.push(P);
        st.n++;
        if (P.scene === "splash") st.sp++;
        if (P.scene === "sneak") st.sn++;
      }
      return out;
    };
    every((c) => {
      for (const flip of [0, 1]) {
        const seq = window(c, flip);
        for (const scene of ["sneak", "splash"]) {
          const firsts = seq.filter((P) => P.scene === scene).map((P) => P.first);
          for (let i = 1; i < firsts.length; i++) assert.notEqual(firsts[i], firsts[i - 1], `${c.family} ${c.band} ${c.phase} ${scene} play ${i}`);
          if (firsts.length) assert.equal(firsts[0], flip, "the window's first thrower opens");
        }
      }
    });
    // the scenes that come round at dawn and in the afternoon: each child opens the splash in turn
    const dawn = window(ctx({ phase: "dawn", rising: true }), 0, 8);
    assert.deepEqual(dawn.filter((P) => P.scene === "splash").map((P) => P.first), [0, 1, 0, 1]);
    assert.deepEqual(dawn.filter((P) => P.scene === "sneak").map((P) => P.first), [0, 1, 0, 1]);
    const aft = window(ctx({ phase: "afternoon" }), 1, 8);
    assert.deepEqual(aft.filter((P) => P.scene === "splash").map((P) => P.first), [1, 0]);
    assert.deepEqual([0, 1, 2, 3].map((sp) => I.beatOf(ctx({ phase: "morning", rising: true }), { n: 0, sp, flip: 1 }).first), [1, 0, 1, 0]);
  });
  test("the water in the weather: nothing in wild weather, the frozen pail, the pistol in the rain, a sprinkle in snow and the cold, two buckets in the heat", () => {
    const w = (family, band = "mild") => I.waterOf(ctx({ family, condition: FAMILIES[family], band }));
    assert.equal(w("storm"), "none"); assert.equal(w("exceptional", "hot"), "none");
    assert.equal(w("clear", "freezing"), "ice"); assert.equal(w("rain", "freezing"), "ice"); assert.equal(w("snow", "freezing"), "ice");
    assert.equal(w("rain"), "pistol");
    assert.equal(w("snow"), "sprinkle"); assert.equal(w("cloudy", "cold"), "sprinkle");
    assert.equal(w("clear", "hot"), "double");
    for (const f of ["clear", "partly", "cloudy", "fog"]) assert.equal(w(f), "full", f);
    every((c) => { const P = I.beatOf(c, {}); assert.equal(P.dash, P.water === "none"); });
  });
  test("the puddle stamp after rain, never on ice or in wild weather; the pail and the willows in the weather", () => {
    const P = (o) => I.beatOf(ctx(o), {});
    assert.equal(P({ wet: 2 }).stamp, true);
    assert.equal(P({ wet: 0 }).stamp, false);
    assert.equal(P({ wet: 2, band: "freezing" }).stamp, false);
    assert.equal(P({ wet: 3, family: "storm", condition: "lightning-rainy" }).stamp, false);
    assert.deepEqual([P({}).pail, P({ wet: 2 }).pail, P({ family: "rain", condition: "rainy" }).pail, P({ family: "snow", condition: "snowy" }).pail, P({ band: "freezing" }).pail], [1, 2, 2, 3, 4]);
    assert.deepEqual([P({}).willows, P({ family: "rain", condition: "rainy" }).willows, P({ family: "snow", condition: "snowy" }).willows], [0, 1, 2]);
    assert.deepEqual([P({ family: "rain", condition: "rainy" }).wind, P({}).wind, P({ family: "partly", condition: "windy" }).wind, P({ family: "storm", condition: "lightning-rainy" }).wind], [0, 1, 2, 3]);
    assert.equal(P({ family: "partly", condition: "windy" }).drift, true);
    assert.equal(P({ band: "cold" }).shiver, true);
    assert.equal(P({ family: "rain", condition: "rainy" }).slow, 4 / 3);
  });
  test("every second splash a grown-up walks through, never on a phone; a phone's walk is three", () => {
    const c = ctx({ phase: "morning", rising: true });
    assert.deepEqual([0, 1, 2, 3].map((sp) => I.beatOf(c, { n: 0, sp }).adult), [false, true, false, true]);
    assert.equal(I.beatOf(c, { n: 0, sp: 1 }, true).adult, false);
    assert.deepEqual(I.beatOf(c, {}, true).walkers, ["woman", "girl", "boy"]);
    assert.deepEqual(I.beatOf(c, {}).walkers, ["man", "woman", "girl", "boy"]);
    assert.deepEqual([I.beatOf(c, {}).notes, I.beatOf(c, {}, true).notes], [3, 2]);
  });
  test("every weather, band and time of day has a plan for a scene that is played", () => {
    every((c) => { for (let n = 0; n < 4; n++) assert.ok(I.NEED[I.beatOf(c, { n }).scene], `${c.family} ${c.band} ${c.phase}`); });
  });
});

describe("the pictures", () => {
  test("the child: 14 × 15, 21 frames; the adult 16 × 19, 16 frames; a walk, a jump, a slip and a stand", () => {
    assert.equal(I.CHILD.length, 21); assert.ok(sameSize(I.CHILD)); assert.deepEqual([I.CHILD[0].length, I.CHILD[0][0].length], [15, 14]);
    assert.equal(I.ADULT.length, 16); assert.ok(sameSize(I.ADULT)); assert.deepEqual([I.ADULT[0].length, I.ADULT[0][0].length], [19, 16]);
    // every frame its own, but the walk's two middle steps and the stand (feet together)
    for (const F of [I.CHILD, I.ADULT]) {
      assert.equal(chars(F[1]), chars(F[3])); assert.equal(chars(F[1]), chars(F[6]));
      assert.equal(new Set(F.map(chars)).size, F.length - 2);
    }
    for (const k of ["girl", "boy", "woman", "man"]) assert.equal(I.ART[k].frames.length, k === "girl" || k === "boy" ? 21 : 16);
    assert.equal(I.ART.childSnow.frames.length, 21); assert.equal(I.ART.adultSnow.frames.length, 16);
  });
  test("the props in the frames: the bucket, the branch, the pistol where they belong", () => {
    const has = (f, re) => re.test(chars(f));
    for (const f of [I.K.tiptoe, I.K.tiptoe + 1, I.K.swing, I.K.throw, I.K.iced]) assert.ok(has(I.CHILD[f], /i/), `bucket in ${f}`);
    for (const f of [I.K.carry, I.K.carry + 1, I.K.tap]) assert.ok(has(I.CHILD[f], /c/) && has(I.CHILD[f], /t/), `branch in ${f}`);
    assert.ok(has(I.CHILD[I.K.aim], /f/), "the water pistol");
    assert.equal((chars(I.CHILD[I.K.aim]).match(/f/g) || []).length, 5, "a small plain toy");
    for (const f of [0, 4, 5, 6, I.K.laugh, I.K.reach]) assert.ok(!has(I.CHILD[f], /[ifct]/), `empty hands in ${f}`);
    for (const f of [I.A.carry, I.A.carry + 1, I.A.tap]) assert.ok(has(I.ADULT[f], /c/), `the grown-up's branch in ${f}`);
    assert.ok(has(I.CHILD[I.K.soaked], /q/) && has(I.CHILD[I.K.shake], /q/), "wet");
    assert.ok(has(I.CHILD[I.K.iced], /I/), "the bucket iced over");
  });
  test("red and white in the clothes, and nobody in a white top over red trousers; no folk dress", () => {
    const tops = ["J"], white = ["w", "n"], red = ["r", "d"];
    for (const [k, m] of Object.entries(I.WHO)) {
      assert.ok(!(white.includes(m.J) && red.includes(m.T)), `${k}: white over red`);
      assert.ok([m.J, m.C].some((c) => red.includes(c)) && [m.J, m.C].some((c) => white.includes(c)), `${k}: red and white`);
      assert.ok(!red.includes(m.T), `${k}: no red trousers`);
      for (const c of Object.values(m)) assert.ok(I.DD_PAL[c], `${k}: ${c} in the palette`);
    }
    assert.ok(tops.length);
  });
  test("the willows, the twigs, the pail, the water, the plate, the notes", () => {
    for (const [k, n, w, h] of [["WILLOWS", 2, 11, 20], ["TWIGS", 3, 11, 13], ["PAIL", 5, 7, 7], ["SPLASH", 3, 16, 10], ["DROP", 1, 2, 2], ["PLATE", 4, 9, 4], ["NOTE", 2, 5, 6]]) {
      assert.equal(I[k].length, n, k); assert.ok(sameSize(I[k]), k); assert.deepEqual([I[k][0][0].length, I[k][0].length], [w, h], k);
    }
    assert.deepEqual(I.PLATE.map((f) => (chars(f).match(/P/g) || []).length), [4, 3, 2, 1], "4, 3, 2, 1 pierogi");
    const n = (f) => (chars(f).match(/n/g) || []).length;
    assert.match(chars(I.TWIGS[1]), /q/); assert.doesNotMatch(chars(I.TWIGS[0]), /q/); assert.ok(n(I.TWIGS[2]) > n(I.TWIGS[0]), "snow on the catkins");
    assert.match(chars(I.PAIL[3]), /n/); assert.match(chars(I.PAIL[4]), /I/); assert.match(I.PAIL[1][2], /Q/);
    assert.doesNotMatch(I.WILLOWS[0].join("").slice(0, 11 * 13), /[^.]/, "the bucket's upper rows are left for the twigs");
    for (const f of I.NOTE) assert.match(chars(f), /^[r.]+$/, "plain notes");
  });
  test("every letter of every picture is in its palette", () => {
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) for (const ch of chars(f)) if (ch !== ".") assert.ok(a.pal[ch], `${k}: ${ch}`);
  });
});
