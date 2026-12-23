// Slaviq: the three days on the calendar, the scene by the time of day, the
// star's frames, the places in the room and the sprite pictures.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("slaviq-us");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Slaviq on the calendar: 7–9 January", () => {
  test("2027–2031: nothing on the 6th, three days, nothing on the 10th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 6), null, `${y}`);
      for (const i of [0, 1, 2]) assert.deepEqual(beat(y, 1, 7 + i), ["slaviq-us", "day", i], `${y}`);
      assert.equal(beat(y, 1, 10), null, `${y}`);
    }
  });
  test("the facts: USA, Alaska, no lead-up and no afterglow", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Alaska"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the scene by the time of day", () => {
  const at = (phase, rising) => I.plan({ phase, rising }).scene;
  test("rest before dawn and at dawn, the porch in the morning, the visit from the afternoon on", () => {
    assert.deepEqual([at("night", true), at("dawn", true), at("morning", true), at("afternoon", false), at("dusk", false), at("night", false)], ["rest", "rest", "porch", "starring", "starring", "starring"]);
    assert.equal(I.plan({}).scene, "starring");
  });
  test("the table is covered, then being laid, then laden", () => {
    assert.deepEqual(["rest", "porch", "starring"].map((s) => I.TABLE_STATES[I.tableOf(s)]), ["covered", "laying", "laden"]);
  });
});

describe("the star", () => {
  const n = I.STAR_N, mid = (n - 1) / 2;
  test("the middle is the same plain disc and ring in every frame", () => {
    for (const f of I.STAR) f.forEach((row, y) => [...row].forEach((ch, x) => {
      const r = Math.hypot(x - mid, y - mid);
      if (r <= 2.6) assert.equal(ch, "C"); else if (r <= 3.7) assert.equal(ch, "K");
    }));
  });
  test("only the spin changes: flat colours, and about as many pixels of each in every frame", () => {
    const count = (f, c) => f.join("").split(c).length - 1;
    for (const f of I.STAR) assert.match(f.join(""), /^[RGBYCK.]+$/);
    for (const c of "RGBY") {
      const all = I.STAR.map((f) => count(f, c));
      assert.ok(Math.min(...all) > 12 && Math.max(...all) - Math.min(...all) < 16, `${c} ${all}`);
    }
    assert.notDeepEqual(I.STAR[0], I.STAR[1]);
  });
  test("eight points reach out past the body in every frame: four long, four short, gaps between", () => {
    I.STAR.forEach((f, k) => {
      const turn = (k * 180) / I.STAR_FRAMES;
      const px = (deg, r) => { const a = ((deg + turn) * Math.PI) / 180; return f[Math.round(mid + r * Math.sin(a))][Math.round(mid + r * Math.cos(a))]; };
      for (let i = 0; i < 8; i++) {
        const deg = i * 45;
        assert.notEqual(px(deg, 7), ".", `frame ${k}: point ${i} reaches past the body`);
        assert.equal(px(deg + 22.5, 7), ".", `frame ${k}: a gap after point ${i}`);
        if (i % 2) assert.equal(px(deg, 8.6), ".", `frame ${k}: point ${i} is a short one`);
        else assert.notEqual(px(deg, 8.6), ".", `frame ${k}: point ${i} is a long one`);
      }
    });
  });
});

describe("the room", () => {
  for (const size of ["full", "mid", "small"]) {
    test(`${size}: nobody stands on another or on the table, both ways`, () => {
      for (const dir of [1, -1]) {
        const kinds = [...I.lineOf(size), "host"];
        const spans = kinds.map((k) => { const x = I.slotX(size, k, dir); return [x - I.HALF[k], x + I.HALF[k]]; });
        const t = I.SLOTS[size].table, w = I.SIZES[size], tw = 48;
        spans.push(dir > 0 ? [t, t + tw] : [w - t - tw, w - t]);
        spans.sort((a, b) => a[0] - b[0]);
        assert.ok(spans[0][0] >= 0 && spans.at(-1)[1] <= w);
        for (let i = 1; i < spans.length; i++) assert.ok(spans[i][0] >= spans[i - 1][1], `${dir} ${JSON.stringify(spans)}`);
      }
    });
  }
  test("the bearer leads and goes farthest in; a child in every line", () => {
    for (const size of ["full", "mid", "small"]) {
      assert.equal(I.lineOf(size)[0], "bearer");
      assert.ok(I.lineOf(size).includes("kid"));
      for (const k of I.lineOf(size)) assert.ok(I.SLOTS[size][k] <= I.SLOTS[size].bearer);
    }
    assert.deepEqual([I.sizeFor(400), I.sizeFor(230), I.sizeFor(190), I.sizeFor(100)], ["full", "mid", "small", null]);
  });
});

describe("the pictures", () => {
  test("every frame the story poses is in its sheet", () => {
    for (const k of ["bearer", "woman", "man", "kid"]) assert.equal(I.ART[k].frames.length, 8, k);
    assert.equal(I.ART.host.frames.length, 9);
    assert.equal(I.ART.star.frames.length, I.STAR_FRAMES);
    assert.equal(I.ART.porch.frames.length, 8);
    for (const k of ["roomFull", "roomMid", "roomSmall"]) assert.equal(I.ART[k].frames.length, 6, k);
  });
  test("the porch frame: star, lamp and snow each change the picture", () => {
    const f = (a, b, c) => I.PORCH[I.porchFrame(a, b, c)].join("");
    assert.notEqual(f(true, false, false), f(false, false, false));
    assert.notEqual(f(false, true, false), f(false, false, false));
    assert.ok(f(false, false, true).includes("n") && !f(false, false, false).includes("n"));
  });
});
