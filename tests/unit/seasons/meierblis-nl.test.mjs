// Meierblis: 30 April (the 29th when the 30th is a Sunday) and two days
// before; which scene plays when, the stack's height, the storm, the stage on
// a card, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "meierblis-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", daysToDay: 0, family: "clear", condition: "sunny", band: "mild", temperature: 12, phase: "dusk", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (o, st) => CELLS.map(([phase, rising]) => I.planOf(ctx({ ...o, phase, rising }), st).scene);

describe("Meierblis on the calendar", () => {
  test("2027 to 2031: 30 April, the 29th in 2028; two days before; nothing after", () => {
    for (const [y, d] of [[2027, 30], [2028, 29], [2029, 30], [2030, 30], [2031, 30]]) {
      assert.deepEqual(beat(y, 4, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, 4, d - 2), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 4, d - 1), [ID, "lead", 1]);
      assert.equal(beat(y, 4, d - 3), null);
      assert.equal(beat(y, 4, d + 1), null);
    }
  });
  test("Texel's facts", () => {
    assert.deepEqual([S.region, S.aka, S.cultures], [["Noord-Holland"], ["Meierblissen"], ["netherlands"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
  });
});

describe("the story", () => {
  test("the lead days and the day, by the time of day", () => {
    assert.deepEqual(scenes({ part: "lead", daysToDay: 2 }), ["still", "still", "carry", "carry", "look", "look"]);
    assert.deepEqual(scenes({}), ["still", "still", "carry", "trailer", "lighting", "round"]);
    assert.deepEqual(scenes({}, { tipped: true, lit: true }), ["still", "still", "carry", "hut", "round", "round"]);
  });
  test("the stack: half, three quarters, full; unlit until dusk has lit it; burning at night, seen or not", () => {
    const st = (o, m) => I.planOf(ctx(o), m).stack;
    assert.equal(st({ part: "lead", daysToDay: 2, phase: "morning" }), "h");
    assert.equal(st({ part: "lead", daysToDay: 1, phase: "morning" }), "t");
    assert.equal(st({ phase: "afternoon" }, { lit: true }), "f");
    assert.equal(st({ phase: "dusk" }), "f");
    assert.equal(st({ phase: "dusk" }, { lit: true }), "burn");
    assert.equal(st({ phase: "night" }), "burn");
    assert.equal(st({ phase: "night", family: "rain" }), "low");
    assert.equal(st({ phase: "night", rising: true }), "f");
    // the day's morning lays branches and a plank on, no prunings before the trailer
    assert.equal(st({ phase: "morning" }, { loaded: true }), "fL");
    assert.equal(st({ phase: "afternoon" }, { loaded: true, tipped: true }), "fT");
  });
  test("storm: not lit, a shaken head; a low red heap if it was seen burning; no hut", () => {
    const o = { family: "storm", condition: "lightning-rainy" };
    for (const phase of ["dusk", "night"]) {
      assert.deepEqual([I.planOf(ctx({ ...o, phase })).scene, I.planOf(ctx({ ...o, phase })).stack], ["refuse", "f"]);
      const seen = I.planOf(ctx({ ...o, phase }), { burned: true, lit: true });
      assert.deepEqual([seen.scene, seen.stack, seen.small], ["heap", "heap", null]);
    }
    assert.equal(I.planOf(ctx({ ...o, phase: "afternoon" }), { tipped: true }).scene, "look");
  });
  test("the small fire: laid at the lighting, lit in the round", () => {
    assert.equal(I.planOf(ctx()).small, "laid");
    assert.equal(I.planOf(ctx({ phase: "night" })).small, "burn");
    assert.equal(I.planOf(ctx({ phase: "afternoon" })).small, null);
  });
  test("the stage: none below 200 px, one grown-up and one child to 260, then everybody; further in the heat", () => {
    assert.equal(I.stageOn(199), null);
    assert.deepEqual([I.stageOn(230).adults.length, I.stageOn(230).kids.length], [1, 1]);
    for (const w of [300, 358, 600]) {
      const at = I.stageOn(w);
      assert.equal(at.kids.length, 3);
      assert.ok(at.kids.every((u) => u <= w - 14), `${w}`);
      assert.ok(at.adults.every((u, i) => !i || u - at.adults[i - 1] >= 18), `${w}`);
      assert.ok(at.kids[2] > at.adults.at(-1) && at.kids[0] > at.kids[2] && at.fire > at.kids[0] && at.kids[1] > at.fire, "the small fire beyond the grown-ups");
    }
    assert.ok(I.stageOn(358, true).adults[0] > I.stageOn(358).adults[0]);
  });
});

describe("the pictures", () => {
  test("the full stack three times a grown-up, half one and a half; only wood on it", () => {
    assert.equal(I.HEIGHTS.f[0], 54);
    assert.equal(I.HEIGHTS.h[0], 27);
    assert.equal(I.HEIGHTS.t[0], 40);
  });
  test("a torch a forearm long, a fire knee high, a car's roof at a grown-up's chest", () => {
    const tall = (name) => { const rows = I.ART[name].frames[0], used = rows.map((r, i) => (/[^.]/.test(r) ? i : -1)).filter((i) => i >= 0); return used.at(-1) - used[0] + 1; };
    const grown = tall("man");
    assert.ok(tall("torch") <= grown * 0.4, `torch ${tall("torch")} of ${grown}`);
    assert.ok(tall("smallFire") <= grown * 0.35, `fire ${tall("smallFire")} of ${grown}`);
    assert.ok(tall("rig") <= grown * 0.6, `rig ${tall("rig")} of ${grown}`);
  });
  test("no child in the small fire: no child's box over its flames, on every width", () => {
    const span = (frames, mid, hit) => { const cols = frames.flatMap((rows) => rows.flatMap((r) => [...r].flatMap((ch, x) => (hit(ch) ? [x] : [])))); return [(Math.min(...cols) - mid) * 2, (Math.max(...cols) + 1 - mid) * 2]; };
    const flames = span(I.ART.smallFire.frames.slice(1), 8, (ch) => "EFR".includes(ch));
    // the body, sitting or standing, without stick and potato (facing right)
    const body = (n) => { const f = I.ART[n].frames; return span([f[I.F.SIT], f[I.F.STAND]], f[0][0].length / 2, (ch) => ch !== "."); };
    for (let w = 200; w <= 900; w++) for (const hot of [false, true]) {
      const at = I.stageOn(w, hot);
      at.kids.forEach((u, i) => {
        const [l, r] = body(`kid${i + 1}`), [from, to] = i === 1 ? [u - r, u - l] : [u + l, u + r]; // the second faces left
        assert.ok(to <= at.fire + flames[0] || from >= at.fire + flames[1], `kid${i + 1} on ${w} px: ${from}..${to}, flames round ${at.fire}`);
      });
    }
  });
  test("the old man sits clear of the face beside him, hot days too, on every width", () => {
    const cols = (rows, mid) => { const c = rows.flatMap((r) => [...r].flatMap((ch, x) => (ch === "." ? [] : [x]))); return [(Math.min(...c) - mid) * 2, (Math.max(...c) + 1 - mid) * 2]; };
    for (const v of ["", "Rain", "Hot"]) {
      const old = I.ART[`old${v}`].frames, woman = I.ART[`woman${v}`].frames, mid = old[0][0].length / 2;
      const [back] = cols(old[I.F.SIT], mid);
      const front = Math.max(...[I.F.STAND, I.F.LAUGH].map((f) => cols(woman[f].slice(0, 9), mid)[1])); // her head
      for (let w = 260; w <= 900; w++) for (const hot of [false, true]) {
        const at = I.stageOn(w, hot), her = at.adults.at(-2);
        assert.ok(at.sit + back >= her + front + 2, `old${v} on ${w} px${hot ? ", hot" : ""}: sits at ${at.sit}, she stands at ${her}`);
      }
    }
  });
  test("every figure has the same frames in dry, rain and hot clothes", () => {
    for (const n of Object.keys(I.PEOPLE)) for (const v of ["", "Rain", "Hot"]) assert.equal(I.ART[`${n}${v}`].frames.length, I.ART[n].frames.length);
  });
});
