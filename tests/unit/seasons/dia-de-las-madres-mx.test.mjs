// Día de las Madres: 10 May alone, which scene plays in which part of the
// day, what the weather changes, the sprite rules (ages told by height, plain
// faces, no hat on a musician).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "dia-de-las-madres-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "dawn", rising: true, ...extra });

describe("Día de las Madres on the calendar", () => {
  test("10 May 2027 to 2031, whatever the weekday, and no other day", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 5, 9), null);
      assert.deepEqual(beat(y, 5, 10), [ID, "day", 0]);
      assert.equal(beat(y, 5, 11), null);
    }
  });
  test("nationwide, Mexico, its other names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.cultures, ["mexico"]);
    assert.deepEqual(S.aka, ["Día de la Madre", "10 de mayo"]);
  });
});

describe("the story", () => {
  const of = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
  test("the parts of the day", () => {
    assert.deepEqual(of("night", true), ["plot"]);
    assert.deepEqual(of("dawn", true), ["serenade"]);
    assert.deepEqual(of("morning", true), ["serenade", "flowers", "school"]);
    assert.deepEqual(of("afternoon", false), ["queue", "table"]);
    assert.deepEqual(of("dusk", false), ["home"]);
    assert.deepEqual(of("night", false), ["sill"]);
  });
  test("A, B, then C: the last one stays", () => {
    const m = ctx({ phase: "morning" });
    assert.deepEqual([0, 1, 2, 3, 7].map((n) => I.planOf(m, n).scene), ["serenade", "flowers", "school", "school", "school"]);
    const a = ctx({ phase: "afternoon", rising: false });
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(a, n).scene), ["queue", "table", "table"]);
  });
  test("weather: rain and storm, snow, cold under 8, hot from 28, wind, fog", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).v, p({ family: "storm", condition: "lightning-rainy" }).storm], ["rain", true]);
    assert.equal(p({ family: "snow", condition: "snowy" }).v, "snow");
    assert.deepEqual([p({ temperature: 7 }).cold, p({ temperature: 8 }).cold], [true, false]);
    assert.deepEqual([p({ temperature: 27 }).hot, p({ temperature: 28 }).hot], [false, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ phase: "morning" }).daylight, true);
  });
  test("cards: wide from 240 px, small from 180, else the bottom of the screen", () => {
    assert.deepEqual([400, 240, 239, 180, 179].map(I.tierOf), ["wide", "wide", "small", "small", null]);
  });
});

describe("the sprites", () => {
  const top = (rows) => rows.findIndex((r) => /[^.o]/.test(r));
  const height = (who) => { const rows = I.fig(I.PEOPLE[who], {}); return rows.length - top(rows); };
  test("the son is clearly smaller than his sister, and both than the grown-ups", () => {
    assert.ok(height("son") + 2 <= height("dau"), `${height("son")} ${height("dau")}`);
    for (const g of ["mom", "dad", "gran", "teach"]) assert.ok(height("dau") + 3 <= height(g), `${g} ${height("dau")} ${height(g)}`);
  });
  test("every face seen from the front has two eyes and a mouth", () => {
    for (const who of Object.keys(I.PEOPLE)) for (const [name, o] of I.POSES[I.PEOPLE[who].set]) {
      if (o.back || o.shut || o.arms === "lips" || o.arms === "mouth" || o.arms === "kiss" || o.legs === "sit") continue;
      const rows = I.fig(I.PEOPLE[who], o), face = rows.join("");
      assert.ok((face.match(/k/g) || []).length >= 2 && face.includes("m"), `${who} ${name}`);
    }
  });
  test("the musicians wear dark jackets and no hat: only hair over the face", () => {
    for (const n of Object.keys(I.PLAYERS)) for (const [f, all] of I.ART[n].frames.entries()) {
      const rows = f === 9 ? all.map((r) => r.slice(8)) : all; // in the bow the instrument stands beside him
      assert.ok(all.join("").includes("j"));
      assert.ok(/^[.ohH]+$/.test(rows[top(rows) + 1]), `${n} ${rows[top(rows) + 1]}`);
    }
  });
  test("grey and black hair is round on top, no point", () => {
    for (const who of ["gran", "teach", "pup3"]) { const rows = I.fig(I.PEOPLE[who], {}); assert.ok(rows[top(rows)].replace(/\./g, "").length >= 6, who); }
  });
  test("nobody has an umbrella, and every frame of a sheet has one size", () => {
    for (const [n, a] of Object.entries(I.ART)) {
      for (const f of a.frames) assert.deepEqual([f.length, f[0].length], [a.frames[0].length, a.frames[0][0].length], n);
    }
    assert.ok(!Object.keys(I.ART).some((n) => /umbrella/i.test(n)));
  });
  test("the slice of cake is whole, then cut into five", () => {
    const parts = (rows) => rows[3].replace(/^[.o]+|[.o]+$/g, "").split(/[.o]+/).length;
    assert.deepEqual(I.ART.cake.frames.map(parts), [1, 2, 3, 4, 5, 4], "the last one: a piece is taken");
    const mom = (o) => I.fig(I.PEOPLE.mom, I.POSES.mom.find(([n]) => n === o)[1]);
    const bite = mom("eat"), y = bite.findIndex((r) => r.includes("T")), x = bite[y].indexOf("T");
    assert.ok(bite[y - 1][x - 1] === "m" && /[sz]/.test(bite[y - 1][x + 5]), "the piece is at her mouth, and the fork ends in her hand");
    assert.ok(!mom("eaten").join("").includes("T"), "then the fork is empty");
    assert.ok(I.ART.cake.frames[0].length < 9 && I.ART.cake.frames[0][1].replace(/\./g, "").length < 10, "smaller than her head");
  });
  // rows of a figure, the first one 0 at the top of the grid; its chin is the lowest row of the mouth
  const chin = (who) => I.fig({ ...I.PEOPLE[who], tache: false }, {}).findLastIndex((r) => /^.{7,10}m/.test(r));
  test("a bunch is held under the chin: every face stays free", () => {
    for (const [who, thing, grip] of [["mom", "roses", 7], ["dau", "roses", 7], ["dad", "roses", 7], ["son", "posy", 5], ["gran", "posy", 5]]) {
      const hand = (I.handAt(I.PEOPLE[who].kind, "bunch")[1] - 4) / 2; // the row of the hands
      assert.ok(I.ART[thing].frames[0].length >= grip && hand - grip - 1 > chin(who), `${who} ${hand} ${chin(who)}`);
    }
  });
  test("one small hand covers the mouth, the eyes free; the kiss is one hand under a smile, then a stretched arm; one finger crosses the lips", () => {
    const gown = (o) => I.fig(I.PEOPLE.gown, I.POSES.mom.find(([n]) => n === o)[1]), c = chin("gown");
    for (const p of ["mouth", "kiss", "kissout", "heart"]) assert.equal((gown(p)[c - 3].slice(4, 14).match(/k/g) || []).length, 2, `${p}: two eyes`);
    assert.ok(!gown("mouth").slice(0, 18).join("").includes("m"));
    for (const row of gown("mouth").slice(c - 1, c + 2)) assert.ok((row.match(/f/g) || []).length <= 4, `narrower than the face: ${row}`);
    for (const p of ["kiss", "kissout"]) assert.ok(gown(p)[c].includes("mm"), `${p}: her smile`);
    assert.ok(gown("kiss")[c + 1].includes("fff") && gown("kissout").some((r) => r.slice(17) === "fff"));
    const boy = I.fig(I.PEOPLE.pj, I.POSES.son.find(([n]) => n === "lips")[1])[chin("pj")];
    assert.ok(/mfm/.test(boy), boy);
  });
  test("short hair is never wider than the face, so that it is no hat", () => {
    for (const who of ["dad", "son", "pj", "guest2"]) { const rows = I.fig(I.PEOPLE[who], {}), t = top(rows); for (let y = t; y <= t + 4; y++) assert.ok(rows[y].slice(0, 7) === "......." && /^\.+$/.test(rows[y].slice(13)), `${who} ${rows[y]}`); }
  });
  test("in the bow guitar and violin stand upright at the side, whole and with strings", () => {
    for (const [n, h] of [["guitar1", 16], ["guitar2", 16], ["violin", 16]]) {
      const rows = I.ART[n].frames[9], side = rows.map((r) => r.slice(0, 8)), own = side.filter((r) => /[alwcV]/.test(r)).length;
      assert.ok(own >= h && side.filter((r) => r.includes("w")).length >= 8, `${n} ${own}`);
    }
  });
  test("at the table nobody is more than a cushion higher than the others", () => { const v = Object.values(I.SEAT); assert.ok(Math.max(...v) - Math.min(...v) <= 8 && I.SEAT.mom - I.SEAT.dad <= 4); });
  test("at night the house is dark", () => {
    const light = (c) => [1, 3, 5].reduce((n, i) => n + parseInt(c.slice(i, i + 2), 16), 0);
    for (const n of ["wall", "shutC", "doorShut", "doorOpen", "sill"]) for (const ch of new Set(I.ART[n].frames[0].join("").replace(/\./g, ""))) assert.ok(light(I.ART[n + "Nt"].pal[ch]) < light(I.ART[n].pal[ch]) * 0.6, `${n} ${ch}`);
  });
  test("in the wind hair and sashes stream to one side, also on a mirrored figure", () => {
    for (const name of ["mom", "gown", "dau", "sonD", "pup1"]) {
      const f = I.GALE[""][name + "W"].frames, n = I.poses(name), at = I.frameNo(name, "stand"), calm = I.ART[name].frames[at];
      assert.equal(f.length, 3 * n, name);
      const ends = (rows) => [Math.min(...rows.map((r) => r.search(/[^.]/)).filter((x) => x >= 0)), Math.max(...rows.map((r) => r.length - 1 - [...r].reverse().join("").search(/[^.]/)).filter((x) => x < r0))];
      const r0 = calm[0].length, [l0, r1] = ends(calm);
      assert.ok(ends(f[at])[1] > r1 && ends(f[at])[0] >= l0, `${name} to the right`);
      assert.ok(ends(f[2 * n + at])[0] < l0 && ends(f[2 * n + at])[1] <= r1, `${name} to the left`);
    }
  });
  test("the rope goes down and to the side with the boy who swings on it", () => {
    const lowest = (rows) => { const y = rows.findLastIndex((r) => r.includes("R")); return [y, rows[y].indexOf("R")]; };
    const [rest, left, right] = [I.ropeRows(null), I.ropeRows(-4), I.ropeRows(4)].map(lowest);
    assert.ok(left[0] > rest[0] && right[0] > rest[0] && right[1] - left[1] > 3);
  });
});
