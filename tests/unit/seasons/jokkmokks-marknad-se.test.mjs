// Jokkmokks marknad: the first Thursday of February and two days more; which
// scene plays when, the thin man's things, the roofs' snow, which card carries
// what, the sprites and the dress of every figure.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "jokkmokks-marknad-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: -12, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (o) => CELLS.map(([phase, rising]) => I.planOf(ctx({ ...o, phase, rising })));
const card = (width, el = {}) => ({ width, el });

describe("Jokkmokks marknad on the calendar", () => {
  test("Thursday to Saturday, no lead-up, no afterglow, 2027 to 2031", () => {
    for (const [y, m, d] of [[2027, 2, 4], [2028, 2, 3], [2029, 2, 1], [2030, 2, 7], [2031, 2, 6]]) {
      assert.equal(beat(y, m, d - 1), null, `${y}`);
      for (const k of [0, 1, 2]) assert.deepEqual(beat(y, m, d + k), [ID, "day", k], `${y}`);
      assert.equal(beat(y, m, d + 3), null, `${y}`);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.cultures, S.region], ["Jokkmokks marknad", undefined, "0.3.7", ["sweden"], ["Lappland"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the table of section 6", () => {
    for (const day of [0, 1]) assert.deepEqual(row({ dayIndex: day }).map((p) => p.scenes), [["shut"], ["open"], ["market"], ["market", "warm"], ["market"], ["shut"]]);
    assert.deepEqual(row({ dayIndex: 2 }).map((p) => p.scenes), [["shut"], ["open"], ["market"], ["market", "warm"], ["market"], ["pack", "shut"]]);
  });
  test("one warm thing more each day; the day's own on already after a market and from the afternoon", () => {
    for (const day of [0, 1, 2]) {
      assert.equal(I.startGear(I.planOf(ctx({ dayIndex: day })), {}), day);
      assert.equal(I.startGear(I.planOf(ctx({ dayIndex: day })), { market: true }), day + 1);
      assert.equal(I.startGear(I.planOf(ctx({ dayIndex: day, phase: "afternoon", rising: false })), {}), day + 1);
      assert.equal(I.startGear(I.planOf(ctx({ dayIndex: day, phase: "night", rising: true })), {}), day);
    }
  });
  test("snow on the roofs grows with each sequence in falling snow, up to three", () => {
    let roof;
    for (const want of [1, 2, 3, 3]) { roof = I.roofAfter(roof, true); assert.equal(roof, want); }
    assert.equal(I.roofAfter(2, false), 2);
    assert.equal(I.roofAfter(undefined, false), 0);
  });
  test("weather and temperature", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ temperature: -32 }).look, "cold");
    assert.equal(p({ temperature: -32 }).frost, true);
    assert.deepEqual([p({}).breath, p({}).ground, p({}).drops], [true, "snow", false]);
    assert.deepEqual([p({ temperature: 3 }).look, p({ temperature: 3 }).ground, p({ temperature: 3 }).drops], ["thaw", "slush", true]);
    assert.deepEqual([p({ temperature: 27 }).look, p({ temperature: 27 }).ground, p({ temperature: 27, family: "snow" }).snow], ["hot", null, false]);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ family: "rain", condition: "rainy", temperature: 3 }).look, "rain");
    assert.deepEqual([p({ family: "storm", condition: "lightning-rainy" }).look, p({ family: "storm" }).hang], ["storm", 2]);
    assert.deepEqual([p({ condition: "windy" }).look, p({ condition: "windy" }).hang], ["wind", 1]);
    assert.equal(p({ family: "snow", condition: "snowy" }).look, "snow");
    assert.equal(p({ family: "fog", condition: "fog" }).lit, true);
  });
  test("two stalls from 320 px, one each on two cards of 220, else one; the house apart or at the end of 440 px", () => {
    const parts = (cards) => I.stageCards(cards).map((s) => s.parts.join(""));
    assert.deepEqual(parts([card(320)]), ["AB"]);
    assert.deepEqual(parts([card(230), card(230)]), ["A", "B"]);
    assert.deepEqual(parts([card(240)]), ["A"]);
    assert.deepEqual(parts([card(440)]), ["ABhouse"]);
    assert.deepEqual(parts([card(358), card(358)]), ["AB", "house"]);
    assert.deepEqual(parts([card(150)]), []);
    for (const w of [320, 358, 374, 500]) {
      const at = I.layout(w, ["A", "B"]);
      assert.ok(at.A >= 0 && at.B + 84 <= w && at.B - (at.A + 84) >= 100, `${w}`);
    }
  });
});

describe("the sprites", () => {
  test("every frame of every look is one size; no look has an umbrella", () => {
    for (const [key, defs] of Object.entries(I.JM_DEFS)) for (const [name, d] of Object.entries(defs)) {
      assert.equal(d.frames.length, I.POSE_LIST.length, `${key} ${name}`);
      assert.ok(d.frames.every((f) => f.length === 32 && f.every((r) => r.length === 30)), `${key} ${name}`);
    }
  });
  test("plain hats and plain winter clothes; no blue coat, so nothing reads as a people's dress", () => {
    assert.deepEqual(Object.keys(I.JM_WHO), ["seller", "baker", "thin", "mother", "child", "oldman", "oldwoman"]);
    for (const [who, o] of Object.entries(I.JM_WHO)) for (const ch of [o.coat, o.wet]) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(I.JM_PAL[ch].slice(i, i + 2), 16));
      assert.ok(!(b > r + 60 && b > g + 40), `${who} ${I.JM_PAL[ch]}`);
    }
  });
  test("of the child only the eyes show", () => {
    for (const key of ["dry", "snow", "rain", "cold"]) {
      const f = I.JM_DEFS[key].child0.frames[I.JM_F.stand], b = I.bodyAt("child", "stand"), [hx, hy] = b.head;
      const face = f.slice(hy + 2, hy + 9).map((r) => r.slice(hx + 2, hx + 8)).join("");
      assert.equal((face.match(/r/g) || []).length, 0, key);
      assert.equal((f[hy + 3].slice(hx + 2, hx + 8).match(/k/g) || []).length, 2, key);
    }
  });
  test("the thin man has no hat until the third thing", () => {
    const top = (g) => I.JM_DEFS.dry[`thin${g}`].frames[I.JM_F.stand].findIndex((r) => r.replace(/\./g, ""));
    assert.ok(top(3) < top(0));
    assert.equal(top(0), top(2));
  });
});

describe("plain dress and a house that hides nothing", () => {
  test("no coat is blue, in rain either; the child's scarf is greens with single white dots in frost", () => {
    const rgb = (ch) => [1, 3, 5].map((i) => parseInt(I.JM_PAL[ch].slice(i, i + 2), 16));
    for (const [who, o] of Object.entries(I.JM_WHO)) for (const ch of [o.coat, o.wet, o.shade, o.wshade]) {
      const [r, g, b] = rgb(ch);
      assert.ok(!(b > r + 35 && g >= r), `${who} ${I.JM_PAL[ch]}`);
    }
    for (const row of I.JM_DEFS.cold.child0.frames[I.JM_F.stand]) assert.ok(!/nnn/.test(row.slice(8, 22)) || !/I|6/.test(row), row);
  });
  test("where every free card has words under the house, none is built; else the quietest card gets it", () => {
    const cards = [card(400, "s"), card(200, "a"), card(200, "b")];
    const house = (cost) => I.stageCards(cards, (c) => ({ x: 7, cost: cost[c.el] })).find((s) => s.parts.includes("house"));
    assert.equal(house({ s: 5, a: 30, b: 10 }), undefined);
    assert.deepEqual([house({ s: 5, a: 30, b: 0 }).el, house({ s: 5, a: 30, b: 0 }).x], ["b", 7]);
  });
});

describe("faces and goods", () => {
  const dry = (who) => I.JM_DEFS.dry[who].frames[I.JM_F.stand];
  test("the counter pair lies to both sides of the seller, none before her coat", () => {
    const [[l], [r]] = I.TABLE.mitts;
    assert.ok(l + 5 <= 23 && r >= 34, `${l} ${r}`);
    for (const row of I.JM_ART.stallA.frames[0].slice(23, 29)) assert.ok(!row.slice(23, 34).includes("M"), row);
    assert.ok(dry("seller0").some((row) => row.includes("E")));
  });
  test("no breath for those who face into a wind", () => {
    assert.deepEqual([I.breathes({ wind: true }, -1), I.breathes({ storm: true }, -1), I.breathes({ wind: true }, 1), I.breathes({}, -1)], [false, false, true, true]);
  });
  test("snow adds nothing white to the child's scarf", () => {
    const b = I.bodyAt("child", "stand"), from = b.head[1] + 4;
    assert.deepEqual(I.JM_DEFS.snow.child0.frames[I.JM_F.stand].slice(from), dry("child0").slice(from));
  });
  test("the hat in the hand lands where the hat on the head is drawn", () => {
    const o = { who: "thin", pose: "stand", dir: 1, x: 34, sp: { w: 68 } }, at = I.capAt(o), [hx, hy] = I.bodyAt("thin", "stand").head;
    assert.deepEqual([at.x, at.y], [(hx + 4.5 + 2) * 2, 68 - 2 * (hy - 2) - 14]);
    assert.ok(I.JM_DEFS.dry.thin3.frames[I.JM_F.stand][hy - 2].slice(hx + 2, hx + 6).includes("M"));
  });
  test("a trader works between the posts", () => {
    for (const x of [-10, 15, 35, 55, 80]) {
      const [v] = I.standAt(0, x, 29);
      assert.ok(v >= 20 && v <= 60, `${x} ${v}`);
    }
  });
  test("a flying or wound scarf never crosses the eyes, bent or not", () => {
    for (const key of ["windR", "windthawR", "windcoldR", "stormR", "wind", "storm"]) for (const who of ["thin2", "thin3", "seller0", "mother0"]) for (const pose of ["shake1", "shake2", "stand"]) {
      const storm = key.startsWith("storm"), rows = I.LOOK_KEYS[key], g = I.personFrame(who.slice(0, -1), pose, rows, +who.slice(-1));
      const [hx, hy] = I.bodyAt(who.slice(0, -1), pose, storm).head, eyes = g[hy + 3].slice(hx + 4, hx + 9);
      assert.ok(!/[ITF6]/.test(eyes), `${key} ${who} ${pose} ${eyes}`);
    }
  });
});
