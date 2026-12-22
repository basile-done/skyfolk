// Patriots' Day: the third Monday of April with one lead-up day, the scene by
// part and sun (sceneOf), what the weather changes, the way past a decoration
// (wayPast), and what the art can be held to: the figures in long coats all
// alike, bare-headed, with empty hands and in neutral darks, the fife close to the face, no
// numbers on the runners.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "patriots-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, part: "day", dayIndex: 0, dark: false, ...o });
const SAMPLES = [[2027, 4, 19], [2028, 4, 17], [2029, 4, 16], [2030, 4, 15], [2031, 4, 21]];

describe("Patriots' Day on the calendar", () => {
  test("the third Monday of April, the Sunday before as the lead-up, nothing after (2027–2031)", () => {
    for (const [y, m, d] of SAMPLES) {
      assert.equal(new Date(Date.UTC(y, m - 1, d)).getUTCDay(), 1, `${y} is a Monday`);
      assert.equal(beat(y, m, d - 2), null, `${y}: Saturday`);
      assert.deepEqual(beat(y, m, d - 1), [ID, "lead", 0], `${y}: Sunday`);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}: Monday`);
      assert.equal(beat(y, m, d + 1), null, `${y}: Tuesday`);
    }
  });
  test("the facts: the USA calendar, regional in Massachusetts and Maine, other names, snow caps", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Massachusetts", "Maine"]);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Patriots' Day");
  });
  test("through the card on its real dates (this show alone)", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-04-18"), [ID, "lead"]);
    assert.deepEqual(at("2027-04-19"), [ID, "day"]);
    assert.equal(at("2027-04-20"), null);
  });
});

describe("the scene of a sequence", () => {
  const at = (part, phase, rising) => I.sceneOf(ctx({ part, phase, rising }));
  test("the Sunday: a quiet church until noon, the parade in the afternoon, the lanterns from dusk", () => {
    assert.deepEqual(at("lead", "night", true), ["church"]);
    assert.deepEqual(at("lead", "dawn", true), ["church"]);
    assert.deepEqual(at("lead", "morning", true), ["church"]);
    assert.deepEqual(at("lead", "afternoon", false), ["sunday"]);
    assert.deepEqual(at("lead", "dusk", false), ["lanterns"]);
    assert.deepEqual(at("lead", "night", false), ["lanterns"]);
  });
  test("the Monday: the green before and at sunrise, the morning's three in turns, the runners, the lantern walk", () => {
    assert.deepEqual(at("day", "night", true), ["gathering"]);
    assert.deepEqual(at("day", "dawn", true), ["green"]);
    assert.deepEqual(at("day", "morning", true), ["rider", "breakfast", "parade"]);
    for (const family of ["cloudy", "rain", "storm", "snow", "fog"]) assert.deepEqual(I.sceneOf(ctx({ family })), ["parade", "rider", "breakfast"], `${family}: the parade first`);
    assert.deepEqual(at("day", "afternoon", false), ["runners"]);
    assert.deepEqual(at("day", "dusk", false), ["vigil"]);
    assert.deepEqual(at("day", "night", false), ["vigil"]);
  });
  test("every scene it can give is one of the named ten, each decoration is known", () => {
    for (const part of ["lead", "day"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [true, false, null]) {
      const c = ctx({ part, phase, rising });
      for (const s of I.sceneOf(c)) assert.ok(I.SCENES.includes(s), s);
      for (const d of I.decorsOf(c)) assert.match(d, /^(green|church|bridge|table|doors|cups|watch)$/);
    }
  });
});

describe("what the weather changes", () => {
  const w = (o) => I.weatherOf(ctx(o));
  test("umbrellas in rain and storms only", () => {
    for (const family of ["rain", "storm"]) assert.equal(w({ family }).umbrellas, true, family);
    for (const family of ["clear", "cloudy", "snow", "fog"]) assert.equal(w({ family }).umbrellas, false, family);
  });
  test("frost on the green in a cold dawn, when freezing and in snow; breath in the cool and colder", () => {
    assert.equal(w({ band: "cold", phase: "dawn" }).frost, true);
    assert.equal(w({ band: "cold", phase: "afternoon" }).frost, false);
    assert.equal(w({ band: "freezing", phase: "afternoon" }).frost, true);
    assert.equal(w({ family: "snow" }).frost, true);
    assert.equal(w({ band: "mild", phase: "dawn" }).frost, false);
    for (const band of ["freezing", "cold", "cool"]) assert.equal(w({ band }).breath, true, band);
    for (const band of ["mild", "warm", "hot"]) assert.equal(w({ band }).breath, false, band);
  });
  test("heat: more cups held out; the sun only at a clear or partly clear dawn", () => {
    assert.deepEqual([w({ band: "hot" }).cups, w({ band: "hot" }).onlookers], [2, 4]);
    assert.deepEqual([w({}).cups, w({}).onlookers], [1, 3]);
    assert.equal(w({ phase: "dawn" }).sun, true);
    assert.equal(w({ phase: "dawn", family: "cloudy" }).sun, false);
    assert.equal(w({ phase: "morning" }).sun, false);
  });
});

describe("the art", () => {
  test("the crowd on the green: neighbours, then four figures in long coats at the far end, two looking each way, all the same sprite", () => {
    assert.ok(I.CROWD.length >= 6);
    assert.ok(Math.max(...I.CROWD.map((p) => p[1])) < Math.min(...I.FAR.map((p) => p[1])));
    const side = (flip) => I.FAR.filter((p) => p[2] === flip).map((p) => p[0]).sort();
    assert.equal(side(true).length, 2);
    assert.deepEqual(side(true), side(false), "the same coats on both sides: they are not told apart");
    assert.ok(I.FAR.every((p) => /^coat\d$/.test(p[0])));
    assert.ok(I.FAR.every((p) => p[1] + 24 <= I.CROWD_W));
  });
  test("the sizes of the sprites: walkers 10 × 18, the players, the rider, the runners, the lanterns side by side", () => {
    for (const f of [...I.FOLK.flat(), ...I.COATS.flat()]) assert.deepEqual([f.length, f[0].length], [18, 10]);
    for (const f of I.KID) assert.equal(f.length, 14);
    assert.equal(I.FIFER.length, 8);
    assert.equal(I.DRUMMER.length, 8);
    for (const f of I.RIDER) assert.deepEqual([f.length, f[0].length], [25, 32]);
    for (const r of I.RUNNERS) for (const f of r) assert.deepEqual([f.length, f[0].length], [17, 12]);
    assert.equal(I.LANTERN[0].length, 6);
    assert.equal(I.CHURCH.length, 2);
  });
  test("the figures in long coats: one silhouette, bare heads without a peak, neutral darks", () => {
    const shape = (f) => f.map((r) => r.replace(/[^.]/g, "#")).join("\n");
    for (const c of I.COATS) c.forEach((f, i) => {
      assert.equal(shape(f), shape(I.COATS[0][i]));
      for (const r of f.slice(0, 4)) assert.ok(r.replace(/\.+$/, "").length <= 7, `nothing sticks out over the face: ${r}`);
    });
    for (const t of I.TONES) for (const k of [t.coat, t.shade]) {
      const rgb = [1, 3, 5].map((i) => parseInt(I.PD_PAL[k].slice(i, i + 2), 16));
      assert.ok(Math.max(...rgb) <= 0x60 && Math.max(...rgb) - Math.min(...rgb) <= 24, `${k}: ${I.PD_PAL[k]} is dark and no colour`);
    }
  });
  test("the figures in long coats hold and wear nothing: each frame is this drawing, in the coat's two tones", () => {
    // C the coat, D its fold and the near sleeve, h hair, a legs, k the eye and the shoes, s skin
    const HEAD = ["..........", "...hhhh...", "...hhhh...", "...hssk...", "...hsss..."], DOWN = [...HEAD, "...hsss...", "....ss....", "..CCCCCC..", "..CCDCCC..", "..CCDDCC..", "..CCDDCC..", "..CCDDCC..", "..CCsDCC.."];
    const UP = [...HEAD, "...hsss.s.", "....ss..D.", "..CCCCCD..", "..CCCCDC..", "..CCCDCC..", "..CCCDCC..", "..CCCDCC..", "..CCCDCC.."];
    const HEM = ["..CCCDCC..", "..CCCDCC..", ".CCCCDCCC."], STAND = ["....aa....", "....kkk..."], STRIDE = ["..a....a..", ".kk....kk."], WIDE = ["...a..a...", ".kkk..kkk."];
    const want = [[DOWN, STRIDE], [DOWN, STAND], [DOWN, STRIDE], [DOWN, STAND], [UP, WIDE], [DOWN, STAND], [DOWN, STAND], [UP, STAND]].map(([body, legs]) => [...body, ...HEM, ...legs]);
    I.COATS.forEach((frames, n) => {
      const { coat, shade, hair } = I.TONES[n];
      frames.forEach((f, i) => assert.deepEqual(f.map((row, y) => [...row].map((c) => (c === coat ? "C" : c === shade ? "D" : c === hair && y < 7 ? "h" : c)).join("")), want[i], `coat${n}, frame ${i}`));
    });
  });
  test("the hosts at the doors have empty hands: no bowl, no tray", () => {
    for (const f of I.HOUSE) assert.doesNotMatch(f.join(""), /l/);
  });
  test("the fife stays close to the face: nothing reaches more than three pixels ahead of it", () => {
    for (const f of I.FIFER) for (const r of f.slice(0, 13)) assert.ok(r.replace(/\.+$/, "").length <= 9, r);
  });
  test("the rider's call: a hand above the shoulder in its two frames only, the strokes clear of the horse", () => {
    I.RIDER.forEach((f, i) => assert.equal(/s/.test(f[1].slice(0, 11)), i === 5 || i === 6, `frame ${i}`));
    // the call's box on the rider's sprite (2 px a pixel, both outlined): its strokes over the horse's ears
    const lowest = I.CALL.map((f) => f.findLastIndex((r) => r.includes("y")));
    const ears = I.RIDER[5].findIndex((r) => /[^.]/.test(r.slice(22)));
    for (const y of lowest) assert.ok(I.CALL_AT[1] + (y + 2) * 2 <= (ears + 1) * 2, `${y}, ${ears}`);
  });
  test("the runners carry no number: the singlet is one plain colour on every one", () => {
    for (const r of I.RUNNERS) for (const f of r) {
      const singlet = f.slice(5, 10).join("").replace(/[.sak]/g, "");
      assert.equal(new Set(singlet).size, 1, singlet);
    }
  });
  test("snow lies on every walker's and runner's head, inside the outline", () => {
    const names = Object.keys(I.ART).filter((k) => /^(folk|coat|bearer|kid|look|watch|runner|fifer|drummer|rider)\d?$/.test(k));
    assert.ok(names.length >= 22, names.join());
    for (const n of names) I.ART[`${n}Snow`].frames.forEach((g, i) => {
      assert.ok(g.join("").includes("n"), `${n} ${i}`);
      g.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "n") assert.notEqual((I.ART[n].frames[i][y - 1] || "")[x - 1] || ".", ".", `${n} ${i}: on the figure`); }));
    });
  });
  test("the church carries its plain cross", () => {
    const top = I.CHURCH[0].slice(0, 3);
    assert.ok(top.every((r) => r[8] === "l"));
    assert.equal(top[1].slice(7, 10), "lll");
  });
});

describe("who stands on the green", () => {
  const at = (o) => ctx({ phase: "dawn", ...o }), small = ctx({ phase: "night", rising: true });
  test("breath comes from the people drawn, at each one's mouth, in the small hours too", () => {
    for (const c of [at({}), small]) {
      const folk = I.onGreen(c), mouths = I.mouthsOf(c);
      assert.equal(mouths.length, folk.length);
      mouths.forEach(([x, y], i) => {
        const [name, left] = folk[i], top = I.CROWD_H - 4 - (name === "kid" ? 31 : 40);
        assert.ok(x > left && x < left + 24 && y >= top + 10 && y <= top + 16, `${name}: ${[x, y]}`);
      });
    }
    assert.equal(I.onGreen(small).filter((p) => p[3] === "crowd").length, 4);
  });
  test("in the rain everyone is under an umbrella", () => {
    for (const c of [at({}), small]) {
      const folk = I.onGreen(c), tops = I.shelter(folk.map((p) => p[1]));
      for (const [name, x] of folk) assert.ok(tops.some((u) => Math.abs(u + 18 - (x + 12)) <= 10), name);
    }
  });
  test("the sun is a round disc over the hills beyond the last figure, never on the grass nor between the people", () => {
    const [x, y] = I.SUN_AT, sun = I.SUN[0], hills = I.HILLS[0], S = 2, ridge = I.CROWD_H - 6 - hills.length * S;
    for (const [name, left] of [...I.CROWD, ...I.FAR]) assert.ok(left + 21 <= x, `${name} at ${left} is before it`);
    assert.ok(x + sun[0].length * S <= I.CROWD_W);
    sun.forEach((r, i) => assert.equal(r, sun[sun.length - 1 - i], "round"));
    assert.deepEqual([...new Set(sun.join(""))].sort(), [".", "4", "5"], "the disc and its rim, no rays");
    let seen = 0, all = 0, low = 0;
    sun.forEach((r, j) => [...r].forEach((c, i) => {
      if (c === ".") return;
      const at = (hills[Math.floor((y + j * S - ridge) / S)] || "")[(x + i * S - I.HILLS_X) >> 1] || ".";
      all++; if (at === ".") { seen++; low = Math.max(low, y + j * S + S); }
    }));
    assert.ok(low <= I.CROWD_H - 8 - 8, `its lowest visible edge, ${low}, stays well over the grass, ${I.CROWD_H - 8}`);
    assert.ok(seen / all > 0.6 && seen / all < 0.95, `${seen} of ${all} over the hills`);
  });
});

describe("the way past a decoration's card", () => {
  const card = (l, top, width = 384, room = 200) => ({ el: `${l},${top}`, l, r: l + width, left: l, top, width, room });
  const col = [card(32, 560), card(448, 560), card(864, 560)], o = { vw: 1280, vh: 800 };
  const xs = (w) => w.legs.map((L) => [L.x0, L.x1]);
  test("all of the card, whole cards before and after it, to the screen's edge, both ways", () => {
    const go = I.wayPast(col, col[0], 1, { ...o, before: 3, after: 3 });
    assert.equal(go.k, 0);
    assert.deepEqual(xs(go), [[58, 390], [474, 806], [890, 1222]]);
    const back = I.wayPast(col, col[0], -1, { ...o, before: 3, after: 3 });
    assert.equal(back.k, 2);
    assert.deepEqual(xs(back), [[1222, 890], [806, 474], [390, 58]]);
  });
  test("a walk cut short after it; a card without room above or out of reach is left out", () => {
    assert.deepEqual(xs(I.wayPast(col, col[0], 1, { ...o, after: 1, walk: 100 })), [[58, 390], [474, 574]]);
    assert.deepEqual(xs(I.wayPast([col[0], card(448, 560, 384, 40)], col[0], 1, { ...o, after: 2 })), [[58, 390]]);
    assert.deepEqual(xs(I.wayPast([col[0], card(448, 100)], col[0], 1, { ...o, after: 2 })), [[58, 390]]);
  });
  test("it ends before a card where something else stands, and can begin beside a thing on the card", () => {
    assert.deepEqual(xs(I.wayPast(col, col[1], 1, { ...o, before: 3, after: 3, wall: [col[0].el] })), [[474, 806], [890, 1222]]);
    assert.deepEqual(xs(I.wayPast(col, col[0], 1, { ...o, before: 3, after: 3, wall: [col[1].el] })), [[58, 390]]);
    const go = I.wayPast(col, col[1], 1, { ...o, before: 3, after: 3, start: 600 });
    assert.deepEqual([go.k, xs(go)], [0, [[600, 806], [890, 1222]]]);
  });
  test("with the table and the doors on one card the rider begins between them and rides away from the table", () => {
    const c = { el: "c", l: 32, r: 416 }, other = { el: "d", l: 448, r: 832 }, T = (x, card = c) => ({ x, w: 96, card }), D = (x, card = c) => ({ x, w: 100, card });
    assert.deepEqual(I.clearOf(T(42), D(306)), { side: 1, start: 178 });
    assert.deepEqual(I.clearOf(T(310), D(42)), { side: -1, start: 270 });
    assert.equal(I.clearOf(T(42), D(500, other)), null);
    assert.equal(I.clearOf(null, D(42)), null);
  });
  test("visitors come up on the side with more room and stop beside the thing, never on it", () => {
    const box = { x: 306, w: 100, card: { l: 32, r: 416 } }, other = { x: 42, w: 96, card: { l: 32, r: 416 } };
    assert.equal(I.roomySide(box), 1);
    assert.equal(I.beside(box, 1, 14), 292);
    assert.equal(I.roomySide(other), -1);
    assert.equal(I.beside(other, -1, 14), 152);
  });
});

describe("the self-test", () => {
  test("a snowy dawn: the crowd on the green and a neighbour walking to it", () => {
    assert.equal(S.selftest.part, "day");
    assert.deepEqual(S.selftest.weather, { condition: "snowy", phase: "dawn" });
    assert.equal(S.selftest.decor.id, "green");
    assert.equal(S.selftest.actor.select, '[data-sf-actor="neighbour"]');
  });
});
