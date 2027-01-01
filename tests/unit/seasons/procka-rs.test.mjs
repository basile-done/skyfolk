// Pročka: the Sunday seven weeks before Orthodox Easter; which scene plays
// when; the weather's clothes; the flame's distance; the cloths' colours.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "procka-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", temperature: 7, phase: "morning", rising: true, ...extra });

describe("Pročka on the calendar", () => {
  test("2027 to 2031, one day without lead-up or afterglow", () => {
    for (const [y, m, d] of [[2027, 3, 14], [2028, 2, 27], [2029, 2, 18], [2030, 3, 10], [2031, 2, 23]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day"]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region], ["Pročka", "0.3.4", 2, ["Sirinićka Župa"]]);
    assert.deepEqual(S.aka, ["Прочка", "Bele poklade"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const names = (o, k = 5) => Array.from({ length: k }, (_, n) => I.planOf(ctx(o), n).scene);
  test("first one, then the others in turn", () => {
    assert.deepEqual(names({ phase: "night" }, 2), ["post", "post"]);
    assert.deepEqual(names({ phase: "dawn" }, 2), ["horns", "horns"]);
    assert.deepEqual(names({}, 4), ["party", "stop", "party", "stop"]);
    assert.deepEqual(names({ phase: "afternoon", rising: false }), ["gates", "round", "stop", "round", "stop"]);
    assert.deepEqual(names({ phase: "dusk", rising: false }, 3), ["torches", "middle", "torches"]);
    assert.deepEqual(names({ phase: "night", rising: false }, 3), ["home", "walk", "home"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "afternoon" })), ["gates", "round", "stop"]);
  });
  test("the drum is bare in the morning and decked from the afternoon", () => {
    assert.equal(I.planOf(ctx()).decked, false);
    for (const phase of ["afternoon", "dusk", "night"]) assert.equal(I.planOf(ctx({ phase, rising: false })).decked, true);
  });
  test("the weather's clothes; no umbrella anywhere", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).look, "wet");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).look, "storm");
    assert.equal(p({ condition: "windy" }).look, "wind");
    assert.equal(p({ temperature: 25 }).look, "hot");
    assert.equal(p({ temperature: 24 }).look, "plain");
    assert.equal(p({ band: "freezing", temperature: -5 }).cold, true);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(I.sheetName(p({ condition: "windy" }), "man", -1), "man_windE");
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/.test(k)));
  });
});

describe("the pictures", () => {
  test("a whirled flame never comes nearer to a head than half an arm", () => {
    for (const h of [I.CAST.man.h, I.CAST.woman.h]) for (let i = 0; i < 8; i++) {
      const q = I.turnPoint(i, h);
      // the flame stands 6 rows over the hand's bundle; the head is 4 columns either side from its top down
      assert.ok(Math.abs(q.dx) >= 7, `${i}`);
      assert.ok(q.row - 6 < q.top, `${i}: above the head`);
      assert.ok(Math.abs(q.dx) - 4 >= 3 || q.row - 6 + 5 < q.top, `${i}`);
    }
  });
  test("the banner is one colour; the ribbons green and ochre only; the scarf grey", () => {
    const banner = new Set(I.ART.banner_plain.frames.flat().join(""));
    assert.ok(banner.has("Z"));
    for (const [sp, ch] of [["green", "E"], ["ochre", "Q"], ["grey", "q"]]) assert.deepEqual([...new Set(I.ART[sp].frames[0].join(""))].filter((c) => c !== "."), [ch]);
  });
  test("every pose a scene names is drawn", () => {
    for (const [who, list] of Object.entries(I.POSES)) assert.equal(I.ART[`${who}_plain`].frames.length, list.length, who);
    assert.equal(I.ART.drummer_wet.frames.length, I.DPOSES.length);
  });
});

describe("faces stay free", () => {
  const at = (rows, set) => rows.flatMap((r, y) => [...r].map((c, x) => (set.includes(c) ? [x, y] : null)).filter(Boolean));
  const apart = (a, b) => Math.min(...a.flatMap(([x, y]) => b.map(([u, v]) => Math.max(Math.abs(x - u), Math.abs(y - v)))));
  test("a carried flame stays well away from the holder's face", () => {
    for (const who of ["man", "woman", "mother", "stout"]) for (const pose of I.POSES[who].filter((n) => /^(tstand|twalk|tlow|tfront|tnod|hstand|hwalk|rtwalk|rtstand|rtnod)/.test(n))) {
      const f = I.personFrame(who, pose);
      const dark = at(f, "d"); // the mouth
      assert.ok(apart(at(f, "fe"), dark.length ? dark : at(f, "k")) >= 5, `${who} ${pose}`);
    }
  });
  test("a mask pushed up leaves the face free", () => {
    const skin = (f) => at(f, "s").length;
    for (const who of ["goat", "buff"]) {
      assert.ok(skin(I.personFrame(who, "fan0")) >= skin(I.personFrame(who, "bare")) - 4, who);
      assert.ok(skin(I.personFrame(who, "front")) < skin(I.personFrame(who, "fan0")), who);
    }
  });
  test("no snow on a flame", () => {
    I.ART.man_plain_snow.frames.forEach((f, i) => {
      const under = I.ART.man_plain.frames[i];
      f.forEach((r, y) => [...r].forEach((c, x) => c === "n" && assert.ok(!"fe".includes((under[y] || "")[x - 1] || "."), `${i}`)));
    });
  });
  test("each gate opens on a dark way through", () => {
    const k = (o) => I.gatesFrame(o).join("").split("K").length;
    assert.ok(k({ his: true }) > k({}) && k({ hers: true }) > k({}));
  });
});
