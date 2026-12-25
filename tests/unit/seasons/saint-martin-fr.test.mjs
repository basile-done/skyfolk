// La Saint-Martin: the day before (9 November) and the day (10 November), no
// afterglow and nothing on the 11th; the scene of every part and time of day,
// the plan in every weather, and the sprite rules (the beet lantern, the
// donkey, the bun; no saint, no paper lantern, no horse or goose).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "saint-martin-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "cool", phase: "dusk", rising: false, dark: false, ...extra });
// the six cells: small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("La Saint-Martin on the calendar", () => {
  test("2027 to 2031: 9 Nov the day before, 10 Nov the day; nothing on 8 or 11 Nov", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 8), null, `${y}`);
      assert.deepEqual(beat(y, 11, 9), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 10), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 11, 11), null, `${y}`);
    }
  });
  test("the facts: fixed 10 Nov, one day before, none after; France, Hauts-de-France, snow caps", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 11, 10]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Hauts-de-France"]);
    assert.equal(S.name, "La Saint-Martin");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks both parts", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part]; };
    for (const p of ["lead", "day"]) assert.deepEqual(pick(`${ID}:${p}`), [ID, p]);
  });
});

describe("the scenes", () => {
  test("the day before: beets, carving by day, the windowsill after dark", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx("lead", { phase, rising }))), ["beets", "carving", "carving", "carving", "windowsill", "windowsill"]);
  });
  test("the day: the lantern on the sill in the small hours, the row by daylight, the walk at dusk and at night", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx("day", { phase, rising }))), ["sill", "row", "row", "row", "walk", "walk"]);
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: null })), "walk", "an unknown rising is the evening");
  });
  test("the beet is a stage further each phase of the day before", () => {
    assert.deepEqual(["dawn", "morning", "afternoon"].map((phase) => I.plan(ctx("lead", { phase })).carve), [[0, 1], [1, 2], [2, 3]]);
    assert.equal(I.plan(ctx("lead", { phase: "morning" })).indoor, true);
    assert.equal(I.plan(ctx("day")).indoor, false);
  });
});

describe("weather", () => {
  test("every part, weather, band and time of day has a scene and a plan", () => {
    for (const part of ["lead", "day", "after"]) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx(part, { family, condition, band, phase, rising }));
      assert.equal(typeof p.scene, "string");
      assert.equal(p.hood, p.scene !== "carving" && ["rain", "storm", "exceptional"].includes(family));
      assert.equal(p.snow, family === "snow");
    }
  });
  test("wind: a hand round the lanterns and the grass leans; storm and exceptional: hurry, no search; fog: soft discs and a second search, both rounds quicker", () => {
    const windy = I.plan(ctx("day", { condition: "windy", family: "cloudy" }));
    assert.deepEqual([windy.shield, windy.lean], [true, true]);
    assert.deepEqual([I.plan(ctx("day")).shield, I.plan(ctx("day")).lean], [false, false]);
    for (const family of ["storm", "exceptional"]) assert.deepEqual([I.plan(ctx("day", { family })).hurry, I.plan(ctx("day", { family })).search], [true, 0]);
    const fog = I.plan(ctx("day", { family: "fog" })), clear = I.plan(ctx("day"));
    assert.equal(fog.search, clear.search + 1);
    assert.ok(fog.pace < clear.pace);
    assert.ok(fog.glow.size > clear.glow.size && fog.glow.op < clear.glow.op);
  });
  test("indoors nobody hurries, slips or wears a hood, whatever the weather", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of ["dawn", "morning", "afternoon"]) {
      const p = I.plan(ctx("lead", { family, condition, band, phase }));
      assert.deepEqual([p.hurry, p.slip, p.hood], [false, false, false], `${family} ${band}`);
    }
    assert.equal(I.plan(ctx("lead", { family: "storm" })).hurry, true, "outside at the window");
  });
  test("a slip on ice outside when it is freezing and dry, never in snow or milder", () => {
    assert.equal(I.plan(ctx("day", { band: "freezing" })).slip, true);
    assert.equal(I.plan(ctx("day", { band: "freezing", family: "snow", condition: "snowy" })).slip, false);
    assert.equal(I.plan(ctx("day", { band: "cold" })).slip, false);
  });
});

describe("places", () => {
  test("whatever the room, two or three children, the donkey and the neighbour each stand on a place of their own", () => {
    const seen = new Set();
    for (let room = 0; room <= 700; room++) {
      const at = I.placesOf(room);
      if (!at) { seen.add("none"); continue; }
      const xs = [at.donkey, ...at.kids, at.neighbour].sort((a, b) => a - b);
      assert.ok(at.kids.length >= 2 && xs.every((x) => x <= room), `${room}: ${xs}`);
      assert.ok(xs.every((x, i) => !i || x - xs[i - 1] >= 38), `${room}: ${xs}`);
      assert.equal(at.kids[0] - at.donkey, I.LEAD, "the first child is the lead rope's length from the donkey");
      seen.add(`${at.kids.length}, donkey ${at.donkey}`);
    }
    assert.deepEqual([...seen], ["none", "2, donkey 28", "2, donkey 58", "3, donkey 58"]);
  });
  test("setting off for home, whoever is in front is well ahead before the next one starts, at any speed", () => {
    for (const from of [[-116, -156, -200, -248], [-86, -124, -162]].map((l) => l.reverse().map((x) => -x))) for (const speed of [64, 96]) {
      const t = I.setOff(from, speed);
      assert.equal(t[0], 0, "the furthest along goes at once");
      for (let i = 1; i < t.length; i++) assert.ok(from[i - 1] - from[i] + ((t[i] - t[i - 1]) / 1000) * speed >= I.APART - 1e-6, `${speed}: ${t}`);
    }
    // a lantern held in the hand behind reaches 38 px back, a bun or a basket 22 px forward
    assert.ok(I.APART >= 38 + 22);
  });
  test("a street is the card and its neighbours in the same row, small gaps only", () => {
    const c = (el, l, r, top) => ({ el, l, r, top });
    const cards = [c("a", 16, 162, 251), c("b", 170, 316, 251), c("c", 332, 478, 252), c("far", 520, 640, 251), c("low", 170, 316, 349)];
    const s = I.streetOf(cards, "b");
    assert.deepEqual([s.l, s.r, s.y, s.cards.map((k) => k.el).sort().join()], [28, 466, 251, "a,b,c"]);
    assert.deepEqual([I.streetOf(cards, "low").l, I.streetOf(cards, "low").r], [182, 304]);
    assert.equal(I.streetOf(cards, "none"), null);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes; strips on the ringed grid of their figure", () => {
    assert.deepEqual(size("donkey"), [30, 25, 9]);
    assert.deepEqual(size("bun"), [5, 3, 2]);
    assert.deepEqual(size("dune"), [44, 25, 2]);
    for (const n of [0, 1, 2]) {
      assert.deepEqual(size(`lantern${n}`), [14, 14, 8]);
      for (const [body, strip] of [[`kid${n}`, `hood${n}`], [`free${n}`, `freeHood${n}`], [`kid${n}`, "kidSnow"], [`free${n}`, "freeSnow"]]) {
        const [w, h, f] = size(body);
        assert.deepEqual(size(strip), [w + 2, h + 2, f], strip);
        assert.equal(A[strip].ring, false);
      }
    }
  });
  test("every frame of a sprite has one size, and every colour is in its palette", () => {
    for (const [n, a] of Object.entries(A)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, n);
      for (const r of f) { assert.equal(r.length, a.frames[0][0].length, n); for (const c of r) if (c !== ".") assert.ok(c === "o" || a.pal[c], `${n}: ${c}`); }
    }
  });
  test("the lantern is a beet: leaves on top, a root below, lit cuts, a different cut each", () => {
    for (const [i, f] of A.lantern0.frames.entries()) {
      assert.match(f[0], /e/);
      if (i < I.KINDS.length) assert.match(f[13], /l/);
      assert.ok(f.join("").includes("F"));
      assert.ok(f.join("").includes("M") && f.join("").includes("H"));
    }
    assert.equal(new Set(A.lantern0.frames.map((f) => f.join(""))).size, 8);
  });
  test("no cut reads as a letter: each is the same from both sides and none is open to one side or made of strokes", () => {
    assert.deepEqual(I.KINDS, ["star", "heart", "diamond", "window"]);
    for (const [k, cut] of Object.entries(I.CUTS)) {
      const on = new Set(cut.map(String));
      assert.ok(cut.every(([x, y]) => on.has(String([10 - x, y]))), `${k}: a mirror image of itself`);
      assert.ok(cut.length >= 11, `${k}: a solid shape`);
    }
  });
  test("the whole beets of the day before have their leaves on", () => {
    const [f] = A.beets.frames;
    assert.ok(f.slice(0, 5).join("").replace(/[^eJ]/g, "").length > 60);
  });
  test("the donkey is grey with two long ears and nothing on its back", () => {
    for (const f of A.donkey.frames) assert.doesNotMatch(f.join(""), /[rubyv]/);
    const stand = A.donkey.frames[I.DK.stand], tip = stand.findIndex((r) => /[^.]/.test(r));
    assert.equal(stand[tip].replace(/\./g, ""), "kk", "the two ear tips are its highest point");
    const ear = stand[tip].indexOf("k");
    assert.ok([1, 2, 3, 4, 5].every((y) => stand[tip + y][ear] === "D"), "ears at least six px long");
  });
  test("lying low the donkey is hidden by the dune; with its head up only the ears show over it", () => {
    const top = (f) => f.length - f.findIndex((r) => /[^.]/.test(r)); // px above the ground
    const dune = A.dune.frames[0], crest = dune.length - dune.findIndex((r) => r[22] === "T");
    assert.ok(top(A.donkey.frames[I.DK.low]) < crest);
    const over = top(A.donkey.frames[I.DK.peek]) - crest;
    assert.ok(over >= 4 && over <= 7, `${over}`);
  });
  test("the arm round the lantern in wind is a sleeve of the child's coat, under the beet, with an open hand on the far side; no cut is covered", () => {
    for (const [i, f] of I.HELD.slice(I.KINDS.length).entries()) {
      assert.ok(f.slice(0, 10).every((r) => !r.includes("Q")), "the sleeve stays below the light");
      assert.equal((f.join("").match(/F/g) || []).length, (I.HELD[i].join("").match(/F/g) || []).length);
      assert.ok((f.join("").match(/Q/g) || []).length >= 15, "the sleeve");
      assert.match(f[7], /s\.?$/, "the hand on the far side");
    }
    for (const f of I.HELD.slice(0, I.KINDS.length)) assert.doesNotMatch(f.join(""), /Q/);
  });
  test("carving, the knife's tip reaches the last column of the child's frame, where the beet stands", () => {
    for (const f of [...I.KF.carve, ...I.KF.hollow]) assert.ok(I.FREE[f].some((r) => r[15] === "w"), `frame ${f}`);
  });
  test("the bun is smaller than a child's head", () => {
    const head = I.KID[I.KF.stand].slice(4, 7).map((r) => r.replace(/\./g, "").length); // the rows of the face
    assert.ok(I.BUN[0][0].length < Math.max(...head) && I.BUN[0].length <= 3);
    const px = (f) => f.join("").replace(/\./g, "").length;
    assert.ok(px(I.BUN[1]) < px(I.BUN[0]), "bitten");
  });
  test("no saint, rider, paper lantern, horse, goose or flame among the sprites", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /saint|martin|bishop|soldier|cloak|rider|horse|goose|paper|fire|candle|flag/i);
  });
});
