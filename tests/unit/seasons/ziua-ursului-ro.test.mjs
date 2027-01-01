// Ziua Ursului: 2 February only; which scene plays under which sky, at which
// time of day and after what the date has seen; the stage on a card; the
// sprite rules (nothing on the bear, the shadow's shape, the den).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "ziua-ursului-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 2, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const GREY = { family: "cloudy", condition: "cloudy" };
// the scenes of n sequences in one time of day, as the show counts its turns
const run = (o, st, n = 4) => { const out = []; let turn = 0; for (let i = 0; i < n; i++) { const p = I.planOf(ctx(o), st, turn); out.push(p.scene); turn = p.next; if (p.scene === "out") st = { ...st, down: true }; } return out; };

describe("Ziua Ursului on the calendar", () => {
  test("2027 to 2031: 2 February alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 1), null);
      assert.deepEqual(beat(y, 2, 2), [ID, "day", 0]);
      assert.equal(beat(y, 2, 3), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures], ["Ziua Ursului", "0.3.7", ["nationwide"], ["romania"]]);
    assert.deepEqual(S.aka, ["Stretenia", "Martinul cel Mare", "Întâmpinarea Domnului"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const cells = (o, down) => CELLS.map(([phase, rising]) => { const r = I.rowOf(ctx({ ...o, phase, rising }), !o.family || o.family === "clear", down); return [r.opener, ...r.list].filter(Boolean).join(" "); });
  test("the table: clear, grey, the den down, the dark", () => {
    assert.deepEqual(cells({}, false), ["snore", "peek", "shadow", "shadow snore", "snore", "snore"]);
    assert.deepEqual(cells(GREY, false), ["snore", "peek", "out", "out out dance drink", "out drink roam", "snore"]);
    assert.deepEqual(cells({}, true), ["roam", "peek", "shrug", "shrug roam", "roam", "roam"]);
  });
  test("turns: A, B, A, B; a grey day knocks the den down first", () => {
    assert.deepEqual(run({ phase: "afternoon", rising: false }, {}), ["shadow", "snore", "shadow", "snore"]);
    assert.deepEqual(run({ ...GREY, phase: "afternoon", rising: false }, {}), ["out", "dance", "drink", "out"]);
    assert.deepEqual(run({ ...GREY, phase: "dusk", rising: false }, {}), ["out", "drink", "roam", "drink"]);
    assert.deepEqual(run({ ...GREY }, {}, 3), ["out", "out", "out"]);
    assert.deepEqual(run({ phase: "afternoon", rising: false }, { down: true }), ["shrug", "roam", "shrug", "roam"]);
  });
  test("a shadow only under a clear sky, in the morning and the afternoon, away from the sun", () => {
    const sh = (o) => I.planOf(ctx(o)).shadow;
    assert.deepEqual(CELLS.map(([phase, rising]) => sh({ phase, rising })), [0, 0, 1, -1, 0, 0]);
    assert.equal(sh({ family: "partly", condition: "partlycloudy" }), 1);
    for (const family of ["cloudy", "fog", "rain", "snow", "storm", "exceptional"]) assert.equal(sh({ family }), 0, family);
  });
  test("the walk along the bottom: sunny, grey, or plain (dawn, dusk, dark, and a clear sky after grey)", () => {
    const w = (o, st) => I.planOf(ctx(o), st).walk;
    assert.deepEqual([w({}), w(GREY), w({}, { grey: true }), w({ phase: "dusk" }), w({ phase: "night", rising: false })], ["sunny", "grey", "plain", "plain", "plain"]);
  });
  test("weather and temperature", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ band: "freezing", temperature: -8 }).frost, p({ band: "freezing", temperature: -8 }).ice], [true, true]);
    assert.equal(p({ temperature: 12 }).ice, false);
    assert.equal(p({ temperature: 10 }).mild, true);
    assert.equal(p({ temperature: 27, band: "warm" }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.deepEqual([p({ family: "storm" }).storm, p({ family: "storm" }).wet, p({ family: "rain" }).wet, p({ family: "snow" }).snow, p({ family: "fog" }).fog], [true, true, true, true, true]);
  });
  test("the dialog's scenes: every one a time of day can bring", () => {
    const all = CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })));
    assert.deepEqual(all[2], ["shadow", "out", "shrug"]);
    assert.deepEqual([...new Set(all.flat())].sort(), [...I.SCENES].sort());
  });
  test("the stage: a den from 240 px, head and shoulders from 170 px, none below", () => {
    assert.equal(I.stageOn(169), null);
    assert.equal(I.stageOn(170).form, "narrow");
    assert.equal(I.stageOn(239).form, "narrow");
    assert.equal(I.stageOn(240).form, "wide");
    assert.equal(I.stageOn(359).water, null);
    assert.ok(I.stageOn(360).water > I.stageOn(360).mouth + 150);
  });
});

describe("the sprites", () => {
  const letters = (frames) => new Set(frames.flat().join("").replace(/\./g, ""));
  const top = (f) => f.findIndex((r) => /[^.]/.test(r));
  test("the bear is fur, muzzle, eyes and nose only: nothing is worn", () => {
    for (const ch of letters(I.BEAR)) assert.ok("BDMENR".includes(ch), ch);
    assert.equal(I.BEAR.length, 36);
  });
  test("upright he is a head taller than the watcher, on four legs about as high as his chest", () => {
    const tall = (f) => f.length - top(f);
    const man = tall(I.WATCH[""][I.WF.stand]);
    assert.ok(tall(I.BEAR[I.F.up]) >= man + 9, `${tall(I.BEAR[I.F.up])} ${man}`);
    assert.ok(tall(I.BEAR[I.F.stand]) < man && tall(I.BEAR[I.F.stand]) > man / 2);
  });
  test("the cap pulled down stays down on the walk, the eye free", () => {
    const W = I.WATCH[""];
    assert.equal(W.length, 12);
    for (const i of [I.WF.low, I.WF.walkLow, I.WF.walkLow + 1]) {
      assert.equal(W[i][6][10], "E", `eye, frame ${i}`);
      assert.deepEqual(W[i].slice(0, 10).map((r) => r.slice(7, 13)), W[I.WF.low].slice(0, 10).map((r) => r.slice(7, 13)), `cap, frame ${i}`);
    }
  });
  test("snow on the lifted cap goes up with it", () => {
    const f = I.ART.watcherSnow.frames[I.WF.lifted].slice(0, 3);
    for (const r of f) assert.ok(r.lastIndexOf("n") <= 8, r);
    assert.ok(f.some((r) => r.includes("n")));
  });
  test("the den falls in two pictures, as high as the bear on four legs", () => {
    const [up, half, flat] = I.DEN_ART.den.map((f) => f.length - top(f));
    assert.ok(up >= 16 && half < up && flat < half);
  });
});
