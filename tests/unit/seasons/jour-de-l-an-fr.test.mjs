// Jour de l'An, New Year in France: the window on the calendar (31 Dec – 1
// Jan across the year, no lead-up, one day of afterglow), the scene each day
// and phase plays (the supper and the kiss only in the evening of the 31st,
// in the order of what the date has seen; the étrennes on the 1st until they
// have been seen; the wishes after), polar day and night, and the sprite and
// content rules (the sprig green and white, the envelope and the calendar in
// the doorway, the kiss frame leaning, no fireworks, no confetti, no text).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "jour-de-l-an-fr";
const S = T.season(ID);
const SRC = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
const I = S.internals;
const { ART, KID, ADULT, DOOR, TABLE, SPRIG, ENVELOPE, CALENDAR, GREETING, WANT, TALL, EVE, CLOSED, OPEN_ENVELOPE, OPEN_CALENDAR, DOOR_SPRIG, BARE, LAID, STAND, GIVE, KISS, CHEER, plan, marked, corners, doorFrame } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const EVENING = [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }];
const ctxOf = (part, dayIndex, phase, o = {}) => ({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex, daysToDay: 0, daysFromDay: part === "after" ? 1 : 0, partDays: part === "after" ? 1 : 2, ...o });
const day = (dayIndex, phase, o = {}, st = {}) => plan(ctxOf("day", dayIndex, phase, o), st);
const after = (phase, o = {}, st = {}) => plan(ctxOf("after", 0, phase, o), st);
const PROPS = (p) => [p.sprig, p.table, p.clock];
// Windows of n evening sequences each, what the date has seen kept across them → the scenes, window by window.
const windows = (o, n, count, st0 = {}) => {
  let st = st0;
  return Array.from({ length: count }, () => Array.from({ length: n }, () => { const p = day(0, o.phase, o, st); st = marked(st, p.scene); return p.scene; }));
};

describe("jour-de-l-an-fr on the calendar", () => {
  test("31 Dec and 1 Jan across the year, the afterglow on 2 Jan; nothing on 30 Dec or 3 Jan, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 30), null, `${y} 30 Dec`);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.deepEqual(beat(y + 1, 1, 2), [ID, "after", 0]);
      assert.equal(beat(y + 1, 1, 3), null, `${y + 1} 3 Jan`);
    }
  });
  test("a French show, nationwide, named Jour de l'An, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Jour de l'An");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2026-12-31"), [ID, "day", 0]);
    assert.deepEqual(at("2027-01-01"), [ID, "day", 1]);
    assert.deepEqual(at("2027-01-02"), [ID, "after", 0]);
    assert.equal(at("2026-12-30"), null);
    assert.equal(at("2027-01-03"), null);
    assert.equal(at("2026-12-31", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("jour-de-l-an-fr: the scene per day and phase", () => {
  test("31 Dec: quiet in the small hours (no sprig yet), the sprig hung in the morning, the table laid in the afternoon", () => {
    const q = day(0, "night", { rising: true });
    assert.deepEqual([q.scene, ...PROPS(q)], ["quiet", false, null, null]);
    for (const phase of ["dawn", "morning"]) assert.deepEqual([day(0, phase).scene, day(0, phase).again, ...PROPS(day(0, phase))], ["sprig", false, false, null, null]);
    assert.deepEqual([day(0, "afternoon").scene, ...PROPS(day(0, "afternoon"))], ["table", true, BARE, null], "the sprig hangs; the cloth is out");
  });
  test("31 Dec in the evening (the midnight family's \"before\"): at dusk the supper first, at night the midnight first; each once a round, then round again", () => {
    for (const o of EVENING) {
      const ws = windows(o, 4, 1)[0];
      assert.deepEqual(ws, o.phase === "dusk" ? ["supper", "midnight", "supper", "midnight"] : ["midnight", "supper", "midnight", "supper"], JSON.stringify(o));
      assert.deepEqual(PROPS(day(0, o.phase, o)), [true, LAID, "almost"], "the sprig hangs, the table laid, the clock near twelve");
      assert.equal(day(0, o.phase, o, { struck: true }).clock, "past", "the hands stay past twelve once struck");
    }
  });
  test("short windows of the evening: the midnight within the first two windows of one sequence, at once at night", () => {
    for (const o of EVENING) {
      const ws = windows(o, 1, 4).flat();
      assert.ok(ws.slice(0, 2).includes("midnight"), JSON.stringify(ws));
      assert.equal(ws[0], o.phase === "night" ? "midnight" : "supper");
      assert.deepEqual([...new Set(ws)].sort(), ["midnight", "supper"]);
    }
  });
  test("a scene seen again is a quiet look, with nothing undone: the sprig stays, the table stays laid, the clock is not struck twice", () => {
    const st = ["sprig", "table", "midnight"].reduce(marked, {});
    assert.deepEqual(st, { hung: true, laid: true, struck: true, round: ["midnight"] });
    for (const phase of ["dawn", "morning"]) assert.deepEqual([day(0, phase, {}, st).again, day(0, phase, {}, st).sprig], [true, true]);
    assert.deepEqual([day(0, "afternoon", {}, st).again, day(0, "afternoon", {}, st).table], [true, LAID]);
    for (const o of EVENING) for (const round of [[], ["supper"]]) {
      const p = day(0, o.phase, o, { ...st, round });
      assert.equal(p.again, p.scene === "midnight", "the kiss again, without a second strike; the supper as ever");
      assert.deepEqual([p.table, p.clock], [LAID, "past"]);
    }
    assert.equal(day(0, "night", {}, {}).again, false);
    assert.deepEqual(marked({}, "supper"), { round: ["supper"] }, "the supper leaves only its place in the round");
    assert.deepEqual(marked({}, "wishes"), {}, "the wishes leave nothing");
  });
  test("1 Jan: the small hours (\"after\") quiet with the table left and the clock past twelve; then the étrennes until seen, by day and at dusk (at night only when the date has had no day: rising unknown); then wishes by day, a walk in the evening", () => {
    const sm = day(1, "night", { rising: true });
    assert.deepEqual([sm.scene, ...PROPS(sm)], ["quiet", true, LAID, "past"]);
    for (const phase of ["dawn", "morning", "afternoon", "dusk", "night"]) {
      const p = day(1, phase, { rising: null });
      assert.deepEqual([p.scene, ...PROPS(p)], ["etrennes", true, null, null], phase);
    }
    assert.equal(day(1, "night", { rising: false }).scene, "stroll", "nobody calls at the door late in the evening");
    const given = marked({}, "etrennes");
    assert.deepEqual(given, { given: true });
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(day(1, phase, {}, given).scene, "wishes");
    for (const o of EVENING) assert.equal(day(1, o.phase, o, given).scene, "stroll");
    assert.equal(day(1, "night", { rising: true }, given).scene, "quiet");
  });
  test("2 Jan (afterglow): the wishes go on; quiet in the small hours; the sprig still hangs", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual([after(phase).scene, ...PROPS(after(phase))], ["wishes", true, null, null]);
    assert.equal(after("night", { rising: false }).scene, "wishes");
    assert.equal(after("night", { rising: true }).scene, "quiet");
    assert.equal(after("dusk").day, 2);
  });
  test("the kiss and the clock only at the \"before\" beat of the 31st", () => {
    for (const d of [0, 1]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of [{}, { given: true, struck: true }]) {
      const p = day(d, phase, { rising }, st), eve = d === 0 && (phase === "dusk" || (phase === "night" && rising !== true));
      assert.equal(["supper", "midnight"].includes(p.scene), eve, `${d} ${phase} ${rising}`);
      assert.equal(!!p.clock, eve || (d === 1 && phase === "night" && rising === true), `the clock: ${d} ${phase} ${rising}`);
    }
    for (const phase of PHASES) assert.ok(!["supper", "midnight"].includes(after(phase).scene));
  });
  test("every day plays something in every phase, by the sun alone", () => {
    const scenes = ["quiet", "sprig", "table", "supper", "midnight", "etrennes", "wishes", "stroll"];
    const sts = [{}, { hung: true, laid: true, struck: true, given: true, round: ["supper"] }];
    for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of sts) {
      for (const d of [0, 1]) assert.ok(scenes.includes(day(d, phase, { rising }, st).scene), `${d} ${phase} ${rising}`);
      assert.ok(scenes.includes(after(phase, { rising }, st).scene));
    }
  });
  test("polar day (no night, no dusk): no supper and no kiss, the sprig, the table, the étrennes and the wishes; polar night: the evening, the étrennes, no sprig scene", () => {
    const polarDay = ["dawn", "morning", "afternoon"].flatMap((phase) => [day(0, phase), day(1, phase), day(1, phase, {}, { given: true }), after(phase)]).map((p) => p.scene);
    assert.ok(!polarDay.some((s) => ["supper", "midnight"].includes(s)));
    for (const s of ["sprig", "table", "etrennes", "wishes"]) assert.ok(polarDay.includes(s), s);
    const polarNight = [0, 1].flatMap((d) => [true, false].map((rising) => day(d, "night", { rising }).scene));
    assert.deepEqual(polarNight, ["quiet", "midnight", "quiet", "stroll"]);
    assert.equal(day(1, "night", { rising: null }).scene, "etrennes", "a night with no day known: the étrennes");
    assert.equal(day(0, "night", { rising: false }).sprig, true, "the sprig hangs at the kiss, seen hung or not");
  });
  test("the weather does not change the plan (LOOKS carries it)", () => {
    for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) for (const o of [...EVENING, { phase: "morning" }, { phase: "afternoon" }]) {
      assert.equal(day(0, o.phase, { ...o, family }).scene, day(0, o.phase, o).scene);
      assert.equal(day(1, o.phase, { ...o, family }).scene, day(1, o.phase, o).scene);
    }
  });
  test("the corners: the door on the first card, then the table, then the clock; the tall door and the clock top-right (a tile's right half is usually empty), the table top-left", () => {
    assert.deepEqual([WANT, TALL], [["door", "table", "clock"], ["door", "clock"]]);
    assert.deepEqual(corners([{ el: "a", width: 300 }, { el: "b", width: 150 }]), { door: { el: "a", zone: "top-right" }, table: { el: "a", zone: "top-left" }, clock: { el: "b", zone: "top-right" } });
    assert.deepEqual(corners([{ el: "a", width: 150 }]), { door: { el: "a", zone: "top-right" }, table: null, clock: null });
    assert.deepEqual(corners([{ el: "a", width: 150 }, { el: "b", width: 150 }, { el: "c", width: 150 }]), { door: { el: "a", zone: "top-right" }, table: { el: "b", zone: "top-left" }, clock: { el: "c", zone: "top-right" } });
  });
  test("each place has its own stops (the door's, the table's): a window going from one scene to the next never plays a beat at the other's place; no n: the family puts up none of its own", () => {
    assert.match(SRC, /id: `visit-\$\{place\}`, ms: 500, indoor: who !== "caller" \}/, "no n; the household steps in at its stop, the caller stays out of doors");
    assert.doesNotMatch(SRC.split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n"), /n: 0/);
    assert.equal((SRC.match(/, "door"\);/g) || []).length, 2, "the sprig and the étrennes at the door");
    assert.match(SRC, /\}, null, "table"\);/);
  });
  test("the evening's round has both scenes, in the order of the phase", () => {
    assert.deepEqual(EVE, { dusk: ["supper", "midnight"], night: ["midnight", "supper"] });
  });
});

describe("jour-de-l-an-fr: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, ch) => (g.join("").match(new RegExp(ch, "g")) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 14], 9]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 17], 9]);
    for (const who of ["parent", "partner", "neighbour", "caller"]) assert.deepEqual([size(ART[who].frames), ART[who].frames.length], [[12, 17], 9], who);
    assert.deepEqual([size(DOOR), DOOR.length, size(TABLE), TABLE.length], [[16, 26], 6, [26, 10], 2]);
    assert.deepEqual([size([ENVELOPE]), size([CALENDAR]), size([GREETING])], [[6, 4], [6, 7], [6, 5]]);
  });
  test("the door: the sprig (green leaves, white berries) only in the sprig frames; the householder with the envelope, then with the calendar; closed, no one", () => {
    const sprigAt = (g) => g.slice(2, 8).map((r) => r.slice(6, 10)).join("");
    for (const st of [CLOSED, OPEN_ENVELOPE, OPEN_CALENDAR]) {
      assert.equal(sprigAt(DOOR[doorFrame(st, true)]).includes("t"), true);
      assert.equal(count(DOOR[doorFrame(st, false)], "t"), 0, "no mistletoe before it is hung");
      assert.equal(doorFrame(st, true), st + DOOR_SPRIG);
    }
    assert.ok(SPRIG.join("").replace(/[.k]/g, "").split("").every((ch) => ch === "t" || ch === "n"), "green and white");
    assert.equal(count(DOOR[CLOSED], "s"), 0, "the closed door: nobody");
    assert.ok(count(DOOR[OPEN_ENVELOPE], "s") > 0 && count(DOOR[OPEN_ENVELOPE], "z") > 0, "the open doorway with the householder");
    const hands = (g) => g.slice(15, 19).map((r) => r.slice(12)).join("");
    assert.ok(hands(DOOR[OPEN_ENVELOPE]).includes("k") && !hands(DOOR[OPEN_ENVELOPE]).includes("u"), "the envelope held out");
    assert.ok(hands(DOOR[OPEN_CALENDAR]).includes("u"), "the calendar taken");
  });
  test("the table: the cloth bare, then plates and plain glasses; no candle, no bottle", () => {
    assert.equal(count(TABLE[BARE], "n") + count(TABLE[BARE], "i"), 0);
    assert.equal(count(TABLE[LAID], "i"), 9, "three plain glasses");
    assert.equal(count(TABLE[LAID], "n"), 12, "three plates");
    for (const g of TABLE) assert.equal(count(g, "y") + count(g, "x"), 0, "no flame, no wine");
  });
  test("the grown-ups lean in to kiss (frame 8) and hold their arm out to give (frame 7); the child cheers with both arms up", () => {
    assert.deepEqual([STAND, GIVE, KISS, CHEER], [6, 7, 8, 8]);
    const top = (g) => g.slice(0, 6);
    assert.deepEqual(top(ADULT[KISS]).map((r) => r.slice(1)), top(ADULT[STAND]).map((r) => r.slice(0, -1)), "the head and shoulders one pixel forward");
    assert.equal(ADULT[GIVE][8].at(-1), "s", "the hand out in front");
    assert.ok(KID[CHEER][2].startsWith("s") && KID[CHEER][2].endsWith("s"), "both hands up");
  });
  test("nothing written: the envelope, the calendar and the greeting card are pictures", () => {
    for (const g of [ENVELOPE, CALENDAR, GREETING]) assert.ok(g.every((r) => /^[.a-z]+$/.test(r)));
    assert.ok(count(GREETING, "t") > 0, "a sprig on the card");
  });
  test("no fireworks, no confetti, no popper: the source names none of the families' names", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/jour-de-l-an-fr.js", import.meta.url), "utf8").split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n");
    assert.ok(!/\bfw[A-Z]\w*|\bconfetti\w*|\bpopperBurst\b/.test(src));
    assert.ok(/\bclockStrike\(run, [^;]*\{ sparks: false \}/.test(src), "the strike without sparks");
    assert.ok(/stops = at \? \{ id: `visit-\$\{place\}`, ms: \d+(, indoor: [^}]*)? \}/.test(src), "a walk stops only where the show places its stop (stops without a picture: none of the family's)");
  });
  test("every palette letter used is defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in I.JL_PAL, `${k}: ${ch}`);
  });
});
