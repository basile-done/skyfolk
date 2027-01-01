// Aprószentek (Transylvania): 28 December and no other day, the scene of each
// time of day, what the date's record adds to the switch, what the weather puts
// on people, and above all the rule of the switch: never above the boy's own
// shoulder, one slow touch on a shoulder or upper arm after a smile and a nod.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("aproszentek-ro"), I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "cold", temperature: 2, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const COUNTS = [0, 1, 2, 3, 4, 5, 6, 7];
// every drawn pixel of a frame: [column from the middle, row, colour]
const pixels = (f) => f.flatMap((r, y) => [...r].map((c, x) => [x - I.CX, y, c])).filter((p) => p[2] !== ".");
// A pixel of the boy's picture in the girl's own (she faces him), `apart` px from him.
const inHers = (girl, [c, y], apart = I.APART) => [apart / 2 - c - 1, y - (I.WHO.boy.H - I.WHO[girl].H)];
const herFrame = (girl, pose, wear = "c") => I.figureFrames(girl, wear)[I.POSES[girl].at[pose]];
const headOf = (girl, frame) => pixels(frame).filter(([, y]) => y <= I.SH - 1);
const away = (p, q) => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]));
const touchPose = (girl) => "touch" + girl.replace("g1", "1");
const nearPose = (girl) => "near" + girl.replace("g1", "1");
const restPose = (girl) => (girl === "gran" ? "armOut" : "turn");
const boyPoses = ["carry", "low1", ...I.GIRLS.map(nearPose), ...I.GIRLS.map(touchPose)];

describe("Aprószentek on the calendar", () => {
  test("one day, 28 December, nothing before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      const n = T.DAY.num(y, 12, 28), at = (k) => { const b = T.resolveAll(n + k, [S])[0]; return b ? [b.part, b.dayIndex] : null; };
      assert.deepEqual([-1, 0, 1].map(at), [null, ["day", 0], null], String(y));
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Aprószentek");
    assert.ok(!S.aka || !S.aka.length);
    assert.deepEqual(S.region, ["Transilvania"]);
    assert.deepEqual(S.cultures, ["romania"]);
    assert.equal(S.since, "0.3.7");
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("Aprószentek's story", () => {
  test("the scenario's table", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })).join("+")), ["plait", "plait", "round", "round+count", "home", "home"]);
  });
  test("the round and the count take turns in the afternoon", () => {
    const c = ctx({ phase: "afternoon", rising: false });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(c, { turn: { 3: n } }).scene), ["round", "count", "round", "count"]);
  });
  test("ribbons: bare in the morning, three at least after noon, all from dusk, never more than seven", () => {
    const of = (phase, rising, st) => I.planOf(ctx({ phase, rising }), st).ribbons;
    assert.deepEqual([0, 3, 9].map((ribbons) => of("morning", true, { ribbons })), [0, 3, 7]);
    assert.equal(of("afternoon", false, {}), 3);
    assert.equal(of("dusk", false, {}), 7);
    assert.equal(of("night", false, {}), 7);
    assert.equal(of("dawn", true, { ribbons: 4 }), 0);
  });
  test("the three doors in turn", () => {
    assert.deepEqual([0, 1, 2, 3].map((rounds) => I.planOf(ctx(), { rounds }).door), [0, 1, 2, 0]);
  });
  test("the walk that takes a scene's turn", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).walk), ["man", "man", "round", "round", "boys", "cat"]);
  });
  test("hoods in rain and storm, snow on shoulders, coats open from 8 degrees", () => {
    assert.equal(I.wearOf(ctx({ family: "rain" })), "h");
    assert.equal(I.wearOf(ctx({ family: "storm" })), "h");
    assert.equal(I.wearOf(ctx({ family: "snow" })), "s");
    assert.equal(I.wearOf(ctx({ temperature: 2 })), "c");
    assert.equal(I.wearOf(ctx({ temperature: 12, band: "mild" })), "o");
    assert.equal(I.planOf(ctx({ temperature: 27 })).heat, true);
  });
});

describe("the switch stays low and the touch stays light", () => {
  test("no pixel of the switch or of the hand on it is above the boy's shoulder, in any pose, with any ribbons, in any weather", () => {
    for (const n of COUNTS) for (const kind of I.RIB_KIND) {
      I.switchFrames(n, kind).forEach((f, i) => {
        for (const [, y] of pixels(f)) assert.ok(y >= I.SH, `${I.NAME_AT[i]}, ${n} ribbons, ${kind}: row ${y}`);
      });
    }
  });
  test("the switch stood by the door is no higher either", () => {
    for (const f of I.ART.stood.frames) for (const [, y] of pixels(f)) assert.ok(y >= I.SH);
  });
  test("the small boy's twig never rises above his shoulder, in any pose or coat", () => {
    for (const wear of I.WEARS.small) I.figureFrames("small", wear).forEach((f, i) => {
      for (const [, y, c] of pixels(f)) if ("781".includes(c)) assert.ok(y >= I.SH, `pose ${i}: row ${y}`);
    });
  });
  test("the switch is always a curve with a drooping tip, never a level rod", () => {
    for (const [name, h] of Object.entries(I.HOLD)) {
      const pts = I.curve(h), rows = pts.map((p) => p[1]);
      assert.ok(Math.max(...rows) - Math.min(...rows) >= 2, name + " is level");
      assert.ok(Math.min(...rows) < Math.min(h.butt[1], h.tip[1]) || name === "near16", name + " does not arch");
      assert.ok(h.tip[1] > h.ctrl[1], name + " tip does not droop");
    }
  });
  test("it comes down on her shoulder from above", () => {
    for (const girl of I.GIRLS) {
      const near = I.HOLD[nearPose(girl)].tip, rest = I.HOLD[touchPose(girl)].tip;
      assert.ok(near[1] < rest[1] && near[0] === rest[0], girl);
    }
  });
  test("before the touch there is air between the tip and her", () => {
    for (const name of ["carry", "low"]) assert.ok(I.APART / 2 - I.HOLD[name].tip[0] >= 10, name);
  });
  test("the tip rests on top of a shoulder", () => {
    for (const girl of I.GIRLS) for (const wear of I.WEARS[girl]) {
      const at = inHers(girl, I.HOLD[touchPose(girl)].tip), f = herFrame(girl, restPose(girl), wear);
      assert.equal(at[1], I.SH + 1, girl);
      assert.ok("CcQq".includes(f[at[1]][I.CX + at[0]]), `${girl} ${wear}: on her clothes, not ${f[at[1]][I.CX + at[0]]}`);
    }
  });
  test("on its way and at rest it stays clear of her head", () => {
    for (const girl of I.GIRLS) for (const wear of I.WEARS[girl]) {
      const head = headOf(girl, herFrame(girl, restPose(girl), wear));
      for (const k of boyPoses) for (const p of pixels(I.switchFrames(7, "hang")[I.POSES.boy.at[k]])) {
        const q = inHers(girl, p);
        for (const h of head) assert.ok(away(q, h) >= 2, `${girl} ${wear} ${k}: ${q} beside ${h}`);
      }
    }
  });
  test("while she ties, both her hands are on the switch, under her shoulder", () => {
    const rod = I.curve(I.HOLD.tie).map(([x, y]) => x + "," + y);
    for (const girl of I.GIRLS) {
      const pose = I.figureFrames(girl, "c")[I.POSES[girl].at.tie], apart = I.TIE / 2;
      for (const x of [11, 17]) {
        const y = I.curve(I.HOLD.tie).reduce((a, p) => (Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a))[1];
        assert.ok(rod.includes(x + "," + y));
        const q = inHers(girl, [x, y], I.TIE);
        assert.equal(pose[q[1]][I.CX + q[0]], "s", `${girl}: no hand at column ${x} (${apart})`);
        assert.ok(q[1] >= I.SH, girl);
      }
    }
  });
  test("first her smile, nod and shoulder; only then the switch, slowly; it rests half a second or more", () => {
    const names = I.TOUCH.map(([who, pose]) => who + " " + pose), first = I.TOUCH.findIndex(([who]) => who === "boy");
    assert.deepEqual(names.slice(0, first), ["girl smile", "girl nod", "girl smile", "girl turn"]);
    assert.deepEqual(names.slice(first), ["boy low1", "boy near", "boy touch", "boy rest", "boy near", "boy low1", "boy carry"]);
    assert.equal(I.TOUCH.filter(([, pose]) => pose === "touch").length, 1);
    for (const [, pose, ms] of I.TOUCH.slice(first)) assert.ok(ms >= (pose === "rest" ? 500 : 300), pose);
  });
  test("no three neighbouring ribbons read as a flag, however many are tied", () => {
    // 1 red, J light blue, 2 blue, 3 yellow, 4 white 9 green
    const flags = ["139", "319", "149", "123", "J13", "213", "142"];
    const row = I.RIBBONS.map((c) => c[0]).join("");
    for (const f of flags) assert.ok(!row.includes(f) && !row.includes([...f].reverse().join("")), row);
    for (const [l, r] of I.RIBBONS) assert.ok(l === r && l !== "4", "each ribbon is of one colour, none white");
    assert.equal(I.RIBBONS.length, 7);
    assert.equal(I.RIBBONS[3], "11", "the fourth, the one the picture shows tied, is red");
  });
});

describe("Aprószentek's sprites", () => {
  test("the small one's twig ribbon steps with him and streams in the wind", () => {
    for (const kind of I.RIB_KIND) assert.equal(I.ART["tw_" + kind].frames.length, I.ART.small_c.frames.length);
    const at = I.POSES.small.at.stand;
    assert.notDeepEqual(I.ART.tw_back.frames[at], I.ART.tw_hang.frames[at]);
  });
  test("every frame of a sheet is the same size", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [f] = d.frames;
      for (const g of d.frames) assert.ok(g.length === f.length && g.every((r) => r.length === f[0].length), name);
    }
  });
  test("the switch's sheets step with the bigger boy's", () => {
    for (let n = 0; n <= 7; n++) for (const kind of I.RIB_KIND) {
      const d = I.ART["sw" + n + "_" + kind];
      assert.equal(d.frames.length, I.ART.boy_c.frames.length);
      assert.equal(d.frames[0].length, I.ART.boy_c.frames[0].length);
    }
  });
});
