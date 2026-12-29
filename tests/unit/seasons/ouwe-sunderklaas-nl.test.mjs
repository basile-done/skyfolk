// Ouwe Sunderklaas: 12 December and the day after; which scene each phase of
// the day plays; the plan in every weather; where the street's figures stand;
// and the sprite rules (pale masks, no darkened face, no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "ouwe-sunderklaas-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 8, phase: "night", rising: false, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Ouwe Sunderklaas on the calendar", () => {
  test("2027 to 2031: the 12th and the day after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 11), null);
      assert.deepEqual(beat(y, 12, 12), [ID, "day", 0]);
      assert.deepEqual(beat(y, 12, 13), [ID, "after", 0]);
      assert.equal(beat(y, 12, 14), null);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 12]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 1]);
    assert.deepEqual(S.aka, ["Ouwe Sunder"]);
  });
});

describe("which scene plays", () => {
  const scenes = (part) => CELLS.map(([phase, rising]) => I.plan(ctx({ part, phase, rising })).scene);
  test("12 December", () => assert.deepEqual(scenes("day"), ["sewing", "sewing", "bundle", "bundle", "children", "play"]));
  test("13 December", () => assert.deepEqual(scenes("after"), ["walkhome", "tidy", "leftovers", "leftovers", "leftovers", "leftovers"]));
  test("weather", () => {
    const p = (o) => I.plan(ctx(o));
    assert.equal(p({}).cloth, true);
    assert.equal(p({ family: "rain", condition: "rainy" }).cloth, true);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).cloth, false);
    assert.deepEqual([p({ family: "rain" }).folk, p({ family: "rain" }).old, p({ family: "rain" }).box], ["rain", "wet", "wet"]);
    assert.equal(p({ family: "rain", phase: "dusk" }).awning, true);
    assert.deepEqual([p({ condition: "windy" }).old, p({ condition: "windy" }).striped], ["wind", "wind"]);
    assert.equal(p({ band: "hot" }).folk, "hot");
    assert.equal(p({ band: "freezing" }).freezing, true);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ family: "fog" }).fog, true);
  });
});

describe("the street", () => {
  test("wide: cloth and three players, the neighbours apart at the lamp's end; narrow: two, one neighbour, no cloth", () => {
    const P = I.plan(ctx({})), wide = I.layout(256, P), small = I.layout(196, P);
    assert.equal(Object.keys(wide.players).length, 3);
    assert.ok(wide.cloth != null);
    assert.ok(wide.neighbours.woman - wide.players.box >= 44, "a gap");
    assert.equal(Object.keys(small.players).length, 2);
    assert.equal(Object.keys(small.neighbours).length, 1);
    assert.equal(small.cloth, null);
  });
});

describe("sprites", () => {
  test("a cloth twice a person's width and a head taller; masks pale", () => {
    assert.equal(I.ART.cloth.frames[0][0].length, 52);
    assert.ok(I.ART.cloth.frames[0].length >= 32);
    for (const c of ["G", "F", "n", "p"]) {
      const h = I.OS_PAL[c].slice(1).match(/../g).map((x) => parseInt(x, 16));
      assert.ok(h.reduce((a, b) => a + b) > 400, c);
    }
  });
  test("no umbrella", () => assert.ok(!Object.keys(I.ART).some((n) => /umbrella|brolly/.test(n))));
});

describe("what is held, and the wind", () => {
  const frame = (name, pose) => I.ART[name].frames[I.F[pose]];
  test("the carried and the lifted fish have two hands round them, the one on the ground none", () => {
    const skin = (n) => I.ART.fish.frames[n].join("").split("s").length - 1;
    assert.deepEqual([0, 1, 2, 3, 4].map(skin), [0, 12, 12, 12, 12]);
  });
  test("lifted, the hands are above the face; held and fanning, the masks stay beside it", () => {
    for (const [, hy] of I.POSE.lift.a) assert.ok(hy <= 8);
    for (const kind of ["box", "striped", "old"]) for (const p of ["off", "offUp", "fan0", "fan3", "fan5", "hail", "shake0"]) {
      const cols = I.ART[`mask_${kind}`].frames[I.F[p]].flatMap((r) => [...r].flatMap((c, x) => (c === "." ? [] : [x - 1])));
      assert.ok(cols.length && (Math.min(...cols) > 17 || Math.max(...cols) < 10), `${kind} ${p}`);
    }
  });
  test("a held mask is pale to its edge: no dark or brown rim, and the body has none of its own", () => {
    for (const kind of ["box", "striped", "old"]) assert.ok(!I.ART[`mask_${kind}`].frames.flat().join("").match(/[oqaB]/), kind);
  });
  test("the fanning swings the hand 16 px", () => assert.equal((I.POSE.fan5.a[1][1] - I.POSE.fan1.a[1][1]) * 2, 16));
  test("the old one's trousers are two legs with shoes, dry and in the wind", () => {
    for (const sheet of ["old_dry", "old_wind"]) {
      const g = frame(sheet, "stand");
      assert.equal(g[28].slice(12, 15), "...", sheet);
      assert.equal(g[29][8] + g[29][13] + g[29][18], "k.k", sheet);
    }
  });
  test("one wind: the sheet flares to the right on the screen, whichever way its wearer faces", () => {
    const width = (name) => { const r = frame(name, "stand")[27]; return [r.search(/[^.]/), r.length - 1 - [...r].reverse().join("").search(/[^.]/)]; };
    const [l, r] = width("striped_dry"), [al, ar] = width("striped_wind"), [bl, br] = width("striped_windB");
    assert.ok(al === l && ar > r);
    assert.ok(br === r && bl < l); // mirrored on screen when its wearer faces left
  });
});
