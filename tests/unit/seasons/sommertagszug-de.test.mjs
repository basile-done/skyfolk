// Sommertagszug: Laetare Sunday (Western Easter −21) on the calendar, the
// scene per time of day, the contest per weather, the parade's line and the
// places beside the door and the cones.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("sommertagszug-de");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "cloudy", condition: "cloudy", band: "mild", phase: "afternoon", ...extra });

describe("Sommertagszug on the calendar", () => {
  test("2027 to 2031: the research's five Sundays, nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 3, 7], [2028, 3, 26], [2029, 3, 11], [2030, 3, 31], [2031, 3, 23]]) {
      assert.deepEqual(beat(y, m, d), ["sommertagszug-de", "day", 0], `${y}`);
      const n = T.DAY.num(y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: no lead-up`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: no afterglow`);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
    }
  });
  test("the facts: one day, Germany, three states, the other names", () => {
    assert.equal(S.name, "Sommertagszug");
    assert.deepEqual(S.aka, ["Sommertag", "Stabaus"]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Baden-Württemberg", "Rhineland-Palatinate", "Hesse"]);
    const b = T.seasonFor(card({ seasonal_preview: "sommertagszug-de:day", preview: { date: "2026-12-01" } }));
    assert.equal(b && b.part, "day");
  });
});

describe("the story", () => {
  test("six times of day, six scenes", () => {
    const of = (phase, rising) => I.plan(ctx({ phase, rising })).scene;
    assert.deepEqual([of("night", true), of("dawn"), of("morning"), of("afternoon"), of("dusk"), of("night", false)],
      ["pretzel", "winding", "topping", "parade", "home", "doorstep"]);
  });
  test("rain and storm: the cones are drawn darker", () => {
    for (const family of ["rain", "storm"]) assert.equal(I.plan(ctx({ family })).wet, true, family);
    for (const family of ["clear", "cloudy", "snow", "fog"]) assert.equal(I.plan(ctx({ family })).wet, false, family);
    assert.equal(I.ART.winterWet.pal, I.SZ_WET);
    assert.equal(I.ART.summerWet.pal, I.SZ_WET);
    const lum = (hex) => [1, 3, 5].reduce((s, i) => s + parseInt(hex.slice(i, i + 2), 16), 0);
    for (const k of ["S", "T", "H", "E", "F", "L"]) assert.ok(lum(I.SZ_WET[k]) < lum(I.SZ_PAL[k]), k);
  });
  test("a cold, snowy or wet day: Winter holds out for three bouts and pushes back", () => {
    for (const w of [{ family: "rain" }, { family: "storm" }, { family: "snow" }, { band: "cold" }, { band: "freezing" }, { family: "clear", band: "freezing" }]) {
      const p = I.plan(ctx(w));
      assert.deepEqual([p.bouts, p.push], [3, true], JSON.stringify(w));
    }
  });
  test("in sun or warmth Summer wins at once; else two bouts", () => {
    for (const w of [{ family: "clear" }, { band: "warm" }, { band: "hot" }]) assert.equal(I.plan(ctx(w)).bouts, 1, JSON.stringify(w));
    for (const family of ["partly", "cloudy", "fog", "exceptional"]) {
      const p = I.plan(ctx({ family }));
      assert.deepEqual([p.bouts, p.push], [2, false], family);
    }
  });
  test("every weather in every time of day has a scene and a contest", () => {
    for (const family of FAMILIES) for (const band of BANDS) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) {
      const p = I.plan(ctx({ family, band, phase }));
      assert.ok(p.scene && p.bouts >= 1, `${family} ${band} ${phase}`);
    }
  });
  test("the cones stand from the small hours to the afternoon; from dusk only the green one", () => {
    for (const s of ["pretzel", "winding", "topping", "parade"]) assert.deepEqual(I.coneKinds(s), ["winter", "summer"], s);
    for (const s of ["home", "doorstep"]) assert.deepEqual(I.coneKinds(s), ["summer"], s);
  });
  test("the sticks only go forward: one pretzel by night, then more, then bitten, then eaten", () => {
    const n = (scene, st = {}) => I.rackOf(scene, st).filter((k) => k === "topped").length;
    assert.ok(n("pretzel") === 1 && n("winding") >= n("pretzel") && n("topping") > n("winding"));
    assert.deepEqual(I.rackOf("home", {}), [null, "bitten"]);
    assert.deepEqual(I.rackOf("home", { stood: true }), [null, "bitten", "bitten"], "the child's stick goes in the outermost slot");
    assert.equal(I.rackOf("home", { stood: true })[I.HOME_SLOT], "bitten");
    assert.ok(I.rackOf("doorstep", {}).every((k) => k === null || k === "eaten" || k === "halfP"));
    assert.equal(I.rackOf("doorstep", {}).filter(Boolean).length, I.rackOf("home", { stood: true }).filter(Boolean).length, "the evening has the sticks dusk left");
  });
});

describe("the parade's line", () => {
  test("a band ahead, children, then the green cone, the straw cone last", () => {
    const l = I.rosterFor(420, 1280).map((m) => m.kind);
    assert.deepEqual(l, ["trumpet", "drum", "kid", "kid", "kid", "summer", "winter"]);
    assert.deepEqual(I.rosterFor(360, 390).map((m) => m.kind), ["drum", "kid", "kid", "summer", "winter"]);
  });
  test("the line fits its card, and nobody stands closer than a figure's width", () => {
    for (let w = 190; w <= 500; w += 5) {
      const l = I.rosterFor(w, 1280);
      assert.ok(l[l.length - 1].off + 2 * I.EDGE <= w || l.length === 3, `${w} px`);
      for (let i = 1; i < l.length; i++) assert.ok(l[i].off - l[i - 1].off >= 38, `${w} px: ${l[i].kind}`);
      assert.ok(l.some((m) => m.kind === "kid") && l.at(-1).kind === "winter" && l.at(-2).kind === "summer");
    }
  });
});

describe("places beside the door and the cones", () => {
  // every figure, its way in from `from` included, keeps off every box
  const check = (l, r, boxes, n) => {
    const s = I.spotsFor(l, r, boxes, n);
    assert.ok(s, "a place");
    for (const x of s.xs) {
      const a = Math.min(x, s.from) - I.HW, b = Math.max(x, s.from) + I.HW;
      assert.ok(a >= l && b <= r, `on the card: ${a}–${b}`);
      for (const k of boxes) assert.ok(b <= k.x || a >= k.x + k.w, `path ${a}–${b} meets the box at ${k.x}`);
    }
    if (s.xs.length > 1) assert.ok(Math.abs(s.xs[0] - s.xs[1]) >= I.APART);
    return s;
  };
  const door = I.DOOR_W;
  test("door at the left end: figures on the right, walking left", () => {
    const s = check(0, 400, [{ x: 4, w: door }], 2);
    assert.equal(s.d, -1);
    assert.ok(s.xs.every((x) => x > 4 + door));
    assert.equal(s.xs.length, 2);
  });
  test("door at the right end: figures on the left, walking right", () => {
    const s = check(0, 400, [{ x: 274, w: door }], 2);
    assert.equal(s.d, 1);
    assert.ok(s.xs.every((x) => x < 274));
    assert.equal(s.xs.length, 2);
  });
  test("door in the middle: one side, facing the door", () => {
    const s = check(0, 400, [{ x: 139, w: door }], 2);
    assert.equal(s.d, s.xs[0] < 139 ? 1 : -1);
  });
  test("door and cones on one card: the free stretch between or beside them", () => {
    check(0, 360, [{ x: 4, w: 92 }, { x: 234, w: door }], 2);
    check(0, 360, [{ x: 100, w: 92 }, { x: 234, w: door }], 1);
  });
  test("no room: no place", () => assert.equal(I.spotsFor(0, 140, [{ x: 40, w: door }], 1), null));
});

describe("the pictures", () => {
  test("the stick has every state in every wind; a pretzel only from topped", () => {
    assert.equal(I.STICK.length, 7 * 4);
    const pretzel = (state) => I.STICK[I.STATE[state] * 4 + 1].slice(0, 8).join("").includes("P");
    assert.deepEqual(["bare", "half", "wound", "topped", "bitten", "eaten", "halfP"].map(pretzel), [false, false, false, true, true, false, true]);
  });
  test("the ribbons of a held stick stay clear of the holder's head, in every wind", () => {
    const head = Math.max(...I.CHILD[6].slice(0, 6).map((r) => Math.max(r.lastIndexOf("h"), r.lastIndexOf("s"), r.lastIndexOf("k"))));
    const headRight = 2 + 2 * (head + 1); // px in the figure's box (2 px a pixel, a 2 px outline)
    for (let w = 0; w < 4; w++) {
      const f = I.STICK[I.STATE.topped * 4 + w];
      const cols = f.flatMap((r) => [...r].map((c, x) => (c === "C" || c === "v" ? x : -1)).filter((x) => x >= 0));
      assert.ok(cols.length > 0, `wind ${w}: ribbons`);
      for (const x of cols) assert.ok(I.HAND.stick[0] + 2 + 2 * x >= headRight + 2, `wind ${w}: column ${x} over the face`);
    }
  });
  test("the cones have no face: straw and green only, and feet only when they walk", () => {
    assert.ok(!/[sk]/.test(I.WINTER.map((f) => f.slice(0, -2).join("")).join("")));
    assert.ok(!/[sk]/.test(I.SUMMER.map((f) => f.slice(0, -2).join("")).join("")));
    assert.ok(!I.WINTER[0].join("").includes("k"), "standing: no feet");
    assert.ok(I.WINTER[1].slice(-2).join("").includes("k"));
  });
});
