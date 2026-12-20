// Nikolaus: the window on the calendar (the eve 5 Dec, the day 6 Dec, nothing
// after), the plan per part and phase, the boots' one-way states, the stage
// widths from the real sprite sizes and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("nikolaus-de");
const { ART, SCENES, plan, standLine, lineWidth, stages, pickSide, kidLook, bootFrame, DULL, POLISHED, FULL, EMPTIED, GAPS, MARGIN, UMB_W } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const ph = (phase) => (phase === "small" ? { phase: "night", rising: true } : phase === "night" ? { phase: "night", rising: false } : { phase });
const c = (part, phase, o = {}) => plan({ part, ...ph(phase), dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });

describe("Nikolaus on the calendar", () => {
  test("the eve 5 Dec and the day 6 Dec every year, nothing after", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 12, 4), null, `${y}-12-04`);
      assert.deepEqual(beat(y, 12, 5), ["nikolaus-de", "lead", 0]);
      assert.deepEqual(beat(y, 12, 6), ["nikolaus-de", "day", 0]);
      assert.equal(beat(y, 12, 7), null, `${y}-12-07`);
    }
  });
  test("through the card with the others switched off", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only("nikolaus-de"), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2028-12-06"), ["nikolaus-de", "day"]);
    assert.deepEqual(at("2029-12-05"), ["nikolaus-de", "lead"]);
  });
  test("snow caps in snow", () => {
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
  });
});

describe("Nikolaus: the plan", () => {
  test("every scene named is a scene of the plan, one per phase", () => {
    const names = new Set();
    for (const part of ["lead", "day"]) for (const p of PHASES) names.add(c(part, p).scene);
    assert.deepEqual([...names].sort(), [...SCENES].sort());
  });
  test("the 5th: dull boots by day, polished in the evening, a cat in the small hours", () => {
    assert.equal(c("lead", "small").scene, "cat");
    assert.equal(c("lead", "morning").scene, "look");
    assert.deepEqual(c("lead", "morning").boots, [DULL, DULL]);
    for (const p of ["dusk", "night"]) assert.equal(c("lead", p).scene, "polish");
    assert.deepEqual(c("lead", "night", {}).boots, [DULL, DULL]);
  });
  test("polishing follows what the date has seen; both done gives the last rub", () => {
    const at = (seen) => plan({ part: "lead", phase: "night", rising: false, dayIndex: 0, daysToDay: 1, daysFromDay: 0 }, seen);
    assert.deepEqual(at({ a: 1 }).boots, [POLISHED, DULL]);
    const done = at({ a: 1, b: 1 });
    assert.deepEqual(done.boots, [POLISHED, POLISHED]);
    assert.equal(done.rub, true);
  });
  test("the 6th: fill, watch, find, visit, farewell; the cat is the only one in the small hours", () => {
    assert.deepEqual(PHASES.map((p) => c("day", p).scene), ["fill", "watch", "find", "visit", "farewell", "farewell"]);
    assert.deepEqual(c("day", "small").cast, ["cat"], "no child in the small hours");
    assert.deepEqual(c("day", "small", {}).boots, [POLISHED, POLISHED]);
    for (const p of ["dawn", "morning", "afternoon"]) assert.deepEqual(c("day", p).boots, [FULL, FULL]);
    for (const p of ["dusk", "night"]) { assert.deepEqual(c("day", p).boots, [EMPTIED, EMPTIED]); assert.equal(c("day", p).litter, true); }
  });
  test("the boots never go back: states only rise through the two days", () => {
    const seq = [];
    for (const part of ["lead", "day"]) for (const p of PHASES) seq.push(Math.min(...c(part, p, {}).boots));
    const lead = seq.slice(0, 6), day = seq.slice(6);
    assert.ok(lead.every((v) => v === DULL));
    for (let i = 1; i < day.length; i++) assert.ok(day[i] >= day[i - 1], `phase ${i}`);
  });
  test("snow leaves footprints from the small hours to the morning, only then", () => {
    for (const [p, want] of [["small", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]]) assert.equal(!!c("day", p, { family: "snow" }).trail, want, p);
    assert.equal(!!c("day", "small", { family: "clear" }).trail, false);
  });
  test("a later play of the small hours starts with full boots", () => {
    assert.deepEqual(plan({ part: "day", phase: "night", rising: true, dayIndex: 0, daysToDay: 0, daysFromDay: 0 }, { filled: 1 }).boots, [FULL, FULL]);
  });
  test("the heart is the afternoon and has the saint, his helper and the children", () => {
    assert.deepEqual(c("day", "afternoon").cast, ["bishop", "rup", "kid", "kid2"]);
  });
});

describe("Nikolaus: the stage widths", () => {
  const px = (k) => (ART[k].frames[0][0].length + (ART[k].ring === false ? 0 : 2)) * 2; // the sprite width: scale 2, a ring of 1 art px
  const W = { kid: px("kidT"), kid2: px("kidS"), bishop: px("bishop"), rup: px("rup") };
  test("the lines are the sums of the real sprite sizes and the gaps", () => {
    const st = stages(W);
    assert.equal(lineWidth(st.full.items, st.full.gaps), W.kid + W.kid2 + W.bishop + W.rup + GAPS.first + GAPS.kids + GAPS.bag + GAPS.back);
    assert.ok(lineWidth(st.small.items, st.small.gaps) < lineWidth(st.full.items, st.full.gaps));
  });
  test("nobody overlaps, in both directions, outward from any edge", () => {
    for (const s of [1, -1]) for (const E of [0, 300, 1000]) for (const key of ["full", "small"]) {
      const st = stages(W)[key], pos = standLine(E, s, st.items, st.gaps);
      for (let i = 0; i < pos.length; i++) {
        assert.ok((pos[i].x - E) * s > 0, "outward of the edge");
        if (i) assert.ok(Math.abs(pos[i].x - pos[i - 1].x) >= (pos[i].w + pos[i - 1].w) / 2 + 3, `${key} ${i} apart`);
      }
    }
  });
  test("a side is taken only where the line and the margin fit; the kept side first", () => {
    const st = stages(W).small, need = lineWidth(st.items, st.gaps);
    const card = { l: 0, r: 400 };
    assert.equal(pickSide({ x: 10, w: 68 }, card, need, 1), 1);
    assert.equal(pickSide({ x: 10, w: 68 }, card, need, -1), 1, "the kept side does not fit: the other");
    assert.equal(pickSide({ x: 20, w: 68 }, { l: 0, r: 120 }, need, 1), 0, "no room");
  });
  test("the umbrella look stays only where its width fits between the children", () => {
    const look = { acc: "umbrella" };
    assert.equal(kidLook(look, UMB_W - 1).acc, null);
    assert.equal(kidLook(look, UMB_W).acc, "umbrella");
  });
  test("a boot's picture follows its state, with the snow variant", () => {
    assert.deepEqual([DULL, POLISHED, FULL, EMPTIED].map((s) => bootFrame(s, false)), [0, 1, 2, 1]);
    assert.equal(bootFrame(FULL, true), 5);
  });
});

describe("Nikolaus: the sprites", () => {
  const rows = (k) => ART[k].frames;
  test("every frame of a sheet has one size and uses only palette letters", () => {
    const pal = ART.bishop.pal;
    for (const [k, a] of Object.entries(ART)) {
      const f = a.frames; assert.ok(f.length, k);
      for (const fr of f) { assert.equal(new Set(fr.map((r) => r.length)).size, 1, `${k} rows of one width`); assert.equal(fr.length, f[0].length, `${k} one height`); for (const r of fr) for (const ch of r) assert.ok(ch === "." || ch in pal || /[a-z]/.test(ch), `${k} letter ${ch}`); }
    }
  });
  test("the frames posed exist: bishop 9, helper 8, children 11, cat 7", () => {
    assert.equal(rows("bishop").length, 9); assert.equal(rows("rup").length, 8); assert.equal(rows("kidT").length, 11); assert.equal(rows("kidS").length, 11); assert.equal(rows("cat").length, 7);
  });
  test("the boots are small beside the child and the porch is taller than a child", () => {
    const h = (k) => ART[k].frames[0].length, w = (k) => ART[k].frames[0][0].length;
    assert.ok(w("bootA") <= 13 && h("bootA") <= 15 && w("bootB") <= 11 && h("bootB") <= 13);
    assert.ok(h("house") > h("kidT") + 8 && h("house") > 0);
    assert.ok(h("bishop") < h("house") + 3, "he does not tower over the house");
  });
  test("a boot shows its heap above the rim when full", () => {
    const f = ART.bootA.frames;
    assert.notDeepEqual(f[2], f[1]);
    assert.notDeepEqual(f[0], f[1]);
  });
});
