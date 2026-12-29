// Sommertagszug: Laetare Sunday alone; which scene plays when, how many bumps
// Winter takes, the column and the stage, the pace, the sprite rules (no face
// on a cone, feet only where somebody is inside).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "sommertagszug-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 14, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const card = (top, width, l = 8, room = top - 100) => ({ top, width, l, r: l + width, room });

describe("Sommertagszug on the calendar", () => {
  test("2027 to 2031: Laetare Sunday alone", () => {
    for (const [y, m, d] of [[2027, 3, 7], [2028, 3, 26], [2029, 3, 11], [2030, 3, 31], [2031, 3, 23]]) {
      assert.equal(beat(y, m, d - 1), null);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(T.resolveDate(T.DAY.num(y, m, d) + 1, [S]), null);
    }
  });
  test("no lead-up, no afterglow; the other names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.aka, ["Sommertag", "Stabaus"]);
  });
});

describe("the story", () => {
  test("a scene for every part of the day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene), ["winding-alone", "winding", "topping", "parade", "home", "doorstep"]);
  });
  test("bumps: one when dry and 12 degrees or more and in a storm, two in rain, fog, cloud or under 12, three in snow or frost", () => {
    const b = (o) => I.bumpsFor(ctx(o));
    assert.equal(b({}), 1);
    assert.equal(b({ temperature: 12 }), 1);
    assert.equal(b({ family: "partly", temperature: 14 }), 1);
    assert.equal(b({ family: "storm", temperature: 4 }), 1);
    assert.equal(b({ family: "rain" }), 2);
    assert.equal(b({ family: "fog" }), 2);
    assert.equal(b({ family: "cloudy" }), 2);
    assert.equal(b({ temperature: 11 }), 2);
    assert.equal(b({ family: "snow", temperature: -2 }), 3);
    assert.equal(b({ band: "freezing", temperature: -5 }), 3);
  });
  test("weather: coats, white tips, wind, a rest in the heat, haste in a storm; Winter gone once seen to go", () => {
    const p = (o, st) => I.plan(ctx(o), st);
    assert.equal(p({ family: "rain" }).wet, true);
    assert.equal(p({ family: "storm" }).wet, true);
    assert.equal(p({ family: "storm" }).pace, 1.5);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({}).winter, true);
    assert.equal(p({}, { gone: true }).winter, false);
  });
  test("the column: band, children, Summer, Winter; a narrow card has one bandsman and two children", () => {
    const names = (l) => l.map((m) => m.k);
    assert.deepEqual(names(I.column("full")), ["trumpet", "drummer", "kid", "kid", "kid", "kid", "fir", "straw"]);
    assert.deepEqual(names(I.column("narrow")), ["drummer", "kid", "kid", "fir", "straw"]);
    assert.deepEqual(names(I.column("bottom")), ["drummer", "kid", "kid", "fir", "straw"]);
    assert.deepEqual(names(I.column("full", false)), ["trumpet", "drummer", "kid", "kid", "kid", "kid", "fir"]);
    const x = I.column("full").map((m) => m.x);
    assert.ok(x.every((v, i) => !i || v > x[i - 1]), `${x}`);
  });
  test("the stage: the widest card of 260 px or more, else the bottom of the screen", () => {
    assert.equal(I.stageOf([]), null);
    assert.equal(I.stageOf([card(300, 500)]), null, "one row of cards");
    assert.equal(I.stageOf([card(300, 240), card(500, 240)]), null);
    const at = I.stageOf([card(300, 200), card(300, 420, 216), card(600, 300)]);
    assert.deepEqual([at.card.width, at.l, at.r, at.narrow], [420, 8, 636, false]);
    assert.equal(I.stageOf([card(300, 300), card(500, 200)]).narrow, true);
  });
  test("a crossing stays under a minute, on any width, with or without cards", () => {
    for (const w of [390, 800, 1280, 1920, 3440]) for (const pace of [1, 1.5]) assert.ok((w + 320) / I.speedFor(w, pace) < 60, `${w}`);
  });
  test("the quiet hours: two cards, or one of 280 px, else the bottom", () => {
    assert.equal(I.quietOf([card(300, 170), card(500, 170)]).cones.top, 500);
    assert.ok(I.quietOf([card(300, 300)]));
    assert.equal(I.quietOf([card(300, 270)]), null);
    assert.equal(I.quietOf([card(300, 160), card(500, 160)]), null);
  });
  test("the quiet hours' sticks and cones", () => {
    const q = (scene) => I.quietState(scene, I.plan(ctx()));
    assert.deepEqual(q("winding-alone").cones, ["straw", "fir"]);
    assert.deepEqual(q("home").cones, ["fir"]);
    assert.deepEqual(q("doorstep").sticks, ["none", "none", "none", "none"]);
    assert.deepEqual(q("doorstep").cones, ["fir"]);
  });
});

describe("the pictures", () => {
  const count = (rows, set) => rows.join("").split("").filter((c) => set.includes(c)).length;
  test("a cone has no face and no skin; feet only with somebody inside", () => {
    for (const kind of ["straw", "fir"]) for (let f = 0; f < 13; f++) {
      const rows = I.coneFrame(kind, f, false, false);
      assert.equal(count(rows, "sk"), f === 11 ? 0 : count(rows.slice(-4), "k"), `${kind} ${f}: nothing but shoes`);
      assert.equal(count(rows.slice(-4), "x") > 0, f !== 11, `${kind} ${f}`);
    }
  });
  test("white tips in snow; straw and fir darker in rain", () => {
    for (const kind of ["straw", "fir"]) {
      assert.ok(count(I.coneFrame(kind, 4, false, true).slice(0, 8), "n") > 10);
      assert.equal(count(I.coneFrame(kind, 4, false, false), "n"), 0);
      assert.notDeepEqual(I.coneFrame(kind, 4, true, false), I.coneFrame(kind, 4, false, false));
    }
  });
  test("a cone is taller than a grown-up, a grown-up than a child; eggs on two sticks; no red and white stick", () => {
    const height = (rows) => rows.length - rows.findIndex((r) => /[^.]/.test(r));
    assert.ok(height(I.coneFrame("straw", 4, false, false)) >= height(I.adultFrame("drummer", 4, false)) + 8);
    assert.equal(I.KIDS.filter((k) => k.egg).length, 2);
    assert.equal(I.KIDS.filter((k) => k.small).length, 1);
    for (const k of I.KIDS) assert.ok(!(k.sp.includes("r") && k.sp.includes("w")));
  });
});
