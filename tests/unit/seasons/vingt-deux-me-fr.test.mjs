// 22 mé (Martinique): one day on 22 May, the scene from the time of day
// (sceneOf), the weather's changes (plan), who stands where in a row (rows,
// layout), and the pictures' rules: two hands on the skin, two short sticks,
// the only fire the torches' still flames, nobody's feet off the ground.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("vingt-deux-me-fr");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "warm", phase: "morning", rising: true, part: "day", dayIndex: 0, ...o });
const ART = I.ART;

describe("22 mé on the calendar", () => {
  test("22 May only, 2027–2031 (no lead-up, no afterglow)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 5, 21), null, `${y}-05-21`);
      assert.deepEqual(beat(y, 5, 22), ["vingt-deux-me-fr", "day", 0], `${y}-05-22`);
      assert.equal(beat(y, 5, 23), null, `${y}-05-23`);
    }
  });
  test("the facts: a fixed date, Martinique, the French calendar", () => {
    assert.deepEqual([...S.date.how], ["fixed", 5, 22, 5, 22]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Martinique"]);
    assert.equal(S.name, "22 mé");
    assert.equal(S.since, "0.3.4");
  });
  test("on with the French regional set; through the card on its date", () => {
    const on = (cfg, date) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b ? b.id : null; };
    assert.equal(on({ ...only("vingt-deux-me-fr"), shows: { cultures: ["france/regional"] } }, "2027-05-22"), "vingt-deux-me-fr");
    assert.equal(on(only("vingt-deux-me-fr"), "2027-05-22"), "vingt-deux-me-fr");
    assert.equal(on(only("vingt-deux-me-fr"), "2027-05-23"), null);
  });
});

describe("the day's scenes", () => {
  test("one for each time of day, in order", () => {
    const at = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual([at("night", true), at("dawn", true), at("morning", true), at("afternoon", false), at("dusk", false), at("night", false)],
      ["wait", "drums", "march", "bele", "torches", "torches"]);
    assert.deepEqual(I.SCENES, ["wait", "drums", "march", "bele", "torches"]);
  });
  test("the weather changes the pace, umbrellas, flames and whether dominoes are out; never the scene", () => {
    const p = (o) => I.plan(ctx({ phase: "afternoon", ...o }));
    assert.deepEqual([p({}).dominoes, p({}).umbrellas, p({}).flame, p({}).pace], [true, false, 0, 1]);
    for (const family of ["rain", "storm", "snow", "exceptional"]) assert.equal(p({ family }).dominoes, false, family);
    assert.equal(p({ family: "rain" }).umbrellas, true);
    assert.equal(p({ family: "rain" }).flame, 2, "low in the rain");
    assert.equal(p({ condition: "windy" }).flame, 1, "leaning in the wind");
    assert.equal(p({ family: "storm" }).pace > 1, true);
    assert.equal(p({ band: "freezing" }).breath, true);
    assert.equal(p({ band: "hot" }).sweat, true);
    for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(p({ family }).scene, "bele");
  });
});

// The figures of a row as laid out in a box w px wide.
const row = (scene, n, w, o = {}) => I.layout(I.rows(scene, I.plan(ctx({ phase: { drums: "dawn", bele: "afternoon" }[scene], ...o })))[n], w);
const apart = (list) => list.every((it, i) => !i || it.x >= list[i - 1].x + list[i - 1].w);

describe("who stands where", () => {
  test("dawn: the conch first, then three drums in a row; a second row of three", () => {
    assert.deepEqual(row("drums", 0, 376).map((i) => i.fig), ["conch", "drum", "drum", "drum"]);
    assert.deepEqual(row("drums", 1, 376).map((i) => i.fig), ["drum", "drum", "drum"]);
  });
  test("afternoon: the drum, two dancers facing it, the singer and two who answer; dominoes on another card", () => {
    const first = row("bele", 0, 376);
    assert.deepEqual(first.map((i) => i.fig), ["drum", "dancer", "dancer", "singer", "chorus", "chorus"]);
    for (const it of first.slice(1)) assert.equal(it.flip, true, `${it.fig} faces the drum, to its left`);
    assert.equal(first[0].flip, undefined, "the drum's skin faces them");
    assert.deepEqual(row("bele", 1, 376).map((i) => i.fig), ["dominoes"]);
  });
  test("on a card under 300 px nobody overlaps and the song keeps its singer and an answer", () => {
    for (const w of [376, 268, 220, 172]) for (const scene of ["drums", "bele"]) {
      const list = row(scene, 0, w);
      assert.ok(apart(list), `${scene} ${w}`);
      assert.ok(list[0].x >= 0 && list.at(-1).x + list.at(-1).w <= w, `${scene} ${w} fits`);
    }
    const narrow = row("bele", 0, 268).map((i) => i.fig);
    assert.ok(narrow.includes("singer") && narrow.includes("chorus") && narrow.includes("drum"), narrow.join());
    assert.equal(row("drums", 0, 172)[0].fig, "conch");
  });
});

// Pixels of a colour among a frame's columns x0…x1 and rows y0…y1.
const where = (f, ch, x0 = 0, x1 = 99, y0 = 0, y1 = 99) => {
  const out = [];
  f.forEach((r, y) => [...r].forEach((c, x) => { if (ch.includes(c) && x >= x0 && x <= x1 && y >= y0 && y <= y1) out.push([x, y]); }));
  return out;
};
const groups = (pts) => {
  const left = new Set(pts.map(String)), out = [];
  for (const p of pts) {
    if (!left.has(String(p))) continue;
    const g = [p];
    left.delete(String(p));
    for (let i = 0; i < g.length; i++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
      const q = [g[i][0] + dx, g[i][1] + dy];
      if (left.delete(String(q))) g.push(q);
    }
    out.push(g);
  }
  return out;
};

describe("the pictures", () => {
  test("every drum: both hands on the goat skin at rest (two patches), the second player behind with two sticks", () => {
    for (let k = 0; k < I.PAIRS.length; k++) {
      const [d, t] = I.PAIRS[k], rest = ART.unit.frames[k * 3], skin = I.PEOPLE[d].S;
      const onSkin = where(rest, skin, 26, 31, 11, 20);
      assert.equal(groups(onSkin).length, 2, `unit ${k}: two hands on the skin`);
      assert.ok(where(rest, "i", 25, 31).length > 20, "the skin around them");
      assert.equal(groups(where(rest, "l", 11, 16, 7, 14)).length, 2, `unit ${k}: two sticks`);
      // the second player is wholly behind the drummer
      assert.ok(Math.max(...where(rest, I.PEOPLE[t].J).map(([x]) => x)) < Math.min(...where(rest, I.PEOPLE[d].J).map(([x]) => x)), `unit ${k}`);
    }
  });
  test("the only fire is the torches': no flame colour anywhere else, and each flame holds still above the head", () => {
    for (const [name, a] of Object.entries(ART)) if (!/^bearer\d/.test(name)) for (const f of a.frames) assert.equal(where(f, "f").length, 0, name);
    for (let i = 0; i < 6; i++) {
      const frames = ART[`bearer${i}`].frames;
      for (let v = 0; v < 3; v++) {
        const set = frames.slice(v * 5, v * 5 + 5).map((f) => JSON.stringify(where(f, "fy", 11, 16, 0, 5)));
        assert.equal(new Set(set).size, 1, `bearer ${i} flame ${v} is the same in every step`);
        const flame = where(frames[v * 5], "f"), head = Math.min(...where(frames[v * 5], "h").concat(where(frames[v * 5], "kx", 0, 9, 6, 10)).map(([, y]) => y));
        assert.ok(Math.max(...flame.map(([, y]) => y)) < head, `bearer ${i}: the flame is above the head`);
      }
    }
  });
  test("nobody leaves the ground: every standing figure's feet on the bottom row in every frame", () => {
    for (const name of ["unit", "conch", "dancer0", "dancer1", "singer", "chorus0", "chorus1", "dominoes", "wait", "walker0", "walker1"]) {
      const floor = (f) => f.findLastIndex((r) => /[^.]/.test(r));
      // one ground line per person: each figure's frames end on the same row
      const per = name === "unit" ? 3 : ART[name].frames.length;
      for (const [i, f] of ART[name].frames.entries()) assert.equal(floor(f), floor(ART[name].frames[i - (i % per)]), `${name} frame ${i}`);
    }
  });
  test("the people: varied brown skin tones, no head ties", () => {
    const skins = new Set(I.PEOPLE.map((p) => I.VD_PAL[p.S]));
    assert.ok(skins.size >= 5);
    for (const c of skins) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      assert.ok(r > g && g > b && r < 200, c);
    }
    for (const p of I.PEOPLE) assert.ok(["short", "round", "bun", "long", "bald"].includes(p.hair), p.hair);
  });
});
