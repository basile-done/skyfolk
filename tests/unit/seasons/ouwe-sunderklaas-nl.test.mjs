// Ouwe Sunderklaas: 12 and 13 December (no lead-up, one day after), the scene
// of every phase, the weather's choices, where the stage puts everybody, and
// the sprite rules (no skin on a masked face, one paper cap).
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
// Every family with its usual condition, and the wind with and without clouds.
const SKIES = [...Object.entries(FAMILIES), ["clear", "windy"], ["cloudy", "windy-variant"]];
const all = [];
for (const part of ["day", "after"]) for (const [family, condition] of SKIES) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx({ part, family, condition, band, phase, rising }));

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
      if (p.indoor) assert.equal(p.lamp, c.phase === "dusk" || c.phase === "night", `the room's lamp: ${c.phase} ${c.family}`);
    }
  });
  test("wind: the board held with both hands and the cap lost, in the evening play alone", () => {
    for (const c of all) {
      const p = I.plan(c), want = p.scene === "playing" && (c.family === "storm" || c.condition.startsWith("windy"));
      assert.deepEqual([p.hold, p.capLost], [want, want], `${p.scene} ${c.condition}`);
    }
    // by name: a windy evening, a cloudy windy one and a storm, at dusk nothing
    for (const c of [{ condition: "windy" }, { family: "cloudy", condition: "windy-variant" }, { family: "storm", condition: "lightning-rainy" }]) {
      const p = I.plan(ctx(c)), d = I.plan(ctx({ ...c, phase: "dusk" }));
      assert.deepEqual([p.hold, p.capLost, d.hold, d.capLost], [true, true, false, false], c.condition);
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

const widthOf = (n) => (I.ART[n].frames[0][0].length + 2) * 2; // a sprite with its outline, px

describe("where everybody stands", () => {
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
  test("rain: the neighbours' umbrellas stand clear of the board", () => {
    for (const [scene, avail, board] of [["playing", 600, "board"], ["playing", 260, "board"], ["playing", 210, "board"], ["children", 300, "kidboard"]]) {
      const L = I.layout(scene, avail, true);
      // the umbrella: 38 px wide, from 4 px into the neighbour's sprite
      assert.ok(Math.max(...L.folk) - widthOf("red") / 2 + 4 + 38 <= L.board - widthOf(board) / 2 + 4, `${scene} ${avail}`);
      assert.ok(Math.min(...L.folk) - widthOf("red") / 2 >= 0, `${scene} ${avail}`);
    }
  });
  test("wind: the same stage with 60 px or more free right of the last player for the cap, no house", () => {
    for (const avail of [268, 300, 340, 600]) for (const wet of [false, true]) {
      const L = I.layout("playing", avail, wet, true, true);
      assert.ok(L.W - L.players.at(-1) - widthOf("old") / 2 >= 60 && L.house === null, `${avail}: ${L.W}`);
    }
  });
  test("no card width gives a stage wider than the card, in any scene and weather; each scene has a least width and every width above it plays", () => {
    for (const scene of new Set([...I.DAY_SCENES, ...I.AFTER_SCENES])) for (const wet of [false, true]) for (const open of [false, true]) for (const gust of [false, true]) {
      let least = null;
      for (let avail = 100; avail <= 700; avail++) {
        const L = I.layout(scene, avail, wet, open, gust);
        assert.ok(L === null ? least === null : L.W <= avail, `${scene} ${avail}: ${L && L.W}`);
        if (L && least === null) least = avail;
      }
      // the bottom edge of a narrow phone (320 px) is wide enough for every scene
      assert.ok(least <= 312, `${scene}: ${least}`);
    }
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
    for (const w of I.PLAYERS) for (const n of [w, `${w}Bare`]) assert.deepEqual([A[n].frames.length, A[n].frames[0][0].length, A[n].frames[0].length], [15, 16, 26], n);
    assert.deepEqual([A.oldNoCap.frames.length, A.oldNoCap.frames[0].length], [15, 26]);
  });
  test("no skin on a masked face (every face is covered), and no dark face", () => {
    for (const [who, rows] of Object.entries(I.MASKS)) {
      assert.ok(!rows.join("").includes("s"), who);
    }
    // the head's own columns and rows, frame by frame (a raised hand beside the head is no skin on the face)
    for (const w of I.PLAYERS) for (const [i, f] of A[w].frames.entries()) {
      const bow = i === I.KF.bow ? 2 : 0;
      assert.ok(!f.slice(6 + bow, 14 + bow).some((r) => r.slice(4, 12).includes("s")), `${w} ${i}`);
      assert.ok(A[`${w}Bare`].frames[i].slice(6 + bow, 14 + bow).some((r) => r.slice(4, 12).includes("s")), `${w} bare ${i}`);
    }
  });
  test("one figure alone wears the tall paper cap", () => {
    const capped = I.PLAYERS.filter((w) => A[w].frames[6].slice(0, 6).join("").replace(/\./g, "").length);
    assert.deepEqual(capped, ["old"]);
    assert.equal(A.oldNoCap.frames[6].slice(0, 6).join("").replace(/\./g, ""), "");
  });
  test("the boards: three painted; the one under a cloth shows no paint, standing or carried", () => {
    assert.equal(A.board.frames.length, 3);
    assert.equal(new Set(A.board.frames.map((f) => f.join(""))).size, 3);
    assert.doesNotMatch(A.covered.frames[0].join(""), /[yrue]/);
    // the carried one, all of it from its near edge on: no paint there, only the bearer's hands
    for (const f of A.laden.frames) {
      const ahead = f.map((r) => r.slice(I.LADEN_BOARD)).join("");
      assert.doesNotMatch(ahead, /[yrue]/);
      assert.match(ahead, /s/);
    }
  });
  test("the covered board keeps the board's flat shape: upright, square top corners, straight sides, on its legs, the frame's corner bare", () => {
    const f = A.covered.frames[0], w = f[0].length;
    assert.ok(f.length > w);
    for (const r of f.slice(0, 11)) assert.doesNotMatch(r, /\./);
    assert.match(f[20], /H/);
    assert.equal(f.at(-1).replace(/\./g, ""), "hh");
    // carried, it is the same picture off the ground
    for (const l of A.laden.frames) for (let y = 0; y < 14; y++) assert.equal(l[y].slice(I.LADEN_BOARD), f[y], `${y}`);
  });
  test("the awning clears the tall cap in every pose, over all the players, in both sizes", () => {
    for (const n of ["awning", "awningSmall"]) {
      const f = A[n].frames[0], w = f[0].length;
      // the lowest row of the canvas and its scallops, counted from the ground (the poles stand at the two ends)
      const last = f.findLastIndex((r) => r.slice(3, w - 3).replace(/\./g, ""));
      const under = f.length - 1 - last;
      for (const s of [...I.PLAYERS, ...I.PLAYERS.map((x) => `${x}Bare`)]) for (const [i, p] of A[s].frames.entries()) {
        const top = p.length - p.findIndex((r) => r.replace(/\./g, ""));
        assert.ok(under >= top + 2, `${n} ${s} ${i}: ${under} ${top}`); // both outlines between them
      }
    }
    for (const [avail, gust] of [[260, false], [600, false], [280, true], [600, true]]) {
      const L = I.layout("playing", avail, true, true, gust), w = widthOf(L.awning.small ? "awningSmall" : "awning");
      for (const x of L.players) assert.ok(x - 14 > L.awning.x && x + 14 < L.awning.x + w, `${avail}: ${x}`);
    }
    const st = I.stageH(I.plan(ctx({ family: "storm", condition: "lightning-rainy" })));
    assert.ok(st >= (A.awning.frames[0].length + 2) * 2, "the stage has the awning's height");
  });
  test("at the window: the evening's box mask, no bare face", () => {
    for (const f of [5, I.HOUSE_DAY + 5]) {
      const rows = A.house.frames[f];
      I.MASKS.box.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") assert.equal(rows[14 + y][11 + x], c); }));
    }
  });
  test("a player has both hands on the board's edge as he carries or braces it", () => {
    for (const w of I.PLAYERS) for (const n of [w, `${w}Bare`]) for (const i of [I.KF.laden, I.KF.laden + 1, I.KF.brace]) {
      const rows = A[n].frames[i].flatMap((r, y) => (r[15] === "s" ? [y] : []));
      assert.deepEqual(rows, [14, 15, 20, 21], `${n} ${i}`);
    }
  });
  test("no sack or bag has paired points on top (nothing like ears)", () => {
    const runs = (r) => r.split(/\.+/).filter(Boolean).length;
    for (const rows of [I.MASKS.sack, I.KIDS.bag.head]) assert.equal(runs(rows[0]), 1);
  });
  test("by day the shut curtain is not lit and shows no shadow", () => {
    const H = A.house.frames;
    for (const f of [1, 2, 7]) assert.doesNotMatch(H[I.HOUSE_DAY + f].slice(13, 25).join(""), /z/);
    assert.deepEqual(H[I.HOUSE_DAY + 1], H[I.HOUSE_DAY + 7]);
  });
  test("all sprite rows are of one width and every colour is in the palette", () => {
    for (const [n, a] of Object.entries(A)) for (const f of a.frames) for (const r of f) {
      assert.equal(r.length, a.frames[0][0].length, n);
      for (const c of r) assert.ok(c === "." || c in a.pal, `${n}: ${c}`);
    }
  });
});
