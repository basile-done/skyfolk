// Carnaval de Mazatlán (Sinaloa): the six days before Ash Wednesday; which
// sequence plays when; who is crowned and when there is paper on the road;
// the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "carnaval-de-mazatlan-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("the calendar", () => {
  const FIRST = { 2027: [2, 4], 2028: [2, 24], 2029: [2, 8], 2030: [2, 28], 2031: [2, 20] };
  test("2027 to 2031: Thursday to Shrove Tuesday, nothing before or after", () => {
    for (const [y, [m, d]] of Object.entries(FIRST)) {
      const n = T.DAY.num(+y, m, d);
      assert.equal(T.DAY.weekday(n), 4, `${y}: a Thursday`);
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0]);
      assert.equal(T.resolveDate(n - 1, [S]), null);
      const last = T.resolveDate(n + 5, [S]);
      assert.deepEqual([last.part, last.dayIndex], ["day", 5]);
      assert.equal(T.resolveDate(n + 6, [S]), null);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.cultures, ["mexico"]);
    assert.deepEqual(S.region, ["Sinaloa"]);
    assert.equal(S.since, "0.3.7");
    assert.deepEqual(S.aka, ["Carnaval Internacional de Mazatlán"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("the scenes per day and time of day", () => {
    const row = (d) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex: d, phase, rising })).join("+"));
    const E = "promenade-empty", SW = "sweepers", B = "building", W = "band-walk", F = "floats-ready", P = "parade", C = "children";
    assert.deepEqual(row(0), [E, E, B, W, W, `crown-king+${W}`]);
    assert.deepEqual(row(1), [E, SW, B, W, W, `crown-flowers+${W}`]);
    assert.deepEqual(row(2), [E, SW, B, W, W, "crown-queen+bay-night"]);
    assert.deepEqual(row(3), [E, SW, F, P, P, W]);
    assert.deepEqual(row(4), [E, SW, C, C, W, W]);
    assert.deepEqual(row(5), [E, SW, F, P, `${P}+last-tune`, E]);
  });
  test("the first of a pair once, then the later one", () => {
    const c = ctx({ dayIndex: 2, phase: "night" }), p = I.planOf(c, {});
    assert.equal(p.now, "crown-queen");
    assert.equal(I.planOf(c, { [p.key]: true }).now, "bay-night");
  });
  test("deer on Sunday, shell on Tuesday", () => {
    assert.equal(I.planOf(ctx({ dayIndex: 3 })).shape, "deer");
    assert.equal(I.planOf(ctx({ dayIndex: 5 })).shape, "shell");
  });
  test("who is crowned by when", () => {
    const at = (d, phase) => Object.values(I.crowned(ctx({ dayIndex: d, phase }))).map(Number).join("");
    assert.equal(at(0, "dusk"), "0000");
    assert.equal(at(0, "night"), "1000");
    assert.equal(at(1, "night"), "1100");
    assert.equal(at(2, "night"), "1110");
    assert.equal(at(3, "dawn"), "1111");
  });
  test("paper on the road, by the part of the day alone", () => {
    const row = (d, st) => CELLS.map(([phase, rising]) => +I.paperOn(ctx({ dayIndex: d, phase, rising }), st)).join("");
    assert.equal(row(0), "000000"); // none before the King is crowned
    assert.equal(row(0, { paper: true }), "000001");
    assert.equal(row(0, { "seen0-5": true }), "000001");
    for (const d of [1, 2, 3, 5]) { assert.equal(row(d), "110111", `day ${d}`); assert.equal(row(d, { swept: true }), "100111", `day ${d}, swept`); }
    assert.equal(row(4), "110011"); // the children's day: the banda comes at dusk
  });
  test("the weather's marks", () => {
    assert.equal(I.planOf(ctx({ family: "storm", condition: "lightning" })).storm, true);
    assert.equal(I.planOf(ctx({ family: "rain", condition: "rainy" })).rain, true);
    assert.equal(I.planOf(ctx({ condition: "windy" })).wind, true);
    assert.equal(I.planOf(ctx({ band: "hot" })).hot, true);
    assert.equal(I.planOf(ctx({ family: "snow" })).cold, true);
  });
});

describe("the sprites", () => {
  test("every person has every frame on one grid; nobody is masked; no figure burns", () => {
    for (const [who, o] of Object.entries(I.PEOPLE)) {
      const f = I.ART[who].frames;
      assert.equal(f.length, o.folk ? 30 : 25, who);
      assert.ok(f.every((x) => x.length === 24 && x.every((row) => row.length === 18)), who);
      assert.ok(!("mask" in o), who);
      // two eyes and a mouth on the standing face
      const face = f[4].join("\n");
      assert.ok(face.includes("x") && face.includes("k"), who);
    }
  });
  const width = (row) => row.replace(/^\.+|\.+$/g, "").length;
  test("the King of Joy is round: wider than any other man, in every pose (from behind his cape hangs over it)", () => {
    const suit = (who, k) => Math.max(...I.ART[who].frames[k].slice(12, 18).map((row) => [...row].filter((c) => "RQY".includes(c)).length));
    for (const k of Object.keys(I.ART.king.frames)) if (+k !== 18) assert.ok(suit("king", k) >= 10, `frame ${k}`);
    const body = (who) => width(I.figure({ ...I.PEOPLE[who], cape: null }, 4)[16]);
    assert.ok(body("king") >= body("winner") + 4);
  });
  test("the crown is in the rider's two hands from the cushion to the head", () => {
    for (const hat of ["king", "floral", "queen"]) {
      const f = I.setterArt(hat), gold = (k) => f[k].flatMap((row, y) => [...row].flatMap((c, x) => (c === "Y" && x > 25 && y < 14 ? [[x, y]] : [])));
      for (const k of [6, 7, 8]) { // off the cushion: gold, with a hand on each side of it
        const g = gold(k), x0 = Math.min(...g.map((p) => p[0])), x1 = Math.max(...g.map((p) => p[0])), ys = g.map((p) => p[1]);
        const hand = (from, to) => f[k].some((row, y) => y >= Math.min(...ys) && y <= Math.max(...ys) + 2 && row.slice(from, to).includes("s"));
        assert.ok(hand(x0 - 3, x0) && hand(x1 + 1, x1 + 4), `${hat} ${k}`);
      }
      assert.equal(gold(9).length, 0, hat); // the hands are back, the crown is not
    }
  });
  const at = (row, set) => [...row].flatMap((c, x) => (set.includes(c) ? [x] : []));
  test("the King seated: two feet under two knees, and the chair shows round him", () => {
    for (const k of [11, 19, 20]) {
      const feet = at(I.ART.king.frames[k][23], "k");
      assert.ok(feet.filter((x) => x < 8).length === 3 && feet.filter((x) => x > 9).length === 3, `frame ${k}: ${feet}`);
    }
    const stage = I.ART.stage.frames[2], king = I.ART.king.frames[11]; // the King's grid lies 3 cells in, 3 down
    const free = (from, to) => stage.slice(10, 27).flatMap((row, y) => [...row].filter((c, x) => x >= from && x < to && "DQA".includes(c) && ((king[y + 7] || "")[x - 3] || ".") === ".")).length;
    assert.ok(free(3, 12) >= 12 && free(12, 21) >= 12, `${free(3, 12)} ${free(12, 21)}`);
  });
  test("under a shared umbrella they stand: two feet on the wall, and a toe that taps", () => {
    for (const who of ["folkA", "folkC"]) {
      const f = I.ART[who].frames;
      for (const k of [25, 26, 27]) assert.deepEqual(f[k].slice(18), f[4].slice(18), `${who} ${k}: the legs of the dry scene`);
      assert.ok(at(f[28][23], "k").length === 3 && at(f[28][22], "k").length === 3, `${who}: one foot lifted`);
    }
    for (const who of ["folkB", "folkD"]) for (const k of [25, 26, 27, 28]) assert.deepEqual(I.ART[who].frames[k].slice(18, 22), I.ART[who].frames[4].slice(18, 22), `${who} ${k}`);
  });
  test("a bow is one body: the head at the shoulders, no lower than the knees, the feet on the ground", () => {
    for (const who of ["king", "kingBare", "winner", "riderA", "kid0", "kid2"]) for (const k of [9, 10]) {
      const f = I.ART[who].frames[k], kid = who.startsWith("kid"), seen = new Set(), todo = [[23, f[23].search(/[^.]/)]];
      while (todo.length) { const [y, x] = todo.pop(), id = y * 18 + x; if (seen.has(id) || !f[y] || (f[y][x] || ".") === ".") continue; seen.add(id); for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) todo.push([y + i, x + j]); }
      assert.equal(seen.size, f.join("").replace(/\./g, "").length, `${who} ${k}: in one piece`);
      const mouth = f.findIndex((row) => row.includes("xx"));
      assert.ok(mouth > 0 && mouth <= (kid ? 20 : 18), `${who} ${k}: the mouth on row ${mouth}`);
    }
  });
  test("a clear cape is an outline: it covers next to nothing of the clothes", () => {
    for (const [cape, who] of [["capeQueen", "queen"], ["capeRider", "riderB"], ["capeTuba", "tuba"], ["capeDrum", "drum"], ["capeBoy", "boy"]]) for (const k of [0, 4, 5]) {
      const c = I.ART[cape].frames[k], f = I.ART[who].frames[k];
      let body = 0, hidden = 0;
      f.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") { body++; if (c[y + 1][x + 1] !== ".") hidden++; } }));
      assert.ok(hidden < body * 0.08, `${cape} ${k}: ${hidden} of ${body}`);
      assert.ok(c.join("").replace(/\./g, "").length > 20, cape);
    }
  });
  test("Thursday morning: the arch stands from the start, its two ends loose, beside the posts", () => {
    assert.equal(I.planOf(ctx({ phase: "morning", rising: true })).arch, 1);
    assert.equal(I.planOf(ctx({ dayIndex: 1, phase: "morning", rising: true })).arch, 3);
    const green = (f, x) => I.ART.stage.frames[f].filter((row) => row[x] === "e").length;
    for (const x of [4, 37]) assert.ok(green(1, x) >= 7 && green(2, x) <= 2);
    const bare = (f) => [...I.ART.stage.frames[f].slice(0, 9).join("")].filter((c) => c === "A").length;
    assert.ok(bare(1) > 15 && bare(2) < 5); // half of it is bare wood still
  });
  test("the empty cushion is four rows high", () => {
    const rows = (f) => f.filter((row) => /[PS]{8}/.test(row)).length;
    assert.ok(rows(I.ART.bearer.frames[12]) >= 4);
    for (const k of [9, 10, 11]) assert.ok(rows(I.setterArt("king")[k]) >= 4);
  });
  test("the gull's eye and beak fit between two points of the crown", () => {
    const g = I.ART.gull.frames[3], c = I.ART.crown.frames[0], y = 5, eye = g[y].indexOf("k");
    for (const x of [eye, eye + 1, eye + 2]) assert.equal(c[y - 4][x - 7], "."); // the crown's first column is the gull's eighth
  });
  test("the road curves: deeper in the middle", () => {
    assert.ok(I.roadAt(0.5) > I.roadAt(0) + 4);
  });
});
