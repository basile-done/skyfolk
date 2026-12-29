// Palmsonntag: Palm Sunday alone; which scene plays in which time of day,
// what the date remembers, the weather's choices, the sprite rules (the
// bundle upright in two hands, taller than the child; no donkey, no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "palmsonntag-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 9, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (phase, rising = false) => ctx({ phase, rising });
const count = (rows, ch) => rows.join("").split(ch).length - 1;

describe("Palmsonntag on the calendar", () => {
  test("2027 to 2031: the Sunday before Easter alone", () => {
    for (const [y, m, d] of [[2027, 3, 21], [2028, 4, 9], [2029, 3, 25], [2030, 4, 14], [2031, 4, 6]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
    assert.deepEqual(S.aka, ["Palmbuschen", "Palmbesen"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("wait, wait, church, twig, lamp, lamp over the day", () => {
    assert.deepEqual(CELLS.map(([p, r]) => I.story(at(p, r)).scene), ["wait", "wait", "church", "twig", "lamp", "lamp"]);
    assert.equal(I.story(at("night", true)).who, "grown");
    assert.equal(I.story(at("dawn", true)).who, "child");
    assert.equal(I.story(at("dusk")).who, "grown");
    assert.equal(I.story(at("night")).who, "grand");
  });
  test("the afternoon: twig once, then visit once, then look in two forms that alternate, the child's first", () => {
    const p = (st) => I.story(at("afternoon"), st);
    assert.equal(p({}).scene, "twig");
    assert.equal(p({ twig: true }).scene, "visit");
    assert.deepEqual([0, 1, 2, 3].map((look) => { const q = p({ twig: true, visit: true, look }); return `${q.scene}${q.form}`; }), ["look0", "look1", "look0", "look1"]);
  });
  test("the twig: none before the afternoon, there once tucked, there at dusk and at night either way", () => {
    for (const [ph, r] of CELLS.slice(0, 3)) assert.equal(I.story(at(ph, r), { twig: true }).twig, false, ph);
    assert.equal(I.story(at("afternoon")).twig, false);
    assert.equal(I.story(at("afternoon"), { twig: true }).twig, true);
    assert.equal(I.story(at("dusk")).twig, true);
    assert.equal(I.story(at("night")).twig, true);
  });
  test("the bundle leans by the door except in the morning; the lamp at dusk, night, the small hours and in fog", () => {
    assert.deepEqual(CELLS.map(([p, r]) => I.story(at(p, r)).bundle), [true, true, false, true, true, true]);
    assert.deepEqual(CELLS.map(([p, r]) => I.story(at(p, r)).lamp), [true, false, false, false, true, true]);
    assert.equal(I.story(ctx({ family: "fog", condition: "fog" })).lamp, true);
  });
  test("weather: hoods in rain and storm, storm closer and faster, wind only when dry, heat without jackets and slower", () => {
    const p = (o) => I.story(ctx(o)), base = p({});
    const rain = p({ family: "rain", condition: "rainy" }), storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([rain.v, storm.v, p({ family: "snow", condition: "snowy" }).v, p({ band: "hot" }).v], ["Wet", "Wet", "Snow", "Hot"]);
    assert.ok(storm.gap < base.gap && storm.pace > base.pace);
    assert.ok(p({ band: "hot" }).pace < base.pace);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(storm.wind, false, "storm wins over wind");
    assert.equal(I.kidSheet(p({ condition: "windy" }), 0), "k0Wind");
    assert.equal(I.kidSheet(rain, 2), "k2Wet");
  });
  test("a walk along the bottom of any screen takes under a minute", () => {
    for (const w of [390, 1280, 2560, 3840]) for (const pace of [0.75, 1, 1.35]) assert.ok((w + 120) / I.bottomSpeed(w, pace) < 55, `${w} ${pace}`);
  });
});

describe("the art", () => {
  const frames = (n) => I.ART[n].frames;
  test("every carrier frame has its bundle: a pole taller than the child, both hands on it, the bunch as wide as the child", () => {
    for (const n of Object.keys(I.ART).filter((k) => /^k\d/.test(k))) for (const f of frames(n)) {
      const top = f.findIndex((r) => /[FC]/.test(r)), end = f.findLastIndex((r) => r[10] === "P"), eye = f.findIndex((r, i) => i > 9 && r.includes("k"));
      assert.ok(end - top > f.length - (eye - 1) + 5, `${n}: the pole with its bunch taller than the child`);
      assert.ok(f[16][10] === "s" && f[18][10] === "s", `${n}: two hands on the pole`);
      assert.ok(count(f.slice(0, 11), "C") >= 6 && count(f.slice(0, 11), "F") >= 15, `${n}: catkins and box`);
    }
  });
  test("ribbons: coloured when dry, darker when wet", () => {
    assert.ok(count(frames("k0")[0].slice(10, 16), "u") > 0 && count(frames("k0Wind")[0], "r") > 0);
    assert.equal(count(frames("k0Wet")[0].slice(10, 16), "u"), 0);
    const ahead = (n) => frames(n)[0].slice(8, 13).some((r) => /[ryu]/.test(r.slice(12)));
    assert.deepEqual([ahead("k0Wind"), ahead("k0WindBack")], [false, true], "walking back, the ribbons stream forward");
  });
  test("heat: no jacket; rain: a hood; the palm stick is short and the twig small; nobody has an umbrella or a donkey", () => {
    assert.ok(count(frames("k0Hot")[4], "J") === 0 && count(frames("k0")[4], "J") > 0);
    assert.ok(count(frames("k0Wet")[4], "R") > 20);
    assert.ok(I.ART.stick.frames[0].length < 15 && I.ART.twig.frames[0].length <= 5 && I.ART.tucked.frames[0].length <= 5);
    assert.ok(!Object.keys(I.ART).some((k) => /donkey|umbrella|shades/i.test(k)));
  });
  test("the priest only stands: one frame, no hand above his chest", () => {
    assert.equal(I.ART.priest.frames.length, 1);
    assert.ok(I.ART.priest.frames[0].slice(0, 8).every((r, i) => i < 5 || !r.includes("s")), "hands at the chest, none raised");
  });
});
