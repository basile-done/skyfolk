// La Mi-Carême: the Thursday 24 days before Easter, afternoon and dusk; which
// scene plays, the weather's choices, the cast on a card, the sprite rules
// (only red and black on the group and the drummers, no red on the onlookers).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "mi-careme-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", temperature: 24, phase: "afternoon", rising: false, ...extra });

describe("La Mi-Carême on the calendar", () => {
  test("2027 to 2031: that Thursday alone", () => {
    for (const [y, m, d] of [[2027, 3, 4], [2028, 3, 23], [2029, 3, 8], [2030, 3, 28], [2031, 3, 20]]) {
      assert.equal(beat(y, m, d - 1), null);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("one day, afternoon and dusk, in Guadeloupe", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["afternoon", "dusk"]);
    assert.deepEqual([S.region, S.cultures, S.version], [["Guadeloupe"], ["france"], 2]);
  });
});

describe("the story", () => {
  test("afternoon: street and join in turn; dusk: the last drum once, then the quiet street", () => {
    assert.deepEqual([0, 1, 2, 3].map((turn) => I.plan(ctx(), { turn }).next), ["street", "join", "street", "join"]);
    assert.equal(I.plan(ctx({ phase: "dusk" })).next, "last");
    assert.equal(I.plan(ctx({ phase: "dusk" }), { last: true }).next, "quiet");
    for (const phase of ["dawn", "morning", "night"]) assert.equal(I.plan(ctx({ phase })).next, null);
  });
  test("weather: a storm runs and does not stop; freezing, heat, fog, snow", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.deepEqual([w({}).stop, w({}).rain, w({}).wind], [true, false, false]);
    const storm = w({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.stop, storm.rain], [false, true]);
    assert.ok(storm.speed > w({}).speed);
    assert.equal(w({ family: "rain", condition: "rainy" }).rain, true);
    assert.equal(w({ condition: "windy" }).wind, true);
    assert.equal(w({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(w({ band: "freezing", temperature: -3 }).cold, true);
    assert.equal(w({ band: "hot", temperature: 31 }).hot, true);
    assert.equal(w({ family: "fog", condition: "fog" }).fog, true);
  });
  test("the cast on a card: three drummers and five from 260 px, two and three from 200, none below; the family at one end", () => {
    assert.equal(I.stageOn(199), null);
    const count = (st) => [st.cast.filter(([w]) => w.startsWith("drum")).length, st.cast.filter(([w]) => w.startsWith("g")).length];
    for (const w of [200, 259]) {
      assert.deepEqual(count(I.stageOn(w)), [2, 3]);
      assert.deepEqual([I.stageOn(w).street.father, I.stageOn(w).join.father], [null, null]);
    }
    for (const w of [260, 358, 900]) {
      assert.deepEqual(count(I.stageOn(w)), [3, 5]);
      assert.ok(I.stageOn(w).street.father > I.stageOn(w).street.girl);
    }
    assert.ok(I.paceOn(1200) > 3 && I.paceOn(300) === 1);
  });
  test("people stand at least a body apart in their row", () => {
    for (const cast of [I.FULL, I.SMALL]) {
      for (const back of [false, true]) {
        const xs = cast.filter((m) => !!m[2] === back).map((m) => m[1]);
        xs.forEach((x, i) => i && assert.ok(x - xs[i - 1] >= 20, `${xs}`));
      }
    }
  });
});

describe("the sprites", () => {
  const letters = (who, v = {}) => new Set(I.sheet(who, v).flat().join("").replace(/\./g, ""));
  // skin, hair, eye, shoes, and the drum
  const OWN = "1234" + "5678" + "HGO" + "LlDdpI";
  test("the group and the drummers wear red and black only, dry, in wind, heat and cold", () => {
    for (const who of Object.keys(I.WHO).filter((w) => w.startsWith("drum") || w.startsWith("g") && w !== "gran" && w !== "girl")) {
      for (const v of [{}, { wind: 1 }, { hot: true }, { cold: true }]) {
        for (const ch of letters(who, v)) assert.ok("RrKM".includes(ch) || OWN.includes(ch), `${who} ${ch}`);
      }
    }
  });
  test("no red on the onlookers", () => {
    for (const who of ["gran", "girl", "father"]) for (const v of [{}, { cold: true }]) for (const ch of letters(who, v)) assert.ok(!"Rr".includes(ch), `${who} ${ch}`);
  });
  test("rain: drops over the drum skin, clear of the face, only while the drum is played", () => {
    for (const [name, p] of I.POSES.drum) {
      const cells = I.drops(p).flatMap((r, y) => [...r].flatMap((c, x) => (c === "." ? [] : [[x - 1, y - 1]])));
      assert.equal(cells.length > 0, !/^(still|strike|lift|stamp|palms|shift|hip)/.test(name), name);
      for (const [x, y] of cells) assert.ok(x >= 16 && x <= 23 && y < 15, `${name} ${x},${y}`);
    }
  });
  test("every sheet of a figure has the same size", () => {
    for (const who of Object.keys(I.WHO)) for (const f of I.sheet(who, {})) assert.deepEqual([f.length, f[0].length], [28, 26]);
  });
});
