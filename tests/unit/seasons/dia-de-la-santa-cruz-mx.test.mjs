// Día de la Santa Cruz: 3 May; which scene plays in which time of day, the
// weather's choices, where things stand, the cross and the cast's sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "dia-de-la-santa-cruz-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 22, phase: "morning", rising: true, lastPhase: "night", ...extra });

describe("on the calendar", () => {
  test("3 May 2027 to 2031, and no day beside it", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 5, 3), [ID, "day"]);
      assert.equal(beat(y, 5, 2), null);
      assert.equal(beat(y, 5, 4), null);
    }
  });
  test("nationwide, Mexico, no lead and no afterglow, the builders' name", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.region, S.cultures, S.since, S.aka], [["nationwide"], ["mexico"], "0.3.7", ["Día del Albañil"]]);
  });
});

describe("the story", () => {
  const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  test("the scenes of each time of day", () => {
    const lists = CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })));
    assert.deepEqual(lists, [["site-night"], ["work"], ["make", "raise"], ["meal", "look-up"], ["go"], ["site-night"]]);
    for (const l of lists) for (const s of l) assert.equal(typeof I.SCENES[s], "function", s);
  });
  test("the morning makes the cross once and then raises it; the afternoon takes turns", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.pickScene(ctx(), n)), ["make", "raise", "raise", "raise"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.pickScene(ctx({ phase: "afternoon", rising: false }), n)), ["meal", "look-up", "meal", "look-up"]);
  });
  test("the cross that stays on the building: none before the afternoon, low in a storm", () => {
    const at = (phase, rising, more) => I.planOf(ctx({ phase, rising, ...more })).cross;
    assert.deepEqual(CELLS.map(([p, r]) => at(p, r)), [null, null, null, "high", "high", "high"]);
    assert.equal(at("afternoon", false, { family: "storm", condition: "lightning-rainy" }), "low");
  });
  test("the walls are lower before the morning", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).walls), ["low", "low", "full", "full", "full", "full"]);
  });
  test("the weather's clothes, and no umbrella in any", () => {
    const wear = (extra) => I.planOf(ctx(extra)).wear;
    assert.deepEqual([wear(), wear({ family: "rain" }), wear({ family: "storm" }), wear({ family: "snow" }), wear({ band: "cold", temperature: 3 })], ["work", "hood", "hood", "snow", "jacket"]);
    assert.ok(I.planOf(ctx({ temperature: 29, band: "warm" })).hot);
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
});

describe("the stage", () => {
  test("the highest corner keeps the cross under the strip and grows with the room", () => {
    for (const room of [72, 100, 130, 200]) for (const W of [230, 370]) {
      const L = I.layout(W >= 280 ? "wide" : "mid", W, room);
      assert.ok(L.H + 38 <= room || L.H === 28, `${room}: ${L.H}`);
      assert.ok(L.H >= L.low);
      // the ladder's slope can be climbed: between 45 and 80 degrees
      assert.ok(L.crossX + 18 <= L.Cx + 6 && L.crossX - 18 > 0, "the cross on the highest wall");
      // the foreman beyond the ladder's foot is still on the card
      assert.ok(L.Cx + L.dx + 1 + 17 + 9 <= W, `${W}: ${L.dx}`);
      const deg = (Math.atan((L.H + 4) / L.dx) * 180) / Math.PI;
      assert.ok(deg >= 45 && deg <= 80, `${room}: ${deg}`);
    }
  });
  // every width and weather: [name, layout]
  const ALL = [];
  for (const [w, P] of Object.entries({ dry: {}, storm: { storm: true }, hot: { hot: true } })) {
    for (let W = 180; W <= 380; W += 2) for (const room of [72, 100, 130, 200]) ALL.push([`${w} ${W} ${room}`, I.layout(W >= 280 ? "wide" : "mid", W, room, P), P]);
    for (const W of [320, 350, 360, 390, 412, 500]) ALL.push([`${w} bottom ${W}`, I.layout("bottom", W, 200, P), P]);
  }
  test("five men in a row on a phone's bottom edge, the dog at the end, all on the screen", () => {
    for (const W of [360, 390, 412]) {
      const L = I.layout("bottom", W, 200), xs = [L.boss, ...Object.values(L.seats)];
      assert.equal(xs.length, 5);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 30);
      assert.ok(L.dog > Math.max(...xs) && L.dog + 15 <= W);
      assert.ok(L.crossX === L.stack && L.make - 94 >= 9, "the cross on the stack, room for the crew");
    }
  });
  test("the stack, the heap, the barrow and the sleeping dog stand apart, on the stage", () => {
    for (const [name, L] of ALL) {
      const at = Object.entries(L.solid).filter(([k]) => !(k === "dog" && L.heap != null)).map(([, e]) => e).sort((a, b) => a[0] - b[0]);
      for (let i = 1; i < at.length; i++) assert.ok(at[i][0] >= at[i - 1][1], `${name}: ${JSON.stringify(L.solid)}`);
      assert.ok(at[0][0] >= 0 && at[at.length - 1][1] <= L.W, name);
    }
  });
  test("nobody's place is in one of them, in any scene, width or weather", () => {
    // a foot reaches 8 px forward and 4 px back of a figure's middle
    for (const [name, L, P] of ALL) {
      const s = L.stack, bottom = L.kind === "bottom", mid = L.kind === "mid", awake = new Set(["dog"]);
      const free = (what, x, d, but = new Set()) => {
        for (const [k, [a, b]] of Object.entries(L.solid)) if (!but.has(k)) assert.ok(d > 0 ? x + 8 <= a || x - 4 >= b : x + 4 <= a || x - 8 >= b, `${name}: ${what} at ${x} in the ${k} ${a} to ${b}`);
      };
      for (const back of mid ? [23, 34, 64] : [23, 34, 64, 94]) free("make", L.make - back, 1);
      free("make", L.make + 23, -1);
      for (const x of L.go) { free("go", x, 1); free("go", x, -1); }
      for (const x of [L.boss, ...Object.values(L.seats)]) free("meal", x, x < L.B ? 1 : -1, awake);
      const low = P.storm || bottom;
      L.watch.forEach((x) => free("raise", x, low ? -1 : 1));
      assert.ok(L.watch.length >= 1, name);
      if (low) { const X = bottom ? L.crossX : 62; free("raise", X - 34, 1); free("raise", X + 34, -1); }
      else { const foot = L.Cx - 4 + L.dx + 5; free("raise", foot - 3, -1, L.noStack ? new Set(["stack"]) : undefined); free("raise", foot + 21, -1); assert.ok(foot + 21 + 9 <= L.W, name); }
    }
  });
  test("a way past one of them goes round it at the front of the ground", () => {
    const deep = (pts, x) => { for (let i = 1; i < pts.length; i++) { const [p, q] = [pts[i - 1], pts[i]]; if (Math.min(p[0], q[0]) <= x && Math.max(p[0], q[0]) >= x && p[0] !== q[0]) return p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0]); } return pts[pts.length - 1][1]; };
    for (const [name, L] of ALL) {
      const blocks = Object.values(L.solid);
      for (const [from, to] of [[14, L.W - 14], [L.W - 14, 14], [L.stack - 23, L.W - 14], [L.stack + 23, 14]]) {
        const inside = blocks.some(([a, b]) => from > a - 10 && from < b + 10);
        const pts = I.wayOf(blocks, from, inside ? -I.LANE : 0, to);
        assert.deepEqual(pts[pts.length - 1][0], to);
        for (let x = Math.min(from, to) + 1; x < Math.max(from, to); x++) if (blocks.some(([a, b]) => x > a - 8 && x < b + 8)) assert.ok(deep(pts, x) <= -I.LANE + 2, `${name}: ${from} to ${to} at ${x}: ${deep(pts, x)} ${JSON.stringify(pts)}`);
      }
      assert.deepEqual(I.wayOf([[50, 60]], 80, 0, 100), [[80, 0], [100, 0]]);
    }
  });
  test("those who sit apart by a body, on a card of any width", () => {
    for (const [name, L] of ALL) {
      const xs = [L.boss, ...Object.values(L.seats)].sort((a, b) => a - b);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 30, name);
      assert.ok(xs[0] >= 16 && xs[xs.length - 1] <= L.W - 15, `${name}: ${xs}`);
    }
  });
});

describe("the eyes on the cross", () => {
  test("whoever looks up has his head thrown back: eyes higher than in any other pose, the throat bare", () => {
    const names = Object.keys(I.SC_POSES), eye = (f) => f.findIndex((r) => /k.k/.test(r.slice(6, 14)));
    for (const who of Object.keys(I.SC_CAST)) for (const wear of ["work", "jacket", "hood", "snow"]) {
      const fr = I.ART[`${who}-${wear}`].frames, at = (p) => fr[names.indexOf(p)];
      for (const p of ["up", "off", "off2", "holdUp", "hold2Up", "reachUp", "climbUp"]) {
        assert.ok(eye(at(p)) <= eye(at("stand")) - 2, `${who} ${wear} ${p}`);
        assert.ok(/SS/.test(at(p)[10]), `${who} ${wear} ${p}: the throat`);
      }
    }
  });
});

describe("the sprites", () => {
  const cells = (rows, ch) => rows.flatMap((r, y) => [...r].map((c, x) => [x, y, c])).filter(([, , c]) => (ch ? c === ch : c !== "."));
  test("the bare cross is two plain laths and nothing else", () => {
    const bare = I.CROSSES[0];
    assert.deepEqual([...new Set(cells(bare).map(([, , c]) => c))].sort(), ["W", "o"]);
    const cols = new Set(cells(bare).filter(([, y, c]) => y > 10 && c === "W").map(([x]) => x));
    assert.deepEqual([...cols], [8, 9]);
  });
  test("dressed step by step, with four strips at the end", () => {
    const n = [0, 1, 2, 3, 4, 5].map((d) => cells(I.CROSSES[d * 3]).filter(([, , c]) => c !== "W" && c !== "o").length);
    for (let i = 1; i < 6; i++) assert.ok(n[i] > n[i - 1], `${i}`);
  });
  test("every builder has one grid in every pose, two eyes and a mouth, and no helmet", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      if (!/-(work|jacket|hood|snow)$/.test(name)) continue;
      for (const f of a.frames) {
        assert.deepEqual([f.length, f[0].length], [24, 18], name);
        const eye = f.findIndex((r) => /k.k/.test(r.slice(6, 14)));
        if (eye > 0 && f[eye + 1]) assert.ok(!/gg/.test(f[eye + 1].slice(7, 13)), `${name}: eyes and moustache apart`);
        assert.ok(f.join("").includes("m"), `${name}: a mouth`);
      }
    }
    assert.deepEqual([...new Set(Object.values(I.SC_CAST).map((c) => c.hat))].sort(), ["boss", "cap", "straw"]);
  });
});
