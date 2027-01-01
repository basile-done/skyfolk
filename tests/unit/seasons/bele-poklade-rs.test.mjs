// Bele poklade: the date, which scene plays when, the weather's choices, the
// places on a card (no child near the fire), sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "bele-poklade-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 10, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Bele poklade on the calendar", () => {
  test("the Sunday seven weeks before Orthodox Easter, 2027 to 2031, one day", () => {
    for (const [y, m, d] of [[2027, 3, 14], [2028, 2, 27], [2029, 2, 18], [2030, 3, 10], [2031, 2, 23]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.since, S.version, S.cultures, S.region], ["Bele poklade", "0.3.4", 3, ["serbia"], ["nationwide"]]);
    assert.deepEqual(S.aka, ["Proštene poklade", "Proćke", "Bela nedelja"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("each time of the day has its scenes", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["mouse"], ["dress"], ["gate"], ["disguise", "swing", "forgive"], ["fire", "little"], ["eggs", "asleep"]]);
  });
  test("A then B and C in turn, two in turn, A then B for ever", () => {
    const run = (cell, n) => Array.from({ length: n }, (_, i) => I.turnOf(cell, i));
    assert.deepEqual(run("afternoon", 5), ["disguise", "swing", "forgive", "swing", "forgive"]);
    assert.deepEqual(run("dusk", 4), ["fire", "little", "fire", "little"]);
    assert.deepEqual(run("night", 3), ["eggs", "asleep", "asleep"]);
    assert.equal(I.planOf(ctx(), 1).scene, "swing");
  });
  test("weather: hot from 25 degrees and dry, breath when freezing, wind and storm", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ temperature: 30, family: "rain", condition: "rainy" }).hot, false);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.deepEqual([p({ family: "storm", condition: "lightning-rainy" }).storm, p({ family: "exceptional", condition: "exceptional" }).storm], [true, true]);
    assert.equal(p({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("the cast by the card's width: full, small, none", () => {
    assert.deepEqual([I.sizeOf(360), I.sizeOf(300), I.sizeOf(299), I.sizeOf(180), I.sizeOf(179)], ["full", "full", "small", "small", null]);
  });
  test("no child's path comes nearer to the fire than two body widths", () => {
    for (const w of [180, 230, 299, 300, 358, 500, 700]) {
      const f = I.fireStage(w), l = I.littleStage(w);
      for (const x of f.kids) assert.ok(f.fire - x >= 2 * I.BODY, `fire ${w}: a child at ${x}`);
      // `little`: the father stands two body widths off, the child never passes him towards the fire
      assert.ok(l.father - l.fire >= 2 * I.BODY, `${w}`);
      assert.ok(l.straw > l.father && l.takeoff > l.straw && l.start >= l.father, `${w}`);
    }
  });
});

describe("sprites", () => {
  test("every frame of a person has two eyes or a mask, on every face", () => {
    for (const who of Object.keys(I.POSES)) for (const name of I.POSES[who]) {
      if (name === "nohead") continue;
      const rows = I.person(who, name), G = I.geo(who, name), head = rows.slice(G.top, G.top + 10).join("");
      assert.ok((head.match(/k/g) || []).length >= 2, `${who} ${name}`);
    }
  });
  test("nobody is blackened: every face is skin or paper", () => {
    const G = I.geo("little", "stand"), row = I.person("little", "stand")[G.top + 3];
    assert.ok(row.includes("s"));
  });
  test("only the little one's mask has a gap; the table's brown one before the mouse has none", () => {
    const teeth = (g) => g.join("").split("t").length;
    assert.ok(teeth(I.flatMask("q", true)) < teeth(I.flatMask("q", false)));
    assert.ok(teeth(I.person("little", "stand", { mask: "on" })) < teeth(I.person("brother", "stand", { mask: "on" })));
  });
  test("the brother's moustache is shorter once a piece is off", () => {
    const n = (st) => I.person("brother", "stand", st).join("").split("Z").length;
    assert.ok(n({ mask: "on", short: true }) < n({ mask: "on" }));
  });
  test("the fire is one of three steady heights", () => {
    const tall = (l) => I.fireArt(l).findIndex((r) => r.includes("X"));
    assert.ok(tall(2) < tall(1) && tall(1) < tall(0));
  });
  test("the swing's ropes stay on the crossbar however far the board swings", () => {
    const tops = I.ANGLES.map((d) => I.rider("lass", 40, false, {}, d)[2]);
    for (const row of tops) assert.deepEqual([row[25], row[41]], ["w", "w"]);
  });
  test("whoever sits on the swing keeps the hood and rain coat", () => {
    assert.notDeepEqual(I.rider("lass", 40, false, { wet: true }), I.rider("lass", 40, false));
  });
  test("no umbrella anywhere", () => {
    for (const k of Object.keys(S.art)) assert.ok(!/umbrella/i.test(k));
  });
});
