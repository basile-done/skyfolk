// Martinisingen: 10 November at dusk and after dark only; which scene each
// phase of the day plays (the small hours: the cat at a dark door); the plan
// in every weather; the bags' steps; and the sprite rules (a pale beet with a
// face, three lanterns, no mask and no portrait).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "martinisingen-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 8, phase: "dusk", rising: false, dark: false, ...extra });

describe("Martinisingen on the calendar", () => {
  test("2027 to 2031: 10 November alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 9), null);
      assert.deepEqual(beat(y, 11, 10), [ID, "day", 0]);
      assert.equal(beat(y, 11, 11), null);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 11, 10]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.deepEqual(S.aka, ["Sünnematten", "Mattenherrn", "Matten Matten Mären"]);
  });
});

describe("which scene plays", () => {
  test("the small hours sleep; dusk and night go from door to door; the day plays nothing", () => {
    const cells = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
    assert.deepEqual(cells.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene), ["sleep", "none", "none", "none", "doors", "doors"]);
  });
  test("weather and temperature", () => {
    const p = (f, o = {}) => I.plan(ctx({ family: f, condition: FAMILIES[f], ...o }));
    assert.deepEqual(p("rain").umbrellas, ["girl", "boy"]);
    assert.deepEqual(p("rain").hood, ["small"]);
    assert.deepEqual(p("rain").row, ["girl", "small", "boy"]);
    assert.equal(I.plan(ctx({ condition: "windy" })).mode, "wind");
    assert.equal(p("storm").quick, true);
    assert.equal(p("snow").snow && p("snow").slip, true);
    assert.equal(p("clear", { band: "freezing", temperature: -4 }).slip, true);
    assert.ok(p("fog").halo > 1);
    assert.equal(p("clear", { temperature: 14 }).open, true);
    assert.equal(p("clear", { temperature: 13 }).open, false);
    assert.equal(p("clear", { phase: "night" }).bright, true);
  });
  test("the bags: flat at dusk's first door, a step fuller after each, never past the third; a little filled at night", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.bagLevel(n, false)), [0, 1, 2, 3, 3]);
    assert.equal(I.bagLevel(0, true), 1);
    assert.equal(I.BAGS.length, 4);
  });
  test("a storm is a quick visit; the full one is 22 to 26 s with 5 s of song", () => {
    const t = I.times(false), q = I.times(true);
    assert.ok(t.leave + 3000 <= 26000 && t.take - t.sing >= 5000);
    assert.ok(q.take - q.sing <= 2000 && q.leave < t.leave / 2);
  });
  test("a taking is seen: out of the bowl, over the open bag for 0.6 s, down into it, out empty", () => {
    for (const quick of [false, true]) {
      const t = I.times(quick), B = t.bowl;
      assert.ok(B.over >= 600);
      assert.ok(B.reach + B.out + B.over + B.into + B.empty + B.full + B.walk <= t.per, `${quick}`);
    }
    // the hand with the thing is above the bag on the front side, and no lantern is there
    for (const kind of Object.keys(I.KIDS)) for (const mode of ["plain", "wind", "rain"]) for (const f of I.TAKING) {
      assert.ok(I.lampAt(kind, mode, f).left + I.LAMPS[I.KIDS[kind].lamp][0].length <= 14, `${kind} ${mode} ${f}`);
    }
    assert.equal(I.BAGS_OPEN.length, I.BAGS.length);
  });
  test("bent over the bag in rain, the smallest's arm stays clear of his face", () => {
    for (const f of [I.KF.peek, I.KF.walkPeek, I.KF.walkPeek + 1]) {
      assert.ok(I.lampAt("small", "rain", f).hand[0] >= 15, `${f}`);
    }
  });
  test("on a narrow card the third child stands half a step behind", () => {
    const [a, b, c] = I.rowOffsets(true, false);
    assert.ok(c - b < b - a);
  });
});

describe("the pictures", () => {
  test("the beet is pale, taller than wide, with two eyes and a smile", () => {
    const b = I.LAMPS.beet;
    assert.ok(b.length > b[0].length);
    assert.equal(I.MS_PAL.B, "#f1ebc4");
    assert.deepEqual([b[2], b[4], b[5]], ["BkBBkB", "BkBBkB", ".BkkB."]);
  });
  test("every kid has 21 frames of one size in each of the three modes", () => {
    for (const modes of Object.values(I.KID)) for (const frames of Object.values(modes)) {
      assert.equal(frames.length, 21);
      for (const f of frames) assert.deepEqual([f.length, f[0].length], [frames[0].length, frames[0][0].length]);
    }
  });
  const each = (f) => { for (const kind of Object.keys(I.KIDS)) for (const mode of ["plain", "wind", "rain"]) for (const [n, i] of Object.entries(I.KF)) f(kind, mode, i, n); };
  test("singing: the fist at eye height and the lantern beside the head, for all three", () => {
    for (const kind of Object.keys(I.KIDS)) for (const f of ["sing", "up", "look"]) {
      const L = I.lampAt(kind, "plain", I.KF[f]);
      assert.deepEqual([L.hand[1], L.top], [3, 2], `${kind} ${f}`);
      assert.ok(L.back ? L.left + I.LAMPS[I.KIDS[kind].lamp][0].length <= 7 : L.left > 12, `${kind} ${f}: clear of the face`);
    }
  });
  test("walking: carried low, clear of the ground, swinging with the steps", () => {
    for (const kind of Object.keys(I.KIDS)) {
      const walk = [0, 1, 2, 3].map((f) => I.lampAt(kind, "plain", f));
      assert.equal(walk[1].left - walk[3].left, 4, kind);
      for (const L of walk) assert.ok(L.top + I.LAMPS[I.KIDS[kind].lamp].length <= I.KIDS[kind].H - 1, kind);
    }
  });
  test("rain: drawn in, within the umbrella's width, never raised", () => {
    for (const kind of ["girl", "boy"]) for (const f of [0, 1, 2, 3, I.KF.sing, I.KF.up, I.KF.stand]) {
      const L = I.lampAt(kind, "rain", f);
      assert.ok(!L.raised && L.top > 6 && L.left >= 11 && L.left + 7 <= 21, `${kind} ${f}`);
    }
  });
  test("a lantern hangs under its fist, stick or string between", () => {
    each((kind, mode, f) => {
      const L = I.lampAt(kind, mode, f);
      if (!L.raised) assert.ok(L.top > L.hand[1], `${kind} ${mode} ${f}`);
      assert.ok(L.top + I.LAMPS[I.KIDS[kind].lamp].length <= I.KIDS[kind].H, `${kind} ${mode} ${f}`);
    });
  });
  test("open mouths stay a row of skin clear of the eyes", () => {
    for (const [kind, k] of Object.entries(I.KIDS)) assert.ok(k.face - 3 >= 2, kind);
  });
  test("a sleeping cat in two frames, and an arm with a bowl in three states", () => {
    assert.equal(I.CAT.length, 2);
    assert.notDeepEqual(I.CAT[0], I.CAT[1]);
    for (const n of ["house", "door"]) assert.equal(new Set([3, 4, 5].map((f) => I.HOUSE[n][f].join())).size, 3, n);
  });
});
