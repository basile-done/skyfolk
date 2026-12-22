// Johannistag: the window on the calendar (24 June only), the scene each phase
// plays and its beats in order (the well dressed, the asparagus carried, the
// fire lit, watched, burned down, the jump once), the weather's changes, the
// ring's places, and the sprite and content rules (no flame colour outside the
// fire, nothing but the pile and the flames on the hill, the jump only over a
// flat bed of embers, nobody's place beside flames).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "johannistag-de";
const S = T.season(ID);
const I = S.internals;
const { ART, JT_PAL, BERG, STATES, BERG_SNOW, WELL, PILE, plan, ringSpots, ringCast, fitSpots, riseAt, NEAR } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const base = { part: "day", family: "clear", band: "mild", condition: "sunny", phase: "dusk", rising: false, wet: 0, dayIndex: 0, daysToDay: 0, daysFromDay: 0, partDays: 1 };
const at = (o = {}, st = {}) => plan({ ...base, ...o }, st);
const SMALL = { phase: "night", rising: true }, EVENING = { phase: "night", rising: false };
const DAY = [{ phase: "morning", rising: true }, { phase: "afternoon" }];

describe("johannistag-de on the calendar", () => {
  test("24 June of 2027–2031 is the day; nothing on 23 or 25 June", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 6, 24), [ID, "day"], `${y}`);
      assert.equal(beat(y, 6, 23), null, `${y} 23 June`);
      assert.equal(beat(y, 6, 25), null, `${y} 25 June`);
    }
  });
  test("a nationwide German show, with its other names; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual([].concat(S.region), ["nationwide"]);
    assert.equal(S.name, "Johannistag");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Johannisfeuer", "Johanni", "Johannisnacht"]);
    const on = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(on("2027-06-24"), [ID, "day"]);
    assert.equal(on("2027-06-23"), null);
    assert.equal(on("2027-06-24", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("johannistag-de: the scene per phase", () => {
  test("small hours the embers, dawn ash and the well, no hill by day, a pile to light in the evening", () => {
    assert.deepEqual([at(SMALL).scene, at(SMALL).hill], ["still", "glut"]);
    assert.deepEqual([at({ phase: "dawn", rising: true }).scene, at({ phase: "dawn" }).hill], ["frueh", "rauch"]);
    for (const o of DAY) assert.deepEqual([at(o).scene, at(o).hill], ["tag", null]);
    assert.deepEqual([at().scene, at().beat, at().hill], ["abend", "anzuenden", "holz"]);
    assert.deepEqual([at(EVENING).scene, at(EVENING).beat], ["spaet", "anzuenden"]);
  });
  test("by day: the well is dressed first, then the asparagus, then a look; dressed in every other phase", () => {
    for (const o of DAY) {
      assert.deepEqual([at(o).beat, at(o).dressed], ["schmuecken", false]);
      assert.deepEqual([at(o, { dressed: true }).beat, at(o, { dressed: true }).dressed], ["spargel", true]);
      assert.equal(at(o, { dressed: true, carried: true }).beat, "schauen");
    }
    for (const o of [SMALL, { phase: "dawn" }, {}, EVENING]) assert.equal(at(o).dressed, true);
  });
  test("the evening: lit, watched, burned down on the second watch, then embers", () => {
    assert.equal(at({}, { lit: true }).beat, "wachen");
    assert.equal(at({}, { lit: true }).slump, false);
    assert.equal(at({}, { lit: true, watched: 1 }).slump, true);
    assert.deepEqual([at({}, { lit: true, low: true }).beat, at({}, { lit: true, low: true }).hill], ["glut", "glut"]);
  });
  test("the jump only late in the evening, over embers, once, in dry weather", () => {
    const low = { lit: true, low: true };
    assert.deepEqual([at(EVENING, low).beat, at(EVENING, low).hill], ["sprung", "glut"]);
    assert.equal(at({ phase: "dusk" }, low).beat, "glut", "not at dusk");
    assert.equal(at(EVENING, { ...low, sprung: true }).beat, "glut", "once");
    assert.equal(at(EVENING, { lit: true }).beat, "wachen", "never over flames");
    for (const family of ["rain", "snow", "storm", "exceptional"]) assert.notEqual(at({ ...EVENING, family }, low).beat, "sprung", family);
    for (const o of [SMALL, { phase: "dawn" }, ...DAY, { phase: "dusk" }]) assert.notEqual(at(o, low).beat, "sprung", o.phase);
  });
  test("rain: two tries and a low fire; storm: covered and unlit, a lit one dies to ash; wind and fog", () => {
    assert.deepEqual([at({ family: "rain" }).tries, at({ family: "rain" }).end], [2, "klein"]);
    assert.deepEqual([at().tries, at().end], [1, "hoch"]);
    for (const family of ["storm", "exceptional"]) {
      assert.deepEqual([at({ family }).beat, at({ family }).hill], ["zugedeckt", "zu"]);
      assert.deepEqual([at({ family }, { lit: true }).beat, at({ family }, { lit: true }).hill], ["glut", "rauch"]);
      for (const o of [SMALL, { phase: "dawn" }]) assert.equal(at({ ...o, family }).hill, "zu");
    }
    assert.equal(at({ condition: "windy" }).windy, true);
    assert.ok(at({ family: "fog" }).glow > at().glow);
  });
  test("every phase and weather plays something", () => {
    for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [null, true, false]) for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) for (const st of [{}, { dressed: true }, { lit: true }, { lit: true, low: true }]) {
      const p = at({ phase, rising, family }, st);
      assert.ok(["still", "frueh", "tag", "abend", "spaet"].includes(p.scene), `${phase} ${p.scene}`);
      assert.ok(typeof p.beat === "string" && p.glow > 0 && p.glow <= I.GLOW_MAX);
    }
  });
  test("the ring: nobody near the fire; both sides in turn, the left only in wind; further back in the heat", () => {
    for (const windy of [false, true]) for (const back of [0, 18]) {
      const spots = ringSpots(4, back, windy);
      assert.ok(spots.every((x) => Math.abs(x) >= NEAR + back), spots.join());
      if (windy) assert.ok(spots.every((x) => x < 0));
      else assert.ok(spots.some((x) => x < 0) && spots.some((x) => x > 0));
    }
    assert.ok(at({ band: "hot" }).back > at().back);
    assert.equal(ringCast(at(), true).length, 3);
    assert.equal(ringCast(at(), false).length, 4);
    assert.ok(riseAt(0) > riseAt(80) && riseAt(80) > 0 && riseAt(110) === 0, "people stand on the hill's slope");
  });
  test("a place that falls off the card moves to a free one", () => {
    const spots = [-52, 52, -80, 80, -108, 108];
    assert.deepEqual(fitSpots([-52, 52], 300, 0, 600, spots), [-52, 52]);
    assert.deepEqual(fitSpots([-52, 52], 300, 0, 320, spots), [-52, -80]);
  });
});

describe("johannistag-de: the art", () => {
  const text = (f) => f.join("");
  test("every sprite uses the show's palette and has frames of one size", () => {
    for (const [k, a] of Object.entries(ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, k);
      for (const r of f) assert.equal(r.length, a.frames[0][0].length, k);
      for (const ch of new Set(text(f))) assert.ok(ch === "." || (a.pal || JT_PAL)[ch], `${k}: ${ch}`);
    }
  });
  test("flame colours only in lit states; the laid and the covered pile have none", () => {
    for (const s of ["holz", "zu"]) assert.doesNotMatch(text(BERG[STATES[s]]), /[EF]/, s);
    for (const s of ["hoch", "klein"]) for (let i = 0; i < STATES[s][1]; i++) assert.match(text(BERG[STATES[s][0] + i]), /[EF]/);
    for (const [k, a] of Object.entries(ART)) if (!["berg", "laterne"].includes(k)) for (const f of a.frames) assert.doesNotMatch(text(f), /[EFQ]/, k);
  });
  test("the embers are a flat low bed; the flames stand high over them", () => {
    const top = (f) => f.findIndex((r) => /[EFQ]/.test(r));
    const height = (f) => f.filter((r) => /[EFQ]/.test(r)).length;
    assert.ok(height(BERG[STATES.glut]) <= 3, `${height(BERG[STATES.glut])}`);
    assert.ok(top(BERG[STATES.glut]) - top(BERG[STATES.hoch[0]]) >= 10);
    assert.doesNotMatch(text(BERG[STATES.glut]), /Q/);
  });
  test("the three high flame frames hold about as much flame each (nothing flashes)", () => {
    const n = [0, 1, 2].map((i) => text(BERG[STATES.hoch[0] + i]).replace(/[^EFQ]/g, "").length);
    assert.ok(Math.max(...n) - Math.min(...n) <= 6, n.join());
  });
  test("a plain pile, snow as overlays, and the well bare or hung with flowers", () => {
    for (const r of PILE) assert.doesNotMatch(r, /[^.lTt]/);
    assert.equal(BERG_SNOW.length, 2);
    assert.equal(WELL.length, 4);
    const flowers = (f) => text(f).replace(/[^rym]/g, "").length;
    assert.ok(flowers(WELL[1]) > flowers(WELL[0]) + 20);
  });
});
