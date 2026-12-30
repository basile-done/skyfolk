// Slaviq: 7 to 9 January; which scene plays in which time of day, the table's
// state, the weather's choices, the stage on a card and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "slaviq-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: -2, phase: "afternoon", rising: false, ...extra });

describe("Slaviq on the calendar", () => {
  test("2027 to 2031: 7, 8 and 9 January, no days before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 6), null);
      for (let k = 0; k < 3; k++) assert.deepEqual(beat(y, 1, 7 + k), [ID, "day", k]);
      assert.equal(beat(y, 1, 10), null);
    }
  });
  test("the card's facts", () => {
    assert.deepEqual([S.name, S.since, S.cultures, S.region, S.parts.lead.days, S.parts.after.days], ["Slaviq", "0.3.4", ["usa"], ["Alaska"], 0, 0]);
  });
});

describe("the story", () => {
  test("which sequence plays when", () => {
    const at = (o) => [].concat(I.sceneOf(ctx(o)));
    for (const day of [0, 1, 2]) {
      assert.deepEqual(at({ dayIndex: day, phase: "night", rising: true }), ["rest"]);
      assert.deepEqual(at({ dayIndex: day, phase: "dawn", rising: true }), ["rest"]);
      assert.deepEqual(at({ dayIndex: day, phase: "morning" }), ["table", "tinsel"]);
      assert.deepEqual(at({ dayIndex: day }), ["walk"]);
      assert.deepEqual(at({ dayIndex: day, phase: "dusk" }), ["walk", "sing"]);
      assert.deepEqual(at({ dayIndex: day, phase: "night" }), [day === 2 ? "learn" : "sing"]);
    }
  });
  test("the table: empty until set in the morning, full from the afternoon, half empty at night", () => {
    assert.deepEqual(I.tableAt(ctx({ phase: "morning" }), {}), []);
    assert.equal(I.tableAt(ctx({ phase: "morning" }), { laid: true }).length, 4);
    assert.equal(I.tableAt(ctx(), {}).length, 4);
    assert.deepEqual(I.tableAt(ctx({ phase: "night" }), {}), ["pot", "bread", "sweets"]);
  });
  test("the house's colour goes by the date", () => assert.deepEqual([0, 1, 2].map((d) => I.PAINTS[I.weatherOf(ctx({ dayIndex: d })).day]), ["1", "4", "M"]));
  test("weather", () => {
    const p = (o) => I.weatherOf(ctx(o));
    assert.equal(p({ band: "mild" }).coat, "dry");
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).coat, p({ family: "rain" }).star], ["hood", "rain"]);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.deepEqual([p({ condition: "windy" }).coat, p({ condition: "windy" }).star], ["wind", "wind"]);
    assert.deepEqual([p({ family: "snow" }).star, p({ family: "snow" }).look], ["snow", "snow"]);
    assert.equal(p({ band: "freezing" }).freezing, true);
    assert.equal(p({ family: "fog" }).star, "fog");
    assert.deepEqual([p({ band: "hot" }).coat, p({ band: "hot" }).hood], ["hot", false]);
  });
  test("the stage: nothing below 200 px, the small room up to 260 px; the pace grows with the edge", () => {
    assert.equal(I.roomOn(199), null);
    assert.equal(I.porchOn(199), null);
    assert.equal(I.roomOn(259).narrow, true);
    assert.equal(I.roomOn(259).man, null);
    for (const w of [260, 358, 600]) { const r = I.roomOn(w); assert.ok(r.man < r.girl && r.girl < r.woman && r.woman < r.bearer && r.boy < r.host && r.host < r.table && r.table + 36 <= r.W, `${w}`); }
    assert.ok(1200 / I.paceOf(1200) <= 13.01);
  });
});

describe("the sprites", () => {
  const pts = (rows) => rows.join("");
  test("the star: eight long points, a plain cream middle, four tinsel colours", () => {
    const a = I.star(0), { SCX, SCY, SR } = I;
    for (const c of "1234E") assert.ok(pts(a).includes(c), c);
    for (let y = -1; y <= 1; y++) assert.equal(a[SCY + y].slice(SCX - 1, SCX + 2), "EEE", "a plain middle");
    // each of the eight ways a point reaches out to the tip, and between two points it stops short
    const at = (r, deg) => a[Math.round(SCY + r * Math.sin((deg * Math.PI) / 180))][Math.round(SCX + r * Math.cos((deg * Math.PI) / 180))];
    for (let k = 0; k < 8; k++) {
      assert.ok(!".o".includes(at(SR - 1.5, k * 45)), `point ${k}`);
      assert.ok(".o".includes(at(SR - 3, k * 45 + 22.5)), `gap ${k}`);
    }
    assert.equal(I.SPIN, 16);
    assert.notDeepEqual(I.star(8), a);
  });
  test("carried high and never dragged: in every frame of a walk the rod and the star end above the ground", () => {
    for (const n of ["rig_dry", "rig_dry_side", "rig_wind", "rig_snow", "rig_rain", "rig_gold"]) for (const f of I.SL_ART[n].frames) {
      let low = f.length - 1;
      while (!/[^.]/.test(f[low])) low--;
      assert.ok(low - 3 <= 28, `${n} ${low}`); // RY is -3; the feet are on row 29
    }
  });
  test("in wind no tail streams back over the bearer's face", () => {
    const left = (rows) => Math.min(...rows.map((r) => { const i = r.search(/[^.]/); return i < 0 ? 99 : i; }));
    assert.ok(left(I.star(0, { wind: true })) >= left(I.star(0, { sy: 1, flat: true })));
  });
  test("held out before him, no point or tail of the star reaches the bearer's face; turned, it is where it was", () => {
    // the face on the rig's grid: rows 7 to 11 of the bearer's grid, up to column 18
    const faceRows = [7, 8, 9, 10, 11].map((y) => y - I.RY), right = 18 - I.RX;
    const clear = (f, n) => faceRows.forEach((y) => assert.match(f[y].slice(0, right + 1), /^\.*$/, `${n} row ${y}`));
    for (const [n, s] of Object.entries(I.SL_ART)) if (/^rig_(?!chest)/.test(n)) s.frames.forEach((f) => clear(f, n));
    clear(I.SL_ART.rig_chest.frames[0], "rig_chest"); // held still in a storm
    for (const n of ["dry", "fog", "snow", "rain", "wind", "gold"]) assert.ok(I.SL_ART[`rig_${n}_side`] && I.SL_ART[`rig_${n}_side_hot`], n);
  });
  test("in fog the star stays dull, turned sideways too", () => {
    for (const n of ["rig_fog", "rig_fog_side", "lean_fog"]) for (const f of I.SL_ART[n].frames) assert.doesNotMatch(f.join(""), /[1345678]/, n);
  });
  test("all the food stands on the cloth", () => {
    const wide = (n) => I.SL_ART[n].frames[0][0].length + 2;
    for (const [n, dx] of I.ON_TABLE) assert.ok(dx >= -18 && dx + wide(n) <= 19, n);
  });
  test("no umbrella in the art, every frame of a sheet the same size", () => {
    for (const [n, s] of Object.entries(I.SL_ART)) {
      assert.ok(!n.includes("umbrella"), n);
      const size = `${s.frames[0][0].length}x${s.frames[0].length}`;
      for (const f of s.frames) assert.equal(`${f[0].length}x${f.length}`, size, n);
    }
  });
});
