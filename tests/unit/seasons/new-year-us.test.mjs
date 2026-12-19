// New Year in the United States: the window on the calendar (31 Dec – 1
// Jan, across the year, no lead-up, no afterglow), the scene each day and
// phase plays (the ball lit, dropped and the late noise only in the
// evening of the 31st, in the order of what the date has seen; the
// confetti and the walk home on the 1st), polar day and night, and the
// sprite and content rules (the hat only pinned, the horn and the rattle
// only in their frames, the ball dark and lit, the fireworks' colours
// never white, no glass, no text).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "new-year-us";
const S = T.season(ID);
const I = S.internals;
const { ART, NY_PAL, ADULT, KID, HAT, HATS, POLE, BALL, BALL_END, NY_SKY, NY_FINALE, NY_CONFETTI, CROWD, STAND, HORN, RATTLE, RATTLE2, CHEER, NOISE, CROWD_W, plan, clearAbove, poleCard } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const EVENING = [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }];
// st: what the date has seen ({ lit, pos, dropped }).
const day = (dayIndex, phase, o = {}, st = {}) => plan({ part: "day", phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex, daysToDay: 0, daysFromDay: 0, partDays: 2, ...o }, st);
const PROPS = (p) => [p.ball, p.lit, p.hats, p.paper];
// What a scene leaves when it is seen to the end (as the show's scenes mark it).
const SEEN = { lit: (st) => ({ ...st, lit: true }), drop: (st) => ({ ...st, lit: true, pos: BALL_END, dropped: true }) };
const seen = (st, scene) => (SEEN[scene] ? SEEN[scene](st) : st);

describe("new-year-us on the calendar", () => {
  test("31 Dec and 1 Jan, across the year; nothing on 30 Dec or 2 Jan, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 30), null, `${y} 30`);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.equal(beat(y + 1, 1, 2), null, `${y + 1} 2 Jan`);
    }
  });
  test("an American show, nationwide, named New Year, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "New Year");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2026-12-31"), [ID, "day", 0]);
    assert.deepEqual(at("2027-01-01"), [ID, "day", 1]);
    assert.equal(at("2026-12-30"), null);
    assert.equal(at("2027-01-02"), null);
    assert.equal(at("2026-12-31", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("new-year-us: the scene per day and phase", () => {
  test("31 Dec: a passer-by at the dark ball in the small hours, at dawn and in the morning; the crowd gathers in the afternoon; no hats, no confetti", () => {
    for (const [phase, o] of [["night", { rising: true }], ["dawn", {}], ["morning", {}]]) assert.deepEqual([day(0, phase, o).scene, ...PROPS(day(0, phase, o))], ["quiet", 0, false, false, 0], phase);
    assert.deepEqual([day(0, "afternoon").scene, ...PROPS(day(0, "afternoon"))], ["gather", 0, false, false, 0]);
  });
  test("31 Dec in the evening (the midnight family's \"before\"): at dusk the ball is lit first, then dropped, then the late noise; at night the drop first", () => {
    const seq = (o, n) => { let st = {}; return Array.from({ length: n }, () => { const p = day(0, o.phase, o, st); st = seen(st, p.scene); return p.scene; }); };
    assert.deepEqual(seq({ phase: "dusk" }, 4), ["lit", "drop", "late", "late"]);
    for (const o of EVENING.slice(1)) assert.deepEqual(seq(o, 3), ["drop", "late", "late"]);
    assert.deepEqual(PROPS(day(0, "dusk")), [0, false, false, 0], "the lighting: the ball dark at the top, no hats yet");
    for (const o of EVENING) assert.deepEqual(PROPS(day(0, o.phase, o, { lit: true })), [0, true, true, 0], "the drop: lit, at the top, the crowd in hats, no confetti yet");
    assert.deepEqual(PROPS(day(0, "night", {}, { lit: true, pos: BALL_END, dropped: true })), [BALL_END, true, true, 0.6], "after the drop: at the foot, confetti lies");
  });
  test("decided by what the date has seen, not by a count: a lighting cut short is played again, a drop cut short goes on from where the ball is", () => {
    assert.equal(day(0, "dusk", {}, {}).scene, "lit");
    assert.equal(day(0, "dusk", {}, { lit: true }).scene, "drop");
    for (const pos of [0, 1, 9, BALL_END - 1]) for (const o of EVENING) {
      const p = day(0, o.phase, o, { lit: true, pos });
      assert.deepEqual([p.scene, p.ball], ["drop", pos], `${o.phase} ${pos}`);
    }
    assert.equal(day(0, "night", {}, { pos: 30 }).ball, BALL_END, "never below the foot");
  });
  test("nothing goes back: once lit the ball stays lit, once down it stays down, the hats stay on and the confetti stays down", () => {
    const st = { lit: true, pos: BALL_END, dropped: true };
    for (const o of EVENING) for (let k = 0; k < 3; k++) {
      const p = day(0, o.phase, o, st);
      assert.deepEqual([p.scene, p.again, ...PROPS(p)], ["late", true, BALL_END, true, true, 0.6]);
    }
    for (const o of EVENING) for (let pos = 0; pos <= BALL_END; pos++) {
      const p = day(0, o.phase, o, { lit: true, pos });
      assert.ok(p.lit && p.hats && p.ball === pos);
    }
    assert.notEqual(day(0, "dusk", {}, { lit: true }).scene, "lit", "the ball is not lit twice");
  });
  test("the fireworks and the falling confetti only at the \"before\" beat: never by day, never in the small hours, never on the 1st", () => {
    const fire = ["drop", "late", "lit"];
    for (const phase of ["dawn", "morning", "afternoon"]) for (const d of [0, 1]) assert.ok(!fire.includes(day(d, phase).scene));
    for (const d of [0, 1]) assert.ok(!fire.includes(day(d, "night", { rising: true }).scene));
    for (const o of EVENING) assert.ok(!fire.includes(day(1, o.phase, o, { lit: true, dropped: true }).scene));
  });
  test("1 Jan: the confetti lies; two walk home in their hats past the lit ball in the small hours; the walk by day; the evening walk with a little confetti left", () => {
    assert.deepEqual([day(1, "night", { rising: true }).scene, ...PROPS(day(1, "night", { rising: true }))], ["home", BALL_END, true, true, 1.2]);
    for (const phase of ["dawn", "morning", "afternoon"]) assert.deepEqual([day(1, phase).scene, ...PROPS(day(1, phase))], ["newday", null, false, false, 1]);
    for (const o of EVENING) assert.deepEqual([day(1, o.phase, o).scene, ...PROPS(day(1, o.phase, o))], ["stroll", null, false, false, 0.4]);
  });
  test("every day plays something in every phase, by the sun alone (polar day and night included)", () => {
    const scenes = ["quiet", "gather", "lit", "drop", "late", "home", "newday", "stroll"];
    for (const d of [0, 1]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of [{}, { lit: true, pos: 4 }, { lit: true, pos: BALL_END, dropped: true }]) {
      const p = day(d, phase, { rising }, st);
      assert.ok(scenes.includes(p.scene), `${d} ${phase} ${rising}`);
      assert.equal(p.day, d);
    }
  });
  test("polar day (no night, no dusk): no lighting, no drop, no fireworks; polar night: no gathering by day, no walk by day", () => {
    const polarDay = ["dawn", "morning", "afternoon"].flatMap((phase) => [day(0, phase), day(1, phase)]).map((p) => p.scene);
    assert.ok(!polarDay.some((s) => ["lit", "drop", "late"].includes(s)));
    assert.deepEqual([...new Set(polarDay)].sort(), ["gather", "newday", "quiet"]);
    const polarNight = [0, 1].flatMap((d) => [true, false].map((rising) => day(d, "night", { rising }).scene));
    assert.deepEqual(polarNight, ["quiet", "drop", "home", "stroll"]);
  });
  test("the weather does not change the plan (the families and LOOKS carry it)", () => {
    for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) for (const band of ["freezing", "hot"]) for (const o of [...EVENING, { phase: "morning" }]) {
      assert.deepEqual(day(0, o.phase, { ...o, family, band }), day(0, o.phase, o));
      assert.deepEqual(day(1, o.phase, { ...o, family, band }), day(1, o.phase, o));
    }
  });
});

describe("new-year-us: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, ch) => (g.join("").match(new RegExp(ch, "g")) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 18], 11]);
    assert.deepEqual([size(KID), KID.length], [[10, 15], 11]);
    assert.deepEqual([STAND, HORN, RATTLE, RATTLE2, CHEER], [6, 7, 8, 9, 10]);
    assert.deepEqual([size([HAT]), size([POLE]), size(BALL), BALL.length], [[5, 3], [11, 34], [11, 11], 2]);
    for (const who of CROWD) assert.equal(ART[who].frames.length, 11, who);
  });
  test("the two rows over the head stay clear but for a raised rattle or arms (the paper hat goes there)", () => {
    for (const F of [ADULT, KID]) F.forEach((g, f) => {
      const top = g[0] + g[1];
      if (f === RATTLE || f === RATTLE2) assert.equal(count([top], "b"), 4, `frame ${f}: the rattle`);
      else assert.equal(top.replace(/\./g, ""), "", `frame ${f}`);
    });
  });
  test("the horn only in the horn frame, the rattle only in its two; no glass, no bottle", () => {
    for (const F of [ADULT, KID]) F.forEach((g, f) => {
      assert.equal(count(g, "q") > 0, f === HORN, `horn, frame ${f}`);
      assert.equal(count(g, "b") > 0, f === RATTLE || f === RATTLE2, `rattle, frame ${f}`);
      assert.equal(count(g, "w") + count(g, "g"), 0, `frame ${f}`);
    });
    assert.notDeepEqual(ADULT[RATTLE], ADULT[RATTLE2], "the rattle tilts");
  });
  test("the paper hat: a striped cone with a bobble, in four colourways, one for each of the crowd", () => {
    assert.deepEqual(HAT, ["..T..", ".PSP.", "PSPSP"]);
    assert.deepEqual(Object.keys(HATS).sort(), [...CROWD].sort());
    assert.equal(new Set(Object.values(HATS).map((h) => h.P)).size, 4);
  });
  test("the ball: dark steel and lit gold, the same facets; the pole plain, nothing written", () => {
    assert.deepEqual(BALL[0].map((r) => r.replace(/[hi]/g, "x")), BALL[1].map((r) => r.replace(/[qt]/g, "x")));
    assert.equal(count(BALL[0], "q") + count(BALL[0], "t"), 0);
    assert.equal(count(BALL[1], "h") + count(BALL[1], "i"), 0);
    assert.ok(POLE.every((r) => /^[.hi]+$/.test(r)));
    assert.ok(BALL_END > 10 && (BALL_END + BALL[0].length) * 2 + 4 <= (POLE.length - 3 + 1) * 2, "the ball rests on the base at the foot");
    assert.equal(BALL[0][0].length, POLE[POLE.length - 1].length, "as wide as the pole's base");
    // square facets: dark seams in full rows and columns, the facets between them
    assert.deepEqual([2, 5, 8].map((y) => BALL[0][y].replace(/\./g, "")).map((r) => /^h+$/.test(r)), [true, true, true]);
    assert.ok(BALL[0].every((r) => [2, 5, 8].every((x) => r[x] !== "i")), "seams down");
    assert.ok(count(BALL[0], "i") >= 30, "facets");
  });
  test("the ball comes on as a lamp: its glow fades in over 600 ms, no sparkle", () => {
    const code = fs.readFileSync(new URL("../../../src/seasons/new-year-us.js", import.meta.url), "utf8");
    const body = code.slice(code.indexOf("function lightUp"), code.indexOf("function scenery"));
    assert.match(body, /\.glow'\)\) run\.fx\(g, \[\{ opacity: 0 \}, \{ opacity: 1 \}\], \{ duration: 600/);
    assert.doesNotMatch(body, /puff\(/);
  });
  test("the pole's card: the widest upper card, one with no card above the pole and its crowd first; on a dense grid the widest", () => {
    const card = (el, left, top, width, height = 60) => ({ el, left, top, width, height, l: left, r: left + width, room: top - 100 });
    const a = card("a", 0, 300, 400), b = card("b", 420, 300, 400), above = card("x", 420, 230, 400);
    assert.equal(clearAbove([a, b, above], b, 820 - 16 - 22 - CROWD_W, 804, 70), false, "a card right above");
    assert.equal(clearAbove([a, b, above], a, 400 - 16 - 22 - CROWD_W, 384, 70), true, "nothing above");
    assert.equal(clearAbove([a, card("y", 0, 150, 400)], a, 200, 384, 70), true, "a card far above (more than the pole's height)");
    const prev = globalThis.innerHeight;
    globalThis.innerHeight = 900;
    try {
      assert.equal(poleCard([b, a], [a, b, above], 70, 22).el, "a", "the clear one, though both are as wide");
      assert.equal(poleCard([b, a], [a, b, above, card("z", 0, 230, 400)], 70, 22).el, "a", "dense: the first widest as before");
      assert.equal(poleCard([card("n", 0, 300, 150)], [], 70, 22), undefined, "too narrow");
      // #119: a card with a blank spot above it for the pole and its crowd first (blankFirst)
      const wide = { ...card("w", 0, 300, 600), free: 0 }, blank = { ...card("k", 620, 300, 400), free: 900 };
      assert.equal(poleCard([wide, blank], [wide, blank], 70, 22).el, "k", "the blank one, though the other is wider");
      assert.equal(poleCard([wide], [wide], 70, 22).el, "w", "none blank: the widest as before");
    } finally { globalThis.innerHeight = prev; }
  });
  test("the noise: a horn, a rattle, the child cheering, a cheer", () => {
    assert.deepEqual(NOISE, [[HORN, STAND], [RATTLE, RATTLE2], [CHEER, 4], [CHEER, HORN]]);
  });
  test("the fireworks' and the confetti's colours: the show's, the fireworks' first never near white", () => {
    const white = (c) => [1, 3, 5].every((i) => parseInt(c.slice(i, i + 2), 16) >= 0xc0);
    for (const pair of NY_SKY) { assert.equal(pair.length, 2); for (const c of pair) assert.match(c, /^#[0-9a-f]{6}$/); assert.ok(!white(pair[0])); }
    assert.deepEqual(NY_FINALE, { n: 2, shape: "willow" });
    assert.ok(NY_CONFETTI.length >= 4 && NY_CONFETTI.every((c) => /^#[0-9a-f]{6}$/.test(c) && !white(c)));
  });
  test("every palette letter used is defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in NY_PAL, `${k}: ${ch}`);
  });
});
