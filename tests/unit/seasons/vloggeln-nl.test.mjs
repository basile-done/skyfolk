// Vlöggeln: Easter Sunday and Monday; which scene plays in which time of day,
// the weather's choices, the square's places and the sprite rules (every hand
// in the chain at one height and reaching the next one's, no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "vloggeln-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 13, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Vlöggeln on the calendar", () => {
  test("2027 to 2031: Easter Sunday and Monday, no day before or after", () => {
    for (const [y, m, d] of [[2027, 3, 28], [2028, 4, 16], [2029, 4, 1], [2030, 4, 21], [2031, 4, 13]]) {
      assert.equal(beat(y, m, d - 1), null);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, m, d + 1), [ID, "day", 1]);
      assert.equal(beat(y, m, d + 2), null);
    }
  });
  test("its facts", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.version, S.region], ["Vlöggeln", ["Poaskearls"], "0.3.4", 2, ["Overijssel"]]);
  });
});

describe("the story", () => {
  test("a scene for every time of day, the same on Monday", () => {
    for (const dayIndex of [0, 1]) {
      const got = CELLS.map(([phase, rising]) => I.plan(ctx({ dayIndex, phase, rising })).scene);
      assert.deepEqual(got, ["gathering", "round", "streets", "chain", "chain", "homeward"]);
    }
  });
  test("at dusk the lift and the chain take turns, the lift first", () => {
    const P = I.plan(ctx({ phase: "dusk" }));
    assert.deepEqual([0, 1, 2, 3].map((n) => I.sceneAt(P, n)), ["lift", "chain", "lift", "chain"]);
    assert.equal(I.sceneAt(I.plan(ctx()), 0), "chain");
  });
  test("the weather's choices: a storm lifts once, the looks, hot from 25 degrees", () => {
    const p = (o) => I.plan(ctx(o));
    assert.equal(p({}).lifts, 3);
    assert.equal(p({ family: "storm" }).lifts, 1);
    assert.deepEqual([p({}), p({ family: "rain" }), p({ family: "storm" }), p({ condition: "windy", family: "cloudy" }), p({ temperature: 29, band: "hot" })].map((x) => x.variant), ["plain", "wet", "storm", "wind", "hot"]);
    assert.ok(p({ family: "snow" }).snow && p({ band: "freezing" }).cold && p({ family: "fog" }).fog);
  });
  test("one card wide enough: the house stands there without the pile; with two the pile takes the other", () => {
    const cost = (c) => c.cost, one = { cost: 1 }, two = { cost: 2 };
    const alone = I.pairUp([one], () => [], cost, cost);
    assert.ok(alone.B === one && alone.A === null);
    const both = I.pairUp([one, two], (B) => [one, two].filter((c) => c !== B), cost, cost);
    assert.ok(both.A && both.A !== both.B);
  });
  test("every phone's cards get the house: from 336 px, whole, with both doors and the eight beside it", () => {
    assert.deepEqual([[335], [336], [358], [370], [260, 300, 335], [260, 336]].map((w) => I.chainKind(w)), ["short", "house", "house", "house", "short", "house"]);
    for (const w of [336, 358, 370, 600]) for (const pile of [true, false]) {
      const h = I.houseStage(w, pile), art = I.HOUSES[h.slim ? "slim" : "wide"];
      assert.equal(h.W, art.W * 2 + 4);
      assert.ok(h.lo <= h.hi && h.hi + h.W <= w, `${w} ${pile}: ${h.lo}..${h.hi} + ${h.W}`);
      // the front man of the eight stands (his hand 12 px ahead) before the house
      if (!pile) assert.ok(4 + h.tail0 + 7 * I.GAP + 12 <= h.lo, `${w}: ${h.lo}`);
      assert.ok(art.doors[0][0] >= 0 && art.doors[1][1] < art.W && art.windows[1][1] < art.doors[1][0]);
    }
    assert.ok(I.houseStage(369, true).slim && !I.houseStage(370, true).slim);
  });
  test("breath stays short of the next face, and neighbours take turns", () => {
    // the next one's face starts a gap further than one's own head does: 28 px in the box for pairs 18 px apart
    for (const [x, , w] of I.PUFF) assert.ok(x >= 18 && x + w + 2 <= 28, `${x} ${w}`);
    for (const beat of [0, 1]) for (let i = 0; i < 13; i++) assert.notEqual(I.breathes(i, beat), I.breathes(i + 1, beat));
  });
  test("the children wear hoods in the rain and the storm", () => {
    for (const i of [0, 1, 2]) {
      for (const v of ["wet", "storm"]) assert.equal(I.ART[`${v}_k${i}`].frames[2][2][3], "C");
      assert.equal(I.ART[`plain_k${i}`].frames[2][2][3], ".");
    }
  });
  test("the chain's three stages, and room between the groups on the square", () => {
    assert.deepEqual([I.chainKind([183, 374]), I.chainKind([183, 240]), I.chainKind([183]), I.chainKind([])], ["house", "short", "bottom", "bottom"]);
    for (const w of [220, 374, 390, 600]) {
      const at = I.squarePlaces(w).flatMap((g) => [g.back, g.adult, g.child]);
      at.forEach((x, i) => { if (i) assert.ok(x - at[i - 1] >= I.GAP - 0.01, `${w}: ${at}`); });
      assert.ok(at[0] >= 8 && at[8] <= w - 8, `${w}: ${at}`);
    }
  });
});

describe("the sprites", () => {
  const sheets = Object.entries(I.ART).filter(([k]) => /^(plain|wet|hot|wind|storm)_[pt]\d$/.test(k));
  test("eight Poaskearls with their own faces, six townspeople, three children", () => {
    assert.deepEqual([I.POAS.length, I.TOWN.length, I.KIDS.length], [8, 6, 3]);
    assert.equal(new Set(I.POAS.map((o) => o.hair + o.tall)).size, 8);
    assert.equal(new Set(I.TOWN.map((o) => o.C)).size, 6);
  });
  test("walking or standing hand in hand, every hand is at one height, at the frame's two edges", () => {
    assert.equal(I.GAP, (I.PW - 1) * 2, "one one's front hand is where the next one's rear hand is");
    for (const [k, art] of sheets) for (const f of [0, 1, 2, 3, 4, 6]) {
      assert.equal(art.frames[f][I.HY][0], "s", `${k} frame ${f}: the rear hand`);
      assert.equal(art.frames[f][I.HY][I.PW - 1], "s", `${k} frame ${f}: the front hand`);
    }
  });
  test("a child's hands are at the grown-ups' height and reach theirs", () => {
    const kids = Object.entries(I.ART).filter(([k]) => /^(plain|wet|hot|wind|storm)_k\d$/.test(k));
    assert.equal((I.KW - 1) * 2, I.GAP);
    for (const [k, art] of kids) for (const f of [0, 1, 2, 3, 4]) {
      const row = art.frames[f][I.KH - (I.PH - I.HY)];
      assert.deepEqual([row[0], row[I.KW - 1]], ["s", "s"], `${k} frame ${f}`);
    }
  });
  test("at the handshake the Poaskearl's hat stays in his other hand", () => {
    for (const [k, art] of sheets.filter(([k]) => /_p\d$/.test(k))) {
      const brim = (f) => art.frames[f][I.HY + 2].slice(0, 4);
      assert.equal(brim(19), brim(24), k);
      assert.ok(/ZZ/.test(brim(19)), k);
    }
  });
  test("no umbrella, no cigar, no drink, no written word", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/vloggeln-nl.js", import.meta.url), "utf8");
    assert.ok(/umbrella: null/.test(src) && !/umbrella: \[/.test(src));
    assert.ok(!/fillText|innerText|textContent/.test(src));
  });
});
