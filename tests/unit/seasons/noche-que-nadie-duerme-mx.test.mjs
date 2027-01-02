// La Noche que Nadie Duerme: 14 and 15 August alone, the scenes of each part
// of the day and their order, the carpet's length by the scene, the weather
// and the art's rules (an image without a face, no umbrella, no words).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "noche-que-nadie-duerme-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (day, k, extra = {}) => ({ part: "day", dayIndex: day, family: "clear", band: "mild", temperature: 14, phase: CELLS[k][0], rising: CELLS[k][1], lastPhase: "night", ...extra });
const turns = (day, k, extra) => [0, 1, 2, 3].map((n) => I.planOf(at(day, k, extra), { n: { [`${day}-${k}`]: n } }).scene);

describe("La Noche que Nadie Duerme on the calendar", () => {
  test("2027 to 2031: 14 and 15 August", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 8, 13), null);
      assert.deepEqual(beat(y, 8, 14), [ID, "day", 0]);
      assert.deepEqual(beat(y, 8, 15), [ID, "day", 1]);
      assert.equal(beat(y, 8, 16), null);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "La Noche que Nadie Duerme");
    assert.deepEqual([...S.aka], ["Feria de Huamantla"]);
    assert.deepEqual([...S.cultures], ["mexico"]);
    assert.deepEqual([].concat(S.region), ["Tlaxcala"]);
    assert.equal(S.since, "0.3.7");
    assert.equal(S.version, undefined);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("the scenes of each part of the day", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => [...I.sceneOf(at(0, k))]),
      [["quiet-street"], ["quiet-street"], ["dyeing"], ["closing-street"], ["hanging", "first-moulds"], ["making", "coffee"]]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => [...I.sceneOf(at(1, k))]),
      [["waiting-row", "passing", "walked-away"], ["sweeping"], ["asleep"], ["asleep"], ["street-again"], ["street-again"]]);
  });
  test("A then B, A B then C, and the night's two in turn", () => {
    assert.deepEqual(turns(0, 4), ["hanging", "first-moulds", "first-moulds", "first-moulds"]);
    assert.deepEqual(turns(0, 5), ["making", "coffee", "making", "coffee"]);
    assert.deepEqual(turns(1, 0), ["waiting-row", "passing", "walked-away", "walked-away"]);
  });
  test("where no night comes the making plays at dusk", () => {
    assert.deepEqual(turns(0, 4, { lastPhase: "dusk" }), ["hanging", "making", "making", "making"]);
  });
  test("the carpet by the scene: none, then a third, whole, a blur, a tint", () => {
    const c = I.CARPET;
    assert.deepEqual([c["quiet-street"], c.hanging, c["first-moulds"], c.making, c["waiting-row"], c.passing, c["walked-away"], c.sweeping, c["street-again"]],
      ["none", "none", "lines", "third", "whole", "whole", "blur", "blur", "tint"]);
  });
  test("weather: capes in rain, coats under 8 degrees and in snow, heat from 28", () => {
    assert.equal(I.weatherOf(at(0, 5, { family: "rain" })).wear, "rain");
    assert.equal(I.weatherOf(at(0, 5, { family: "storm" })).storm, true);
    assert.equal(I.weatherOf(at(0, 5, { temperature: 7 })).wear, "coat");
    assert.equal(I.weatherOf(at(0, 5, { family: "snow", temperature: 10 })).wear, "coat");
    assert.equal(I.weatherOf(at(0, 5, { temperature: 8 })).wear, "");
    assert.equal(I.weatherOf(at(0, 5, { temperature: 28 })).hot, true);
  });
});

describe("the art", () => {
  test("the image is a plain pale shape: no face, no eyes, no mouth", () => {
    assert.ok(I.IMAGE.every((r) => !/[kmzs]/.test(r)));
  });
  test("the tiles are frets, flowers, birds and diamonds, and a walked one keeps no pattern's shape", () => {
    assert.deepEqual([...I.KINDS], ["fret", "flower", "bird", "diamond"]);
    assert.equal(I.TILES.length, 4 * I.STATES.length);
    for (const st of ["blur", "marked", "tint"]) for (let i = 0; i < 4; i++) assert.notDeepEqual([...I.TILES[i]], [...I.TILES[I.STATES.indexOf(st) * 4 + i]], st);
  });
  test("fret, flower, bird, fret; no two tiles side by side are the same", () => {
    assert.deepEqual([0, 1, 2, 3].map((j) => I.KINDS[I.tileAt(j)]), ["fret", "flower", "bird", "fret"]);
    for (let j = -12; j < 12; j++) assert.notEqual(I.tileAt(j), I.tileAt(j + 1));
  });
  test("on every card width everybody has a place of their own at the carpet, whole and inside the card", () => {
    for (let R = 144; R <= 700; R++) for (const storm of [false, true]) {
      const L = I.rowOf(R, storm), all = [...L.pair, ...L.two, ...L.one], seats = I.seatsOf(L), what = `${R}${storm ? " storm" : ""}`;
      assert.ok(L.pair.length >= 1, what);
      assert.equal(new Set(all).size, all.length);
      if (R >= 254) assert.equal(seats.map((t) => t[0]).flat().length, 5, `five kneelers on ${what}`);
      const zero = L.x0 + 14, stand = I.standsAt(R, "third");
      // the first and the last place: heels inside the house at the street's end
      assert.ok(L.x0 >= 34 && zero + seats[0][0][0] >= 20, what);
      for (const x of seats.flat(2)) for (const s of stand) assert.ok(x + zero <= R - 20 && Math.abs(x + zero - s) >= (x + zero < s ? 24 : R >= 272 ? 24 : 0), `${what}: ${x + zero}, flowers at ${s}`);
      for (const j of all) assert.ok(zero + j * 28 + 14 <= R, what);
      // nobody in anybody's place: at the start, and after every move that may
      // be made, with the next team anywhere from its gate on
      const apart = (row) => row.slice().sort((a, b) => a - b).every((x, i, r) => !i || x - r[i - 1] >= I.ROOM);
      assert.ok(apart(seats.map((t) => t[0]).flat()), `${what}: ${seats.map((t) => t[0])}`);
      seats.forEach((t, n) => t.forEach((place, k) => {
        assert.ok(apart(place), what);
        if (!seats[n + 1]) return;
        const gate = I.gateOf(place, seats[n + 1]);
        assert.ok(gate >= 0 && (k || gate === 0), `${what}: no room for ${place}`);
        for (const other of seats[n + 1].slice(gate)) assert.ok(apart([...place, ...other]), `${what}: ${place} ${other}`);
      }));
      // the boy beside the bucket, behind the old maker
      if (L.boy) assert.ok(zero + seats[0][0][0] - Math.max(R < 254 ? 16 : 36, L.x0 - 60) >= I.ROOM, what);
    }
  });
  test("in storm they kneel closer together than in clear weather", () => {
    const span = (R, storm) => { const x = I.seatsOf(I.rowOf(R, storm)).map((t) => t[0]).flat(); return Math.max(...x) - Math.min(...x); };
    for (let R = 254; R <= 700; R++) assert.ok(span(R, true) <= span(R, false) - 20, `${R}`);
  });
  test("arms have the length of arms: on the knees a hand is never farther from the shoulder than the hips of a grown-up", () => {
    for (const who of ["maker", "girl", "mother", "father", "boy", "young"]) {
      const k = I.FIGS[who].k;
      for (const p of I.PN.filter((n) => I.POSES[n][8] === "k" || ["low", "stir", "stir2", "give", "serve"].includes(n))) {
        const [, , sx, sy, fx, fy, bx, by] = I.POSES[p];
        for (const [x, y] of [[fx, fy], [bx, by]]) assert.ok(Math.hypot(x - sx, y - sy) <= 9, `${p}: ${Math.hypot(x - sx, y - sy).toFixed(1)}`);
        const j = I.joints(I.FIGS[who], p);
        for (const h of [j.f, j.b]) assert.ok(Math.hypot(h[0] - j.sh[0], h[1] - j.sh[1]) <= 9 * k + 1.5, `${who} ${p}`);
      }
    }
  });
  test("the mould is held at its two edges, laid down, half up and lifted", () => {
    // the mould is 36 px wide round its tile's middle; a hand is 4 px wide
    for (const [who, seat] of [["maker", 28], ["mother", 28], ["father", 28], ["young", 28], ["girl", 26]]) for (const p of ["set", "half", "lift", "lift2"]) {
      const in_ = seat - 2 * (I.joints(I.FIGS[who], p).f[0] - 18);
      assert.ok(in_ >= 12 && in_ <= 20, `${who} ${p}: ${in_} px from the middle`);
    }
  });
  test("rain capes and winter coats: each of the family in a colour of their own", () => {
    const family = ["maker", "girl", "mother", "father", "boy", "young", "granny"];
    assert.equal(new Set(family.map((n) => I.FIGS[n].cape)).size, family.length);
    for (const who of Object.keys(I.FIGS)) for (const wear of ["rain", "coat"]) assert.ok(I.figure(I.FIGS[who], "stand", { wear }).join("").includes(I.FIGS[who].cape[0]), `${who} ${wear}`);
  });
  test("in the heat the heaps dry: dark, then light at the top, then light", () => {
    for (let c = 0; c < 4; c++) {
      const [dry, wet, half] = [I.HEAP[c], I.HEAP[4 + c * 2], I.HEAP[5 + c * 2]].map((f) => f.join("")), count = (t) => (t.match(/[$%&+]/g) || []).length;
      assert.ok(count(dry) === 0 && count(half) > 10 && count(wet) > count(half) + 10);
    }
  });
  test("who pulls and who walks are other people than the neighbours", () => {
    const look = (who) => { const f = I.FIGS[who]; return [f.hair, f.top, f.low].join(); }, names = Object.keys(I.FIGS), strangers = names.filter((n) => /^(pull|walk)/.test(n));
    assert.equal(strangers.length, 12);
    assert.equal(new Set(names.map(look)).size, names.length);
  });
  test("the old maker smiles and folds her hands", () => {
    assert.notDeepEqual([...I.figure(I.FIGS.maker, "smile")], [...I.figure(I.FIGS.maker, "fold")]);
    const j = I.joints(I.FIGS.maker, "smile");
    assert.ok(Math.abs(j.f[0] - j.b[0]) <= 2 && j.f[1] === j.b[1]);
  });
  test("children are shorter than grown-ups", () => {
    const top = (who) => I.figure(I.FIGS[who], "stand").findIndex((r) => /[^.]/.test(r));
    for (const child of ["girl", "boy"]) for (const grown of ["maker", "mother", "father"]) assert.ok(top(child) > top(grown) + 3, `${child} ${grown}`);
    assert.ok(top("boy") > top("girl"));
  });
  test("no umbrella, candle, bull or rocket among the things", () => {
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /umbrella|candle|bull|rocket|cross|priest/i);
  });
  test("every pose of every figure has the size of its sheet", () => {
    for (const who of Object.keys(I.FIGS)) for (const p of I.posesOf(who)) for (const wear of ["", "rain", "coat"]) {
      const f = I.figure(I.FIGS[who], p, { wear });
      assert.deepEqual([f.length, f[0].length], [44, 38], `${who} ${p}`);
    }
  });
});
