// Johannistag: the date, which scene plays when, what the date remembers, the
// ring's distance from the flames, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "johannistag-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && b.part; };
const ctx = (o) => ({ part: "day", family: "clear", band: "mild", condition: "sunny", temperature: 18, phase: "night", rising: false, ...o });
// small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (st, o) => CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising, ...o }), st));

describe(`${ID}: the calendar`, () => {
  test("24 June 2027 to 2031 alone: no lead-up, no afterglow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) assert.deepEqual([23, 24, 25].map((d) => beat(y, 6, d)), [null, "day", null], String(y));
  });
});

describe(`${ID}: what plays`, () => {
  test("by part of the day, from a fresh date", () => {
    assert.deepEqual(row({}).map((p) => p.scene), ["laid", "early", "dress", "asparagus", "light", "fire"]);
    assert.deepEqual(row({}).map((p) => p.pile), ["laid", "laid", "laid", "laid", "laid", "burning"]);
    assert.deepEqual(row({}).map((p) => p.well), [0, 0, 0, 3, 3, 3]);
  });
  test("what was seen: dress, asparagus and light once", () => {
    const st = { dressed: true, sold: true, lit: true };
    assert.deepEqual(row(st).map((p) => p.scene).slice(2, 5), ["look", "look", "fire"]);
    assert.equal(row(st)[2].well, 3);
    assert.equal(row(st)[4].pile, "burning");
  });
  test("the jump: once, after one fire, never in rain, storm or snow", () => {
    assert.equal(I.planOf(ctx({}), {}).scene, "fire");
    assert.equal(I.planOf(ctx({}), { fired: true }).scene, "jump");
    assert.equal(I.planOf(ctx({}), { fired: true, jumped: true }).scene, "fire");
    for (const family of ["rain", "storm", "snow"]) assert.notEqual(I.planOf(ctx({ family }), { fired: true }).scene, "jump", family);
    assert.equal(I.planOf(ctx({ phase: "dusk" }), { fired: true }).scene, "light");
  });
  test("weather on the pile: cloth in a storm at any hour, low in rain, snow on it", () => {
    for (const p of row({}, { family: "storm" })) assert.equal(p.pile, "covered");
    assert.deepEqual(row({}, { family: "storm" }).map((p) => p.scene).slice(4), ["cover", "cover"]);
    assert.equal(I.planOf(ctx({ family: "rain" })).pile, "low");
    assert.equal(I.planOf(ctx({ family: "snow", phase: "dusk" })).pile, "laidSnow");
  });
});

describe(`${ID}: the ring`, () => {
  test("five on 240 px and more, three below, none under 170 px", () => {
    assert.equal(I.stageOn(169, false), null);
    for (const w of [170, 200, 239]) assert.equal(I.stageOn(w, false).spots.length, 3, String(w));
    for (const w of [240, 374, 600]) assert.equal(I.stageOn(w, false).spots.length, 5, String(w));
  });
  test("nobody nearer to the flames than a grown-up's height, and everybody on the hill's card", () => {
    assert.ok(I.KEEP_OFF >= I.PH * 2);
    for (const w of [170, 210, 240, 300, 374, 600]) {
      for (const wind of [false, true]) {
        for (const hot of [false, true]) {
          const s = I.stageOn(w, wind, hot);
          for (const p of s.spots) {
            assert.ok(Math.abs(p.dx) - I.REACH - I.FIRE_HALF >= I.KEEP_OFF, `${w} ${wind} ${p.who} ${p.dx}`);
            const x = s.fx + p.dx;
            assert.ok(x >= 6 && x <= s.w - 6, `${w} ${wind} ${hot} ${p.who} at ${x} of ${s.w}`);
          }
          if (wind) assert.ok(s.spots.every((p) => p.dx < 0), "all on the side the smoke leaves");
        }
      }
    }
  });
  test("a hot evening: a step further back where there is room", () => {
    for (const w of [240, 300, 374, 600]) {
      const d = (hot) => Math.abs(I.stageOn(w, false, hot).spots[0].dx);
      assert.ok(d(true) - d(false) >= (w >= 300 ? 6 : 10), `${w}: ${d(true) - d(false)}`);
      assert.ok(d(true) >= 74, `${w}: ${d(true)}`);
    }
  });
});

describe(`${ID}: the pictures`, () => {
  test("the flames are a person high, the pile hip high, and only burning states are lit", () => {
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    const rows = (n) => I.FIRE_ROWS[Array.isArray(I.STATES[n]) ? I.STATES[n][0] : I.STATES[n]];
    const foot = 19, high = (n) => foot + 1 - top(rows(n));
    assert.ok(high("burning") >= I.PH - 1, `${high("burning")}`);
    assert.ok(high("laid") >= 7 && high("laid") <= 10, `${high("laid")}`);
    assert.ok(high("low") < high("burning"));
    for (const n of ["laid", "covered", "laidSnow", "coveredSnow"]) assert.doesNotMatch(rows(n).join(""), /[EF]/, n);
    for (const n of ["catching", "burning", "low", "embers"]) assert.match(rows(n).join(""), /[EF]/, n);
  });
  test("no figure has an umbrella place or an umbrella", () => {
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /umbrella/i);
  });
});
