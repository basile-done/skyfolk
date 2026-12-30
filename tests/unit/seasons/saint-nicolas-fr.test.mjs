import { test } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("saint-nicolas-fr"), I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, phase, rising, more = {}) => ({ part, dayIndex: 0, phase, rising, family: "clear", condition: "sunny", band: "cold", temperature: 5, ...more });
const all = (sheet) => I.ART[sheet].frames;
const count = (frame, chars) => frame.join("").split("").filter((c) => chars.includes(c)).length;

test("the 5th leads up, the 6th is the day, nothing before or after", () => {
  for (const y of [2027, 2028, 2029, 2030, 2031]) {
    assert.equal(beat(y, 12, 4), null);
    assert.deepEqual(beat(y, 12, 5), ["saint-nicolas-fr", "lead", 0]);
    assert.deepEqual(beat(y, 12, 6), ["saint-nicolas-fr", "day", 0]);
    assert.equal(beat(y, 12, 7), null);
  }
});
test("each part of the day has the scenario's scenes", () => {
  const PH = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  const row = (part) => PH.map(([p, r]) => I.sceneOf(ctx(part, p, r)).join("+"));
  assert.deepEqual(row("lead"), ["road", "bakery", "bakery", "bakery", "shoes", "wait+visit"]);
  assert.deepEqual(row("day"), ["visit", "find", "find+little", "round", "round", "rest"]);
});
test("the wait plays once, then the visit; the morning turns go round", () => {
  const play = (c, n) => { let st = {}; return Array.from({ length: n }, () => { const { scene, mark } = I.nextScene(c, st); if (mark) st = { ...st, [mark[0]]: mark[1] }; return scene; }); };
  assert.deepEqual(play(ctx("lead", "night", false), 4), ["wait", "visit", "visit", "visit"]);
  assert.deepEqual(play(ctx("day", "morning", true), 4), ["find", "little", "find", "little"]);
});
test("weather: rain and storm, wind, snow, fog, heat", () => {
  const look = (more) => I.lookOf(ctx("day", "night", true, more));
  assert.equal(look({ family: "rain", condition: "rainy" }).cloak, "wet");
  assert.equal(look({ family: "storm", condition: "lightning-rainy" }).cloak, "storm");
  assert.equal(look({ family: "cloudy", condition: "windy" }).cloak, "wind");
  assert.equal(look({ family: "snow", condition: "snowy" }).snow, true);
  assert.equal(look({ family: "fog", condition: "fog" }).fog, true);
  assert.equal(look({ temperature: 27, band: "hot" }).hot, true);
  assert.equal(look({ family: "rain", temperature: 27 }).hot, false);
  assert.equal(look({ band: "freezing", temperature: -4 }).freezing, true);
});
test("a crossing never takes a minute, however wide the dashboard", () => {
  for (const dist of [200, 800, 3000, 6000]) assert.ok(dist / I.paceFor(dist) <= 20, `${dist}`);
});
test("the door stands a third along the card, never so far that the house leaves it", () => {
  for (const width of [200, 250, 400, 900]) {
    const x = I.doorIn({ width });
    assert.ok(x >= 82 && x <= Math.max(82, width / 3) + 1, `${width}: ${x}`);
  }
});
test("no umbrella art anywhere, and nobody has sticks", () => {
  assert.ok(Object.keys(I.ART).every((n) => !/umbrella|rod|switch|stick/i.test(n)));
});
test("the saint: a white mitre with a gold band, a beard, never a red hat", () => {
  for (const sheet of [I.sheetSaint("dry", false), I.sheetSaint("wind", false), I.sheetSaint("wet", false)]) {
    const f = all(sheet)[0], top = f.findIndex((r) => r.includes("W")), mitre = f.slice(top, top + 7).join("");
    assert.ok(mitre.includes("Y"), `${sheet}: gold`);
    assert.ok(count(f, "W") > 100, `${sheet}: white beard and robe`);
    if (sheet.includes("dry")) assert.equal(count(f.slice(top, top + 4), "Rq"), 0, `${sheet}: no red hat`);
  }
});
test("every figure's sheets hold their pose lists, both feet on the last row", () => {
  for (const [sheet, n] of [[I.sheetName("girl", false), Object.keys(I.PPOSE).length], [I.sheetName("boy", true), Object.keys(I.PPOSE).length], [I.sheetSaint("dry", false), Object.keys(I.SPOSE).length], [I.donkeyName(true, false), Object.keys(I.DPOSE).length]]) {
    const frames = all(sheet);
    assert.equal(frames.length, n, sheet);
    for (const f of frames) assert.ok(/[^.]/.test(f[f.length - 1] + f[f.length - 2]), `${sheet}: stands`);
  }
});
test("the brioche men have raisin eyes; the glass is a tumbler of milk that can be upside down", () => {
  assert.ok(I.BRIOCHE[0].some((r) => /k.*k/.test(r)));
  assert.ok(I.GLASS.length >= 4);
  assert.notDeepEqual(I.GLASS[0], I.GLASS[2]);
});
test("the carrot is a hand long and is chewed shorter in three steps", () => {
  const len = (i) => count(I.CARROT[i], "O");
  assert.ok(I.CARROT.every((f) => f[0].length <= 8), "shorter than a head is wide");
  assert.ok(len(0) > len(2) && len(2) > len(4), "three lengths");
});
test("the gingerbread's smile is one curved white line with raised ends on brown", () => {
  const plain = I.ART.gingerPlain.frames[0], iced = I.ART.ginger.frames[0];
  const changed = iced.flatMap((r, y) => [...r].flatMap((c, x) => (c !== plain[y][x] ? [[x, y, c, plain[y][x]]] : [])));
  assert.ok(changed.length >= 4 && changed.every(([, , c, was]) => c === "n" && was === "B"), "white on bare brown");
  const xs = changed.map((p) => p[0]), ys = changed.map((p) => p[1]);
  const end = (x) => changed.find((p) => p[0] === x)[1];
  assert.ok(end(Math.min(...xs)) < Math.max(...ys) && end(Math.max(...xs)) < Math.max(...ys), "raised ends");
});
test("the bitten brioche man lacks a foot; the tray empties as they are taken", () => {
  assert.ok(count(I.BRIOCHE[1], "f") < count(I.BRIOCHE[0], "f"));
  const t = I.ART.tray.frames;
  assert.ok(count(t[0], "k") > count(t[1], "k") && count(t[1], "k") > count(t[2], "k"));
});
test("the cape blows to one side of the screen for the whole scene, whichever way he faces", () => {
  const wind = { cloak: "wind" }, storm = { cloak: "storm", storm: true };
  // facing left (d < 0) a sheet is mirrored: behind him is to the right
  assert.deepEqual([I.cloakOf(wind, -1), I.cloakOf(wind, 1)], ["wind", "windF"]);
  assert.deepEqual([I.cloakOf(storm, -1), I.cloakOf(storm, 1)], ["storm", "stormB"]);
  assert.equal(I.cloakOf({ cloak: "wind", fog: true }, -1), "dry");
});
test("with the bag in his hand he has no crook, on every cloak", () => {
  for (const cloak of ["dry", "wind", "windF", "wet", "storm", "stormB"]) {
    for (const hand of ["", "B", "E"]) assert.ok(I.ART[I.sheetSaint(cloak, false, false, hand)], `${cloak}${hand}`);
  }
  const i = Object.keys(I.SPOSE).indexOf("stand");
  assert.ok(count(all(I.sheetSaint("dry", false, false, "B"))[i], "h") > 0, "a woven bag");
  assert.equal(count(all(I.sheetSaint("dry", false, false, "E"))[i], "h"), 0);
});

test("every cloak, scarf, lantern and hand has a sheet of its own", () => {
  const names = [];
  for (const cloak of ["dry", "wind", "windF", "wet", "storm", "stormB"]) for (const scarf of [false, true]) for (const hand of ["", "B", "E"]) names.push(I.sheetSaint(cloak, scarf, false, hand));
  assert.equal(new Set(names).size, names.length);
});
