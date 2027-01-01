// Lazarice: Lazarus Saturday (Orthodox Easter minus 8) alone, which scene
// plays when, the weather's plan, and the art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const ID = "lazarice-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 14, phase: "morning", rising: true, lastPhase: "night", dark: false, ...extra });

describe("Lazarice on the calendar", () => {
  test("24 April 2027, 8 April 2028, 31 March 2029, 20 April 2030, 5 April 2031, and no day beside them", () => {
    for (const [y, m, d] of [[2027, 4, 24], [2028, 4, 8], [2029, 3, 31], [2030, 4, 20], [2031, 4, 5]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      const before = new Date(Date.UTC(y, m - 1, d - 1)), after = new Date(Date.UTC(y, m - 1, d + 1));
      for (const x of [before, after]) assert.equal(beat(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()), null);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Lazarice");
    assert.equal(S.since, "0.3.4");
    assert.equal(S.version, 2);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Sirinićka Župa"]);
  });
});

describe("the story", () => {
  const run = (c, n = 5) => Array.from({ length: n }, (_, i) => I.sceneAt(c, i));
  test("each part of the day", () => {
    assert.deepEqual(run(ctx({ phase: "night", rising: true }), 2), ["roost", "roost"]);
    assert.deepEqual(run(ctx({ phase: "dawn" }), 2), ["dress", "dress"]);
    assert.deepEqual(run(ctx()), ["yard", "passing", "son", "passing", "son"]);
    assert.deepEqual(run(ctx({ phase: "afternoon", rising: false })), ["gifts", "little", "gifts", "little", "gifts"]);
    assert.deepEqual(run(ctx({ phase: "dusk", rising: false }), 3), ["bowl", "bowl", "bowl"]);
    assert.deepEqual(run(ctx({ phase: "night", rising: false }), 3), ["scarves", "hum", "hum"]);
  });
  test("where no night comes, the last light plays the night too", () => {
    assert.deepEqual(run(ctx({ phase: "dusk", rising: false, lastPhase: "dusk" }), 4), ["bowl", "scarves", "hum", "hum"]);
  });
  test("no girl outdoors at dusk or night: those scenes are indoors", () => {
    for (const s of ["dress", "bowl", "scarves", "hum"]) assert.ok(I.INDOOR.includes(s), s);
    for (const s of ["yard", "passing", "son", "gifts", "little", "roost"]) assert.ok(!I.INDOOR.includes(s), s);
  });
  test("the weather: capes when wet or freezing, none when hot, the girls closer in a storm", () => {
    assert.equal(I.planOf(ctx()).cape, 0);
    assert.equal(I.planOf(ctx({ family: "rain" })).cape, 2);
    assert.equal(I.planOf(ctx({ family: "snow" })).cape, 2);
    assert.equal(I.planOf(ctx({ band: "freezing", temperature: -3 })).cape, 1);
    assert.equal(I.planOf(ctx({ family: "rain", temperature: 26 })).cape, 0);
    assert.ok(I.planOf(ctx({ temperature: 25 })).hot);
    assert.ok(I.planOf(ctx({ family: "storm", condition: "lightning-rainy" })).gap < I.planOf(ctx()).gap);
    assert.ok(I.planOf(ctx({ family: "exceptional", condition: "exceptional" })).storm);
    assert.ok(I.planOf(ctx({ condition: "windy" })).windy);
  });
});

describe("the art", () => {
  test("every girl has the red band of three, and every standing face two eyes in front and one from the side", () => {
    for (const k of ["tiny", "small", "sister", "fair"]) {
      const front = I.figure(k, "front"), side = I.figure(k, "stand");
      assert.equal(front.filter((r) => /R{3}|Q{3}/.test(r)).length, 3, `${k}: three rows of scarf`);
      assert.ok(front.some((r) => /sksks/.test(r.replace(/F|h|j|t|y/g, "."))), `${k}: two eyes`);
      assert.ok(side.some((r) => /sks/.test(r)), `${k}: an eye from the side`);
    }
  });
  test("the smallest is half a head or so shorter than the other small girl, the big girls tall, the son tallest", () => {
    const tall = (k) => I.figure(k, "stand").length;
    assert.ok(tall("tiny") < tall("small") && tall("small") < tall("sister") && tall("sister") < tall("son"));
  });
  test("the small girls' joined hands meet, at one height over the ground", () => {
    const at = (k, pose) => { const [x, y] = I.handAt(k, pose), f = I.figure(k, pose); return { x: (x + 1) * 2 - (f[0].length + 2), up: (f.length - y - 1) * 2 }; };
    for (const [back, front] of [["stand_b", "stand_f"], ["sing_b", "sing_f"], ["jb0", "jf0"]]) {
      const a = at("tiny", back), b = at("small", front), gap = I.JOIN;
      assert.equal(a.up, b.up, back);
      assert.ok(Math.abs(a.x - (b.x - gap)) <= 4, `${back}: ${a.x} and ${b.x - gap}`);
    }
  });
  test("the bare dress is one piece from the shoulders to the feet", () => {
    const f = I.figure("tiny", "out"), used = f.map((r) => /[^.]/.test(r));
    assert.ok(used.slice(used.indexOf(true), used.lastIndexOf(true) + 1).every(Boolean));
    assert.ok(!f.some((r) => /^\.*$/.test(r.slice(8, 22)) && used[f.indexOf(r) - 1] && used[f.indexOf(r) + 1]));
  });
  test("in frost the small ones' free hands are under their capes", () => {
    const skin = (o) => I.figure("tiny", "stand", o).join("").split("s").length;
    assert.ok(skin({ cape: 1, muff: true }) < skin({ cape: 1 }));
  });
  test("the coin is small and flat, a sweet has twisted ends, and things keep the dark outline", () => {
    for (const f of I.ART.coin.frames) assert.ok(f.length <= 2 && f.every((r) => r.length <= 3), "no bigger than a coin");
    for (const f of I.ART.sweet.frames) { assert.equal(f[0].length, 6); assert.equal(f[1][0], ".", "pinched at the twist"); assert.notEqual(f[0][0], "."); }
    const { pal } = I.ART.blanket;
    assert.equal(pal.o, "#33201f", "the outline");
    assert.equal(pal.h, "#6b4326", "brown hair");
    assert.equal(pal.m, "#7a2430", "a mouth");
  });

  test("no one stands higher than 2 px over the floor (the girl on the stool stands on the stool)", () => {
    const src = readFileSync(new URL("../../../src/seasons/lazarice-rs.js", import.meta.url), "utf8");
    assert.ok(+/const BACK = (\d+);/.exec(src)[1] <= 2, "the row");
    for (const m of src.matchAll(/\bback = y - BACK([^,;]*)/g)) assert.equal(m[1], "", m[0]);
    for (const m of src.matchAll(/\by: *(?:front \? y : )?(y|X\.y|back) *- *(\([^)]*\)|[\w.]+)/g)) {
      assert.ok(m[2] === "BACK" || m[2] === "up" || (m[1] !== "back" && +m[2] <= 2), m[0]);
    }
  });

  test("the hen has two legs to stand on in turn, and a walk seen from the front", () => {
    assert.equal(I.HEN.length, 13);
    assert.notDeepEqual(I.HEN[I.HF.one], I.HEN[I.HF.two]);
    assert.notDeepEqual(I.HEN[I.HF.side], I.HEN[I.HF.side + 1]);
  });
  test("no dyed egg: the eggs are white and light brown", () => {
    for (const f of I.ART.egg.frames) assert.ok(/^[.eE]+$/.test(f.join("")));
  });
});
