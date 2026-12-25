// Flama del Canigó: its dates (two days before 23 June, 23 and 24 June), a
// scene for every part and phase, the weather's choices, the way up the path
// and the relay's hand-overs, and the art: clear ground between the ring and
// the fire, no red, the path on the mountain, one bearer from gate to top, the
// mist over the summit; and what a thing the scene can do without may cover.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "flamme-du-canigou-fr";
const S = T.season(ID), I = S.internals;
const { ART, FC_PAL, PATH, HEAD, PEOPLE, FIRE_X, FIRE_Y, FIRE_FOOT, FIRES, HAND, topAt, plan, pathFrames, handOvers, coversInk } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "mild", condition: "sunny", rising: null, temperature: 20 };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk", "night"];
const day = (part, o) => PHASES.map((phase, i) => plan({ ...base, part, phase, rising: i === 0, dayIndex: 0, daysToDay: 0, ...o }).scene);

describe(`${ID} on the calendar`, () => {
  test("21 and 22 June lead, 23 and 24 June are the day, 2027-2031; nothing on 20 or 25", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 20), null);
      assert.deepEqual(beat(y, 6, 21), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 6, 22), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 6, 23), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, 24), [ID, "day", 1]);
      assert.equal(beat(y, 6, 25), null);
    }
  });
  test("a regional French show under its Catalan name, switched by its id", () => {
    assert.equal(S.name, "Flama del Canigó");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Occitanie"]);
    assert.ok(S.aka.includes("Flamme du Canigou"));
    const b = T.seasonFor(card({ ...only(ID), preview: { date: "2028-06-23" } }));
    assert.deepEqual(b && [b.id, b.part], [ID, "day"]);
    assert.equal(T.seasonFor(card({ seasons: { ...only(ID).seasons, [ID]: false }, preview: { date: "2028-06-23" } })), null);
  });
});

describe(`${ID}: the story`, () => {
  test("every part and phase has its scene, the small hours included", () => {
    assert.deepEqual(day("lead", { daysToDay: 2 }), ["heap", "climb", "climb", "climb", "heap", "heap"]);
    assert.deepEqual(day("lead", { daysToDay: 1 }), ["window", "send", "send", "send", "summit", "summit"]);
    assert.deepEqual(day("day", { dayIndex: 0 }), ["summit", "light", "relay", "relay", "tower", "bonfire"]);
    assert.deepEqual(day("day", { dayIndex: 1 }), ["embers", "herbs", "herbs", "home", "home", "window"]);
  });
  test("the flame comes through every weather: a cape, a cupped hand, a shoulder to the wind, a small late fire", () => {
    const p = (o) => plan({ ...base, part: "day", phase: "night", dayIndex: 0, ...o });
    const dry = p({}), rain = p({ family: "rain", condition: "rainy" }), windy = p({ condition: "windy" });
    assert.deepEqual([dry.cape, dry.shield, dry.small, dry.late], [false, false, false, 0]);
    assert.deepEqual([rain.cape, rain.shield, rain.small], [true, true, true]);
    assert.ok(rain.late > 0);
    assert.deepEqual([windy.cape, windy.shield, windy.brace], [false, true, true]);
    assert.deepEqual([dry.brace, rain.brace, p({ family: "storm", condition: "lightning-rainy" }).brace], [false, false, true]);
    assert.equal(p({ family: "fog" }).mist, true);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ band: "hot" }).shimmer, true);
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(p({ family }).scene, "bonfire");
  });
});

describe(`${ID}: the way of the flame`, () => {
  const at = (k) => /translate\((-?[\d.]+)px,(-?[\d.]+)px\)/.exec(k.transform).slice(1).map(Number);
  const spot = ([x, y]) => [(x + 1) * 2, (y + HEAD + 1) * 2];
  test("a small figure walks the whole path, point by point, up and down", () => {
    const top = PATH.length - 1;
    for (const [from, to] of [[0, top], [top, 0], [4, 0]]) {
      const kf = pathFrames(from, to);
      assert.deepEqual(at(kf[0]), spot(PATH[from]));
      assert.deepEqual(at(kf[kf.length - 1]), spot(PATH[to]));
      for (let i = Math.min(from, to); i <= Math.max(from, to); i++) assert.ok(kf.some((k) => String(at(k)) === String(spot(PATH[i]))), `passes point ${i}`);
      assert.ok(kf.every((k, i) => !i || k.offset >= kf[i - 1].offset), "in order");
      assert.deepEqual([kf[0].offset, kf[kf.length - 1].offset], [0, 1]);
    }
    assert.deepEqual(at(pathFrames(top, top)[0]), spot(PATH[top]), "standing at the summit");
  });
  test("every hand-over is further from the mountain than the one before, with room for who waits", () => {
    for (let run = 60; run <= 600; run += 10) for (const next of [0, 90, 200, 340]) {
      const spots = handOvers(run, next);
      assert.ok(spots.length >= 1);
      assert.equal(spots.length, next || run >= 130 ? 2 : 1, `${run}, ${next}`);
      spots.forEach(([leg, px], i) => {
        assert.ok(px >= 0 && px + HAND <= (leg ? next : run), `${run}, ${next}: hand-over ${i} on its card`);
        if (i && spots[i - 1][0] === leg) assert.ok(px > spots[i - 1][1] + HAND, `${run}, ${next}: further on`);
      });
    }
  });
});

describe(`${ID}: the art`, () => {
  const rows = (name) => ART[name].frames;
  test("every frame is rectangular and every colour is in the palette", () => {
    for (const [name, a] of Object.entries(ART)) {
      const pal = a.pal || {};
      for (const f of a.frames) for (const r of f) {
        assert.equal(r.length, a.frames[0][0].length, name);
        for (const ch of r) assert.ok(ch === "." || pal[ch] || FC_PAL[ch], `${name}: ${ch}`);
      }
    }
  });
  test("no red in any colour drawn, nor red-orange but in the tower's brick: no red and yellow stripes", () => {
    const hsv = (hex) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), v = Math.max(r, g, b), c = v - Math.min(r, g, b);
      const h = !c ? 0 : v === r ? ((g - b) / c) * 60 : v === g ? 120 + ((b - r) / c) * 60 : 240 + ((r - g) / c) * 60;
      return [(h + 360) % 360, v ? c / v : 0, v / 255];
    };
    // up to orange-red (skin, hair, wood and flame are of hue 27 and up; the darks are below the brightness)
    const red = (hex) => { const [h, s, v] = hsv(hex); return (h <= 24 || h >= 345) && s > 0.35 && v > 0.35; };
    const BRICK = { tower: "BmI", runAWindow: "m", runBWindow: "m" }; // (the wall behind the window)
    for (const c of ["#d63a33", "#8e2320", "#c8102e", "#c8421e", "#e0562a"]) assert.ok(red(c), `the test knows ${c}`);
    for (const [name, a] of Object.entries(ART)) {
      const pal = { ...FC_PAL, ...a.pal };
      for (const ch of new Set(a.frames.flat().join(""))) if (ch !== "." && !(BRICK[name] || "").includes(ch)) assert.ok(!red(pal[ch]), `${name}: ${ch} ${pal[ch]}`);
    }
    for (const c of Object.values(PEOPLE)) for (const k of ["H", "J", "P"]) assert.ok(!red(c[k]));
  });
  test("clear ground all round the fire: five art pixels at least between it and every dancer and hand, in every frame", () => {
    const cells = (rows, dx = 0, dy = 0) => rows.flatMap((r, y) => [...r].flatMap((ch, x) => (ch === "." ? [] : [[x + dx, y + dy]])));
    const fires = FIRES.slice(0, 5).map((f) => cells(f, FIRE_X, FIRE_Y - FIRE_FOOT));
    for (const key of ["ring", "ringSnow"]) for (const [k, f] of rows(key).entries()) for (const fire of fires) {
      let near = Infinity;
      for (const [x, y] of cells(f)) for (const [a, b] of fire) near = Math.min(near, Math.max(Math.abs(x - a), Math.abs(y - b)));
      assert.ok(near - 1 - 2 >= 5, `${key} ${k}: ${near - 3} clear pixels between the outlines`);
    }
  });
  test("the green lies under the whole ring, the fire in its middle", () => {
    const g = rows("green")[0];
    for (const f of rows("ring")) assert.equal(f.length, g.length);
    assert.ok(/^[^.]+$/.test(g[FIRE_Y].slice(FIRE_X, FIRE_X + 14)));
  });
  test("one bearer from the gate to the window to the top: the same clothes and hair", () => {
    for (const k of ["runA", "runB"]) for (const part of ["Window", "Top"]) {
      const a = ART[k + part], body = ART[`${k}Hold`];
      assert.deepEqual([a.pal.J, a.pal.H], [body.pal.J, body.pal.H], k + part);
    }
    const hair = (n) => rows(n)[0].join("").split("H").length;
    assert.ok(hair("runBWindow") > hair("runAWindow") && hair("runBTop") > hair("runATop"), "long hair stays long");
  });
  test("the heap grows by a step with every bundle", () => {
    const n = rows("heap").map((f) => f.join("").replace(/\./g, "").length);
    assert.equal(n.length, 4);
    assert.ok(n.every((v, i) => !i || v > n[i - 1]), n.join());
  });
  test("the mist lies over the summit and the whole heap, and lower down keeps to the mountain's outline", () => {
    const m = rows("mist")[0], full = rows("heap")[3], left = 39, top = HEAD + 8 - full.length + 1;
    full.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") assert.notEqual(m[top + y][left + x], ".", `heap ${x},${y}`); }));
    m.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "." && y > HEAD + 12) assert.ok(y - HEAD >= topAt(x) - 1, `${x},${y}`); }));
    // rounded banks, no bars and no chequer: every pixel has a neighbour beside it
    assert.ok(new Set(m.slice(0, HEAD + 12).map((r) => r.replace(/\./g, "").length)).size > 6, "a rounded bank");
    for (const r of m) assert.ok(!/(^|\.)[^.](?=\.|$)/.test(r), r);
  });
  test("the fire's states: laid without flame, flames, a smaller wet fire, embers", () => {
    const lit = (f) => f.join("").replace(/[^EF]/g, "").length;
    assert.equal(lit(FIRES[0]), 0);
    assert.ok(lit(FIRES[1]) > lit(FIRES[3]) && lit(FIRES[3]) > 0);
    assert.ok(lit(FIRES[5]) > 0);
  });
  test("the embers are burnt low: a flat mound, one lick of flame, no fire", () => {
    const high = FIRES[5].filter((r) => /[^.]/.test(r)).length, licks = FIRES[5][FIRE_FOOT - 3].replace(/\./g, "");
    assert.ok(high <= 4, `${high} rows`);
    assert.equal(licks, "E");
    assert.ok(!FIRES[5].join("").includes("F"), "no bright flame");
  });
  test("in the wind every runner bends, the head further forward than the feet, the lantern hand where it was", () => {
    const left = (r) => r.search(/[^.]/);
    for (const k of ["runA", "runB", "runC"]) {
      const calm = rows(`${k}Hold`), wind = rows(`${k}Wind`);
      assert.equal(wind.length, calm.length);
      assert.ok(left(wind[6][0]) >= left(calm[6][0]) + 3, k);
      assert.equal(wind[6][18], calm[6][18], `${k}: the feet`);
      assert.equal(wind[6][6][16], calm[6][6][16], `${k}: the hand`);
    }
  });
  test("a small figure in rain has a cape over the lantern", () => {
    const has = (n) => rows(n).every((f) => f.join("").includes("Z"));
    assert.ok(has("miniCape") && !has("mini") && rows("miniCape")[0].join("").includes("F"));
  });
  test("the path climbs from the foot to the summit, on the mountain", () => {
    assert.equal(PATH[0][1], 45);
    assert.ok(PATH.every(([x, y]) => y >= topAt(x)), "every point on the mountain");
    assert.ok(PATH.every((p, i) => !i || p[1] < PATH[i - 1][1]), "always up");
  });
  test("the lantern holds a flame, and the bundles carry ribbons of mixed plain colours", () => {
    for (const n of ["lantern", "mini", "runAWindow", "runBWindow", "runBTop"]) assert.ok(rows(n)[0].join("").includes("F"), n);
    const ribbons = rows("bundle").map((f) => [...new Set(f.join(""))].find((c) => "unteqp".includes(c)));
    assert.ok(new Set(ribbons).size >= 4);
  });
});

describe(`${ID}: what a thing beside the scene may cover`, () => {
  const at = (ink) => ({ left: 0, l: 0, r: 300, width: 300, top: 400, room: 300, free: 0, ink });
  const wall = (k) => [{ l: 0, r: 300, t: 300, b: 330, k }];
  test("no text and no control; a picture or a graph at worst", () => {
    assert.equal(coversInk(at([]), "mountain", 172, 124), false);
    assert.equal(coversInk(at(wall(1)), "mountain", 172, 124), true, "a slider");
    assert.equal(coversInk(at(wall(0.3)), "mountain", 172, 124), false, "a graph");
    assert.equal(coversInk(at([{ l: 0, r: 100, t: 300, b: 330, k: 1 }]), "mountain", 172, 124), false, "it slides off a button");
    assert.equal(coversInk(at(null), "mountain", 172, 124), true, "not known what is drawn: only an empty gap will do");
  });
});
