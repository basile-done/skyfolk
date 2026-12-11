// Nova godina, New Year in Serbia: the window on the calendar (31 Dec – 2
// Jan, across the year, no lead-up, no afterglow), the scene each day and
// phase plays (the star in the morning, Deda Mraz in the afternoon, then in
// the evening Deda Mraz, the midnight and the late rockets in the order of
// what the date has seen; the walks on the two days off), polar day and
// night, and the sprite and content rules (Deda Mraz in the long coat with
// fur cap, bag and staff, never red; the packet only pinned; the tree's
// star; the fireworks' colours never white).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "nova-godina-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, RS_PAL, KID, ADULT, MRAZ, MR_FRAMES, MR_GIVE, MR_STAND, PACKET, RS_TREE, DRESSED, TOPPED, RS_FACE, RS_SKY, RS_FINALE, STAND, REACH, CHEER, plan } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const EVENING = [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }];
// st: what the date has seen ({ star, gave, came, struck }).
const day = (dayIndex, phase, o = {}, st = {}) => plan({ part: "day", phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex, daysToDay: 0, daysFromDay: 0, partDays: 3, ...o }, st);
const PROPS = (p) => [p.scene, p.stage, p.clock];
// What a scene leaves when it is seen to the end (as the show's scenes mark it).
const SEEN = { star: "star", mraz: "gave", midnight: "struck" };
const seen = (st, scene) => (SEEN[scene] ? { ...st, [SEEN[scene]]: true } : st);

describe("nova-godina-rs on the calendar", () => {
  test("31 Dec to 2 Jan, across the year; nothing on 30 Dec or 3 Jan, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 30), null, `${y} 30`);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.deepEqual(beat(y + 1, 1, 2), [ID, "day", 2]);
      assert.equal(beat(y + 1, 1, 3), null, `${y + 1} 3 Jan`);
    }
  });
  test("a Serbian show, nationwide, named Nova godina, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Nova godina");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2026-12-31"), [ID, "day", 0]);
    assert.deepEqual(at("2027-01-02"), [ID, "day", 2]);
    assert.equal(at("2026-12-30"), null);
    assert.equal(at("2027-01-03"), null);
    assert.equal(at("2026-12-31", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("nova-godina-rs: the scene per day and phase", () => {
  test("31 Dec: a walk past the tree without its star in the small hours; the star goes on at dawn and in the morning; Deda Mraz in the afternoon; no clock by day", () => {
    assert.deepEqual(PROPS(day(0, "night", { rising: true })), ["quiet", DRESSED, null]);
    for (const phase of ["dawn", "morning"]) {
      assert.deepEqual(PROPS(day(0, phase)), ["star", DRESSED, null], phase);
      assert.equal(day(0, phase).again, false);
    }
    assert.deepEqual(PROPS(day(0, "afternoon")), ["mraz", TOPPED, null]);
  });
  test("31 Dec in the evening (the midnight family's \"before\"): Deda Mraz first, then the midnight, then the late rockets; the clock near twelve until it strikes", () => {
    const seq = (o, n, st0 = {}) => { let st = st0; return Array.from({ length: n }, () => { const p = day(0, o.phase, o, st); st = seen(st, p.scene); return [p.scene, p.clock]; }); };
    for (const o of EVENING) {
      assert.deepEqual(seq(o, 4), [["mraz", "almost"], ["midnight", "almost"], ["late", "past"], ["late", "past"]], o.phase);
      assert.deepEqual(seq(o, 2, { gave: true }), [["midnight", "almost"], ["late", "past"]], "a packet handed over in the afternoon: the midnight first");
      for (const st of [{}, { gave: true }, { gave: true, struck: true }]) assert.equal(day(0, o.phase, o, st).stage, TOPPED, "the star is on in the evening");
    }
  });
  test("decided by what the date has seen, not by a count: a visit or a strike cut short is played again", () => {
    for (let k = 0; k < 3; k++) for (const o of EVENING) {
      assert.equal(day(0, o.phase, o, {}).scene, "mraz");
      assert.equal(day(0, o.phase, o, { gave: true }).scene, "midnight");
    }
    assert.equal(day(0, "morning", {}, {}).scene, "star");
    assert.equal(day(0, "morning", {}, { star: true }).again, true, "on already: a look");
  });
  test("Deda Mraz's evening visit counts once he has come by, stop or no stop: with no tree to hand a packet over by (one card, none), the midnight still comes next", () => {
    for (const o of EVENING) {
      assert.equal(day(0, o.phase, o, { came: true }).scene, "midnight", o.phase);
      assert.equal(day(0, o.phase, o, { star: true, came: true }).clock, "almost");
      assert.equal(day(0, o.phase, o, { came: true, struck: true }).scene, "late");
    }
    // the afternoon reads only the packet: he still hands one over there
    assert.deepEqual([day(0, "afternoon", {}, { came: true }).scene, day(0, "afternoon", {}, { came: true }).again], ["mraz", false]);
    assert.equal(day(0, "afternoon", {}, { gave: true }).again, true, "once one is given: the child waves with it");
  });
  test("source: the evening visit is marked when he comes on view (the walk's dress), not when the hand-over ends", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/nova-godina-rs.js", import.meta.url), "utf8");
    assert.match(src, /dress: \(el\) => \{ dress\(run, el, look, who\); if \(onSeen\) onSeen\(\); \}/);
    assert.match(src, /p\.clock \? \(\) => diaryMark\(D, "came"\) : null/);
  });
  test("nothing goes back: the star stays on, the clock stays past twelve, the tree never loses a stage", () => {
    for (const phase of ["dawn", "morning"]) assert.equal(day(0, phase, {}, { star: true }).stage, TOPPED);
    assert.equal(day(0, "night", { rising: true }, { star: true }).stage, TOPPED);
    for (const o of EVENING) for (let k = 0; k < 3; k++) assert.deepEqual([day(0, o.phase, o, { gave: true, struck: true }).clock, day(0, o.phase, o, { struck: true }).scene], ["past", "late"]);
    for (const d of [1, 2]) for (const phase of PHASES) for (const rising of [null, true, false]) assert.equal(day(d, phase, { rising }).stage, TOPPED);
    assert.equal(day(1, "night", { rising: true }).clock, "past", "the 1st in the small hours: still past twelve");
  });
  test("the strike and the fireworks only at the \"before\" beat: never by day, never in the small hours, never on the 1st or the 2nd", () => {
    const fire = ["midnight", "late"];
    for (const d of [0, 1, 2]) for (const phase of ["dawn", "morning", "afternoon"]) assert.ok(!fire.includes(day(d, phase).scene));
    for (const d of [0, 1, 2]) assert.ok(!fire.includes(day(d, "night", { rising: true }).scene));
    for (const d of [1, 2]) for (const o of EVENING) assert.ok(!fire.includes(day(d, o.phase, o, { gave: true }).scene));
  });
  test("Deda Mraz only on the 31st: in the afternoon and in the evening before he has been", () => {
    for (const d of [1, 2]) for (const phase of PHASES) for (const rising of [null, true, false]) assert.notEqual(day(d, phase, { rising }).scene, "mraz");
    for (const o of EVENING) assert.notEqual(day(0, o.phase, o, { gave: true }).scene, "mraz");
    assert.equal(day(0, "afternoon", {}, { gave: true }).scene, "mraz", "in the afternoon he hands over another");
  });
  test("1 Jan: the grandmother walks home in the small hours; a parent and the child walk by day and, slower, in the evening; 2 Jan: the grandmother and the child", () => {
    assert.deepEqual([day(1, "night", { rising: true }).scene, day(1, "night", { rising: true }).clock], ["home", "past"]);
    for (const phase of ["dawn", "morning", "afternoon"]) {
      assert.deepEqual([day(1, phase).scene, day(1, phase).who, day(1, phase).clock], ["holiday", "parent", null]);
      assert.deepEqual([day(2, phase).scene, day(2, phase).who], ["holiday", "granny"]);
    }
    for (const o of EVENING) {
      assert.deepEqual([day(1, o.phase, o).scene, day(1, o.phase, o).who], ["stroll", "parent"]);
      assert.deepEqual([day(2, o.phase, o).scene, day(2, o.phase, o).who], ["stroll", "granny"]);
    }
    assert.deepEqual([day(2, "night", { rising: true }).scene, day(2, "night", { rising: true }).clock], ["quiet", null]);
  });
  test("every day plays something in every phase, by the sun alone (polar day and night included)", () => {
    const scenes = ["quiet", "star", "mraz", "midnight", "late", "home", "holiday", "stroll"];
    for (const d of [0, 1, 2]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of [{}, { star: true }, { star: true, gave: true }, { star: true, gave: true, struck: true }]) {
      const p = day(d, phase, { rising }, st);
      assert.ok(scenes.includes(p.scene), `${d} ${phase} ${rising}`);
      assert.equal(p.day, d);
    }
  });
  test("polar day (no night, no dusk): the star and Deda Mraz, no strike, no fireworks; polar night: Deda Mraz, the midnight and the late rockets in the evening", () => {
    const polarDay = [0, 1, 2].flatMap((d) => ["dawn", "morning", "afternoon"].map((phase) => day(d, phase).scene));
    assert.deepEqual([...new Set(polarDay)].sort(), ["holiday", "mraz", "star"]);
    const night = (d, rising, st) => day(d, "night", { rising }, st).scene;
    assert.deepEqual([night(0, true), night(0, false), night(0, false, { gave: true }), night(0, false, { gave: true, struck: true })], ["quiet", "mraz", "midnight", "late"]);
    assert.deepEqual([night(1, true), night(1, false), night(2, true), night(2, false)], ["home", "stroll", "quiet", "stroll"]);
  });
  test("the weather does not change the plan (the families and LOOKS carry it)", () => {
    for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) for (const band of ["freezing", "hot"]) for (const o of [...EVENING, { phase: "morning" }, { phase: "afternoon" }]) for (const d of [0, 1, 2]) {
      assert.deepEqual(day(d, o.phase, { ...o, family, band }), day(d, o.phase, o));
    }
  });
});

describe("nova-godina-rs: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, re) => (g.join("").match(re) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(MRAZ), MRAZ.length], [[16, 22], 8]);
    assert.deepEqual([size(KID), KID.length], [[10, 14], 9]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 17], 9]);
    assert.deepEqual(size([PACKET]), [6, 7]);
    assert.deepEqual(MR_FRAMES, { walk: 4, jump: 4, slip: 5, give: 6, stand: 7 });
    assert.deepEqual([MR_GIVE, MR_STAND, STAND, REACH, CHEER], [6, 7, 6, 7, 8]);
    for (const who of ["kid", "parent", "granny"]) assert.equal(ART[who].frames.length, 9, who);
  });
  test("Deda Mraz in the older look: a fur cap, a long hide coat with wool, a white beard, a bag on his back and a staff; never red", () => {
    for (const [f, g] of MRAZ.entries()) {
      assert.equal(count(g, /[rdx]/g), 0, `frame ${f}: no red`);
      assert.ok(count(g, /f/g) >= 15, `frame ${f}: the fur cap`);
      assert.ok(count(g, /[hc]/g) >= 70, `frame ${f}: the hide coat`);
      assert.ok(count(g, /q/g) >= 20, `frame ${f}: the wool`);
      assert.ok(count(g, /w/g) >= 20, `frame ${f}: the beard`);
      assert.ok(count(g, /j/g) >= 15, `frame ${f}: the bag`);
      assert.ok(g.every((r) => r[14] === "a" || r[14] === "h") && g[0][14] === "a" && g[21][14] === "a", `frame ${f}: the staff from his cap to the ground`);
      assert.ok(g.slice(19, 20).every((r) => /^\.\.q{12}/.test(r)), `frame ${f}: the coat to the ankles, its wool hem`);
    }
    assert.equal(MRAZ[MR_GIVE][11][15], "s", "the hand held out");
    assert.equal(MRAZ[MR_STAND][11][15], ".", "no hand out when he stands");
  });
  test("the packet only pinned in a hand; no figure carries it in its own frames; a plain bag with a ribbon, an orange, no text", () => {
    assert.ok(count(PACKET, /O/g) >= 3 && count(PACKET, /r/g) >= 4 && count(PACKET, /t/g) >= 15);
    for (const F of [MRAZ, KID, ADULT]) for (const g of F) assert.equal(count(g, /[tO]/g), 0);
  });
  test("the child reaches with both hands and cheers with both arms up; a grown-up reaches up to the tree's top", () => {
    assert.equal(KID[REACH][7][9], "s");
    assert.equal(KID[REACH][6][9], "s");
    assert.ok(KID[CHEER][3].startsWith("s") && KID[CHEER][3].endsWith("s"));
    assert.equal(ADULT[REACH][3][10], "s");
    assert.ok(ADULT[CHEER][3].startsWith("s") && ADULT[CHEER][3][10] === "s");
  });
  test("the tree: the family's star on top, lights never the fir's green, the generic baubles", () => {
    assert.equal(RS_TREE.topper, "star");
    assert.ok(!RS_TREE.lightColours.some((c) => c === "e" || c === "j"));
    assert.deepEqual([DRESSED, TOPPED], [2, 3]);
    assert.match(RS_FACE, /^#[0-9a-f]{6}$/);
  });
  test("the fireworks' colours: the show's, the first of a pair never near white", () => {
    const white = (c) => [1, 3, 5].every((i) => parseInt(c.slice(i, i + 2), 16) >= 0xc0);
    for (const pair of RS_SKY) { assert.equal(pair.length, 2); for (const c of pair) assert.match(c, /^#[0-9a-f]{6}$/); assert.ok(!white(pair[0])); }
    assert.deepEqual(RS_FINALE, { n: 2, shape: "willow" });
  });
  test("every palette letter used is defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in RS_PAL, `${k}: ${ch}`);
  });
});
