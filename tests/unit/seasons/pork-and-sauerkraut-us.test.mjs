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
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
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
  test("the pig and the pot never share a scene", () => {
    for (const phase of PHASES) assert.ok(["forward", "table", "rest"].includes(I.plan(at(phase)).scene), phase);
  });
  test("the sky: dark mud in the rain, snow for snow, the hen pushed further in wind and storm", () => {
    const w = (family, condition) => I.walkWeather(at("morning", { family, condition }));
    assert.deepEqual([w("rain", "rainy").wet, w("storm", "lightning").wet, w("clear", "sunny").wet], [true, true, false]);
    assert.equal(w("snow", "snowy").earth, "#ffffff");
    assert.notEqual(w("rain", "rainy").earth, w("clear", "sunny").earth);
    assert.ok(w("partly", "windy").slide > w("clear", "sunny").slide);
  });
});

describe("pork and sauerkraut: forward and backward", () => {
  const c = (l, top, width = 175, room = 200) => ({ l, r: l + width, top, width, room });
  test("the pig only ever goes on to a card to its right, at most three", () => {
    const cards = [c(8, 200), c(199, 200), c(8, 300), c(390, 210), c(580, 200)];
    const got = I.forwardCards(cards);
    assert.equal(got.length, 3);
    for (let i = 1; i < got.length; i++) assert.ok(got[i].l >= got[i - 1].r - 8, `leg ${i}`);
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

describe("pork and sauerkraut: the table", () => {
  test("the carrier stops short of the table, on the side of the empty chair", () => {
    for (const flip of [false, true]) {
      const box = { x: 200, w: 92 }, p = I.carry(box, flip, 390);
      assert.equal(p.d, flip ? -1 : 1);
      assert.ok(flip ? p.stop > box.x + box.w : p.stop < box.x, "not inside the table");
      assert.ok((p.stop - p.from) * p.d >= 40, "a walk to see");
      assert.ok(p.from >= 16 && p.from <= 374, "on the screen");
    }
  });
  test("the chair's end is the one with more of the card beside it", () => {
    const k = { left: 0, width: 300 };
    assert.equal(I.flipFor({ x: 200, w: 92 }, k), false);
    assert.equal(I.flipFor({ x: 10, w: 92 }, k), true);
  });
  test("mashed potatoes and applesauce stand there before the pot; the pot comes, then the chair is taken", () => {
    const wait = I.TABLE[I.T_WAIT], set = I.TABLE[I.T_SET], served = I.TABLE[I.T_SERVED];
    assert.ok(has(wait, "M") && has(wait, "A"), "potatoes and applesauce");
    assert.ok(!has(wait, "RQ"), "no pot yet");
    assert.ok(has(set, "RQ") && has(served, "RQ"), "the pot");
    assert.ok(!has(set.map((r) => r.slice(0, 10)), "E") && has(served.map((r) => r.slice(0, 10)), "E"), "the carrier sits last");
  });
  test("the pot is closed: a knob and a lid over its rim, only its own enamel in it", () => {
    assert.ok(I.POT[0].includes("k"), "the knob");
    assert.ok(I.POT.every((r) => /^[.kRQ]+$/.test(r)), "nothing inside to see");
    assert.ok(I.POT[3].startsWith("kkkk"), "the rim");
  });
});

describe("pork and sauerkraut: the sleepers", () => {
  test("the pig faces forward, the hen behind it the other way, side by side without overlap", () => {
    const k = I.restAt();
    assert.ok(k.hen[0] + k.henW <= k.pig[0]);
    assert.ok(k.pig[0] + k.pigW <= I.REST_W);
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
