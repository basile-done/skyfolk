// New Year's pork and sauerkraut: 1 January alone, the scene per phase, the
// pig going forward and the hen backward, the lidded pot on the family table,
// and what the show must not draw or say.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "pork-and-sauerkraut-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const at = (phase, o = {}) => ({ part: "day", phase, family: "clear", condition: "sunny", band: "cold", rising: phase === "dawn" || phase === "morning", ...o });
const has = (rows, chars) => rows.some((r) => [...r].some((c) => chars.includes(c)));

describe("pork and sauerkraut on the calendar", () => {
  test("1 January only, 2027 to 2031: no lead-up, no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y - 1, 12, 31), null, `${y - 1}-12-31`);
      assert.deepEqual(beat(y, 1, 1), [ID, "day", 0]);
      assert.equal(beat(y, 1, 2), null, `${y}-01-02`);
    }
    const b = T.resolveDate(T.DAY.num(2027, 1, 1), [S]);
    assert.deepEqual([b.partDays, b.daysToDay, b.daysFromDay], [1, 0, 0]);
  });
  test("a regional holiday of the United States calendar, Pennsylvania's", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Pennsylvania"]);
    assert.equal(S.name, "New Year's pork and sauerkraut");
  });
  test("through the card with the others off; switched off by its own key", () => {
    const go = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(go("2027-01-01"), [ID, "day"]);
    assert.equal(go("2027-01-01", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("pork and sauerkraut: a scene for every phase", () => {
  test("the walk at dawn and in the morning, the table in the afternoon, asleep from dusk and in the small hours", () => {
    assert.deepEqual(I.plan(at("dawn")), { scene: "forward" });
    assert.deepEqual(I.plan(at("morning")), { scene: "forward" });
    assert.deepEqual(I.plan(at("afternoon")), { scene: "table" });
    assert.deepEqual(I.plan(at("dusk")), { scene: "rest", roost: false });
    for (const rising of [true, false, null]) assert.deepEqual(I.plan(at("night", { rising })), { scene: "rest", roost: true });
  });
  test("the sky: dark wet earth in rain and storm, white in snow, brown when dry; the hen pushed further in wind and storm", () => {
    const w = (family, condition) => I.walkWeather(at("morning", { family, condition }));
    assert.deepEqual([w("rain", "rainy").wet, w("storm", "lightning").wet, w("clear", "sunny").wet], [true, true, false]);
    assert.deepEqual([w("clear", "sunny"), w("rain", "rainy"), w("storm", "lightning"), w("snow", "snowy")].map((x) => x.ground), [0, 1, 1, 2]);
    assert.equal(w("snow", "snowy").earth, "#ffffff");
    const calm = w("clear", "sunny").slide;
    assert.ok(w("partly", "windy").slide > calm, "wind");
    assert.ok(w("storm", "lightning").slide > calm, "storm");
    assert.equal(w("rain", "rainy").slide, calm);
  });
  test("what stays on the card follows the sky: the furrow and the claw marks darker when wet, light in snow", () => {
    const light = (hex) => [1, 3, 5].reduce((n, i) => n + parseInt(hex.slice(i, i + 2), 16), 0);
    const mean = (k, f) => { const { frames, pal } = I.ART[k], l = [...frames[f].join("")].filter((c) => c !== ".").map((c) => light(pal[c])); return l.reduce((a, b) => a + b, 0) / l.length; };
    for (const [k, dry, wet, snow] of [["furrow", 0, 2, 4], ["furrow", 1, 3, 5], ["scratch", 0, 1, 2]]) assert.ok(mean(k, wet) < mean(k, dry) * 0.75 && mean(k, dry) < mean(k, snow) * 0.75, `${k}: ${[wet, dry, snow].map((f) => mean(k, f))}`);
  });
  test("the dug ground is one flat furrow, never heaps: its pieces join, most of the earth is below the card's edge, grass grows out of it", () => {
    I.ART.furrow.frames.forEach((f, i) => {
      const snowy = i >= 4, w = f[0].length, earth = (r) => [...r].filter((c) => "bdl".includes(c.toLowerCase())).length;
      assert.ok(w * 2 >= I.STEP + 4, "a piece reaches over the next one");
      // the pieces are STEP apart: no gap in the row at the edge
      const line = Array(w).fill(false);
      [...f[I.EDGE + 1]].forEach((c, x) => { if (c !== ".") line[x] = true; });
      assert.ok(line.every(Boolean), "earth from end to end");
      const above = f.slice(0, I.EDGE).reduce((n, r) => n + earth(r), 0), below = f.slice(I.EDGE).reduce((n, r) => n + earth(r), 0);
      assert.ok(below > above * 4, `flat: ${above} above, ${below} below`);
      assert.ok(f.slice(0, I.EDGE).join("").split(snowy ? "n" : /e/i).length > 6, "torn grass, or heaved snow");
    });
  });
});

describe("pork and sauerkraut: forward and backward", () => {
  const c = (l, top, width = 175, room = 200) => ({ l, r: l + width, top, width, room });
  test("the pig only ever goes on to a card to its right, at most one; a wide card is enough", () => {
    const cards = [c(8, 200), c(199, 200), c(8, 300), c(390, 210), c(580, 200)];
    const got = I.forwardCards(cards);
    assert.equal(got.length, 2);
    assert.ok(got[1].l >= got[0].r - 8);
    assert.equal(I.forwardCards([c(8, 200), c(199, 200, 135)]).length, 2, "the pig alone needs less room");
    assert.equal(I.forwardCards([c(8, 200), c(199, 200, 120)]).length, 1);
    assert.equal(I.forwardCards([c(8, 200, 700), c(720, 200)]).length, 1);
  });
  test("the next card is the nearest one, about level, whatever is drawn above it, and not at the foot of the screen", () => {
    const word = (k) => ({ ...k, ink: [{ l: k.l, r: k.r, t: k.top - 40, b: k.top, k: 1 }] });
    const beside = word(c(199, 200)), low = { ...c(191, 290), ink: [] };
    assert.equal(I.forwardCards([c(8, 200), low, beside], 0, 800)[1], beside);
    assert.equal(I.forwardCards([c(8, 200), c(199, 390)], 0, 800).length, 1, "far down: none");
    assert.equal(I.forwardCards([c(8, 700), c(199, 750)], 0, 800).length, 1, "at the foot of the screen: none");
    assert.equal(I.forwardCards([c(8, 660), c(199, 700)], 0, 800).length, 2);
  });
  test("cards too narrow to walk on, or without the headroom, are left out", () => {
    assert.equal(I.forwardCards([c(8, 200, 100), c(199, 200, 120)]), null);
    assert.equal(I.forwardCards([c(8, 200, 300, 20)]), null);
  });
  test("on a phone's card the hen starts behind the pig, with room to lose and to walk", () => {
    for (const span of [90, 107, 170, 400]) {
      const s = I.starts({ x0: 42, x1: 42 + span });
      assert.equal(s.pig - s.hen, I.BEHIND, "behind");
      assert.ok(s.hen >= 30 && s.pig <= 42 + span - 20, `room at span ${span}: ${s.hen}, ${s.pig}`);
    }
  });
});

describe("pork and sauerkraut: the pace", () => {
  test("the pig roots beside the hen on its first card, step by step, and half way along the next", () => {
    const got = I.rootsAt(100, 1000, true);
    assert.equal(got.length, I.STEPS);
    got.forEach((x, i) => assert.equal(x, 100 + (i + 1) * I.STEP));
    assert.ok(I.rootsAt(100, 150, true).every((x) => x <= 150));
    assert.deepEqual(I.rootsAt(100, 300, false), [200]);
  });
  test("a pass over any cards takes 25 s at most: walking, rooting (0.75 s) and the drop and jumps (1.4 s each)", () => {
    for (const widths of [[175, 175], [375, 375], [511, 519], [400, 800], [800], [1240]]) {
      let l = 8, ms = 0;
      const cards = widths.map((w) => { const k = { l, r: l + w, top: 200, width: w, room: 200 }; l += w + 16; return k; });
      I.forwardCards(cards).forEach((k, i) => {
        const x0 = k.l + 34, x1 = k.r - 34, x = i ? x0 : I.starts({ x0, x1 }).pig, stops = I.rootsAt(x, x1, !i);
        const slow = i ? 0 : stops[stops.length - 1] - x || 0;
        ms += 1400 + 750 * (1 + stops.length) + (slow / I.SPEED) * 1000 + ((x1 - x - slow) / I.TROT) * 1000;
      });
      assert.ok(ms + 1400 <= 25000, `${widths}: ${Math.round(ms)}`);
    }
  });
});

describe("pork and sauerkraut: the card for a scene", () => {
  const c = (l, width, top, ink = []) => ({ l, r: l + width, left: l, top, width, height: 60, room: 200, ink });
  test("wide enough for the box and its 10 px at each side, else none", () => {
    assert.equal(I.quietCard([c(8, 131, 200)], 112, 38, 800), null);
    const wide = c(200, 132, 400);
    assert.equal(I.quietCard([c(8, 131, 200), wide], 112, 38, 800), wide);
    assert.equal(I.quietCard([c(8, 300, 790)], 112, 38, 800), null, "under the screen's end");
  });
  test("the widest among equals", () => {
    const b = c(200, 300, 400);
    assert.equal(I.quietCard([c(8, 180, 200), b, c(8, 200, 500)], 112, 38, 800), b);
  });
});

describe("pork and sauerkraut: the table", () => {
  test("wherever the table stands, the carrier walks forward to it, all of the way on the screen", () => {
    for (const vw of [320, 390, 1280]) for (let x = 4; x <= vw - 96; x += 4) {
      const p = I.carry({ x, w: 92 }, { left: x - 10, width: 112 }, vw);
      assert.ok(p, `${vw}, ${x}: a walk`);
      assert.equal(p.d, p.flip ? -1 : 1, "towards the table from its chair's end");
      assert.ok((p.stop - p.from) * p.d >= 40, `${vw}, ${x}: a walk to see, forward: ${p.from} to ${p.stop}`);
      for (const at of [p.from, p.stop]) assert.ok(at >= I.COOK_HALF && at <= vw - I.COOK_HALF, `${vw}, ${x}: on the screen: ${at}`);
      assert.ok(Math.abs(p.flip ? p.stop - (x + 92) : p.stop - x) <= 4, "right at the table's end");
    }
  });
  test("from the end with more of the card beside it; the other one when that has no room; none without room", () => {
    const k = { left: 0, width: 390 };
    assert.equal(I.carry({ x: 270, w: 92 }, k, 390).flip, false);
    assert.equal(I.carry({ x: 60, w: 92 }, k, 390).flip, true);
    assert.equal(I.carry({ x: 28, w: 92 }, { left: -100, width: 230 }, 390).flip, true, "no room at the left");
    assert.equal(I.carry({ x: 14, w: 92 }, { left: 0, width: 120 }, 120), null);
  });
  test("the pot on the table is within the carrier's reach: a short lift, not a throw", () => {
    const p = I.carry({ x: 200, w: 92 }, { left: 0, width: 390 }, 390);
    assert.ok(Math.abs(p.stop + 28 - (200 + I.POT_X)) <= 12, `${p.stop + 28} to ${200 + I.POT_X}`);
  });
  test("mashed potatoes and applesauce stand there before the pot; the pot comes, then the chair is taken", () => {
    const wait = I.TABLE[I.T_WAIT], set = I.TABLE[I.T_SET], served = I.TABLE[I.T_SERVED];
    assert.ok(has(wait, "M") && has(wait, "A"), "potatoes and applesauce");
    assert.ok(!has(wait, "RQ"), "no pot yet");
    assert.ok(has(set, "RQ") && has(served, "RQ"), "the pot");
    const chair = (f) => f.slice(0, 10).map((r) => r.slice(0, 10));
    assert.ok(!has(chair(wait), "s") && !has(chair(set), "s") && has(chair(served), "s"), "the carrier sits last");
  });
  test("the one who sits down is the one who carried: the same hair, blue and white apron", () => {
    const { cook, table } = I.ART, seat = table.frames[I.T_SERVED].slice(0, 10).map((r) => r.slice(0, 10));
    const worn = (rows, pal, ch) => (has(rows, ch) ? pal[ch] : null);
    for (const ch of ["a", "u", "n"]) assert.equal(worn(seat, table.pal, ch), worn(cook.frames[0], cook.pal, ch), ch);
    assert.ok(!/[EJPi]/.test(seat.join("")), "nobody else's clothes");
  });
  test("the reach the table declares is as far as its steam rises above the box", () => {
    assert.ok(I.STEAM_REACH > 0 && I.STEAM_REACH <= 8, String(I.STEAM_REACH));
  });
  test("an empty plate at each of the three seats", () => {
    for (const f of I.TABLE) assert.equal(f.join("\n").split("UnnnnnU").length - 1, 3);
  });
  test("the pot is closed: a knob and a lid over its rim, only its own enamel in it", () => {
    assert.ok(I.POT[0].includes("k"), "the knob");
    assert.ok(I.POT.every((r) => /^[.kRQ]+$/.test(r)), "nothing inside to see");
    assert.ok(I.POT[3].startsWith("kkkk"), "the rim");
  });
});

describe("pork and sauerkraut: the sleepers", () => {
  test("the hen behind the pig, side by side without overlap, both drawn facing right (the show mirrors the hen)", () => {
    const k = I.restAt(), ahead = (rows, ch) => { const xs = rows.flatMap((r) => [...r].flatMap((c, x) => (c === ch ? [x] : []))); return xs.reduce((a, b) => a + b, 0) / xs.length > rows[0].length / 2; };
    assert.ok(k.hen[0] + k.henW <= k.pig[0]);
    assert.ok(k.pig[0] + k.pigW <= I.REST_W);
    assert.ok(ahead(I.PIG_ASLEEP, "k") && I.HEN.every((f) => ahead(f, "y") || ahead(f, "r")), "the snout and the beak at the right");
  });
});

describe("pork and sauerkraut: content", () => {
  const src = readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
  const about = readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url), "utf8");
  test("no butchering, carving or joint; no drink, shop or church; the autumn barrel stays out", () => {
    for (const word of [/butcher/i, /carv/i, /\bmeat\b/i, /\bjoint\b/i, /\bham\b/i, /knife/i, /sausage/i, /\bwine\b/i, /\bbeer\b/i, /church/i, /lutheran/i, /barrel/i]) {
      assert.ok(!word.test(src), `source: ${word}`);
      assert.ok(!word.test(about), `about: ${word}`);
    }
  });
  test("sprites: every frame of a sheet is one size, every letter has a colour", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      assert.ok(a.frames.every((f) => f.length === a.frames[0].length && f.every((r) => r.length === a.frames[0][0].length)), `${k}: size`);
      for (const f of a.frames) for (const r of f) for (const ch of r) assert.ok(ch === "." || a.pal[ch], `${k}: ${ch}`);
    }
  });
});
