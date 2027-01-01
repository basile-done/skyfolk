// Cortègen: 30 April; which scene plays in which time of day, the weather's
// choices, the cards, the speed, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "cortegen-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 9, phase: "afternoon", rising: false, ...extra });
const card = (el, width, room = 200, top = 300) => ({ el, width, room, top, left: 0 });

describe("Cortègen on the calendar", () => {
  test("30 April 2027 to 2031, no lead-up, no afterglow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 4, 29), null);
      assert.deepEqual(beat(y, 4, 30), [ID, "day", 0]);
      assert.equal(beat(y, 5, 1), null);
    }
  });
  test("its fields", () => {
    assert.equal(S.name, "Cortègen");
    assert.deepEqual(S.aka, ["Chalmers Cortège"]);
    assert.deepEqual(S.region, ["Västergötland"]);
    assert.equal(S.since, "0.3.7");
  });
});

describe("the day", () => {
  test("the table of section 6", () => {
    const of = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual(of("night", true), ["dark"]);
    assert.deepEqual(of("dawn", true), ["build"]);
    assert.deepEqual(of("morning", true), ["build"]);
    assert.deepEqual(of("afternoon", false), ["parade"]);
    assert.deepEqual(of("dusk", false), ["parade", "vote"]);
    assert.deepEqual(of("night", false), ["home"]);
    assert.deepEqual([...new Set([["night", true], ["dawn", true], ["afternoon", false], ["dusk", false], ["night", false]].flatMap(([p, r]) => of(p, r)))].sort(), [...I.SCENES].sort());
  });
});

describe("the weather", () => {
  const L = (o) => I.lookOf(ctx(o));
  test("no umbrella ever; rain: hoods, the thin one stays dry; storm: he too, sunshade folded, slower", () => {
    for (const o of [{}, { family: "rain" }, { family: "storm" }]) assert.equal(L(o).umbrella, false);
    assert.equal(I.sheetOf("tall", L({ family: "rain" })), "tallRain");
    assert.equal(I.sheetOf("thin", L({ family: "rain" })), "thin");
    assert.equal(I.sheetOf("thin", L({ family: "storm" })), "thinRain");
    assert.equal(L({ family: "storm" }).shade, 2);
    assert.ok(L({ family: "storm" }).pace > 1);
  });
  test("hot from 25 degrees, not under rain; wind; frost; snow; fog", () => {
    assert.equal(L({ temperature: 24 }).hot, false);
    assert.equal(L({ temperature: 25 }).hot, true);
    assert.equal(L({ temperature: 27, family: "rain" }).hot, false);
    assert.equal(I.sheetOf("boy", L({ temperature: 27 })), "boyHot");
    assert.equal(L({ condition: "windy" }).shade, 1);
    assert.ok(L({ condition: "windy" }).drift > 0);
    assert.equal(L({ band: "freezing" }).bigRings, true);
    assert.equal(L({ family: "snow" }).snow, true);
    assert.equal(L({ family: "fog" }).fog, true);
  });
});

describe("the cards and the speed", () => {
  test("full from 260 px, a small stage from 200, none under", () => {
    const full = I.stageOf([card("a", 360), card("b", 360), card("c", 90)]);
    assert.deepEqual([full.layout, full.others.length], ["full", 2]);
    assert.equal(I.stageOf([card("a", 230)]).layout, "single");
    assert.equal(I.stageOf([card("a", 190)]).layout, "none");
    assert.equal(I.stageOf([card("a", 360, 68)]).small, true);
    assert.deepEqual(I.WATCHERS.single, ["grandfather", "boy"]);
  });
  test("a long way is gone faster", () => {
    assert.ok(I.paceOf(600, 14) < I.paceOf(1600, 14));
    assert.ok(1600 / I.paceOf(1600, 14, 1.3) < 20);
  });
});

describe("the sprites", () => {
  test("every frame of a sheet has one size, every colour is in the palette", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      assert.equal(new Set(a.frames.map((f) => `${f[0].length}x${f.length}`)).size, 1, name);
      for (const f of a.frames) for (const r of f) for (const ch of r) assert.ok(ch === "." || ch === "o" || (a.pal || I.CG_PAL)[ch], `${name}: ${ch}`);
    }
  });
  test("a student's cap: a white crown, one dark row, skin, then two eyes apart", () => {
    const f = I.ART.tall.frames[I.FR.stand], y = f.findIndex((r) => r.includes("RRRR"));
    assert.ok(y > 0);
    assert.ok(f[y - 1].includes("WWWW"));
    assert.ok(!f[y + 1].includes("R") && f[y + 1].includes("sss"));
    assert.match(f[y + 2], /k[sT]{2}k/);
    assert.ok(!f[y + 2].includes("R"));
  });
  test("the big man is a row taller and two columns broader than the others", () => {
    const size = (n) => { const f = I.ART[n].frames[I.FR.stand]; return { top: f.findIndex((r) => /[^.]/.test(r)), coat: Math.max(...f.slice(20, 26).map((r) => r.lastIndexOf("5") - r.indexOf("5"))) }; };
    assert.equal(I.WHO.bigman.dy, -1);
    assert.equal(I.WHO.bigman.wide, 2);
    assert.ok(size("bigman").top < size("thinUp").top);
    assert.ok(size("bigman").coat >= 9);
  });
  test("the sleeper breathes: two frames, no letter", () => {
    assert.notDeepEqual(I.ART.thin.frames[I.FR.sleep], I.ART.thin.frames[I.FR.sleep2]);
    assert.equal(I.FR.sleep2, I.FR.sleep + 1);
    assert.equal(I.ART.zed, undefined);
  });
  test("the spectators wear no cap", () => {
    for (const n of ["grandfather", "mother", "boy", "man"]) assert.ok(!I.WHO[n].cap, n);
  });
});
