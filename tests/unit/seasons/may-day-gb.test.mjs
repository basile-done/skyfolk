// May Day (England): 1 May only, which scene plays in which time of day, what
// the date remembers, the stage on a card and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "may-day-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 13, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, extra) => ctx({ phase: CELLS[i][0], rising: CELLS[i][1], ...extra });

describe("May Day on the calendar", () => {
  test("2027 to 2031: 1 May alone, England", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 30), null);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0]);
      assert.equal(beat(y, 5, 2), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.region, S.since, S.version, S.cultures], [["England"], "0.3.4", 2, ["uk"]]);
  });
});

describe("the story", () => {
  test("the table of the day", () => {
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(at(i))), [["waiting"], ["choir", "morris"], ["crown", "dance"], ["dance", "jack", "tangle"], ["undo", "green"], ["green"]]);
  });
  test("first and later sequences; the afternoon's two take turns after the dance", () => {
    const run = (i) => [0, 1, 2, 3, 4].map((n) => I.planOf(at(i), { n: { [i]: n } }).scene);
    assert.deepEqual(run(1), ["choir", "morris", "morris", "morris", "morris"]);
    assert.deepEqual(run(2), ["crown", "dance", "dance", "dance", "dance"]);
    assert.deepEqual(run(3), ["dance", "jack", "tangle", "jack", "tangle"]);
  });
  test("what the date remembers: the plait, the crown, the undoing once, the flowers", () => {
    assert.equal(I.planOf(at(4)).scene, "undo");
    assert.ok(I.planOf(at(4)).plait > 0, "undo starts plaited");
    assert.deepEqual([I.planOf(at(4), { undone: true }).scene, I.planOf(at(4), { undone: true }).flowers], ["green", true]);
    assert.equal(I.planOf(at(5)).flowers, true, "at night in any case");
    for (const i of [0, 1, 2, 3]) assert.equal(I.planOf(at(i)).plait, 0);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => I.planOf(at(i)).crowned), [false, false, false, true, true, true]);
    assert.equal(I.planOf(at(2), { crowned: true }).crowned, true);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => I.planOf(at(i)).tower), [true, true, false, false, false, false]);
  });
  test("weather: the upper row wins, hot from 25 degrees", () => {
    const w = (o) => I.planOf(ctx(o));
    assert.equal(w({ family: "rain", condition: "rainy" }).wear, "rain");
    assert.deepEqual([w({ family: "storm", condition: "lightning-rainy" }).storm, w({ family: "exceptional", condition: "exceptional" }).storm], [true, true]);
    assert.equal(w({ condition: "windy" }).wind, true);
    assert.equal(w({ family: "snow", condition: "snowy" }).wear, "snow");
    assert.equal(w({ band: "freezing", temperature: -2 }).freezing, true);
    assert.equal(w({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(w({ temperature: 24 }).hot, false);
    assert.equal(w({ temperature: 25 }).wear, "hot");
    assert.equal(w({ family: "rain", temperature: 28 }).wear, "rain");
  });
  test("the stage: four children from 280 px, two from 180, none below; the tower from 120", () => {
    assert.equal(I.greenOn(179), null);
    assert.deepEqual(I.greenOn(230).kids, ["tall", "small"]);
    assert.equal(I.greenOn(366).kids.length, 4);
    assert.equal(I.towerOn(119), null);
    assert.deepEqual([I.towerOn(230), I.towerOn(366)], [{ dancers: 2, foot: false }, { dancers: 4, foot: true }]);
    assert.ok(I.greenOn(366).H >= 3.5 * 2 * (30 - I.bodyOf("small", "stand").top) , "the pole is about four times a child");
  });
  test("the dance: two on each side, two each way, nobody on top of another at the start", () => {
    const spots = I.ring({ cx: 200, gy: 100 }, 4, 0, 74, 0, { walk: true });
    assert.equal(spots.filter((q) => q.x < 200).length, 2);
    for (let i = 0; i < 4; i++) for (let j = 0; j < i; j++) assert.ok(Math.abs(spots[i].x - spots[j].x) >= 20, `${spots[i].x} ${spots[j].x}`);
    let apart = 0;
    for (let k = 0; k < 200; k++) {
      const s = I.ring({ cx: 200, gy: 100 }, 4, k * 0.08, 74, 0, { walk: true });
      if (new Set(s.map((q) => q.x >> 3)).size >= 3) apart++;
    }
    assert.ok(apart > 140, `the four are mostly apart: ${apart}`);
  });
});

describe("sprites", () => {
  test("every frame of a sheet has one size", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const f of d.frames) assert.deepEqual([f.length, f[0].length], [d.frames[0].length, d.frames[0][0].length], name);
  });
  test("every face has eyes and a mouth in every pose, dry, rain, snow and hot", () => {
    for (const who of Object.keys(I.CAST)) for (const wx of ["dry", "rain", "snow", "hot"]) for (const p of I.POSES) {
      const rows = I.personFrame(who, p, wx), b = I.bodyOf(who, p), head = rows.slice(Math.max(0, b.top), b.top + 7).join("");
      assert.ok((head.match(/[kK]/g) || []).length >= 2, `${who} ${p} ${wx}: eyes`);
      assert.ok(head.includes("q"), `${who} ${p} ${wx}: mouth`);
    }
  });
  test("the crown slips over one eye: the other eye, the nose and the mouth stay free", () => {
    const top = 30 - (19 + I.CAST.queen.tall), slipped = I.ART.headCrown.frames[2], on = I.ART.headCrown.frames[0];
    const free = (rows, col, row) => rows[top + row][8 + col] === ".";
    assert.ok(!free(slipped, 5, 2), "over the front eye");
    for (const [c, r] of [[2, 2], [3, 2], [3, 3], [4, 4], [5, 4]]) assert.ok(free(slipped, c, r), `free ${c},${r}`);
    for (const c of [3, 5]) assert.ok(free(on, c, 2), "straight, it hides no eye");
  });
  test("in the wind the hem itself swings, the same way on screen either way she faces", () => {
    for (const who of ["scarf", "queen", "teacher", "oldwoman", "ladyeve"]) {
      const calm = I.personFrame(who, "stand", "dry"), right = I.personFrame(who, "stand", "dry", { blow: 1 }), left = I.personFrame(who, "stand", "dry", { blow: -1 });
      const edge = (rows, f) => f(...rows.slice(18, 28).flatMap((r) => [...r].map((ch, x) => (ch === "." ? null : x)).filter((x) => x != null)));
      assert.ok(edge(right, Math.max) > edge(calm, Math.max), `${who}: to the right`);
      assert.ok(edge(left, Math.min) < edge(calm, Math.min), `${who}: to the left`);
    }
    assert.equal(I.ART.scarf_dry_wind.frames.length, 2 * I.POSES.length);
  });
  test("in a storm every pose that holds a ribbon has both hands on it", () => {
    const X = { P: { storm: true } };
    for (const p of ["hold", "reach", "w0", "w1", "w2", "w3", "two", "lean", "duck", "high", "laugh", "think", "skip"]) assert.match(I.held(X, p), /^grip2?$/, p);
    for (const who of ["tall", "cowlick", "scarf", "small"]) for (const p of ["grip", "grip2"]) {
      const front = I.handOf(who, p), back = I.handOf(who, p, true);
      assert.ok(Math.abs(front[1] - back[1]) >= 3 && back[0] >= 15, `${who}: two hands to be seen, ${front} ${back}`);
    }
  });
  test("the tower has four points and no cross; nobody has an umbrella in the art", () => {
    const html = I.towerHtml({ w: 70, h: 148 }, { data: { look: {}, choir: true } });
    assert.equal((html.match(/<path /g) || []).length, 4);
    assert.equal((html.match(/data-collar/g) || []).length, 5);
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
});
