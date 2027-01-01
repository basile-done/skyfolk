// Jocul Urșilor: 31 December only; which scene plays in which time of day and
// in what turn, the weather's choices, the places on a card, the costume's
// sprite rules (boots, two tassels, a dark opening, no face), the keeper's
// things.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "jocul-ursilor-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 4, phase: "night", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const count = (rows, set) => rows.join("").split("").filter((c) => set.includes(c)).length;

describe("Jocul Urșilor on the calendar", () => {
  test("2027 to 2031: 31 December alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 30), null);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.equal(beat(y + 1, 1, 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.cultures, S.region], ["Jocul Urșilor", "0.3.7", ["romania"], ["Moldova"]]);
    assert.deepEqual(S.aka, ["Jocul Ursului", "Umblatul cu Ursul", "Urșii de la Comănești"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [
      ["quiet"], ["quiet"], ["ready"], ["ready", "road"], ["road", "dance"], ["dance", "road", "rest"],
    ]);
  });
  test("turns: in turn in the afternoon and at night, the road once at dusk", () => {
    const run = (phase) => [0, 1, 2, 3].map((n) => I.turnOf(ctx({ phase }), n));
    assert.deepEqual(run("afternoon"), ["ready", "road", "ready", "road"]);
    assert.deepEqual(run("dusk"), ["road", "dance", "dance", "dance"]);
    assert.deepEqual(run("night"), ["dance", "road", "rest", "dance"]);
  });
  test("the walk along the bottom of a screen with no wide card", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).walk), ["dog", "dog", "keeper", "band", "band", "band"]);
  });
  test("weather: four beats in a storm, the cub late on the third; snow gives way to the mild; coats open when hot", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).beats, p({}).late], [8, 5]);
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.beats, storm.late, storm.wet, storm.wind], [4, 3, true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow", condition: "snowy", temperature: -3 }).snow, true);
    assert.equal(p({ family: "snow", condition: "snowy", temperature: 9 }).snow, false);
    assert.equal(p({ temperature: 8 }).mild, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ band: "freezing", temperature: -9 }).frost, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("places: the whole dance from 280 px, two bears and the keeper from 180, else none", () => {
    assert.equal(I.stageOn(170), null);
    assert.equal(I.stageOn(220).kind, "narrow");
    assert.deepEqual(Object.keys(I.stageOn(220)), ["kind", "cub", "big", "keeper"]);
    const tight = I.stageOn(280);
    assert.ok(tight.woman < tight.keeper && tight.keeper < tight.cub && tight.cub < tight.mid && tight.mid < tight.big && tight.big < 280 && tight.piper === undefined);
    for (const w of [340, 374, 600]) {
      const s = I.stageOn(w);
      assert.equal(s.kind, "full");
      // the keeper next to the gate's people, nobody has to cross anybody
      assert.ok(s.child < s.woman && s.woman < s.keeper && s.keeper < s.cub && s.cub < s.mid && s.mid < s.big && s.big < s.piper && s.piper < w, `${w}`);
    }
    assert.deepEqual(I.ORDER, ["piper", "keeper", "big", "mid", "cub"]);
  });
});

describe("what lies and what is handed", () => {
  test("snow on a bear lies on its shoulders alone, whatever the pose", () => {
    for (const k of ["big", "mid", "cub"]) I.ART[`${k}Snow`].frames.forEach((f, i) => {
      const head = k === "cub" ? 8 : 9, fur = I.ART[k].frames[i];
      assert.equal(f.length, fur.length + 2, `${k} ${i}: on the outlined grid`);
      assert.ok(f.slice(0, head).every((r) => !/[Nn]/.test(r)), `${k} ${i}`);
      if (i >= 14) return assert.equal(count(f, "Nn"), 0, `${k} ${i}: none while he sits`);
      assert.ok(count(f, "N") >= 4, `${k} ${i}`);
      f.forEach((r, y) => [...r].forEach((c, x) => (c === "N" || c === "n") && assert.notEqual(fur[y - 1][x - 1], ".", `${k} ${i}: on the fur at ${x},${y}`)));
    });
  });
  test("the loaf is in a hand in every picture of the gift", () => {
    assert.ok(count(I.ART.woman.frames[0], "y") && count(I.ART.woman.frames[2], "y"));
    assert.equal(count(I.ART.woman.frames[3], "y"), 0);
    for (const i of [12, 13, 19, 20]) assert.ok(count(I.ART.keeper.frames[i], "y") && count(I.ART.keeper.frames[i], "s") > 20, `${i}`);
  });
});

describe("the costume", () => {
  const dry = ["big", "mid", "cub"];
  test("every pose: boots under the fur, red tassels on both sides, the shadow where the wearer looks out, no skin", () => {
    for (const k of dry) {
      const art = I.ART[k];
      art.frames.forEach((f, i) => {
        const w = f[0].length, half = (a, b) => f.map((r) => r.slice(a, b));
        assert.ok(count(f.slice(-6), "BE") > 12, `${k} ${i}: boots`);
        assert.ok(count(half(0, w / 2), "r") >= 6 && count(half(w / 2, w), "r") >= 6, `${k} ${i}: tassels`);
        assert.ok(count(f, "Q") >= 6 && count(f, "Q") <= 20, `${k} ${i}: a narrow shadow under the muzzle`);
        assert.ok(count(f, "H") <= 4 && count(f, "c") <= 6, `${k} ${i}: no black hole, no teeth`);
        assert.equal(count(f, "s"), 0, `${k} ${i}: no human face`);
      });
    }
  });
  test("the cub is smaller; a bear is a head taller than the keeper", () => {
    const tall = (n, i = 6) => { const f = I.ART[n].frames[i], rows = f.map((r, y) => (/[^.]/.test(r) ? y : -1)).filter((y) => y >= 0); return rows.at(-1) - rows[0]; };
    assert.ok(tall("cub") < tall("big"));
    assert.ok(tall("big") - tall("keeper") >= 6);
  });
  test("the staff is the biggest bear's alone and stands on the ground", () => {
    assert.ok(count([I.ART.big.frames[6].at(-1)], "lD") >= 2);
    assert.equal(count([I.ART.mid.frames[6].at(-1)], "lD"), 0);
  });
  test("the people: two eyes, no umbrella place, the piper holds a pipe", () => {
    for (const n of ["keeper", "piper"]) assert.equal(I.ART[n].frames[6].map((r) => r.slice(9, 16)).join("").split("k").length > 2, true, n);
    assert.ok(count(I.ART.piper.frames[6], "lD") > 8);
    assert.equal(count(I.ART.keeper.frames[10], "F") > 10, true);
  });
});
