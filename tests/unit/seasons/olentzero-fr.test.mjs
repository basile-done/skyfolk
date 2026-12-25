// Olentzero: 24 December and the day before (2027 to 2031, nothing on 22 or
// 25 December), the scene of every part and time of day, what the weather
// changes, and the sprite rules (soot only as smudges on an ordinary face, no
// red and no white beard on him, the figure's straw, four children under the
// litter, snow and wind on everyone out in it, the house's window lit only when
// lamps are), and his way down the path, one stop a sequence.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "olentzero-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...extra });
const cells = (part) => CELLS.map(([phase, rising]) => I.plan(ctx({ part, phase, rising })).scene);
const chars = (frame) => new Set(frame.join(""));

describe("Olentzero on the calendar", () => {
  test("2027 to 2031: the show's own day on 23 Dec, the day on 24 Dec; nothing on 22 or 25 Dec", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 22), null, `${y}`);
      assert.deepEqual(beat(y, 12, 23), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 12, 25), null, `${y}`);
    }
  });
  test("the facts: France, regional, fixed 24 Dec, one day before and none after, the other names", () => {
    assert.deepEqual(S.date.how, ["fixed", 12, 24, 12, 24]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Nouvelle-Aquitaine"]);
    assert.equal(S.name, "Olentzero");
    assert.deepEqual(S.aka, ["Olentzaro", "Orentzaro", "Onentzaro"]);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks each part", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2027-12-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  test("the 23rd: the figure is stuffed by day; the mountain alone by night and at dawn", () => {
    assert.deepEqual(cells("lead"), ["smoke", "smoke", "stuff", "stuff", "stuff", "smoke"]);
  });
  test("the 24th: the round by day, the lamp and the man on the path at dusk, he comes at night", () => {
    assert.deepEqual(cells("day"), ["smoke", "smoke", "round", "round", "lamp", "comes"]);
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "comes", "an unknown rising is the evening");
  });
  test("every part, phase and weather has a scene; the weather changes only what it should", () => {
    for (const part of ["lead", "day"]) for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx({ part, phase, rising, family: f, condition, band }));
      assert.ok(I.SCENES.includes(p.scene));
      assert.equal(p.sheet, f === "rain" || f === "storm");
      assert.equal(p.snow, f === "snow");
      assert.equal(p.hurry, f === "storm" || f === "exceptional");
      assert.equal(p.low, f === "storm");
    }
    assert.equal(I.plan(ctx({ condition: "windy", family: "clear" })).low, true, "the beret pulled low in wind");
    assert.equal(I.plan(ctx({ family: "fog", condition: "fog" })).lamp, true);
  });
});

describe("the way down", () => {
  test("a sequence takes him one stop on, from beside the stack to the foot in three, and never back up", () => {
    let u = I.STOPS[0];
    for (let i = 0; i < 3; i++) { const v = I.nextStop(u); assert.ok(v > u); u = v; }
    assert.equal(u, 1);
    assert.equal(I.nextStop(1), 1);
    for (let v = I.STOPS[0]; v <= 1; v += 0.01) assert.ok(I.nextStop(v) >= v, `${v}`);
  });
});

describe("the art", () => {
  test("he is not Father Christmas and his face is not darkened: skin with a few smudges, no red coat, no white beard", () => {
    for (const f of I.OLEN) {
      const c = chars(f);
      assert.ok(!c.has("r") && !c.has("w") && !c.has("n"), "no red, no white");
      const all = f.join(""), skin = all.split("s").length - 1, soot = all.split("M").length - 1;
      assert.ok(soot >= 2 && skin > soot * 4, `smudges only: ${soot} of soot on ${skin} of skin`);
      assert.ok(c.has("B") && c.has("J") && c.has("b"), "beret, sack, pipe");
    }
  });
  test("the straw figure: straw, a sackcloth face; the beret and the pipe only when it is finished", () => {
    for (const [i, f] of I.MAKING.entries()) {
      const c = chars(f), stage = i % 3;
      assert.ok(c.has("y") && (c.has("h") || c.has("H")) && !c.has("s"), `${i}: straw and sackcloth, no skin`);
      assert.equal(c.has("B"), stage === 2, `${i}: the beret`);
    }
  });
  test("the round: four children, face, eye and feet, carry the litter in every frame", () => {
    assert.equal(I.BEARER_AT.length, 4);
    assert.equal(new Set(I.BEARER_AT.map(([x]) => x)).size, 4);
    for (const [n, f] of I.LITTER.entries()) for (const [x, y] of I.BEARER_AT) {
      assert.equal(f[y + 3][x + 5], "k", `frame ${n}, child at ${x}: the eye`);
      assert.equal(f[y + 3][x + 6], "s", `frame ${n}, child at ${x}: the face`);
      assert.ok(/[aP]/.test(f[y + 14].slice(x, x + 8)), `frame ${n}, child at ${x}: legs`);
      assert.ok(/W/.test(f[28].slice(x, x + 8)), `frame ${n}, child at ${x}: the pole on the shoulder`);
    }
  });
  test("snow lies on the heads of all four bearers and on the figure's beret, in every frame", () => {
    assert.equal(I.LITTER_SNOW.length, I.LITTER.length);
    for (const [n, f] of I.LITTER_SNOW.entries()) {
      // the overlay has one more pixel on each side
      for (const [x, y] of I.BEARER_AT) assert.ok([y + 1, y + 2].some((r) => f[r].slice(x + 1, x + 9).includes("nn")), `frame ${n}, child at ${x}`);
      assert.ok(f.slice(0, 12).some((row) => row.includes("nn")), `frame ${n}: the beret`);
    }
  });
  test("the far man: the beret as it is, pulled low in wind, or with snow; two steps of each", () => {
    const look = (extra) => I.farLook(I.plan(ctx({ phase: "dusk", ...extra })));
    const beret = (f) => I.FAR[f].findIndex((r) => r.includes("B"));
    assert.equal(I.FAR.length, 6);
    assert.equal(beret(look({ condition: "windy" })), beret(look({})) + 1, "a row lower in wind");
    assert.equal(beret(look({ family: "storm", condition: "lightning" })), 1, "and in a storm");
    const snow = look({ family: "snow", condition: "snowy" });
    for (const k of [0, 1]) {
      assert.ok(I.FAR[snow + k].join("").includes("nnn"), "snow on him");
      assert.ok(!I.FAR[look({}) + k].join("").includes("n"), "none without it");
      assert.ok(I.FAR[look({ condition: "windy" }) + k].join("").includes("b"), "the pipe still shows");
    }
  });
  test("the house's window: lit from dusk and in fog, a plain pane by day, dark in the sleeping house", () => {
    const windowOf = (f) => I.HOUSE[f][21][27];
    for (const family of ["clear", "snow"]) {
      assert.equal(windowOf(I.houseLook(I.plan(ctx({ family, phase: "dusk" })))), "Q", family);
      assert.equal(windowOf(I.houseLook(I.plan(ctx({ family, phase: "afternoon" })))), "g", family);
    }
    assert.equal(windowOf(I.houseLook(I.plan(ctx({ family: "fog", condition: "fog" })))), "Q", "fog");
    assert.deepEqual([windowOf(1), windowOf(5)], ["O", "O"], "asleep");
  });
  test("the beret the child holds up leaves the face free", () => {
    const up = I.BODY.k1[I.KF.up];
    assert.equal(up[4][7], "k", "the eye");
    assert.equal(up[2][10], "s", "the hand above it, in front of the hair");
  });
  test("every frame of a sprite has one size, and every character has a colour", () => {
    for (const [n, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, n);
      for (const row of f) {
        assert.equal(row.length, a.frames[0][0].length, n);
        for (const ch of row) if (ch !== ".") assert.ok(a.pal[ch], `${n}: ${ch}`);
      }
    }
  });
});
