// Barbaratag: 4 December only; the least state of each part of the day, which
// the date's record can only add to; which scene plays when; the weather's
// choices; the sizes and colours of the things (no blossom).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "barbaratag-de";
const S = T.season(ID);
const I = S.internals;
// the six cells of a day: small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (k, more) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[k][0], rising: CELLS[k][1], ...more });

describe("Barbaratag on the calendar", () => {
  test("4 December 2027 to 2031, and no day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      const days = [];
      for (let n = T.DAY.num(y, 11, 25); n <= T.DAY.num(y, 12, 15); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[1], T.DAY.ymd(n)[2], b.part]);
      }
      assert.deepEqual(days, [[12, 4, "day"]], String(y));
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.aka, ["Barbarazweige"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.version, 2);
  });
});

describe("the plan", () => {
  test("a fresh page: the scene and the least state of each part of the day", () => {
    const want = [["fill", 0, 0, 0], ["cut", 2, 0, 0], ["cut", 2, 1, 0], ["tag", 2, 3, 0], ["top-up", 2, 3, 2], ["bud", 2, 3, 2]];
    want.forEach(([scene, water, twigs, tags], k) => {
      const p = I.plan(ctx(k));
      assert.deepEqual([p.scene, p.water, p.twigs, p.tags, p.bud], [scene, water, twigs, tags, 0], `cell ${k}`);
    });
  });
  test("the record only adds: never fewer than the least, never fewer than seen", () => {
    for (let k = 0; k < 6; k++) for (const st of [{}, { water: 3, twigs: 3, tags: 2, bud: 2 }, { twigs: 2 }, { water: 1 }, { tags: 1 }]) {
      const p = I.plan(ctx(k), st), at = `${k} ${JSON.stringify(st)}`;
      assert.ok(p.water >= Math.max(I.LEAST[k][0], st.water || 0), at);
      assert.ok(p.twigs >= Math.max(I.LEAST[k][1], st.twigs || 0) && p.twigs <= 3, at);
      assert.ok(p.tags >= Math.max(I.LEAST[k][2], st.tags || 0) && p.tags <= 2, at);
      assert.ok(p.bud >= (st.bud || 0), at);
    }
  });
  test("one a sequence, then quiet: cut to three, tag to two, fill, top-up and bud once", () => {
    const run = (k, key, step) => {
      let st = {};
      const seen = [];
      for (let i = 0; i < 6; i++) {
        const p = I.plan(ctx(k), st);
        seen.push(p.scene);
        if (p.scene === "quiet") break;
        st = { ...st, water: p.water, twigs: p.twigs, tags: p.tags, [key]: step(p) };
      }
      return seen;
    };
    assert.deepEqual(run(1, "twigs", (p) => p.twigs + 1), ["cut", "cut", "cut", "quiet"]);
    assert.deepEqual(run(2, "twigs", (p) => p.twigs + 1), ["cut", "cut", "quiet"]);
    assert.deepEqual(run(3, "tags", (p) => p.tags + 1), ["tag", "tag", "quiet"]);
    assert.deepEqual(run(0, "water", () => 2), ["fill", "quiet"]);
    assert.deepEqual(run(4, "water", () => 3), ["top-up", "quiet"]);
    assert.deepEqual(run(5, "bud", () => 2), ["bud", "quiet"]);
  });
  test("the quiet forms in turn; in the small hours without twigs only two", () => {
    assert.deepEqual(I.quietForms(3, true), ["straighten", "frame", "walk"]);
    assert.deepEqual(I.quietForms(0, true), ["frame", "walk"]);
    assert.deepEqual(I.quietForms(3, false), ["straighten", "frame"]);
  });
});

describe("the weather", () => {
  test("what is worn at the tree: rain coat in rain and storm, scarf in snow, no coat when hot", () => {
    const of = (family, band) => I.weatherOf(ctx(2, { family, band })).outfit;
    assert.deepEqual([of("rain", "mild"), of("storm", "cold"), of("snow", "freezing"), of("clear", "hot"), of("snow", "hot"), of("fog", "cold")], ["rain", "rain", "scarf", "pull", "pull", "coat"]);
  });
  test("no snow when hot; the crown sways only in wind and storm", () => {
    assert.equal(I.weatherOf(ctx(2, { family: "snow", band: "hot" })).snow, false);
    assert.equal(I.weatherOf(ctx(2)).sway, 0);
    assert.ok(I.weatherOf(ctx(2, { family: "clear", condition: "windy" })).sway >= 2);
    assert.equal(I.weatherOf(ctx(2, { family: "storm", condition: "lightning-rainy" })).sway, 3);
  });
});

describe("the things", () => {
  test("at the outermost shoot the person has 16 px of card to walk in from, and stands on it", () => {
    // the tree's box ends at least its inset inside the card; the person is 32 wide, its middle 13 right of the shoot's foot
    const x = Math.max(...I.SHOOT) * 2 + 13, right = I.TREE.w + I.TREE.inset;
    assert.ok(right - 16 - x >= 16, `${right - 16 - x} px to walk`);
    assert.ok(I.TREE.w + 2 * I.TREE.inset <= I.TREE_CARD);
  });
  test("a carried twig reaches forward, away from the face", () => {
    for (let k = 0; k < 3; k++) {
      const foot = I.CARRY[k] ? I.TW[k].w - 1 - I.TW[k].foot : I.TW[k].foot;
      let back = foot, front = foot;
      I.ART[`twig${k}`].frames[I.CARRY[k]].forEach((row) => [...row].forEach((ch, c) => { if (ch !== ".") { back = Math.min(back, c); front = Math.max(front, c); } }));
      assert.ok(front - foot >= 4 && foot - back <= 4, `twig ${k}: ${foot - back} back, ${front - foot} forward`);
    }
  });
  test("held, a twig looks as it stands: its holder faces the way its branches reach", () => {
    for (let k = 0; k < 3; k++) assert.equal(I.CARRY[k] ^ (I.faceWith(k) < 0 ? 1 : 0), 0, `twig ${k}`);
  });
  test("the breath starts clear of the face, ahead of it", () => {
    // the person's art sits 2 px in from its box's left, its middle 18 px in; one art pixel is 2 px
    for (const name of ["coat", "scarf", "rain"]) for (const [f, m] of [[I.F.stand, I.MOUTH.ahead], [I.F.cut, I.MOUTH.ahead], [I.F.carry, I.MOUTH.ahead], [I.F.up, I.MOUTH.up]]) {
      const row = I.ART[name].frames[f][Math.floor((m[1] - 2) / 2)];
      const front = [...row].reduce((r, ch, c) => (ch !== "." ? c : r), 0);
      assert.ok(m[0] >= 2 + 2 * (front + 1) + 1, `${name} frame ${f}: face to column ${front}`);
    }
  });
  test("snow falls beside the twigs only, a pixel clear of them; without twigs all across", () => {
    assert.deepEqual(I.snowRuns(0), [[0, 29]]);
    assert.deepEqual(I.snowRuns(3), [[0, 0], [29, 29]]);
    for (let n = 1; n <= 3; n++) for (const [a, b] of I.snowRuns(n)) for (let i = 0; i < n; i++) {
      const left = I.FOOT[i] - I.TW[i].foot - 2;
      I.ART[`twig${i}`].frames[0].forEach((row) => [...row].forEach((ch, c) => { if (ch !== ".") assert.ok(left + c < a - 1 || left + c > b + 1, `twig ${i} column ${c}`); }));
    }
  });
  test("two tags, three twigs; the tags hang clear of each other and of the vase", () => {
    assert.equal(I.TAG_AT.length, 2);
    assert.equal(I.ART.twig2.frames.length, 2);
    for (const [x, y] of I.TAG_AT) assert.ok(x + 4 <= 13 || x >= 22, "beside the vase"), assert.ok(y + 7 <= 28, "above the sill");
  });
  test("no blossom: nothing white or pink in a twig or the bud", () => {
    for (const name of ["twig0", "twig1", "twig2", "bud", "tag"]) {
      const a = I.ART[name];
      for (const f of a.frames) for (const row of f) for (const ch of row) {
        if (ch === ".") continue;
        const hex = a.pal[ch], [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
        assert.ok(r > b && g < 0xc0, `${name}: ${ch} ${hex}`);
      }
    }
  });
});
