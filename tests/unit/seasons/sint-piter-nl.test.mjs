import { test } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("sint-piter-nl"), I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, phase, rising, more = {}) => ({ part, dayIndex, phase, rising, family: "clear", condition: "sunny", band: "cold", temperature: 5, ...more });

test("19 and 20 February lead up, the 21st is the day, nothing after", () => {
  for (const y of [2027, 2028, 2029, 2030, 2031]) {
    assert.equal(beat(y, 2, 18), null);
    assert.deepEqual(beat(y, 2, 19), ["sint-piter-nl", "lead", 0]);
    assert.deepEqual(beat(y, 2, 20), ["sint-piter-nl", "lead", 1]);
    assert.deepEqual(beat(y, 2, 21), ["sint-piter-nl", "day", 0]);
    assert.equal(beat(y, 2, 22), null);
  }
});
test("each part of the day has the scenario's scenes", () => {
  const PH = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  const row = (part, d) => PH.map(([p, r]) => I.sceneOf(ctx(part, d, p, r)).join("+"));
  assert.deepEqual(row("lead", 0), ["stable", "stable", "school", "ride+window", "window", "window"]);
  assert.deepEqual(row("lead", 1), ["stable", "stable", "ride", "window+ride", "window", "window"]);
  assert.deepEqual(row("day", 0), ["stable", "quay", "ride", "balloons+ride", "farewell", "shoe+door"]);
});
test("turns go round; balloons and the shoe play once a date", () => {
  const play = (c, n) => { let st = {}; return Array.from({ length: n }, () => { const { scene, mark } = I.nextScene(c, st); if (mark) st = { ...st, [mark[0]]: mark[1] }; return scene; }); };
  assert.deepEqual(play(ctx("lead", 0, "afternoon", false), 4), ["ride", "window", "ride", "window"]);
  assert.deepEqual(play(ctx("lead", 1, "afternoon", false), 3), ["window", "ride", "window"]);
  assert.deepEqual(play(ctx("day", 0, "afternoon", false), 3), ["balloons", "ride", "ride"]);
  assert.deepEqual(play(ctx("day", 0, "night", false), 3), ["shoe", "door", "door"]);
});
test("weather: hoods in rain and storm, jumpers only in dry heat, the cloak by wind and wet", () => {
  const look = (more) => I.lookOf(ctx("day", 0, "morning", true, more));
  assert.equal(look({ family: "rain", condition: "rainy" }).wet, true);
  assert.equal(look({ family: "storm", condition: "lightning-rainy" }).hurry, 1.5);
  assert.equal(look({ temperature: 27, band: "hot" }).hot, true);
  assert.equal(look({ family: "rain", temperature: 27 }).hot, false);
  assert.equal(look({ condition: "windy", family: "cloudy" }).cloak, "wind");
  assert.equal(look({ condition: "rainy", family: "rain" }).cloak, "wet");
});
test("the stage: the horse from 200 px, on foot below; the quay full from 260 px, short from 200", () => {
  assert.deepEqual([150, 200, 259, 260].map((w) => I.stageOn(w).ride), ["foot", "horse", "horse", "horse"]);
  assert.deepEqual([199, 200, 259, 260].map((w) => I.stageOn(w).quay), ["none", "short", "short", "long"]);
});
test("a crossing never takes long, however wide", () => {
  for (const dist of [200, 800, 3000, 6000]) assert.ok(dist / I.paceFor(dist) <= 20, `${dist}`);
});
test("sprites: no red on his cloak, no white on the horse but the glint of its eye", () => {
  const count = (frame, chars) => frame.join("").split("").filter((c) => chars.includes(c)).length;
  for (const s of ["sp_dry", "sp_wind", "sp_wet"]) for (const f of I.ART[s].frames) assert.equal(count(f, "rdER"), 0, s);
  for (const s of ["horse_calm", "horse_wind"]) for (const f of I.ART[s].frames) assert.ok(count(f, "nWiX") <= 2, s);
  assert.ok(Object.keys(I.ART).every((n) => !/umbrella/i.test(n)));
});
test("in the snow: heaped on his mitre and on both shoulders, edged", () => {
  for (const s of ["sp_drySnow", "sp_windSnow", "sp_wetSnow"]) {
    const f = I.ART[s].frames[6], at = (y0, y1, x0, x1) => f.slice(y0, y1).map((r) => r.slice(x0, x1)).join("");
    for (const part of [at(5, 10, 8, 16), at(16, 20, 5, 11), at(17, 21, 15, 19)]) assert.ok(/n/.test(part) && /x/.test(part), s);
  }
});
test("the boot and the child's hands are one picture, and the boot never covers the face", () => {
  const frames = I.ART.smallBoot.frames, head = I.ART.small.frames[I.PF.stand];
  const eye = head.findIndex((r) => r.includes("sk"));
  for (const f of frames) assert.ok(f.join("").includes("P"), "the boot in every frame");
  for (const f of frames.slice(0, 3)) assert.ok(f[eye].includes("sk") || f[eye].includes("ks"), "the eye is seen");
  const held = frames[2], skin = held.slice(0, eye - 2).join("");
  assert.ok([...skin].filter((c) => c === "s").length >= 8, "both hands up by the boot");
});
test("the parent lifts the sack with a hand on it in every frame that holds it", () => {
  for (const sheet of ["parentSack", "parentSackHood"]) {
    const tops = I.ART[sheet].frames.slice(2).map((f) => f.findIndex((r) => r.includes("U")));
    assert.ok(tops.every((t) => t >= 0));
    assert.ok(tops[0] > tops[1] && tops[1] > tops[2] && tops[2] > tops[3], `rising: ${tops}`);
    I.ART[sheet].frames.slice(2).forEach((f, i) => assert.ok(f.slice(tops[i], tops[i] + 10).join("").includes("ss"), `${sheet} ${i + 2}`));
  }
});
test("the frost's puffs are edged; the horse's follow its head down", () => {
  const [puff] = I.ART.puff.frames;
  assert.deepEqual([puff[0].length, puff.length], [5, 3]);
  assert.ok(puff.join("").includes("x"));
  assert.ok(I.NOSTRILS.down[1] > I.NOSTRILS.mid[1] && I.NOSTRILS.mid[1] > I.NOSTRILS.up[1]);
});
test("the shop window is lit a warm yellow", () => {
  const [r, g, b] = I.SP_PAL.O.match(/\w\w/g).map((h) => parseInt(h, 16));
  assert.ok(r > 230 && g > 180 && b < 150);
  assert.ok(I.ART.shop.frames[0].some((row) => row.includes("OOOO")));
});
