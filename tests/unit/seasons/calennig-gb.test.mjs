// Calennig: 1 January alone (2027 to 2031 and the days around), dawn and
// morning only, the scene of every time of day, the morning's turns (two
// calls, then home), the gift, the weather's plan, and the art: the calennig
// (a round red apple about the size of a child's head with a stalk and a leaf, hazelnuts proud of it, an upright evergreen sprig, three
// splayed sticks), the bread and cheese the same way round in every hand, every face
// the project's one face, four walk frames, a door the figures fit through.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "calennig-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });

describe("Calennig on the calendar", () => {
  test("1 January 2027 to 2031, and nothing on 31 December or 2 January", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y - 1, 12, 31), null, `${y}`);
      assert.deepEqual(beat(y, 1, 1), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 1, 2), null, `${y}`);
    }
  });
  test("the facts: fixed 1 Jan, no lead-up or afterglow, dawn and morning only; Wales, the uk calendar", () => {
    assert.deepEqual(S.date.how, ["fixed", 1, 1, 1, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["dawn", "morning"]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Wales"]);
    assert.equal(S.name, "Calennig");
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("dawn sets out, the morning goes round, and no other time of day has a scene", () => {
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((phase) => I.sceneOf(ctx({ phase }))), ["setout", "round", null, null, null]);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: true })), null, "not the small hours");
  });
  test("in the morning: two calls, then home, then calls again", () => {
    assert.equal(I.CALLS_A_ROUND, 2);
    assert.deepEqual([0, 1, 2].map((since) => I.stepOf({ since })), ["call", "call", "home"]);
    assert.equal(I.plan(ctx(), {}).step, "call");
    assert.equal(I.plan(ctx(), { since: 2 }).step, "home");
    assert.equal(I.plan(ctx({ phase: "dawn" }), { since: 2 }).step, "setout", "dawn is the setting out, whatever was seen");
  });
  test("the gift: bread and cheese, then a coin, and so on", () => {
    assert.deepEqual([0, 1, 2, 3].map((calls) => I.plan(ctx(), { calls }).gift), ["bread", "coin", "bread", "coin"]);
  });
  test("the food goes on to the second door and home, never to the first; it and the look back at dawn get room", () => {
    assert.deepEqual([0, 1, 2].map((since) => I.plan(ctx(), { since }).laden), [false, true, true]);
    assert.equal(I.plan(ctx({ phase: "dawn" }), { since: 1 }).laden, false);
    for (const p of [I.plan(ctx(), { since: 1 }), I.plan(ctx({ phase: "dawn" }))]) assert.equal(p.gaps[1], p.gaps[0]);
    assert.ok(I.plan(ctx()).gaps[1] < I.plan(ctx()).gaps[0]);
  });
  test("the weather: a shorter song in rain and wild weather, a quick step in wild weather, more room under umbrellas, a stirring sprig in wind", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) {
      const p = I.plan(ctx({ family, condition })), wild = family === "storm" || family === "exceptional", wet = family === "rain" || family === "storm";
      assert.equal(p.hurry, wild, family);
      assert.equal(p.song < I.plan(ctx()).song, wild || wet, family);
      assert.deepEqual(p.gaps, I.gapsOf(wet, false), family);
      assert.equal(p.snow, family === "snow", family);
      assert.equal(p.lit, family === "fog", family);
    }
    assert.equal(I.plan(ctx({ condition: "windy" })).sway, true);
    assert.equal(I.plan(ctx()).sway, false);
    assert.equal(I.plan(ctx({ phase: "dawn" })).lit, true);
  });
});

describe("the calennig", () => {
  const SPRIG = 5, BODY = 8, STICKS = 3;
  const xs = (row, set) => [...row].map((c, x) => (set.includes(c) ? x : -1)).filter((x) => x >= 0);
  test("a round red apple with a dip at its stalk, on three sticks that stand apart", () => {
    for (const f of I.CALENNIG) {
      assert.equal(f.length, SPRIG + BODY + STICKS);
      const apple = f.slice(SPRIG, SPRIG + BODY), wide = apple.map((r) => { const x = xs(r, "rdp"); return x.at(-1) - x[0] + 1; });
      assert.ok(Math.max(...wide) >= BODY && Math.max(...wide) <= BODY + 3, `about as wide as high: ${wide}`);
      const head = I.BODY.bearer[I.FR.stand].slice(0, 8);
      assert.ok(BODY <= head.length && Math.max(...wide) <= 10, "about the size of a child's head");
      assert.ok(wide[0] < Math.max(...wide) && wide.at(-1) < Math.max(...wide), `narrower at both ends: ${wide}`);
      const dip = apple[0].search(/r\.+r/) + 1 + apple[0].slice(apple[0].search(/r\.+r/) + 1).search(/\./);
      assert.ok(dip > 0 && apple[0][dip] === ".", `a dip at the top: ${apple[0]}`);
      assert.ok(f[SPRIG - 1][dip] === "a" && f[SPRIG - 2][dip] === "a", "a brown stalk two pixels tall stands in the dip");
      assert.ok(apple.join("").includes("pp"), "a shine");
      // three separate runs on every row under the apple, the outer two splaying outward
      const sticks = f.slice(-STICKS);
      for (const row of sticks) assert.equal(row.match(/l+/g).length, 3, row);
      assert.ok(xs(sticks.at(-1), "l")[0] < xs(sticks[0], "l")[0] && xs(sticks.at(-1), "l").at(-1) > xs(sticks[0], "l").at(-1), "splayed");
    }
  });
  test("a few round hazelnuts, two of them past the apple's outline", () => {
    const apple = I.CALENNIG[0].slice(SPRIG, SPRIG + BODY);
    // count the nuts by their pale tops
    assert.equal(apple.join("|").match(/fj/g).length, 3);
    const past = (row, side) => { const nut = xs(row, "fjN"), red = xs(row, "rdp"); return nut.length && red.length && (side < 0 ? nut[0] < red[0] - 1 : nut.at(-1) > red.at(-1)); };
    assert.ok(apple.some((r) => past(r, -1)) && apple.some((r) => past(r, 1)), "they stand out on both sides");
  });
  test("the evergreen sprig is thin and upright beside the stalk; one light leaf grows off the stalk; nothing green on the fruit", () => {
    for (const f of I.CALENNIG) {
      const sprig = f.map((r) => xs(r, "e")), rows = sprig.filter((x) => x.length), all = sprig.flat();
      assert.ok(rows.length >= 4, "tall");
      assert.ok(Math.max(...all) - Math.min(...all) + 1 <= rows.length, "no wider than it is high");
      const stalk = f.slice(0, SPRIG).flatMap((r, y) => xs(r, "a").map((x) => [x, y]));
      assert.ok(Math.max(...all) < Math.min(...stalk.map(([x]) => x)), "the sprig stands to one side of the stalk");
      const leaf = f.slice(0, SPRIG).flatMap((r, y) => xs(r, "g").map((x) => [x, y]));
      assert.ok(leaf.length >= 5, "a leaf, not a speck");
      assert.ok(leaf.some(([x, y]) => stalk.some(([sx, sy]) => sy === y && Math.abs(sx - x) === 1)), "the leaf grows off the stalk");
      assert.equal(f.slice(SPRIG).map((r) => xs(r, "eg")).flat().length, 0, "nothing green on the fruit");
    }
  });
  test("the sprig is the only difference between its two frames", () => {
    assert.equal(I.CALENNIG.length, 2);
    assert.deepEqual(I.CALENNIG[0].slice(SPRIG), I.CALENNIG[1].slice(SPRIG));
    assert.notDeepEqual(I.CALENNIG[0].slice(0, SPRIG), I.CALENNIG[1].slice(0, SPRIG));
  });
});

describe("the figures and the house", () => {
  test("every child has four walk frames, a stand, a song, a reach, a jump, two steps and a song with the hands full", () => {
    assert.deepEqual(I.FR, { stand: 4, sing: 5, reach: 6, jump: 7, carry: 8, singLaden: 10 });
    for (const [n, frames] of Object.entries(I.BODY)) {
      assert.equal(frames.length, 11, n);
      assert.equal(new Set(frames.slice(0, 4).map((f) => f.join("|"))).size, 4, `${n}: four walk frames that differ`);
    }
    for (const frames of Object.values(I.ADULT)) { assert.equal(frames.length, 4); assert.notDeepEqual(frames[2], frames[3], "the waving hand moves"); }
  });
  test("every face is the project's one face: skin and a dark eye", () => {
    for (const [n, frames] of Object.entries(I.BODY)) for (const f of frames) assert.equal(f[5].slice(5, 10), "sssks", n);
    for (const [n, frames] of Object.entries(I.ADULT)) for (const f of frames) assert.equal(f[5].slice(5, 9), "ssks", n);
    assert.equal(I.ART.taker.pal.s, T.PAL.s);
  });
  test("a singing mouth is inside the face", () => {
    for (const [n, frames] of Object.entries(I.BODY)) {
      for (const f of [I.FR.sing, I.FR.singLaden]) assert.equal(frames[f][6].slice(5, 10), "ssMMs", n);
      assert.equal(frames[I.FR.stand][6].slice(5, 10), "sssss", n);
    }
  });
  test("the bread and cheese has a mirrored frame, for whoever faces left", () => {
    assert.equal(I.BREAD.length, 2);
    assert.deepEqual(I.BREAD[1], I.BREAD[0].map((r) => [...r].reverse().join("")));
  });
  test("a lamp hangs on the wall, over the window and beside the door", () => {
    assert.ok(I.LAMP.x - 1 > I.DOOR.x1 + 1 && I.LAMP.y + 2 < I.WINDOW.y);
    for (const f of I.HOUSE) assert.equal(f[I.LAMP.y - 1].slice(I.LAMP.x - 1, I.LAMP.x + 2), "OOO");
  });
  test("a child and a grown-up fit through the door", () => {
    const high = I.DOOR.y1 - I.DOOR.y0 + 1, wide = I.DOOR.x1 - I.DOOR.x0 + 1;
    for (const f of [...Object.values(I.BODY).flat(), ...Object.values(I.ADULT).flat()]) assert.ok(f.length <= high, `${f.length} in ${high}`);
    const body = (f) => { const xs = f.slice(0, 9).flatMap((r) => [...r].map((c, x) => (c === "." ? -1 : x)).filter((x) => x >= 0)); return Math.max(...xs) - Math.min(...xs) + 1; };
    assert.ok(Object.values(I.BODY).every((fr) => body(fr[4]) <= wide));
    assert.equal(I.HOUSE.length, 2);
    assert.notDeepEqual(I.HOUSE[0], I.HOUSE[1]);
  });
});

// docs/DECISIONS.md, "Overlap rule": 1 January is a main day of both
// Calennig and Hogmanay, so they take turns; a show whose phase may not
// play now is passed over for that window. Calennig plays at dawn and in
// the morning only: then the two alternate, and Hogmanay has the rest of
// the day. Neither is lost.
describe("Calennig and Hogmanay on 1 January: they take turns", () => {
  const HOG = T.season("hogmanay-gb"), both = [S, HOG], ids = ["calennig-gb", "hogmanay-gb"];
  test("2027 to 2036: both main days, window by window in turn from either start", () => {
    for (let y = 2027; y <= 2036; y++) {
      const n = T.DAY.num(y, 1, 1);
      assert.equal(T.resolveAll(n, both).map((b) => `${b.id}:${b.part}`).join("+"), "calennig-gb:day+hogmanay-gb:day", `${y}`);
      for (const first of ids) {
        let turn = first;
        const played = [];
        for (let i = 0; i < 4; i++) { const b = T.resolveDate(n, both, turn); played.push(b.id); turn = T.CALENDAR.nextTurn(ids, b.id); }
        const other = ids.find((id) => id !== first);
        assert.deepEqual(played, [first, other, first, other], `${y}: from ${first}`);
      }
    }
  });
  test("through the card: at dawn and in the morning each in its turn; later in the day Hogmanay plays on Calennig's turn", () => {
    const at0 = T.TURN.at;
    try {
      const el = card({ ...only(...ids), preview: { date: "2027-01-01" } });
      const at = (phase, turn) => { el._sc = { condition: "sunny", band: "cool", phase }; T.TURN.at = turn; const b = T.seasonFor(el); return [b.id, b.turns]; };
      for (const phase of ["dawn", "morning"]) for (const turn of ids) assert.deepEqual(at(phase, turn), [turn, ids], `${phase}, ${turn}'s turn`);
      for (const phase of ["afternoon", "dusk", "night"]) for (const turn of ids) assert.equal(at(phase, turn)[0], "hogmanay-gb", `${phase}, ${turn}'s turn`);
    } finally {
      T.TURN.at = at0;
    }
  });
});
