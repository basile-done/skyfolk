// Bevrijdingsdag (5 May): one day, with no lead-up and no afterglow; the scene for each time of day and what the date has seen (the
// flag out, the bowl lit, the flag in), what stands on the cards, the four
// shapes of a day, and the sprite rules (red, white and blue in the flag
// alone, steady single-frame flames).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const ID = "bevrijdingsdag-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, extra) => ctx({ phase: CELLS[i][0], rising: CELLS[i][1], ...extra });
const chars = (rows) => rows.join("");
const DUTCH = T.SEASONS.filter((s) => (s.cultures || []).includes("netherlands"));

describe("Bevrijdingsdag on the calendar", () => {
  test("2027 to 2031: 5 May only (Wed, Fri, Sat, Sun, Mon), the days either side not", () => {
    const days = { 2027: 3, 2028: 5, 2029: 6, 2030: 0, 2031: 1 };
    for (const [ys, wd] of Object.entries(days)) {
      const y = +ys;
      assert.equal(new Date(Date.UTC(y, 4, 5)).getUTCDay(), wd, `${y}: the weekday`);
      assert.deepEqual(beat(y, 5, 5), [ID, "day", 0], `${y}-05-05`);
      assert.equal(beat(y, 5, 4), null, `${y}-05-04`);
      assert.equal(beat(y, 5, 6), null, `${y}-05-06`);
    }
  });
  test("with every Dutch show on: 5 May is this show alone, and the show is 5 May alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(T.resolveAll(T.DAY.num(y, 5, 5), DUTCH).map((b) => [b.id, b.part]), [[ID, "day"]], `${y}-05-05`);
      for (const d of [4, 6]) assert.ok(!T.resolveAll(T.DAY.num(y, 5, d), DUTCH).some((b) => b.id === ID), `${y}-05-0${d}`);
    }
    assert.ok(!DUTCH.some((s) => s.id !== ID && T.resolveAll(T.DAY.num(2027, 5, 4), [s]).length), "4 May 2027 resolves to no Dutch show");
  });
  test("the facts: 5 May, no lead or after, every phase, the Netherlands, nationwide, since 0.3.1, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 5, 5]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Bevrijdingsdag");
    assert.equal(S.since, "0.3.1");
    assert.equal(S.aka, undefined);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day; a night whose sun is not known to rise is the evening", () => {
    assert.deepEqual(CELLS.map((c, i) => I.sceneOf(at(i))), [["relay"], ["flag", "arrive", "relay"], ["arrive", "gather"], ["festival"], ["strike", "gather"], ["concert"]]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: null })), ["concert"]);
    assert.equal(I.playOf(ctx({ phase: "night", rising: null })), "concert");
    const played = new Set();
    for (let i = 0; i < 6; i++) for (const st of [{}, { up: true }, { up: true, lit: true }, { up: true, lit: true, down: true }]) for (let n = 0; n < 6; n++) played.add(I.playOf(at(i), st, n));
    assert.deepEqual([...played].sort(), Object.keys(I.SCENES).sort(), "every scene played is written, and every scene written is played");
  });
  test("small hours: the relay only; evening: the concert only, whatever the date has seen", () => {
    for (const st of [{}, { up: true, lit: true, down: true }]) for (let n = 0; n < 5; n++) {
      assert.equal(I.playOf(at(0), st, n), "relay");
      assert.equal(I.playOf(at(5), st, n), "concert");
    }
  });
  test("dawn: the flag first until it is out, then the bowl lit, then the relay (the arrival again now and then)", () => {
    assert.equal(I.playOf(at(1), {}, 0), "flag");
    assert.equal(I.playOf(at(1), {}, 3), "flag");
    assert.equal(I.playOf(at(1), { up: true }, 1), "arrive", "the bowl not lit yet");
    assert.deepEqual([0, 1, 2, 3].map((n) => I.playOf(at(1), { up: true, lit: true }, n)), ["arrive", "relay", "relay", "arrive"]);
  });
  test("morning: the arrival (it lights the bowl if dawn did not), then people gather; afternoon: the festival; dusk: the flag in, then people gather", () => {
    assert.deepEqual([0, 1, 2].map((n) => I.playOf(at(2), {}, n)), ["arrive", "arrive", "arrive"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.playOf(at(2), { lit: true }, n)), ["arrive", "gather", "gather", "arrive"]);
    for (let n = 0; n < 4; n++) assert.equal(I.playOf(at(3), {}, n), "festival");
    assert.equal(I.playOf(at(4), { up: true, lit: true }, 0), "strike");
    assert.deepEqual([0, 1, 2].map((n) => I.playOf(at(4), { down: true }, n)), ["gather", "gather", "gather"]);
  });
  test("what stands: nothing in the small hours; the flag at dawn once out, all day, at dusk until in, never at night; the bowl laid only at dawn or in the morning before it is lit", () => {
    const st = (i, s) => I.standing(at(i), s);
    const none = st(0, { up: true, lit: true });
    assert.deepEqual([none.house, none.flag, none.bowl, none.stage, none.sea], [false, false, null, false, false]);
    assert.deepEqual([{}, { up: true }].map((s) => st(1, s).flag), [false, true]);
    assert.deepEqual([st(2, {}).flag, st(3, {}).flag], [true, true]);
    assert.deepEqual([{ up: true }, { up: true, down: true }].map((s) => st(4, s).flag), [true, false]);
    for (const s of [{}, { up: true, lit: true }]) assert.equal(st(5, s).flag, false, "never at night");
    assert.deepEqual([1, 2, 3, 4, 5].map((i) => st(i, {}).bowl), ["laid", "laid", "flame", "flame", "flame"]);
    assert.deepEqual([1, 2].map((i) => st(i, { lit: true }).bowl), ["flame", "flame"]);
    assert.equal(I.standing(at(3, { family: "storm", condition: "lightning-rainy" })).bowl, "low");
    assert.deepEqual([1, 2, 3, 4, 5].map((i) => st(i, {}).house), [true, true, true, true, true]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => st(i, {}).stage), [false, false, false, true, false, false]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => st(i, {}).sea), [false, false, false, false, false, true]);
  });
  test("the weather: the flag's frame by the wind, the torch's flame, the stage covered and nobody sitting in wild weather, the blanket rolled in rain and snow", () => {
    const P = (family, extra) => I.standing(at(3, { family, condition: FAMILIES[family], ...extra }));
    assert.deepEqual([P("rain").ff, P("clear").ff, P("partly", { condition: "windy" }).ff, P("storm").ff], [1, 2, 3, 5]);
    assert.deepEqual([P("rain").flame, P("clear").flame, P("partly", { condition: "windy" }).flame, P("storm").flame], [2, 0, 1, 1]);
    assert.deepEqual([P("rain").stand, P("clear").stand], [I.R.cup, I.R.stand]);
    for (const f of ["storm", "exceptional"]) { assert.equal(P(f).wild, true); assert.equal(P(f).sit, false); assert.equal(I.stageFrame(P(f)) % 4, 3, f); }
    for (const f of ["rain", "snow"]) assert.equal(P(f).sit, false, f);
    for (const f of ["clear", "partly", "cloudy", "fog"]) assert.equal(P(f).sit, true, f);
    assert.equal(I.stageFrame(P("clear")), 1);
    assert.equal(I.stageFrame(I.standing(at(5))), 5, "the bulbs lit in the evening");
    assert.equal(I.stageFrame(P("fog")), 5, "and in fog");
    assert.equal(P("clear", { band: "cold" }).warm, true);
    assert.equal(P("clear", { band: "mild" }).warm, false);
  });
  test("every weather, band and time of day has a scene and a look", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (let i = 0; i < 6; i++) {
      const c = at(i, { family, condition, band }), P = I.standing(c, {});
      assert.ok(I.SCENES[I.playOf(c, {}, 0)], `${family} ${band} ${i}`);
      assert.ok(P.ff >= 1 && P.ff < I.VLAG.length);
      assert.ok(P.flame >= 0 && P.flame < 3);
      assert.ok(I.stageFrame(P) < I.PODIUM.length);
    }
  });
  test("the four shapes of a day: each step plays a scene, and the story is complete in each", () => {
    // marks as the scenes leave them
    const leave = { flag: { up: true }, strike: { down: true }, arrive: { lit: true } };
    const day = (cells) => {
      let st = {};
      const seen = [];
      for (const i of cells) for (let n = 0; n < 3; n++) { const s = I.playOf(at(i), st, n); assert.ok(I.SCENES[s]); seen.push(s); st = { ...st, ...leave[s] }; }
      return new Set(seen);
    };
    const a = day([0, 5]), b = day([2, 3]), c = day([0, 1, 4, 5]), d = day([1, 2, 3, 4]);
    assert.deepEqual([...a].sort(), ["concert", "relay"], "a night-only day: the relay and the concert");
    for (const s of ["arrive", "festival"]) assert.ok(b.has(s), `morning and afternoon: ${s}`);
    for (const s of ["relay", "flag", "arrive", "strike", "concert"]) assert.ok(c.has(s), `night, dawn, dusk, night: ${s}`);
    for (const s of ["flag", "arrive", "gather", "festival", "strike"]) assert.ok(d.has(s), `dawn to dusk: ${s}`);
  });
});

describe("the pictures and the content rules", () => {
  test("the flag: red, white and blue on the pole; that red and blue in the flag alone; the only reds drawn are the flag's", () => {
    for (const f of I.VLAG) assert.doesNotMatch(chars(f), /[^RnJa.]/);
    for (const f of I.VLAG.slice(1)) assert.ok(/R/.test(chars(f)) && /n/.test(chars(f)) && /J/.test(chars(f)));
    for (const [k, a] of Object.entries(I.ART)) {
      if (k !== "vlag") assert.doesNotMatch(a.frames.map(chars).join(""), /[RJ]/, k);
      assert.doesNotMatch(a.frames.map(chars).join(""), /[rd]/, k);
    }
    assert.ok(!Object.values(I.BV_PAL).map((c) => c.toLowerCase()).includes("#ff7a00"));
  });
  test("the furled flag hugs the pole: no pixel of it beyond the pole's reach; every unfurled flag hangs from the tip", () => {
    const f0 = I.VLAG[0];
    f0.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") assert.ok(Math.abs(x - y - 4) <= 1, `${x},${y}`); }));
    for (const f of I.VLAG.slice(1)) assert.notEqual(f[4][8], ".", "the flag at the tip");
  });
  test("the fire bowl: one frame per state (nothing stepped), lit only once it burns", () => {
    assert.deepEqual(I.BOWL, { laid: 0, catch: 1, flame: 2, low: 3 });
    assert.ok(Object.values(I.BOWL).every((v) => typeof v === "number"));
    assert.doesNotMatch(chars(I.SCHAAL[0]), /[EF]/);
    for (const f of [1, 2, 3]) assert.match(chars(I.SCHAAL[f]), /[EF]/);
  });
  test("the torch: three flames and an unlit one; never looped, and neither is the bowl (a scan of the show file)", () => {
    assert.equal(I.FAKKEL.length, 4);
    assert.doesNotMatch(chars(I.FAKKEL[3]), /[EF]/);
    for (const f of [0, 1, 2]) assert.match(chars(I.FAKKEL[f]), /F/);
    const src = readFileSync(new URL("../../../src/seasons/bevrijdingsdag-nl.js", import.meta.url), "utf8");
    for (const line of src.split("\n").filter((l) => /run\.loop\(/.test(l))) assert.doesNotMatch(line, /fakkel|schaal|torch|fire|flame/, line);
    assert.match(src, /steadyGlowHtml/);
  });
  test("the runner: the torch hand is where the torch is pinned, in every pose", () => {
    const hand = (f, [x, y]) => I.LOPER[f][y][x];
    for (const f of [0, 1, 2, 3, 4, 5, 6, 9]) assert.equal(hand(f, [11, 3]), "s", `frame ${f}`);
    assert.equal(hand(7, [13, 8]), "s");
    assert.equal(hand(8, [12, 14]), "s");
    assert.deepEqual(I.gripOf(6), [24, 8]);
  });
  test("plain vests and stages: the stage covered in frame 3, the band moving, the bulbs lit in the evening frames", () => {
    assert.doesNotMatch(chars(I.PODIUM[3]), /[sTCV]/, "nobody under the tarpaulin");
    assert.match(chars(I.PODIUM[1]), /s/);
    assert.notEqual(chars(I.PODIUM[1]), chars(I.PODIUM[2]), "the band moves");
    assert.match(chars(I.PODIUM[5]), /L/);
    assert.doesNotMatch(chars(I.PODIUM[1]), /L/);
  });
  test("every sprite's frames are one size", () => {
    for (const [k, a] of Object.entries(I.ART)) assert.ok(a.frames.every((f) => f.length === a.frames[0].length && f.every((r) => r.length === a.frames[0][0].length)), k);
    assert.equal(I.BUUR.length, 15);
    assert.equal(I.KIND.length, 12);
    assert.equal(I.LOPER.length, 10);
  });
  test("the heat: the townspeople's dark glasses read at card size (the eye row dark across the face, a lens row under it) in every frame", () => {
    for (const k of ["buur", "buurvrouw", "bewoner", "kind"]) I.ART[k + "Shades"].frames.forEach((f, i) => assert.ok((chars(f).match(/k/g) || []).length >= 6, `${k} frame ${i}`));
  });
});
