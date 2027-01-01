// Lilanje: 11 July, two days before and one after; which scene plays in which
// time of day and turn, the weather's choices, what stands in the yard on each
// date, and the sprite rules (no umbrella, one size a person).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "lilanje-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "dusk", rising: false, lastPhase: "night", ...extra });
// small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const table = (o) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ ...o, phase, rising })));

describe("Lilanje on the calendar", () => {
  test("2027 to 2031: 9 July to 12 July", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 7, 8), null);
      assert.deepEqual(beat(y, 7, 9), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 7, 10), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 7, 11), [ID, "day", 0]);
      assert.deepEqual(beat(y, 7, 12), [ID, "after", 0]);
      assert.equal(beat(y, 7, 13), null);
    }
  });
  test("the names and the place", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.version], ["Lilanje", ["Лилање", "Petrovdanske lile"], "0.3.4", 2]);
    assert.deepEqual([S.cultures, S.region], [["serbia"], ["Western Serbia"]]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
  });
});

describe("the story", () => {
  test("9 and 10 July", () => {
    assert.deepEqual(table({ part: "lead", dayIndex: 0 }), [["drying"], ["drying"], ["measure"], ["bend"], ["practise", "drying"], ["drying"]]);
    assert.deepEqual(table({ part: "lead", dayIndex: 1 }), [["drying"], ["drying"], ["buy"], ["home", "practise"], ["practise", "drying"], ["drying"]]);
  });
  test("11 July: drying in the small hours, nothing by day, the fire at dusk and night", () => {
    assert.deepEqual(table({}), [["drying"], [], [], [], ["light", "run"], ["crossroads", "last", "run"]]);
  });
  test("12 July: sticks, fetch, gate, again", () => {
    assert.deepEqual(table({ part: "after" }), [["sticks"], ["sticks"], ["fetch"], ["gate"], ["again"], ["sticks"]]);
    assert.deepEqual(I.sceneOf(ctx({ part: "after", lastPhase: "dusk" })), ["again", "sticks"]);
  });
  test("the turns: light then run, crossroads then last and run in turn; without a night the dusk tells it all", () => {
    const turns = (o, key, n) => Array.from({ length: n }, (_, i) => I.planOf(ctx(o), { [key]: i }).scene);
    assert.deepEqual(turns({}, "day0-4", 3), ["light", "run", "run"]);
    assert.deepEqual(turns({ phase: "night" }, "day0-5", 5), ["crossroads", "last", "run", "last", "run"]);
    assert.deepEqual(turns({ lastPhase: "dusk" }, "day0-4", 7), ["light", "run", "crossroads", "last", "run", "crossroads", "run"]);
    assert.equal(I.planOf(ctx({ phase: "morning" })).scene, null);
  });
  test("weather: one dress for everyone", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({}).dress, "");
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).dress, p({ family: "rain" }).wet, p({ family: "rain" }).shakes], ["rain", true, true]);
    assert.equal(p({ family: "rain", temperature: 28 }).dress, "rain");
    assert.deepEqual([p({ family: "storm", condition: "lightning-rainy" }).storm, p({ family: "storm" }).wet], [true, true]);
    assert.equal(p({ family: "snow", condition: "snowy" }).dress, "snow");
    assert.equal(p({ band: "freezing", temperature: -5 }).dress, "coat");
    assert.equal(p({ band: "freezing", temperature: -5 }).frost, true);
    assert.equal(p({ temperature: 27 }).dress, "hot");
    assert.equal(p({ condition: "windy" }).windy, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("the yard's lilas and burnt sticks", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ part: "lead", phase: "morning", rising: true }).eaves, 2);
    assert.equal(p({ part: "lead", phase: "dusk" }).eaves, 3);
    assert.equal(p({ part: "lead", dayIndex: 1, phase: "morning" }).eaves, 3);
    assert.equal(p({ part: "lead", dayIndex: 1, phase: "dusk" }).leaning, true);
    assert.equal(p({ phase: "night", rising: true }).leaning, true);
    assert.equal(p({ part: "after", phase: "night", rising: true }).burnt, 3);
    assert.equal(p({ part: "after", phase: "morning", rising: true }).burnt, 3);
    assert.equal(p({ part: "after", phase: "afternoon" }).burnt, 2);
    assert.deepEqual([p({ part: "after", phase: "afternoon" }).eaves, p({ part: "after", phase: "night" }).eaves], [1, 0]);
    assert.equal(p({ part: "after", phase: "night" }).dogChin, true);
  });
});

describe("the sprites", () => {
  test("every person is drawn at one size in every dress; nobody has an umbrella", () => {
    for (const who of Object.keys(I.FOLK)) {
      for (const [kind, wind] of [["", 0], ["hot", 0], ["coat", 0], ["rain", 0], ["snow", 0], ["", 1], ["", -1]]) {
        const sizes = new Set(I.POSE_LIST && Object.keys(I.F).map((k) => { const f = I.figure(who, k, kind, wind); return `${f.rows[0].length}x${f.rows.length}`; }));
        assert.equal(sizes.size, 1, `${who} ${kind} ${wind}: ${[...sizes]}`);
      }
    }
    assert.deepEqual(Object.keys(I.ART).filter((k) => /umbrella/i.test(k)), []);
  });
  // the top of a head, in px above the feet: the highest drawn row over the
  // head's columns with the arms down
  const headTop = (rows, x0, x1) => { const i = rows.findIndex((r) => /[^.]/.test(r.slice(x0, x1))); return (rows.length - i) * 2; };
  const DRESS = [["", 0], ["hot", 0], ["coat", 0], ["rain", 0], ["snow", 0], ["", 1], ["", -1]];
  test("a burning lila never meets a head: every flame is above every person, cow and dog, in every pose and dress", () => {
    const heads = Object.keys(I.FOLK).flatMap((who) => DRESS.map(([k, w]) => headTop(I.figure(who, "stand", k, w).rows, 8, 24)));
    // the pen's cows stand 13 px up, their sprite's foot 2 px under that line
    const cows = [0, 1, 2, 3].map((m) => headTop(I.cow(m, true), 0, 30) + 11);
    assert.ok(Math.max(...cows) + 4 <= I.FLAME_FLOOR, `cows' heads ${cows} under every flame`);
    const tallest = Math.max(...heads, ...cows, I.ART.dog.frames[0].length * 2 + 2);
    assert.ok(I.FLAME_FLOOR > tallest, `${I.FLAME_FLOOR} over ${tallest}`);
    for (const who of ["boy", "little", "sis"]) for (const pose of ["carry", "fw0", "fw1", "up0", "up1", "high", "higher", "chant", "lookUp", "pointUpBack", "both", "bothUp", "bothHi", "sitHold"]) {
      for (const sway of [-7, -3, 0, 1, 3, 5, 7, 10, 13, 17]) for (const rise of [0, 1, 4, 7, 8]) {
        const t = I.torch(who, pose, sway, rise);
        assert.ok(t.box.y0 >= I.FLAME_FLOOR, `${who} ${pose} ${sway} ${rise}: ${t.box.y0}`);
        assert.ok(t.box.y1 <= 118, `${who} ${pose} ${sway} ${rise}: its top ${t.box.y1} fits under the weather strip`);
      }
    }
  });
  test("`again`: nobody is ever over the fire, on the way, at a turn or going off", () => {
    // px left and right of a figure's middle that are drawn, facing right
    const extent = (who, pose) => {
      const rows = I.figure(who, pose, "", 0).rows, cols = rows.flatMap((r) => [...r].map((c, i) => (c === "." ? null : i)).filter((i) => i != null));
      return [(Math.min(...cols) + 1) * 2 - 32, (Math.max(...cols) + 2) * 2 - 32];
    };
    const FIRE = 18; // half the small fire's sprite
    for (const w of [230, 300, 374]) for (const warm of [false, true]) {
      const p = I.againPlan(0, w, warm);
      const check = (x, d, tip) => {
        const b = I.reach("little", "both", "boy", "reachOn", tip);
        for (const [who, pose, cx] of [["little", "both", x], ["boy", "reachOn", x + d * b], ["grandpa", "stand", x + d * (b - 16)]]) {
          const [l, r] = extent(who, pose), x0 = cx + (d > 0 ? l : -r), x1 = cx + (d > 0 ? r : -l);
          assert.ok(x1 <= p.fx - FIRE || x0 >= p.fx + FIRE, `${w} px: ${who} at ${Math.round(x0 - p.fx)}..${Math.round(x1 - p.fx)} from the fire`);
        }
      };
      const up = I.torch("little", "both", 3).tip;
      const leg = (x0, x1, d, tip) => { for (let i = 0; i <= Math.abs(x1 - x0); i++) check(x0 + Math.sign(x1 - x0) * i, d, tip); check(x1, d, tip); };
      leg(p.from, p.near, -1, up);
      leg(p.near, p.at, -1, "fire");
      let x = p.at;
      check(x, -1, up);
      for (const [d, to] of p.stops) { check(x, d, up); leg(x, to, d, up); x = to; }
      assert.ok(p.stops[0][1] - p.at >= 40, "they step back before they turn");
      leg(x, w + 60, 1, up);
    }
  });
  test("every flame stays 12 px clear of the shelter and of the house", () => {
    // drawn cells of a sprite as px from its left edge and above its foot
    const cells = (rows) => rows.flatMap((r, j) => [...r].map((c, i) => (c === "." ? null : { x: i * 2, up: (rows.length - 1 - j) * 2 })).filter(Boolean));
    const HALF = 14, LEAN = 14; // a flame's half width, and how far the wind bends it
    const shed = cells(I.ART.shed.frames[0]);
    // the roof is all that is drawn away from the post and its brace
    const roof = Math.min(...shed.filter((c) => c.x > 36).map((c) => c.up));
    // a lila dipped into the fire: its head 4 px under the hand, the flame 20 px over that
    for (const who of ["sis", "boy", "little"]) {
      const top = I.torch(who, "give", 3, 0).hand.up - 4 + 20;
      assert.ok(roof - top >= 12, `${who}: the dipped flame to ${top}, the roof from ${roof}`);
    }
    // the held flames rise from beside the fire: the roof stops short of them
    const right = I.SHED_DX + Math.max(...shed.map((c) => c.x + 2));
    assert.ok(right <= -4, `the roof ends ${right} from the fire`);
    const house = Math.max(...cells(I.ART.house.frames[0]).map((c) => c.x + 2));
    for (const w of [I.HOUSE_FROM, 374, 600]) for (const warm of [false, true]) {
      const p = I.againPlan(0, w, warm), k = Math.min(1, w / 340), left = Math.max(0, (w - 340) / 2) + 10 * k + I.HOUSE_DX;
      assert.ok(p.fx - HALF - LEAN - (left + house) >= 12, `${w} px: the house ends ${p.fx - left - house} from the fire`);
    }
  });
  test("what stands in the yard is low: under the strip, and the shelter under the held flames", () => {
    const h = (k) => I.ART[k].frames[0].length * 2;
    // the set's box reaches 98 px above the card; the raised flames about 118
    for (const k of ["house", "houseSnow", "awning", "awningSnow", "shed", "shedSnow"]) assert.ok(h(k) <= 98, `${k} is ${h(k)} px`);
    for (const k of ["shed", "shedSnow"]) assert.ok(h(k) <= I.SHED_H && I.SHED_H <= I.FLAME_FLOOR, `${k} is ${h(k)} px`);
  });
});
