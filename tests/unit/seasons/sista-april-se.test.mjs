// Sista april (Uppsala; 30 April only): the calendar, which scene each part of
// the day plays, the weather's choices, the rafts' turn, the crowd's places
// (three card heights, one card, no wide card) and the sprite rules (a cap a
// person each, the old man's yellowed; no umbrella; the snow overlays).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "sista-april-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, temperature: 12, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const chars = (rows) => rows.join("");

describe("Sista april on the calendar", () => {
  test("30 April 2027 to 2031, nothing the day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 29), null, `${y}`);
      assert.deepEqual(beat(y, 4, 30), [ID, "day"], `${y}`);
      assert.equal(beat(y, 5, 1), null, `${y}`);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Sista april");
    assert.deepEqual([...S.aka], ["Valborg i Uppsala"]);
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["Uppland"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenes of each part of the day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => [...I.sceneOf(ctx({ phase, rising }))]), [["build"], ["build"], ["rafts"], ["caps", "choir"], ["choir", "stroll"], ["bell"]]);
  });
  test("the tub, the bed, the sofa, and again", () => {
    assert.deepEqual([0, 1, 2, 3].map(I.raftOf), ["tub", "bed", "sofa", "tub"]);
  });
  test("the weather: hoods, storm, wind, cold, heat", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).coat, "hood");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(p({ condition: "windy" }).windy, true);
    assert.equal(p({ family: "storm" }).windy, false);
    assert.equal(p({ band: "freezing", family: "snow", temperature: -3 }).raft, "cold");
    assert.equal(p({ temperature: 25 }).coat, "hot");
    assert.equal(p({ temperature: 24 }).coat, "");
    assert.equal(p({ family: "rain", temperature: 27 }).coat, "hood", "rain keeps the hood");
  });
});

describe("the places", () => {
  const card = (l, top, width, room = 200) => ({ l, r: l + width, left: l, top, width, room, el: {} });
  const places = (cards) => I.crowdSlots(cards);
  test("seven on three card heights, a body width apart", () => {
    const { slots, floor } = places([card(8, 200, 374), card(8, 400, 374), card(8, 600, 374)]);
    assert.equal(floor, false);
    assert.equal(slots.length, 7);
    assert.equal(new Set(slots.map((s) => s.y)).size, 3);
    for (const a of slots) for (const b of slots) if (a !== b && a.y === b.y) assert.ok(Math.abs(a.x - b.x) >= 38, `${a.x} ${b.x}`);
    assert.deepEqual(slots.slice(0, 2).map((s) => [s.who, s.y]), [["oldm", 600], ["oma", 600]], "the old couple on the lowest");
  });
  test("one card: four", () => {
    assert.deepEqual(places([card(8, 300, 220)]).slots.map((s) => s.who), ["oldm", "oma", "young", "stuA"]);
  });
  test("no wide card: four along the bottom", () => {
    const { slots, floor } = places([card(8, 300, 90), card(108, 300, 90)]);
    assert.equal(floor, true);
    assert.equal(slots.length, 4);
  });
});

describe("the choir with no wide card", () => {
  test("the old couple stands as close as on a card, so that her hand reaches his arm", () => {
    const at = (slots, who) => slots.find((s) => s.who === who).x;
    for (const L of [I.choirSlots([], true), I.choirSlots([], false)]) {
      assert.equal(L.floor, true);
      assert.equal(at(L.slots, "oma") - at(L.slots, "oldm"), 30);
    }
  });
});

describe("the pictures", () => {
  const F = (who, v, name) => chars(S.art[who + v].frames[I.F[name]]);
  test("every one of the crowd has a white cap; the old man's has gone yellow", () => {
    for (const who of I.CROWD) {
      const cap = who === "oldm" ? "y" : "W";
      for (const n of ["hip", "up", "on"]) assert.ok((F(who, "", n).split(cap).length - 1) >= 20, `${who} ${n}`);
      assert.ok(F(who, "", "on").includes("R"), "a dark peak");
    }
    assert.ok(!F("oldm", "", "on").includes("W"));
  });
  test("under a cap on the head there is skin above the eyes, and the eyes are two dots", () => {
    // every picture of every wearer with the cap on; "eyes" is the cap that has slipped over them
    const worn = I.NAMES.filter((n) => /^(on|holdW|holdS|onW|onS|put|wave|wait|sing|touch|straight|tip|catchW|holdWave|holdSing)/.test(n) && n !== "catchW");
    let seen = 0;
    for (const who of I.CROWD) for (const v of ["", "hood", "hot"]) for (const n of worn) {
      const f = S.art[who + v].frames[I.F[n]], at = `${who}${v} ${n}`;
      const peak = f.findIndex((r) => r.includes("RRRRR"));
      const eyes = f.findIndex((r, y) => y > peak && r.includes("k"));
      assert.ok(peak >= 0 && eyes >= peak + 2, at);
      assert.ok(!f[peak + 1].includes("R"), `${at}: the peak is one row`);
      for (const [x, ch] of [...f[eyes]].entries()) if (ch === "k") assert.equal(f[eyes - 1][x], "s", at);
      assert.ok(!f[eyes].includes("kkk"), at);
      seen++;
    }
    assert.ok(seen > 100);
  });
  test("short sleeves in the heat, hoods in rain", () => {
    const skin = (s) => s.split("s").length;
    assert.ok(skin(F("mid", "hot", "up")) > skin(F("mid", "", "up")));
    assert.ok(F("mid", "hood", "on").split("G").length > F("mid", "", "on").split("G").length);
  });
  test("snow lies on the sofa's back only, as wide as the back, in every picture of it", () => {
    for (const name of ["tubSnow", "tubcoldSnow", "bedSnow", "bedcoldSnow"]) assert.equal(S.art[name], undefined, name);
    const plain = S.art.sofa.frames, snow = S.art.sofaSnow.frames;
    assert.equal(snow.length, plain.length);
    snow.forEach((f, i) => {
      // the overlay has the sofa's own size, or it would slide off frame by frame
      assert.deepEqual([f.length, f[0].length], [plain[i].length, plain[i][0].length], `${i}`);
      assert.ok(chars(f).includes("O"), `snow on picture ${i}`);
    });
    const xs = snow[0].flatMap((r) => [...r].map((c, x) => (c === "." ? -1 : x))).filter((x) => x >= 0);
    assert.deepEqual([Math.min(...xs), Math.max(...xs)], [6, 45]);
  });
  test("the old man waits with no cap on the rafts' side", () => {
    assert.ok(!F("oldm", "", "plain").includes("y"));
  });
});
