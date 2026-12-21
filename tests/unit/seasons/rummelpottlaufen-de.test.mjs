// Rummelpottlaufen: 31 December at dusk and after dark only, no lead-up, no
// afterglow, nothing on 1 January; the scene of every phase (the troop
// leaving a shut door in the small hours, none by day), the troop and the houses per phase, the plan in
// every weather, where the troop stands at a house at the left end, the
// middle and the right end of its card in both directions, and the sprite
// rules (masks and no face colour, the pot, the reed, the marks).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "rummelpottlaufen-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dusk", rising: false, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// The six cells: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const all = [];
for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx({ phase, rising, band, ...wx(f) }));

describe("Rummelpottlaufen on the calendar", () => {
  test("2027 to 2031: the day is 31 December alone; nothing on 30 December or 1 January", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 30), null, `${y}`);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0], `${y}`);
      assert.equal(beat(y + 1, 1, 1), null, `${y + 1}`);
    }
  });
  test("the facts: fixed 31 Dec; no lead-up, no afterglow; the day at dusk and at night only; Germany, two regions", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 31]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Schleswig-Holstein", "Lower Saxony"]);
    assert.equal(S.name, "Rummelpottlaufen");
    assert.deepEqual(S.aka, ["Rummelpott", "Maskenlaap", "Hulken"]);
    assert.equal(S.since, "0.3.3");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story: a scene for every cell", () => {
  test("dusk: the door; after dark (the evening): the rounds; the small hours: the troop leaving a shut door; the day: nothing (not due)", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["leaving", "none", "none", "none", "door", "rounds"]);
    for (const c of all.filter((x) => x.phase === "night" && x.rising)) assert.deepEqual([I.plan(c).scene, I.plan(c).houses, I.plan(c).kids], ["leaving", 1, ["pot", "bag", "clap"]], c.family);
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "rounds", "an unknown rising is the evening");
  });
  test("the troop: pot, bag, clapper, and at night after dark a fourth with the pole of lids; one house at dusk, two after dark", () => {
    assert.deepEqual(I.plan(ctx()).kids, ["pot", "bag", "clap"]);
    assert.deepEqual(I.plan(ctx({ phase: "night" })).kids, ["pot", "bag", "clap", "fid"]);
    assert.deepEqual([I.plan(ctx()).houses, I.plan(ctx({ phase: "night" })).houses], [1, 2]);
  });
  test("the pot is rubbed for 1.5 s at least before the song, in every weather", () => {
    for (const c of all) assert.ok(I.plan(c).rub >= 1500, `${c.family}`);
  });
  test("nothing runs backwards: what stands at dusk stands after dark too (the troop and the houses only grow)", () => {
    for (const f of Object.keys(FAMILIES)) {
      const d = I.plan(ctx({ ...wx(f) })), n = I.plan(ctx({ phase: "night", ...wx(f) }));
      assert.ok(n.kids.length >= d.kids.length && n.houses >= d.houses, f);
      for (const k of d.kids) assert.ok(n.kids.includes(k), `${f} ${k}`);
    }
  });
});

describe("weather and temperature", () => {
  test("a storm or exceptional weather: a short round, the door ajar, no fiddle, one house; every other weather the full round", () => {
    for (const c of all.filter((x) => I.plan(x).scene !== "none")) {
      const wild = c.family === "storm" || c.family === "exceptional", p = I.plan(c);
      if (wild) assert.deepEqual([p.hurry, p.door, p.song, p.houses, p.kids.includes("fid")], [true, "ajar", 1800, 1, false], c.family);
      else assert.deepEqual([p.hurry, p.door, p.song], [false, "open", 3000], c.family);
    }
  });
  test("hoods over the masks in rain, storm and exceptional weather; the umbrella (the clapper's) in rain and storm; the wet skin growls in one line", () => {
    for (const c of all) {
      const p = I.plan(c), wet = c.family === "rain" || c.family === "storm";
      assert.equal(p.hood, wet || c.family === "exceptional");
      assert.equal(p.umbrella, wet);
      assert.equal(p.marks, wet ? 2 : 4);
    }
  });
  test("the lamp over the door is lit at dusk and after dark in every weather; the marks fainter in fog alone; the wind drifts the marks", () => {
    for (const c of all.filter((x) => I.plan(x).scene !== "none")) assert.equal(I.plan(c).lamp, true, `${c.family} ${c.phase}`);
    for (const c of all) assert.equal(I.plan(c).faint, c.family === "fog", c.family);
    assert.equal(I.plan(ctx({ ...wx("clear"), condition: "windy" })).windy, true);
    assert.equal(I.plan(ctx()).windy, false);
  });
  test("the plan does not throw in any weather, band or phase", () => {
    for (const c of all) assert.doesNotThrow(() => I.plan(c));
  });
});

describe("where the troop stands", () => {
  const W = [36, 32, 28, 32], DOOR_W = 36;
  const door = (x0) => [x0, x0 + DOOR_W];
  const lo = 58, hi = 390;
  test("never on the house, never on one another, inside the walkable range, in both directions, with the house at the left end, the middle and the right end", () => {
    for (const x0 of [lo, 150, 220, hi - DOOR_W]) for (const pref of [-1, 1]) {
      const L = I.lineUp(lo, hi, door(x0), W, pref);
      assert.ok(L, `door ${x0}, ${pref}`);
      assert.ok(L.n >= 2);
      const boxes = L.xs.map((x, i) => [x - W[i] / 2, x + W[i] / 2]);
      for (const [a, b] of boxes) {
        assert.ok(b <= door(x0)[0] || a >= door(x0)[1], `a child on the house: ${a} ${b} ${door(x0)}`);
        assert.ok(a >= lo - 18 && b <= hi + 18, `off the card: ${a} ${b}`);
      }
      for (let i = 1; i < boxes.length; i++) assert.ok(Math.abs(boxes[i][0] - boxes[i - 1][0]) >= 0 && (L.side < 0 ? boxes[i][1] <= boxes[i - 1][0] : boxes[i][0] >= boxes[i - 1][1]), `children overlap at ${i}`);
      assert.equal(L.face, -L.side, "they face the house");
      assert.ok(L.xs.every((x) => (L.side < 0 ? x < door(x0)[0] : x > door(x0)[1])), "all on one side");
    }
  });
  test("the side it arrives from when that side holds three of the troop; else the side with more room", () => {
    assert.equal(I.lineUp(lo, hi, door(220), W, -1).side, -1);
    assert.equal(I.lineUp(lo, hi, door(220), W, 1).side, 1);
    assert.equal(I.lineUp(lo, hi, door(150), W, -1).side, 1, "two fit on the left, four on the right");
    assert.equal(I.lineUp(lo, hi, door(lo), W, -1).side, 1, "house at the left end: they stand to its right, facing left");
    assert.equal(I.lineUp(lo, hi, door(hi - DOOR_W), W, 1).side, -1, "house at the right end: they stand to its left");
  });
  test("a narrow side takes fewer children; two at least, else no line", () => {
    assert.equal(I.lineUp(lo, 210, door(130), W, 1), null, "no side holds two");
    assert.equal(I.lineUp(lo, 250, door(130), W, -1).n, 2);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts", () => {
    const want = { pot: [16, 17, 15], bag: [14, 17, 15], clap: [12, 17, 15], fid: [14, 17, 15], house: [18, 20, 8], growl: [11, 7, 4], note: [6, 7, 2], sweet: [6, 3, 3] };
    for (const [n, w] of Object.entries(want)) assert.deepEqual(size(n), w, n);
    for (const n of ["pot", "bag", "clap", "fid"]) {
      for (const k of ["Snow", "Hood"]) {
        assert.deepEqual(size(`${n}${k}`), [size(n)[0] + 2, size(n)[1] + 2, size(n)[2]], `${n}${k}`);
        assert.equal(A[`${n}${k}`].ring, false);
      }
    }
    for (const [n, a] of Object.entries(A)) for (const f of a.frames) for (const r of f) assert.equal(r.length, a.frames[0][0].length, n);
  });
  test("every child wears a home-made mask over the whole face: no skin colour on a face, eye holes small, a smile", () => {
    for (const n of ["pot", "bag", "clap", "fid"]) for (const [i, f] of A[n].frames.entries()) {
      const head = f.slice(1, 8).map((r) => r.slice(2, 9));
      assert.ok(!head.join("").includes("s"), `${n} ${i}: skin on the face`);
      const eyes = f[4].split("").filter((c) => c === "k").length;
      assert.ok(eyes >= 2 && eyes <= 3, `${n} ${i}: small eye holes`);
      assert.ok(f.slice(6, 8).join("").split("k").length - 1 >= 2, `${n} ${i}: a smile`);
    }
    const mask = (n) => I.HEADS[{ pot: "cat", bag: "smile", clap: "crown", fid: "beak" }[n]].join("");
    assert.equal(new Set(["pot", "bag", "clap", "fid"].map(mask)).size, 4, "four different masks");
  });
  test("no dark or painted face: no black, brown or red mask fill: only pale card colours (and the eye mask band) on the face rows", () => {
    for (const h of Object.values(I.HEADS)) for (const row of h.slice(3, 8)) assert.doesNotMatch(row.replace(/k/g, ""), /[abdr]/, row.replace(/k/g, "") + " " + h[3]);
  });
  test("the Rummelpott: at least 8 x 7 px, a cream skin band, a straw reed 6 to 8 px above the skin, a hand moving up and down it in three frames", () => {
    const f = A.pot.frames[6], px = (c) => f.flatMap((r, y) => [...r].map((ch, x) => [ch, x, y])).filter(([ch]) => ch === c);
    const clay = px("x"), skin = px("m").filter(([, , y]) => y >= 9);
    const xs = (a) => a.map((p) => p[1]), ys = (a) => a.map((p) => p[2]);
    const potTop = Math.min(...ys(skin)), potBot = Math.max(...ys(clay.concat([["X", 0, 15]])));
    assert.ok(Math.max(...xs(clay.concat(skin))) - Math.min(...xs(clay.concat(skin))) + 1 >= 8);
    assert.ok(potBot - potTop + 1 >= 7);
    const reed = px("z");
    assert.ok(reed.length >= 6 && reed.length <= 8, `reed ${reed.length}`);
    assert.equal(potTop - Math.max(...ys(reed)) - 1, 0, "the reed stands on the skin");
    const hands = [10, 11, 12].map((i) => A.pot.frames[i].flatMap((r, y) => [...r].map((ch, x) => [ch, x, y])).filter(([ch, x]) => ch === "s" && x === 10).map(([, , y]) => y)[0]);
    assert.deepEqual(hands, [4, 6, 8], "the hand goes down the reed");
    assert.equal(new Set(hands).size, 3);
  });
  test("the bag is held open; the pole carries lids; the marks are yellow on cards and cream on dark cards", () => {
    assert.ok(A.bag.frames[9].join("").includes("a"));
    assert.ok(A.fid.frames[6].join("").includes("B"));
    assert.ok(A.growl.frames.every((f) => f.join("").includes("y")) && !A.growlLight.frames.some((f) => f.join("").includes("y")));
    assert.ok(A.note.frames.every((f) => f.join("").includes("y")) && !A.noteLight.frames.some((f) => f.join("").includes("y")));
  });
  test("the house fronts: the open doorway mirrored (5-7 as 2-4), a lit window, the bowl on the step", () => {
    const F = I.HOUSE, flip = (r) => r.slice(0, 3) + [...r.slice(3, 15)].reverse().join("") + r.slice(15);
    for (const f of [2, 3, 4]) F[f].forEach((r, y) => assert.equal(F[f + 3][y], y < 2 ? r : flip(r), `${f} row ${y}`));
    for (const f of F) assert.ok(f.join("").includes("W"));
  });
  test("in rain the hood leaves the reed and the hand on it in sight; the reed's straw stands out from the coat", () => {
    const hood = A.potHood.frames, ringed = (f, y, x) => hood[f][y + 1][x + 1];
    for (const f of [6, 10, 11, 12]) {
      for (let y = 2; y <= 8; y++) assert.equal(ringed(f, y, 11), ".", `the hood over the reed at row ${y}, frame ${f}`);
      for (let y = 2; y <= 9; y++) assert.equal(ringed(f, y, 10), ".", `the hood over the hand's column at row ${y}, frame ${f}`);
    }
    assert.notEqual(I.KIDS.pot.J, "Y", "the coat is not the reed's straw yellow");
    assert.notEqual(I.RP_PAL[I.KIDS.pot.J], I.RP_PAL.z);
  });
  test("the slip frame exists for every child (arms out, the feet apart)", () => {
    for (const n of ["pot", "bag", "clap", "fid"]) assert.notDeepEqual(A[n].frames[I.KF.slip], A[n].frames[I.KF.stand], n);
  });
  test("the sprites are the four children with their snow and hood strips, the house, and the marks", () => {
    const kids = ["pot", "bag", "clap", "fid"];
    assert.deepEqual(Object.keys(A).sort(), [...kids, ...kids.map((k) => `${k}Snow`), ...kids.map((k) => `${k}Hood`), "scarfR", "scarfU", "scarfY", "scarfW", "house", "growl", "growlLight", "note", "noteLight", "sweet"].sort());
  });
});
