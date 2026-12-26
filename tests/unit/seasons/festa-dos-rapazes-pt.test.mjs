// Festa dos Rapazes: its one day on the calendar, the scene of every time of
// day, the plan in every weather, the standing places beside a house or the
// embers, the leap's way and the sprite sheets.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "festa-dos-rapazes-pt";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true, "dress"], ["dawn", true, "setOut"], ["morning", true, "round"], ["afternoon", false, "leap"], ["dusk", false, "gather"], ["night", false, "fire"]];
const ctx = (phase, rising, family = "clear", band = "mild") => ({ part: "day", dayIndex: 0, phase, rising, family, condition: FAMILIES[family], band });

describe("Festa dos Rapazes on the calendar", () => {
  test("25 December 2027 to 2031, and not the day before or after", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      const n = T.DAY.num(y, 12, 25), b = (k) => { const r = T.resolveDate(n + k, [S]); return r && [r.id, r.part]; };
      assert.deepEqual([b(-1), b(0), b(1)], [null, [ID, "day"], null], `${y}`);
    }
  });
  test("the facts: Portugal, Bragança, one day, snow caps, since 0.3.4", () => {
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Bragança"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.since, "0.3.4");
  });
});

describe("Festa dos Rapazes plan", () => {
  test("six times of day, six scenes", () => {
    for (const [phase, rising, scene] of CELLS) assert.equal(I.sceneOf(ctx(phase, rising)), scene, `${phase} ${rising}`);
  });
  test("every weather and temperature keeps the day's scene, and a leap from dawn on", () => {
    for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising, scene] of CELLS) {
      const p = I.plan(ctx(phase, rising, f, band), {});
      assert.equal(p.scene, scene);
      assert.equal(!!p.leap, scene !== "dress", `${f} ${scene}`);
      assert.equal(p.stage, scene === "gather" || scene === "fire" ? "fire" : "house");
    }
  });
  test("the pole: bare until the morning, then what the date has seen, full from the afternoon", () => {
    assert.deepEqual(CELLS.map(([p, r]) => I.plan(ctx(p, r), {}).gifts), [0, 0, 0, 3, 3, 3]);
    assert.equal(I.plan(ctx("morning", true), { gifts: 2 }).gifts, 2);
    assert.equal(I.plan(ctx("morning", true), { gifts: 9 }).gifts, 3);
  });
  test("the masks: bare until the date has seen them go on, then on for the rest of the date", () => {
    const small = ctx("night", true);
    assert.deepEqual([{}, { masks: 1 }, { masks: 2 }, { masks: 5 }].map((st) => I.plan(small, st).masks), [0, 1, 2, 2]);
    for (const [p, r] of CELLS.slice(1)) assert.equal(I.plan(ctx(p, r), {}).masks, 2);
  });
  test("weather: wet rags and low embers in rain, neighbours indoors in a storm, frost only when cold and dry", () => {
    const at = (f, band) => I.plan(ctx("dusk", false, f, band), {});
    assert.equal(at("rain", "mild").sheet, "Wet");
    assert.ok(at("rain", "mild").glow < at("clear", "mild").glow);
    assert.equal(at("storm", "mild").indoors, true);
    assert.equal(at("storm", "mild").wall, true);
    assert.equal(at("clear", "cold").frost, true);
    assert.equal(at("rain", "cold").frost, false);
    assert.equal(at("clear", "hot").frost, false);
    assert.ok(at("clear", "hot").speed < at("clear", "mild").speed);
  });
});

describe("Festa dos Rapazes places", () => {
  const cards = [[0, 300], [0, 460]], w = 52;
  for (const clear of [I.CLEAR.house, I.CLEAR.fire]) {
    for (const [l, r] of cards) {
      for (const [where, x] of [["left", l + 8], ["middle", Math.round((l + r - w) / 2)], ["right", r - w - 8]]) {
        for (const pref of [1, -1]) {
          test(`${where} of a ${r} px card, ${clear} px clear, side ${pref}: on the card, off the thing, apart`, () => {
            const list = I.places(x, w, l, r, clear, pref);
            assert.ok(list.length >= 2, `${list.length}`);
            for (const p of list) {
              assert.ok(p.x - I.HALF >= l && p.x + I.HALF <= r, `${p.x} on the card`);
              assert.ok(p.x + I.HALF <= x - clear || p.x - I.HALF >= x + w + clear, `${p.x} off the thing`);
              assert.equal(p.s, p.x < x ? -1 : 1);
            }
            const xs = list.map((p) => p.x).sort((a, b) => a - b);
            for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= I.GAP, `${xs}`);
          });
        }
      }
    }
  }
  test("a leap goes away from the thing and starts beyond whoever stands there", () => {
    const want = { n: 3, len: 58, lift: 28 };
    for (const x of [8, 204, 400]) {
      const used = I.places(x, w, 0, 460, 8).slice(0, 2);
      const way = I.leapWay(x, w, 0, 460, 8, used, want);
      assert.ok(way, `${x}`);
      assert.equal(way.dir, way.x0 > x ? 1 : -1);
      for (const u of used.filter((u) => u.s === way.dir)) assert.ok((way.x0 - u.x) * way.dir >= I.GAP, `${way.x0} beyond ${u.x}`);
      assert.ok(way.x0 + way.dir * way.n * way.len >= 0 && way.x0 + way.dir * way.n * way.len <= 460);
    }
  });
});

describe("Festa dos Rapazes ways off", () => {
  const W = 1280;
  test("a leap card beside the stage card leaves by the edge away from it", () => {
    assert.deepEqual(I.waysOff(448, 832, [{ l: 32, r: 416 }], W), [1]);
    assert.deepEqual(I.waysOff(32, 416, [{ l: 448, r: 832 }], W), [-1]);
  });
  test("no way off over a stage card, nor from a card above or under one", () => {
    assert.deepEqual(I.waysOff(448, 832, [{ l: 32, r: 416 }, { l: 864, r: 1248 }], W), []);
    assert.deepEqual(I.waysOff(32, 416, [{ l: 200, r: 500 }], W), []);
  });
  test("with no stage card in the way, the nearer edge first", () => {
    assert.deepEqual(I.waysOff(900, 1200, [], W), [1, -1]);
    assert.deepEqual(I.waysOff(40, 340, [], W), [-1, 1]);
  });
});

describe("Festa dos Rapazes sprites", () => {
  test("opening the door changes the door only: the window and the lamp keep their light", () => {
    const H = I.ART.house.frames, light = (f) => [13, 14, 15, 16, 17, 18, 19].map((y) => H[f][y].slice(2, 8) + H[f][y].slice(20, 23)).join("|");
    for (const [f, i] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
      const o = I.openF(f, i);
      assert.equal(light(o), light(f), `frame ${f} opens as ${o}`);
      assert.notEqual(H[o].join(""), H[f].join(""), "the door opens");
    }
    assert.notEqual(light(0), light(1));
  });
  const size = (f) => `${f[0].length}x${f.length}`;
  test("every sheet's frames are one size, and each figure has the frames it is posed in", () => {
    for (const [name, a] of Object.entries(I.ART)) assert.equal(new Set(a.frames.map(size)).size, 1, name);
    for (const sheet of ["", "Wet", "Blow"]) for (const name of ["careto0", "careto1", "bare0", "bare1", "lift0", "lift1", "vara0", "vara3"]) assert.ok(I.ART[name + sheet].frames.length > I.FR_F.up, name + sheet);
    assert.ok(I.ART.piper.frames.length > I.FR_F.play);
    assert.equal(I.ART.nbW.frames.length, 2);
  });
  test("putting the mask on: a sheet with it on the way up, and the rags stay the lad's own", () => {
    // the rags: everything left of the head and near arm, and the legs
    const rags = (f) => f.map((row, y) => (y >= 17 ? row : row.slice(0, 8))).join("|");
    for (const sheet of ["", "Wet", "Blow"]) for (const v of [0, 1]) {
      const [bare, lift, on] = ["bare", "lift", "careto"].map((n) => I.ART[`${n}${v}${sheet}`]?.frames[I.FR_F.stand]);
      assert.ok(bare && lift && on, `${v} ${sheet}`);
      assert.equal(rags(bare), rags(on), `bare ${v} ${sheet}`);
      assert.equal(rags(lift), rags(on), `lift ${v} ${sheet}`);
      assert.notEqual(lift.join(""), bare.join(""));
      assert.notEqual(lift.join(""), on.join(""));
    }
    assert.notEqual(rags(I.ART.bare0.frames[I.FR_F.stand]), rags(I.ART.bare1.frames[I.FR_F.stand]));
  });
  test("the rag suit is many colours, and the pole gains a gift at each stage", () => {
    const used = new Set(I.ART.careto0.frames[I.FR_F.stand].join(""));
    assert.ok([..."ABCDEF"].filter((c) => used.has(c)).length >= 5);
    const stages = [0, 1, 2, 3].map((n) => I.ART[`vara${n}`].frames[I.FR_F.stand].join("\n"));
    assert.equal(new Set(stages).size, 4);
  });
});
