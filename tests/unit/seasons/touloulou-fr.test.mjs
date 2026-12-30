// Carnaval de Guyane: the dates, which scene plays on which day and time of
// day, the weather's choices, the places of the ball and the sprite rules
// (no skin on the Touloulou, no horns, fire or glass anywhere).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "touloulou-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.part, b.dayIndex]; };
const tinted = (frames, map) => frames.map((f) => f.map((r) => r.replace(/[A-Z]/g, (c) => map[c] || ".")));
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, partDays: 4, family: "clear", condition: "sunny", band: "warm", temperature: 24, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (o) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising, ...o })).scene);

describe("Carnaval de Guyane on the calendar", () => {
  test("2027 to 2031: Friday and Saturday before, four days from Dimanche gras, nothing after", () => {
    for (const [y, m, d] of [[2027, 2, 7], [2028, 2, 27], [2029, 2, 11], [2030, 3, 3], [2031, 2, 23]]) {
      const at = (n) => { const x = new Date(Date.UTC(y, m - 1, d + n)); return beat(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()); };
      assert.equal(at(-3), null);
      assert.deepEqual(at(-2), ["lead", 0]);
      assert.deepEqual(at(-1), ["lead", 1]);
      for (let n = 0; n < 4; n++) assert.deepEqual(at(n), ["day", n]);
      assert.equal(at(4), null);
    }
  });
  test("the card's fields", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region, S.cultures, S.aka].map(String), ["Carnaval de Guyane", "0.3.4", "2", "Guyane", "france", "bal paré-masqué"]);
  });
});

describe("the story", () => {
  test("the scenario's table, day by day and hour by hour", () => {
    const lead = (i) => row({ part: "lead", dayIndex: i, daysToDay: 2 - i });
    assert.deepEqual(lead(0), ["street", "street", "cake", "cake", "arrive", "arrive"]);
    assert.deepEqual(lead(1), ["ball", "home", "dress", "dress", "arrive", "ball"]);
    assert.deepEqual(row({ dayIndex: 0 }), ["ball", "home", "street", "parade", "parade", "home"]);
    assert.deepEqual(row({ dayIndex: 1 }), ["street", "street", "street", "wedding", "wedding", "street"]);
    assert.deepEqual(row({ dayIndex: 2 }), ["street", "street", "red", "red", "red", "ball"]);
    assert.deepEqual(row({ dayIndex: 3 }), ["ball", "home", "farewell", "farewell", "farewell", "street"]);
  });
  test("red on Tuesday night and Wednesday before the morning, mourning at the farewell", () => {
    const tone = (dayIndex, phase, rising) => I.plan(ctx({ dayIndex, phase, rising })).tone;
    assert.equal(tone(2, "night", false), "red");
    assert.equal(tone(3, "night", true), "red");
    assert.equal(tone(3, "dawn", true), "red");
    assert.equal(tone(3, "morning", true), "mourn");
    assert.equal(tone(0, "night", false), "turq");
  });
  test("the hem: half pinned in the morning, all round in the afternoon", () => {
    assert.equal(I.plan(ctx({ part: "lead", dayIndex: 1 })).hem, "half");
    assert.equal(I.plan(ctx({ part: "lead", dayIndex: 1, phase: "afternoon" })).hem, "all");
  });
  test("weather: the upper row wins, indoors stays dry, freezing and hot add", () => {
    const p = (o) => I.plan(ctx({ phase: "afternoon", ...o }));
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).rain, p({ family: "storm", condition: "lightning-rainy" }).storm], [true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow", condition: "snowy", band: "freezing" }).snow, true);
    assert.equal(p({ family: "snow", condition: "snowy", band: "freezing" }).freezing, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ band: "hot" }).hot, true);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    const ball = I.plan(ctx({ phase: "night", rising: false, part: "lead", dayIndex: 1, family: "rain", condition: "rainy", band: "freezing" }));
    assert.deepEqual([ball.indoor, ball.rain, ball.freezing], [true, false, false]);
  });
  test("the ball's places: two couples from 260 px, one under it, never inside one another", () => {
    for (const w of [260, 300, 382, 600, 900]) {
      const at = I.ballPlaces(w);
      assert.equal(at.couples, 2);
      assert.ok(at.c2 - at.c1 >= 72 && at.B - at.A >= 40 && at.B <= w - 20 && at.c2 + 44 <= w, `${w}: ${JSON.stringify(at)}`);
    }
    assert.equal(I.ballPlaces(230).couples, 1);
  });
});

describe("the sprites", () => {
  const chars = (frames) => new Set(frames.flat().join(""));
  test("not a patch of the Touloulou's skin shows, in any dress, walk or wind", () => {
    const skin = ["s", "j", "h", "S"];
    for (const walk of ["side", "wave", "lift", "fan", "shoes", "push", "pull", "hanky"]) for (const wind of [false, true]) {
      const frames = I.touRows(walk, wind);
      assert.equal(new Set(frames.map((f) => `${f[0].length}x${f.length}`)).size, 1);
      for (const t of Object.values(I.TONES)) for (const c of chars(tinted(frames, t))) assert.ok(!skin.includes(c), `${walk}: ${c}`);
    }
  });
  test("the bride's head is a whole head above the groom's, and above his hat", () => {
    const tall = (name, role) => { const f = I.personRows(name, role)[4]; return f.length - f.findIndex((r) => /[^.]/.test(r)); };
    assert.ok(tall("bride", "bride") - tall("groom", "groom") >= 4, `${tall("bride", "bride")} ${tall("groom", "groom")}`);
  });
  test("she and he reach the same distance at every step of a turn", () => {
    for (const f of ["hold6", "hold4", "hold2", "take", "dip"]) assert.ok(I.POSE[f] >= 19, f);
    assert.equal(I.touRows("side", false).length, I.POSE.dip + 1);
  });
  test("in the curtsy the streaming veil sinks with her head", () => {
    // columns 0 to 5 hold nothing but the veil above the skirt
    const top = (wind) => I.touRows("wave", wind)[I.POSE.dip].findIndex((r, y) => y < 13 && /[0q]/.test(r.slice(0, 6)));
    assert.equal(top(false), -1);
    assert.ok(top(true) >= 4 + 4, String(top(true)));
  });
  test("the man in hold looks at her with wonder, at every reach", () => {
    const f = I.personRows("man", "man"), mouth = (i) => (f[i].join("").match(/o/g) || []).length;
    for (const [plain, awed] of [[7, 16], [13, 17], [14, 18], [15, 19]]) assert.ok(mouth(awed) >= mouth(plain) + 4, `${awed}`);
  });
  test("King Vaval's crown: askew, then straight", () => {
    assert.notDeepEqual(I.VAVAL[0], I.VAVAL[1]);
  });
});
