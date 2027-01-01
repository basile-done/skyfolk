// Kanelbullens dag: 4 October 2027 to 2031, the facts, which scene plays when,
// the story moment by moment from the pure states, the weather, and that all
// of it stays inside the kitchen's box.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "kanelbullens-dag-se";
const S = T.season(ID), I = S.internals;
const ctx = (x = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 10, phase: "afternoon", rising: false, ...x });
const at = (scene, t, P = I.LAY.wide, x = {}) => I.state(scene, t, P, { L: I.looksOf(ctx(x)), buns: P.buns });
const layers = (scene, t, P = I.LAY.wide, x = {}) => I.layers(P, scene, t, { L: I.looksOf(ctx(x)), buns: P.buns });
const get = (L, key) => L.find((l) => l.key === key);
const who = (s, id) => s.people.find((p) => p.who === id);
const items = (s, key) => s.items.filter((i) => i.key === key);

describe("Kanelbullens dag on the calendar", () => {
  test("2027 to 2031: 4 October only", () => {
    for (let y = 2027; y <= 2031; y++) {
      const n = T.DAY.num(y, 10, 4), on = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.deepEqual(on(0), [ID, "day"], `${y}`);
      assert.equal(on(-1), null);
      assert.equal(on(1), null);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Kanelbullens dag");
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.7");
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("which scene plays when", () => {
  const seq = (x, n) => Array.from({ length: n }, (_, i) => I.planOf(ctx(x), i));
  test("the table of the day", () => {
    assert.deepEqual(seq({ phase: "night", rising: true }, 2), ["rise", "rise"]);
    assert.deepEqual(seq({ phase: "dawn", rising: true }, 2), ["rise", "rise"]);
    assert.deepEqual(seq({ phase: "morning", rising: true }, 4), ["roll", "slice", "roll", "slice"]);
    assert.deepEqual(seq({}, 2), ["bake", "bake"]);
    assert.deepEqual(seq({ phase: "dusk" }, 2), ["fika", "fika"]);
    assert.deepEqual(seq({ phase: "night" }, 5), ["fika", "fika", "fika", "last", "last"]);
  });
  test("the buns: eight at dusk, four at night, one less a fika, never the last", () => {
    assert.equal(I.bunsAt(ctx({ phase: "dusk" }), false, 0), 8);
    assert.equal(I.bunsAt(ctx({ phase: "night" }), false, 0), 4);
    assert.equal(I.bunsAt(ctx({ phase: "night" }), false, 9), 2, "a fika never takes the last");
    assert.equal(I.bunsAt(ctx({ phase: "dusk" }), true, 0), 4);
    assert.equal(I.bunsAt(ctx({ phase: "night" }), true, 0), 2);
  });
});

describe("the story", () => {
  test("rise: the corner held up by her, and the cloth lifts only once she has turned", () => {
    assert.equal(items(at("rise", 3000), "cloth")[0].f, 0);
    assert.equal(items(at("rise", 7000), "cloth")[0].f, 2);
    assert.equal(who(at("rise", 7000), "night").face, "tilt");
    assert.equal(items(at("rise", 11500), "cloth")[0].f, 0);
    assert.equal(who(at("rise", 12000), "night").face, "right");
    assert.equal(items(at("rise", 14000), "cloth")[0].f, 1);
    assert.equal(at("rise", 18000).people.length, 0, "she has gone");
  });
  test("roll: three strokes, brown from end to end, rolled from both ends, thicker on his side", () => {
    assert.deepEqual([2000, 4200, 6400, 8000].map((t) => items(at("roll", t), "dough")[0].f), [0, 1, 2, 3]);
    assert.equal(items(at("roll", 17000), "dough")[0].f, 6);
    const half = items(at("roll", 21000), "dough")[0];
    assert.equal(half.sp, "roll");
    assert.ok(half.f % 5 > Math.floor(half.f / 5), "hers goes faster");
    assert.equal(items(at("roll", 27000), "dough")[0].f, 24);
  });
  test("slice: eight slices onto the tray, then sugar, some in the beard", () => {
    const n = (t) => items(at("slice", t), "tray")[0].f;
    assert.equal(n(500), 0);
    assert.equal(n(21000), 8);
    assert.equal(items(at("slice", 1000), "beardsugar").length, 0);
    assert.equal(items(at("slice", 25000), "beardsugar").length, 1);
    assert.ok(items(at("slice", 5000), "knife").length);
  });
  test("bake: pale in, watched crouching, golden, out in gloves, smell, a face at the pane", () => {
    assert.equal(items(at("bake", 500), "tray")[0].f, 8, "pale, eight");
    const b = at("bake", 12000);
    assert.equal(who(b, "girl").crouch, 0);
    assert.equal(who(b, "baker").crouch, 0);
    assert.equal(who(at("bake", 17000), "girl").face, "tilt");
    assert.equal(who(at("bake", 17000), "baker").face, "tilt");
    assert.deepEqual([9000, 21000].map((t) => at("bake", t).oven.buns), [0, 4]);
    const out = at("bake", 24500);
    assert.equal(who(out, "baker").mitts, true);
    assert.equal(items(out, "tray")[0].f, 17, "golden, eight");
    assert.ok(at("bake", 29000).smell);
    assert.equal(at("bake", 31200).win.stage, 1);
    assert.equal(at("bake", 35000).win.stage, 3);
  });
  test("on a narrow card: four buns, and the neighbour comes in at the edge, nose first", () => {
    const P = I.LAY.narrow;
    assert.equal(items(at("bake", 500, P), "tray")[0].f, 4);
    const h = who(at("bake", 30200, P), "nb");
    assert.equal(h.face, "sniff");
    assert.ok(h.x > P.nb);
  });
  test("fika: the cup set down, the bun handed with both hands, unrolled, the middle given back", () => {
    const hand = I.handsAt("girl", "offerR", at("fika", 8000).people[1].x, 7), take = I.handsAt("nb", "takeL", I.LAY.wide.nb);
    assert.ok(Math.abs(hand.r[0] - take.l[0]) <= 3, "hands meet");
    assert.ok(items(at("fika", 15000), "strip").length, "a strip of bun");
    assert.equal(items(at("fika", 20000), "bun")[0].f, 4, "the soft middle");
    assert.equal(who(at("fika", 24000), "girl").pose, "both");
    assert.equal(items(at("fika", 500), "cupsteam").length, 1);
    assert.equal(items(at("fika", 500), "tray")[0].f, 17);
  });
  test("last: one bun, three hands at it, cut in three", () => {
    const s = at("last", 15000);
    assert.equal(items(s, "tray")[0].f, 9);
    const bun = items(s, "bun")[0];
    const hands = [I.handsAt("baker", who(s, "baker").pose, who(s, "baker").x).r, I.handsAt("night", who(s, "night").pose, who(s, "night").x, 7).r, I.handsAt("nb", who(s, "nb").pose, who(s, "nb").x).l];
    for (const h of hands) assert.ok(Math.abs(h[0] - bun.x) <= 8, `${h} at ${bun.x}`);
    assert.equal(at("last", 17000).items.filter((i) => i.key.startsWith("piece")).length, 3);
  });
});

describe("hands and things", () => {
  test("rise: her hand holds the raised corner", () => {
    const g = who(at("rise", 7000), "night"), h = I.handsAt("night", g.pose, g.x).l, x = items(at("rise", 7000), "cloth")[0].x;
    assert.ok(Math.abs(h[0] - (x + 1)) <= 1 && Math.abs(h[1] - 22) <= 1, `${h}`);
  });
  test("fika: the bun lies under the hands, and the strip is eaten before it goes", () => {
    assert.equal(items(at("fika", 8000), "bun")[0].z, "top");
    assert.deepEqual([19700, 20100, 20500].map((t) => items(at("fika", t), "strip")[0].f), [2, 1, 0]);
  });
  test("one bun left: another is carried from the oven to the tray by the baker", () => {
    assert.equal(I.refillOf(ctx({ phase: "night" }), true, 0), false);
    assert.equal(I.refillOf(ctx({ phase: "night" }), true, 1), true);
    assert.equal(I.refillOf(ctx({ phase: "night" }), false, 2), false);
    const s = (t) => I.state("fika", t, I.LAY.narrow, { L: I.looksOf(ctx({ phase: "night" })), buns: 2, refill: true });
    assert.equal(items(s(300), "tray")[0].f, 10);
    assert.equal(items(s(1300), "spare").length, 1);
    assert.equal(items(s(3500), "spare").length, 0);
    assert.equal(items(s(3500), "tray")[0].f, 11);
  });
  test("bake: the gloves stay on while he touches the hot tray", () => {
    for (let t = 22300; t <= I.DUR.bake; t += 500) assert.equal(who(at("bake", t), "baker").mitts, true, `${t}`);
  });
  test("last: the knife's blade is on the bun", () => {
    for (const t of [15900, 16100, 16400]) {
      const bun = items(at("last", Math.min(t, 16500)), "bun")[0], k = items(at("last", t), "knife")[0];
      assert.ok(Math.abs(k.x - 3 - bun.x) <= 2, `${k.x} ${bun.x}`);
    }
  });
});

describe("the weather", () => {
  test("in the window, never an umbrella", () => {
    const rain = layers("bake", 35000, I.LAY.wide, { family: "rain", condition: "rainy" });
    assert.ok([1, 2].includes(get(rain, "weather").f));
    assert.equal(Math.floor(get(rain, "nbwin").f / 4), 2, "a rain coat");
    assert.equal(Math.floor(get(layers("bake", 35000, I.LAY.wide, { family: "storm" }), "nbwin").f / 4), 3);
    assert.ok([6, 7].includes(get(layers("bake", 1000, I.LAY.wide, { family: "storm" }), "weather").f), "a branch");
    const cold = { family: "snow", band: "freezing", temperature: -4 };
    assert.ok(get(layers("bake", 35000, I.LAY.wide, cold), "frost"));
    assert.equal(Math.floor(get(layers("bake", 35000, I.LAY.wide, cold), "nbwin").f / 4), 1, "snow on his hat");
    assert.equal(I.looksOf(ctx({ temperature: 25 })).open, 2);
    assert.equal(I.looksOf(ctx({ temperature: 24 })).open, 0);
    for (const sp of Object.keys(I.ART)) assert.ok(!/umbrella/i.test(sp));
  });
  test("heat: rolled sleeves and the cloth fanning the oven", () => {
    const s = at("bake", 12000, I.LAY.wide, { temperature: 27 });
    assert.equal(who(s, "baker").crouch, null);
    assert.ok(items(s, "rag").length, "the cloth in his hand");
  });
});

describe("the frost on the pane", () => {
  const cold = { family: "snow", condition: "snowy", band: "freezing", temperature: -4 };
  const pane = (t) => { const L = layers("bake", t, I.LAY.wide, cold), f = I.ART.frost.frames[get(L, "frost").f], keys = L.map((l) => l.key); return { keys, at: (x, y) => f[y][x] !== "." }; };
  test("until he comes: a round hole in the frost", () => {
    const p = pane(20000);
    for (const [x, y] of [[23, 11], [17, 11], [30, 11], [23, 5], [23, 17]]) assert.ok(!p.at(x, y), `clear ${x},${y}`);
    for (const [x, y] of [[23, 1], [23, 20], [17, 3], [30, 3], [17, 19], [30, 19]]) assert.ok(p.at(x, y), `frost ${x},${y}`);
  });
  test("with him there: a ring of frost at the sides and bottom; hat, face and cup clear", () => {
    const p = pane(35000);
    for (const [x, y] of [[16, 8], [18, 10], [30, 2], [30, 10], [31, 17], [20, 20], [26, 19], [29, 21]]) assert.ok(p.at(x, y), `ring ${x},${y}`);
    for (let y = 0; y < 19; y++) for (let x = 19; x < 30; x++) assert.ok(!p.at(x, y), `hat and face ${x},${y}`);
    for (let y = 12; y < 20; y++) for (let x = 17; x < 24; x++) assert.ok(!p.at(x, y), `cup ${x},${y}`);
    for (let x = 16; x < 32; x++) assert.ok(!p.at(x, 5), `brim ${x}`);
    assert.ok(p.keys.indexOf("frost") > p.keys.indexOf("nbwin"), "on the glass, before him");
  });
});

describe("inside the box", () => {
  test("every scene, both layouts, several weathers", () => {
    for (const x of [{}, { family: "storm", condition: "lightning-rainy" }, { temperature: 30, band: "hot" }]) {
      for (const P of [I.LAY.wide, I.LAY.narrow]) for (const scene of Object.keys(I.DUR)) for (let t = 0; t <= I.DUR[scene]; t += 100) {
        for (const l of layers(scene, t, P, x)) {
          const f = I.ART[l.sp].frames[l.f];
          assert.ok(f, `${l.sp}[${l.f}]`);
          let a = 99, b = -99, c = 99;
          f.forEach((row, y) => [...row].forEach((ch, i) => { if (ch !== ".") { a = Math.min(a, i); b = Math.max(b, i); c = Math.min(c, y); } }));
          if (b < 0) continue;
          assert.ok(l.x + a >= -1 && l.x + b <= P.W && l.y + c >= -1, `${scene} ${t} ${l.key}: ${l.x + a}..${l.x + b}, ${l.y + c}`);
        }
      }
    }
  });
});
