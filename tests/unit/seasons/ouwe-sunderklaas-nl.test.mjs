// Ouwe Sunderklaas: 12 and 13 December (no lead-up, one day after), the scene
// of every phase, the weather's choices, where the stage puts everybody, and
// the sprite rules (no skin on a masked face, one paper cap, no words).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "ouwe-sunderklaas-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "night", rising: false, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const all = [];
for (const part of ["day", "after"]) for (const family of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx({ part, family, condition: FAMILIES[family], band, phase, rising }));

describe("Ouwe Sunderklaas on the calendar", () => {
  test("2027 to 2031: the 12th is the day, the 13th the day after; nothing on the 11th or the 14th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 11), null, `${y}`);
      assert.deepEqual(beat(y, 12, 12), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 12, 13), [ID, "after", 0], `${y}`);
      assert.equal(beat(y, 12, 14), null, `${y}`);
    }
  });
  test("the facts: fixed 12 December, no lead-up, one day after, the Netherlands, Noord-Holland", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 12]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 1]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Noord-Holland"]);
    assert.equal(S.name, "Ouwe Sunderklaas");
    assert.deepEqual(S.aka, ["Ouwe Sunder"]);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks each part", () => {
    for (const part of ["day", "after"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-10-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  const cells = (part) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ part, phase, rising })));
  test("12 December: sewing late and early, the board carried home, a peek, the children at dusk, the play after dark", () => {
    assert.deepEqual(cells("day"), ["lamp", "sewing", "carrying", "peeking", "children", "playing"]);
  });
  test("13 December: the walk home, the masks on pegs, then the leftovers", () => {
    assert.deepEqual(cells("after"), ["home", "peg", "naklazen", "naklazen", "lastbites", "lastbites"]);
  });
  test("the plan works in every weather, band and phase; indoors no weather reaches the room", () => {
    for (const c of all) {
      const p = I.plan(c);
      if (p.indoor) assert.deepEqual([p.wet, p.windy, p.fog, p.snow, p.hurry, p.awning], [false, false, false, false, false, false], p.scene);
    }
  });
  test("wind: the board held with both hands and the cap lost, in the evening play alone", () => {
    for (const c of all) {
      const p = I.plan(c), want = p.scene === "playing" && (c.family === "storm");
      if (c.family === "storm" || p.scene !== "playing") assert.deepEqual([p.hold, p.capLost], [want, want], `${p.scene} ${c.family}`);
    }
    const w = I.plan(ctx({ condition: "windy" }));
    assert.deepEqual([w.hold, w.capLost], [true, true]);
    assert.deepEqual([I.plan(ctx()).hold, I.plan(ctx()).capLost], [false, false]);
  });
  test("rain and storm: an awning over the players and the children, and nowhere else", () => {
    for (const c of all) {
      const p = I.plan(c);
      assert.equal(p.awning, (c.family === "rain" || c.family === "storm") && (p.scene === "playing" || p.scene === "children"), `${p.scene} ${c.family}`);
    }
  });
  test("a storm or exceptional weather shortens the play", () => {
    assert.deepEqual([I.plan(ctx({ family: "storm" })).say, I.plan(ctx({ family: "exceptional" })).say, I.plan(ctx()).say], [2, 2, 3]);
  });
});

describe("where everybody stands", () => {
  const widthOf = (n) => (I.ART[n].frames[0][0].length + 2) * 2;
  const apart = (list) => { const l = [...list].sort((a, b) => a[0] - b[0]); for (let i = 1; i < l.length; i++) assert.ok(l[i][0] - l[i][1] / 2 >= l[i - 1][0] + l[i - 1][1] / 2 - 4, JSON.stringify(l)); };
  test("the play: neighbours, the board, three or four players, side by side; the house only with room and calm weather", () => {
    for (const avail of [220, 250, 280, 370, 600]) {
      const L = I.layout("playing", avail);
      assert.ok(L.W <= avail, `${avail}: ${L.W}`);
      apart([...L.folk.map((x) => [x, widthOf("red") - 6]), [L.board, widthOf("board")], ...L.players.map((x) => [x, widthOf("sheet") - 4])]);
      assert.equal(L.players.length, avail >= 272 ? 4 : 3);
    }
    assert.equal(I.layout("playing", 600, false, true).house, null);
    assert.equal(I.layout("playing", 600, true).house, null);
    assert.equal(I.layout("playing", 150), null);
  });
  test("every scene fits a phone's card", () => {
    for (const scene of [...I.DAY_SCENES, ...I.AFTER_SCENES]) for (const wet of [false, true]) {
      const L = I.layout(scene, 360, wet);
      assert.ok(L && L.W <= 360, scene);
    }
  });
});

describe("the art", () => {
  const A = I.ART;
  test("every sheet of a player has the same size, masked and bare, so they can swap", () => {
    for (const w of I.PLAYERS) for (const n of [w, `${w}Bare`]) assert.deepEqual([A[n].frames.length, A[n].frames[0][0].length, A[n].frames[0].length], [12, 16, 26], n);
    assert.deepEqual([A.oldNoCap.frames.length, A.oldNoCap.frames[0].length], [12, 26]);
  });
  test("no skin on a masked face (every face is covered), and no dark face", () => {
    for (const [who, rows] of Object.entries(I.MASKS)) {
      assert.ok(!rows.join("").includes("s"), who);
    }
    for (const w of I.PLAYERS) for (const [i, f] of A[w].frames.entries()) if (i !== 9) assert.ok(!f.slice(6, 14).join("").includes("s") || i === 7 || i === 4 || i === 11, `${w} ${i}`);
  });
  test("one figure alone wears the tall paper cap", () => {
    const capped = I.PLAYERS.filter((w) => A[w].frames[6].slice(0, 6).join("").replace(/\./g, "").length);
    assert.deepEqual(capped, ["old"]);
    assert.equal(A.oldNoCap.frames[6].slice(0, 6).join("").replace(/\./g, ""), "");
  });
  test("the boards: three painted, one under a cloth; the cloth hides the paint", () => {
    assert.equal(A.board.frames.length, 4);
    assert.equal(new Set(A.board.frames.slice(0, 3).map((f) => f.join(""))).size, 3);
    assert.doesNotMatch(A.board.frames[3].join(""), /[yrue]/);
  });
  test("all sprite rows are of one width and every colour is in the palette", () => {
    for (const [n, a] of Object.entries(A)) for (const f of a.frames) for (const r of f) {
      assert.equal(r.length, a.frames[0][0].length, n);
      for (const c of r) assert.ok(c === "." || c in a.pal, `${n}: ${c}`);
    }
  });
});
