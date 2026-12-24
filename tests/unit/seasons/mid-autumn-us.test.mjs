// Mid-Autumn Festival (United States): one day, the 15th of the eighth
// Chinese month; a scene for each time of day from the phase alone, the cake
// cut once in the evening and kept cut, the walkers, the table's layers and
// every weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "mid-autumn-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", band: "mild", phase: "afternoon", rising: false, ...extra });
// the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const plans = (extra = {}, st) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising, ...extra }), st));
const kids = (p) => p.walk.filter((m) => m.who.startsWith("kid"));

describe("Mid-Autumn Festival on the calendar", () => {
  test("the research's sample dates, 2026 to 2030: the one day, nothing the day before or after", () => {
    const days = { 2026: [9, 25], 2027: [9, 15], 2028: [10, 3], 2029: [9, 22], 2030: [9, 12] };
    for (const [y, [m, d]] of Object.entries(days)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.deepEqual(at(0), [ID, "day"], y);
      assert.equal(at(-1), null, `${y}: the day before`);
      assert.equal(at(1), null, `${y}: the day after`);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Chinese American communities", "Vietnamese American communities"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.name, "Mid-Autumn Festival");
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.parts.day.phases, undefined);
    assert.equal(S.date.how[0], "midAutumn");
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("a scene for each time of day", () => {
    assert.deepEqual(plans().map((p) => p.scene), ["quiet", "lay", "try", "ready", "parade", "cut"]);
  });
  test("no child in the small hours, at the table or walking, in any weather", () => {
    for (const family of FAMILIES) for (const band of BANDS) {
      const p = plans({ family, band })[0];
      assert.equal(p.table.kid, false);
      assert.deepEqual(kids(p), []);
      assert.equal(p.table.par, true);
      assert.ok(p.walk.length >= 1);
    }
  });
  test("the cloth, the plates and then the cake, never back; lanterns lit from dusk", () => {
    const P = plans();
    assert.deepEqual(P.map((p) => p.table.cloth), [false, true, true, true, true, true]);
    assert.deepEqual(P.map((p) => p.table.plates), [false, false, true, true, true, true]);
    assert.deepEqual(P.map((p) => p.table.cake), [0, 0, 0, 1, 1, 1]);
    assert.deepEqual(P.map((p) => p.table.lit), [false, false, false, false, true, true]);
    assert.deepEqual(P.map((p) => p.table.kid), [false, false, false, false, false, true]);
    assert.ok(plans({ family: "fog" }).every((p) => p.table.lit), "fog lights them at any hour");
  });
  test("the line: four children at dusk with the star first, three in the evening, lanterns lit", () => {
    const [, , , , dusk, eve] = plans();
    assert.deepEqual(kids(dusk).map((m) => m.lantern), ["carryStar", "carryRound", "carryDrum", "carryTube"]);
    assert.equal(kids(eve).length, 3);
    assert.ok([...kids(dusk), ...kids(eve)].every((m) => m.lit));
    assert.ok(kids(plans()[2]).every((m) => !m.lit), "unlit in the morning");
  });
  test("the cake is cut in the evening only, and stays cut once seen", () => {
    assert.deepEqual(plans().map((p) => p.cutNow), [false, false, false, false, false, true]);
    const eve = plans({}, { cut: true })[5];
    assert.equal(eve.cutNow, false);
    assert.equal(eve.table.cake, 5);
    assert.equal(plans({}, { cut: true })[4].table.cake, 1, "the mark counts in the evening only");
  });
  test("the weather: the umbrella over the table in rain and storm, snow, sweat; the walkers stay", () => {
    for (const family of FAMILIES) for (const band of BANDS) for (const p of plans({ family, band })) {
      assert.equal(p.table.canopy, family === "rain" || family === "storm");
      assert.equal(p.table.snow, family === "snow");
      assert.equal(p.table.sweat, band === "hot" && !["rain", "storm", "snow"].includes(family));
      assert.ok(p.walk.length >= 1);
    }
  });
  test("outdoors at the table: snow on every seated head in snow, following its frame, and none otherwise", () => {
    for (const family of FAMILIES) for (const s of plans({ family }, { cut: true }).map((p) => p.table)) {
      for (const who of ["gp", "par", "kid"]) for (const f of [0, 1, 2]) {
        const st = { ...s, [`${who}F`]: f }, snow = I.frameOf(`${who}Snow`, st);
        assert.equal(snow, family === "snow" && st[who] ? f : null, `${family} ${who} ${f}`);
        if (snow != null) assert.equal(snow, I.frameOf(who, st));
      }
    }
    // the strip sits on the head: white only in the bust's top rows
    for (const who of ["gp", "par", "kid"]) for (const f of I.ART[`${who}Snow`].frames) {
      assert.ok(f.slice(0, 6).join("").includes("n"));
      assert.ok(!f.slice(6).join("").includes("n"));
    }
  });
});

describe("who is who", () => {
  test("no walker wears the hair and top of a figure seated at the table in the same scene", () => {
    for (const family of FAMILIES) for (const st of [{}, { cut: true }]) for (const p of plans({ family }, st)) {
      const seated = Object.keys(I.SEAT_WEAR).filter((k) => p.table[k]).map((k) => I.SEAT_WEAR[k].join(""));
      for (const m of p.walk) assert.ok(!seated.includes(I.WEAR[m.who].join("")), `${p.scene}: ${m.who}`);
    }
  });
  test("the neighbour is none of the family", () => {
    for (const w of Object.values(I.SEAT_WEAR)) assert.notDeepEqual(I.WEAR.neighbour, w);
  });
});

describe("beside the table", () => {
  // a card from 26 to 474 with the table at its left end, middle, right end
  for (const [at, x, from] of [["left end", 30, -1], ["middle", 186, 1], ["right end", 342, 1]]) {
    test(`with the table at the ${at} the walkers keep to the longer side, clear of it`, () => {
      const box = { x, w: I.BOX.w }, b = I.beside(26, 474, box, 4);
      assert.equal(b.d, from, "walked towards the table");
      for (let i = 0; i < b.count; i++) {
        const v = b.near - b.d * i * I.GAP;
        assert.ok(v >= 26 && v <= 474, `${v} on the card`);
        assert.ok(v + 14 <= box.x || v - 14 >= box.x + box.w, `${v} clear of the table`);
        // the lantern, 38 px ahead of a figure, stops short of the table
        const front = v + b.d * 38;
        assert.ok(front <= box.x || front >= box.x + box.w, `${front} lantern clear`);
      }
    });
  }
  test("no side long enough: none", () => assert.equal(I.beside(26, 180, { x: 40, w: I.BOX.w }, 4), null));
});

describe("the pictures", () => {
  test("every layer's frame exists in its sprite, for every state", () => {
    const frames = (k) => I.ART[k].frames.length;
    const states = [];
    for (const family of FAMILIES) for (const p of [...plans({ family, band: "hot" }), ...plans({ family }, { cut: true })]) states.push(p.table);
    for (const cake of [1, 2, 3, 4, 5]) for (const f of [0, 1, 2, 3]) states.push({ ...plans()[5].table, cake, gpF: Math.min(f, 2), parF: f, kidF: Math.min(f, 2), hand: 1 + (f % 2) });
    for (const s of states) for (const [id, k] of I.LAYERS) {
      const f = I.frameOf(id, s);
      if (f != null) assert.ok(f >= 0 && f < frames(k), `${id} ${f}`);
    }
  });
  test("every walker has the frames it is posed in: four steps, the jump, standing, looking up", () => {
    for (const f of Object.values(I.PEOPLE)) {
      assert.ok(f.length > I.LOOK && f.length > I.STAND);
      assert.notDeepEqual(f[I.LOOK], f[I.STAND]);
    }
  });
  test("no mark on the cake or its wedge: only its top, rim, side and filling", () => {
    for (const f of [...I.CAKE, I.ART.wedge.frames[0]]) assert.match(f.join(""), /^[.ABFL]*$/);
    assert.equal(I.MA_PAL.M, undefined);
  });
  test("the wedge at the mouth is drawn in every seated figure", () => {
    for (const k of ["gp", "par", "kid"]) assert.ok(I.ART[k].frames[2].join("").includes("A"), k);
  });
  test("dark glasses on the eyes only, never on the shoes", () => {
    for (const [k, frames] of Object.entries(I.PEOPLE)) I.ART[`${k}Shades`].frames.forEach((g, i) => {
      const rows = g.map((r, y) => (r.includes("k") ? y : -1)).filter((y) => y >= 0);
      assert.equal(rows.length, 1, `${k} ${i}`);
      assert.ok(rows[0] <= 6 && frames[i][rows[0] - 1].includes("k"), `${k} ${i}: at the eye`);
    });
  });
  test("the cake: cut lines, then wedges apart, then one gone", () => {
    const filling = (f) => I.CAKE[f].join("").split("F").length - 1;
    const solid = (f) => I.CAKE[f].join("").replace(/\./g, "").length;
    assert.equal(filling(0), 0);
    assert.ok(filling(1) > 0 && filling(2) > filling(1));
    assert.ok(solid(4) < solid(3));
  });
  test("each lantern is brighter lit than dark, and the family sit side by side", () => {
    for (const [a, b] of [...Object.values(I.HUNG), ...Object.values(I.CARRY)]) assert.notDeepEqual(a, b);
    const at = Object.fromEntries(I.LAYERS.map(([id, k, x]) => [id, [x, x + I.ART[k].frames[0][0].length]]));
    assert.ok(at.gp[1] <= at.par[0] && at.par[1] <= at.kid[0]);
    // the cake lies under the faces
    const y = Object.fromEntries(I.LAYERS.map(([id, , , v]) => [id, v]));
    assert.ok(y.cake + 1 > y.par + 6);
  });
});
