// Halloween: the window on the calendar (lead-up 29–30 Oct, the day 31 Oct,
// afterglow 1 Nov), the beat each part plays in every phase, and the sprite
// rules (children clearly children in five costumes, the ghost's shoes under
// the sheet, no devil's red, the jack-o'-lanterns' states, a glow that never blinks).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("halloween-us");
const { ART, HW_PAL, COSTUME, COSTUMES, ACTOR, KID, CAT, BAT, LANTERN, LANTERN_SNOW, BATS, PAPER_BAT, BAT_AT, WEB, PAIR, PAIR_UMB, PLAIN, CARVE, LIGHT, SLUMP, BARE, HUNG, costumeFrames, plan, troupeOf } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Halloween on the calendar", () => {
  test("lead-up 29–30 Oct, the day 31 Oct, afterglow 1 Nov, every year", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 10, 28), null, `${y}-10-28`);
      assert.deepEqual(beat(y, 10, 29), ["halloween-us", "lead", 0]);
      assert.deepEqual(beat(y, 10, 30), ["halloween-us", "lead", 1]);
      assert.deepEqual(beat(y, 10, 31), ["halloween-us", "day", 0]);
      assert.deepEqual(beat(y, 11, 1), ["halloween-us", "after", 0]);
      assert.equal(beat(y, 11, 2), null, `${y}-11-02`);
    }
  });
  test("countdown and afterglow counters", () => {
    const l = T.resolveDate(T.DAY.num(2026, 10, 29), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [2, 2]);
    const a = T.resolveDate(T.DAY.num(2026, 11, 1), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [1, 1]);
  });
  test("the United States calendar, nationwide; through the card with the others switched off", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    const at = (date, cfg = only("halloween-us")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-10-31"), ["halloween-us", "day"]);
    assert.equal(at("2027-10-31", { seasons: { ...only("halloween-us").seasons, "halloween-us": false } }), null);
  });
  test("snow caps in snow, whatever the date", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "clear" }), false);
  });
});

describe("Halloween: the beat per part and phase", () => {
  const c = (part, phase, o = {}) => plan({ part, phase, rising: null, family: "clear", dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
  // A date starts at solar midnight: night with rising true is the small hours BEFORE that date's dawn.
  test("29 Oct: in the small hours the pumpkins stand plain; carving by day, lighting them from dusk", () => {
    const small = c("lead", "night", { daysToDay: 2, rising: true });
    assert.deepEqual([small.scene, small.lanterns, small.frame, small.bats, small.webs], ["cat", 3, PLAIN, null, 0], "chosen, not yet carved");
    for (const phase of ["dawn", "morning", "afternoon"]) assert.deepEqual([c("lead", phase, { daysToDay: 2 }).scene, c("lead", phase, { daysToDay: 2 }).frame], ["carve", PLAIN]);
    for (const [phase, rising] of [["dusk", false], ["night", false], ["night", null]]) assert.deepEqual([c("lead", phase, { daysToDay: 2, rising }).scene, c("lead", phase, { daysToDay: 2, rising }).frame], ["light", CARVE]);
    assert.equal(c("lead", "morning", { daysToDay: 2 }).lanterns, 3);
    assert.equal(c("lead", "morning", { daysToDay: 2 }).bats, null, "no bats before the 30th");
  });
  test("30 Oct: in the small hours the three carved pumpkins, lit, nothing hung yet; by day the bat strings go up, lit from dusk and in fog", () => {
    const small = c("lead", "night", { daysToDay: 1, rising: true });
    assert.deepEqual([small.scene, small.lanterns, small.frame, small.bats, small.webs], ["cat", 3, LIGHT, null, 0]);
    const p = c("lead", "afternoon", { daysToDay: 1 });
    assert.deepEqual([p.scene, p.lanterns, p.frame, p.bats, p.webs], ["hang", 4, CARVE, BARE, 2]);
    assert.equal(c("lead", "dusk", { daysToDay: 1 }).frame, LIGHT);
    assert.equal(c("lead", "night", { daysToDay: 1 }).frame, LIGHT);
    assert.equal(c("lead", "morning", { daysToDay: 1, family: "fog" }).frame, LIGHT);
  });
  test("31 Oct: the eve in the small hours, the cat at dawn, the parade by day, trick-or-treat from dusk", () => {
    const small = c("day", "night", { rising: true });
    assert.deepEqual([small.scene, small.frame, small.bats, small.flyby], ["cat", LIGHT, HUNG, false], "dressed and lit, nobody out yet");
    assert.equal(c("day", "dawn").scene, "cat");
    for (const phase of ["morning", "afternoon"]) { const p = c("day", phase); assert.deepEqual([p.scene, p.frame, p.flyby], ["parade", CARVE, false]); }
    assert.deepEqual([c("day", "dusk").scene, c("day", "dusk").frame, c("day", "dusk").flyby], ["trick", LIGHT, false]);
    for (const rising of [false, null]) assert.deepEqual([c("day", "night", { rising }).scene, c("day", "night", { rising }).flyby], ["trick", true]);
    for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [true, false]) { const p = c("day", phase, { rising }); assert.deepEqual([p.lanterns, p.bats, p.webs], [4, HUNG, 2]); }
  });
  test("1 Nov: its small hours are Halloween's late night (lit porches, the cat, bats across the sky); then slumped pumpkins, wrappers, the pair", () => {
    const late = c("after", "night", { rising: true });
    assert.deepEqual([late.scene, late.lanterns, late.frame, late.bats, late.webs, late.flyby, late.wrappers], ["cat", 4, LIGHT, HUNG, 2, true, false]);
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(c("after", phase).scene, "pair");
    for (const rising of [false, null]) { const p = c("after", "night", { rising }); assert.deepEqual([p.scene, p.frame, p.flyby], ["cat", SLUMP, false]); }
    const p = c("after", "afternoon");
    assert.deepEqual([p.lanterns, p.frame, p.wrappers, p.bats, p.webs], [4, SLUMP, true, null, 0]);
  });
  test("the count of pumpkins never drops within a date or from one date's evening to the next small hours", () => {
    const n = (o) => c(o.part, o.phase, o).lanterns;
    assert.ok(n({ part: "lead", phase: "dusk", daysToDay: 2 }) <= n({ part: "lead", phase: "night", rising: true, daysToDay: 1 }));
    assert.ok(n({ part: "lead", phase: "night", rising: true, daysToDay: 1 }) <= n({ part: "lead", phase: "dawn", daysToDay: 1 }));
    assert.equal(n({ part: "day", phase: "night" }), n({ part: "after", phase: "night", rising: true }));
    assert.equal(n({ part: "after", phase: "night", rising: true }), n({ part: "after", phase: "dawn" }));
  });
  test("every part, phase and weather has a scene", () => {
    for (const part of ["lead", "day", "after"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const family of ["clear", "rain", "snow", "fog", "storm"]) for (const rising of [true, false, null])
      for (const daysToDay of part === "lead" ? [1, 2] : [0]) assert.ok(c(part, phase, { family, rising, daysToDay }).scene);
  });
  test("the ghost leads; a different set of costumes each sequence, never two of a kind", () => {
    for (let turn = 0; turn < 8; turn++) {
      const trick = troupeOf("trick", turn), parade = troupeOf("parade", turn);
      assert.equal(trick.length, 3);
      assert.equal(parade.length, 4);
      for (const t of [trick, parade]) { assert.equal(t[0], "ghost"); assert.equal(new Set(t).size, t.length); assert.ok(t.every((k) => COSTUMES.includes(k))); }
    }
    assert.notDeepEqual(troupeOf("trick", 1), troupeOf("trick", 2));
  });
});

describe("Halloween: sprites", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("five costumes and the everyday child: 6 frames of 12 × 16, each costume carrying its pumpkin bucket", () => {
    assert.deepEqual(COSTUMES, ["ghost", "witch", "skeleton", "pumpkin", "catsuit"]);
    for (const id of COSTUMES) {
      const fs = costumeFrames(id);
      assert.equal(fs.length, 6);
      assert.deepEqual(size(fs), [12, 16]);
      assert.ok(fs.every((f) => f.slice(9, 12).every((r) => r.slice(9).includes("p"))), `${id}: the bucket in the hand`);
      assert.ok(ACTOR[id], `${id}: an actor name`);
    }
    assert.equal(KID.length, 6);
    assert.deepEqual(size(KID), [12, 16]);
    assert.ok(!KID.join("").includes("p"), "the everyday child carries no bucket");
  });
  test("children clearly children: a face showing (skin) in every costume but the ghost, whose shoes show under the sheet", () => {
    for (const id of COSTUMES.filter((k) => k !== "ghost")) assert.ok(COSTUME[id].top.slice(5, 9).join("").includes("s"), `${id}: the child's face`);
    const ghost = costumeFrames("ghost");
    assert.ok(!COSTUME.ghost.top.join("").includes("s"), "the sheet covers the face");
    assert.ok(ghost.every((f) => f[15].includes("r") && f[13].includes("u")), "jeans and red sneakers under the hem");
  });
  test("no devil: no red, no horns in any costume's head or body", () => {
    for (const id of COSTUMES) assert.ok(!/[rd]/.test(COSTUME[id].top.join("")), `${id}: no red`);
    for (const id of COSTUMES) assert.ok(!/[rd]/.test(costumeFrames(id).map((f) => f.slice(0, 13).join("")).join("")), `${id}`);
  });
  test("the black cat walks in 6 frames of 14 × 10 with yellow eyes; the bats flap in 2", () => {
    assert.equal(CAT.length, 6);
    assert.deepEqual(size(CAT), [14, 10]);
    assert.ok(CAT.every((f) => f.join("").includes("y")));
    assert.equal(BAT.length, 2);
    assert.deepEqual(size(BAT), [11, 6]);
    assert.ok(BAT.every((f) => f.join("").includes("i") && !/[xzko]/.test(f.join(""))), "a body lighter than the night sky");
  });
  test("the jack-o'-lantern: plain, carved, lit, slumped; only the lit one has candle light", () => {
    assert.equal(LANTERN.length, 4);
    assert.deepEqual(size(LANTERN), [11, 10]);
    assert.ok(!LANTERN[PLAIN].join("").includes("k"), "no face before carving");
    assert.ok(LANTERN[CARVE].join("").includes("k") && !LANTERN[CARVE].join("").includes("j"));
    assert.ok(LANTERN[LIGHT].join("").includes("j") && !LANTERN[LIGHT].join("").includes("k"));
    assert.ok(!LANTERN[SLUMP].join("").includes("j"), "the candle is out the morning after");
    const top = (f) => f.findIndex((r) => r.includes("p"));
    assert.ok(top(LANTERN[SLUMP]) > top(LANTERN[PLAIN]), "slumped: lower");
    assert.ok(LANTERN_SNOW.every((f) => f.join("").includes("n")), "snow on top in snow");
  });
  test("the porch: stakes standing above a sagging string, knots for three paper bats; a cobweb; the pair, with an umbrella for rain", () => {
    assert.deepEqual(size(BATS), [35, 11]);
    assert.equal(ART.bats.ring, false, "a thin string, not a rail");
    const rowOf = (f, x) => f.findIndex((r) => r[x] !== ".");
    assert.ok(BATS.every((f) => f.every((r) => r[0] === "a" && r[34] === "a")), "two stakes, top to bottom");
    assert.ok(rowOf(BATS[BARE], 1) >= 2, "the stakes stand above the string");
    assert.equal(rowOf(BATS[BARE], 17), rowOf(BATS[BARE], 1) + 1, "it sags a pixel in the middle");
    assert.ok(BATS[BARE].every((r) => r.slice(1, 34).replace(/\./g, "").length <= 33) && BATS[BARE].join("").match(/c/g).length === 33, "one pixel of string a column");
    assert.equal((BATS[HUNG].join("").match(/k/g) || []).length, BAT_AT.length, "a knot for each bat");
    for (const x of BAT_AT) assert.ok(BATS[HUNG].filter((r) => r[x] === "c").length >= 2, `a thread under the knot at ${x}`);
    assert.deepEqual(size([PAPER_BAT]), [7, 3]);
    assert.ok(PAPER_BAT[2].includes(".") && PAPER_BAT.join("").match(/z/g).length >= 14, "a bat with notched wings, 7 px");
    assert.deepEqual(size([WEB]), [9, 9]);
    assert.equal(ART.web.ring, false);
    assert.equal(PAIR.length, 4);
    assert.deepEqual(size(PAIR), [30, 20]);
    assert.deepEqual(size(PAIR_UMB), [30, 20]);
    assert.ok(PAIR_UMB.every((f) => f.slice(0, 6).join("").includes("u")) && PAIR.every((f) => !f.slice(0, 6).join("").includes("u")));
    assert.ok(PAIR.every((f) => f.join("").includes("s")), "two children");
  });
  test("every colour is in the palette", () => {
    for (const [k, a] of Object.entries(ART)) for (const f of a.frames) for (const ch of f.join("")) assert.ok(ch === "." || (a.pal || HW_PAL)[ch], `${k}: ${ch}`);
  });
  test("the jack-o'-lantern's glow: the shared lantern glow (a slow breath), never a blink", async () => {
    const { readFileSync } = await import("node:fs");
    const src = readFileSync(new URL("../../../src/seasons/halloween-us.js", import.meta.url), "utf8");
    assert.match(src, /glowHtml\(LANTERN_GLOW/);
    assert.doesNotMatch(src, /steps\([^)]*\)[^;]*glow|flicker|blink\(/i);
  });
});
