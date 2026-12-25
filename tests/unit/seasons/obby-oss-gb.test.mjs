// 'Obby 'Oss: 1 May (2 May when the 1st is a Sunday), the scene of each time
// of day with and without the homecoming seen, and the places figures take.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "obby-oss-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (i, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[i][0], rising: CELLS[i][1], ...extra });

describe("'Obby 'Oss on the calendar", () => {
  test("1 May, 2027 to 2031, and Monday 2 May 2033; no day before or after", () => {
    for (const [y, d] of [[2027, 1], [2028, 1], [2029, 1], [2030, 1], [2031, 1], [2033, 2]]) {
      assert.deepEqual(beat(y, 5, d), [ID, "day"], `${y}`);
      assert.equal(beat(y, 5, d - 1), null, `${y} before`);
      assert.equal(beat(y, 5, d + 1), null, `${y} after`);
    }
  });
  test("the facts: the United Kingdom, Cornwall, one day, no lead-up or afterglow, snow caps, no other name", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Cornwall"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.name, "'Obby 'Oss");
    assert.equal(S.snowCaps, true);
    assert.ok(!S.aka || !S.aka.length);
  });
});

describe("the story", () => {
  test("singing, dressing, red, blue, then the homecoming until it has been seen", () => {
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(ctx(i))), ["singing", "dressing", "red", "blue", "home", "home"]);
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(ctx(i), { home: true })), ["singing", "dressing", "red", "blue", "quiet", "quiet"]);
  });
  test("one colour a scene: red at dawn and in the morning, blue from the afternoon", () => {
    for (const i of [1, 2]) assert.equal(I.plan(ctx(i)).accent, "Red");
    for (const i of [3, 4, 5]) assert.equal(I.plan(ctx(i)).accent, "Blue");
  });
  test("the stable door stands open only while the 'Oss is out", () => {
    assert.deepEqual(CELLS.map((_, i) => I.plan(ctx(i)).doorOpen), [false, false, true, true, true, true]);
    assert.equal(I.plan(ctx(4), { home: true }).doorOpen, false);
  });
  test("every weather keeps the scene; storm quickens it", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) {
      const p = I.plan(ctx(2, { family }));
      assert.equal(p.scene, "red", family);
      assert.equal(p.pace > 1, family === "storm" || family === "exceptional", family);
      assert.equal(p.wet, family === "rain" || family === "storm", family);
      assert.equal(p.travel, family === "storm" || family === "exceptional" ? 30 : 60, family);
    }
  });
  test("the shared glow is for the dawn and the day's scenes, not the small hours' singers", () => {
    assert.deepEqual(CELLS.map((_, i) => I.plan(ctx(i)).glow), [false, true, true, true, true, true]);
  });
});

describe("the colours", () => {
  // R and M take the scene's red or blue; r, d, u and v are the shared red and blues
  const ACCENT = /[RMrduv]/;
  const at = (frame) => frame.flatMap((row, y) => [...row].map((ch, x) => (ACCENT.test(ch) ? [x, y] : null)).filter(Boolean));
  test("on the 'Oss only the mask carries the red or blue: not its head, mouth or body", () => {
    const RIM = [13, 13, 13, 13, 13, 18, 23, 24];
    I.OSS.forEach((frame, f) => {
      for (const [x, y] of at(frame)) assert.ok(y < RIM[f] && x >= 11 && x <= 20, `frame ${f} at ${x},${y}`);
    });
  });
  test("the pole, the door, the greenery, the umbrella, the Teaser and the townspeople carry neither", () => {
    for (const k of ["maypole", "door", "boughs", "brolly", "teaser", "town0", "town1", "town2"]) {
      I.ART[k].frames.forEach((frame, f) => assert.deepEqual(at(frame), [], `${k} ${f}`));
    }
  });
});

describe("what they hold", () => {
  // figure art pixel (c, r) sits at px 2(c + 1), 2(r + 1); so does the umbrella's, plus where it is pinned
  const pins = () => {
    const [x, y] = I.BROLLY_AT, out = [];
    I.BROLLY.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ".") out.push([(x + 2 * (c + 1)) / 2 - 1, (y + 2 * (r + 1)) / 2 - 1, r]); }));
    return out;
  };
  test("the umbrella leaves the whole face clear and its shaft ends at the hand", () => {
    const face = (c, r) => c >= 5 && c <= 12 && r >= 2 && r <= 8; // the face, the hair and a pixel's outline round them
    for (const [c, r] of pins()) assert.ok(!face(c, r), `umbrella over the face at ${c},${r}`);
    const shaft = pins().filter(([, , r]) => r > 5), end = shaft.reduce((m, p) => (p[1] > m[1] ? p : m));
    assert.ok(Math.abs(end[0] - 12) <= 1 && end[1] >= 12 && end[1] <= 14, `shaft ends at ${end[0]},${end[1]}`);
  });
  test("the bough is held ahead of the bearer's face", () => {
    for (const frame of I.FOLLOWERS.bearer) for (let r = 4; r <= 7; r++) for (let c = 6; c <= 11; c++) assert.ok(/[sk]/.test(frame[r][c]), `bough at ${c},${r}`);
  });
});

describe("places", () => {
  // half widths of what stands there, px (figures are 36 px wide, the 'Oss 68)
  test("the 'Oss keeps 10 px of clear air from everyone, its sway included, in both directions", () => {
    for (const d of [1, -1]) for (let L = 124; L <= 420; L += 4) for (const ahead of [false, true]) {
      const n = I.fitFollowers(L, 3), at = I.placeGroup(100, 100 + L, d, n, 60, ahead);
      const sway = 7;
      for (const [x, half] of [[at.teaser, 18], ...at.followers.map((v) => [v, 18])]) assert.ok(Math.abs(x - at.oss) - half - 34 - sway >= 10, `${L} ${d} ${n}`);
      const all = [at.teaser, at.oss, ...at.followers];
      for (const x of all) for (const moved of [x, x - d * at.travel]) assert.ok(moved >= 100 && moved <= 100 + L, `${L} ${d} off the stretch`);
    }
  });
  test("fewer followers on a short stretch, none for less than the group needs", () => {
    assert.deepEqual([420, 259, 219, 130, 100].map((L) => I.fitFollowers(L, 3)), [3, 2, 1, 0, -1]);
  });
  test("the procession plays where the card above leaves its figures clear, the longest such stretch with room for it first", () => {
    const card = (free) => ({ free, room: 200 }), span = (a, b, c) => ({ a, b, c });
    const tight = card(20), open = card(120);
    // the longest stretch is under another card: a shorter one with room above wins
    assert.equal(I.pickSpan([span(0, 600, tight), span(0, 300, open)], 124, 300).c, open);
    // room for the group with a follower first, room above second
    assert.equal(I.pickSpan([span(0, 600, tight), span(0, 200, open)], 124, 300).c, tight);
    assert.equal(I.pickSpan([span(0, 200, tight), span(0, 150, open)], 124, 300).c, open);
    // without room above anywhere: the longest
    assert.equal(I.pickSpan([span(0, 300, tight), span(0, 600, card(10))], 124, 300).b, 600);
    // a card not measured counts as clear
    assert.equal(I.pickSpan([span(0, 600, tight), span(0, 300, {})], 124).c.free, undefined);
    assert.equal(I.pickSpan([span(0, 100, open)], 124), null);
  });
  test("a decoration at the left end, the middle or the right end leaves the wider side free", () => {
    for (const x of [6, 170, 322]) {
      const spans = I.freeSpans(6, 394, [{ x, w: 72 }]);
      for (const s of spans) assert.ok(s.b <= x - 8 || s.a >= x + 80, `${x}`);
    }
    assert.deepEqual(I.freeSpans(0, 400, [{ x: 0, w: 72 }]), [{ a: 80, b: 400 }]);
  });
});
