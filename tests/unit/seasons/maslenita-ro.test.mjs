// Maslenița (Cheese Week and Forgiveness Sunday of the Lipovan Russians): the
// window on the calendar (Orthodox Easter − 49, a six-day lead-up, one quiet
// afterglow day), the story's choices per day, phase and weather, the plate
// of blini, and the sprite rules (no white, blue and red bands).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("maslenita-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Maslenița on the calendar: Cheese Week Mon–Sat, Forgiveness Sunday, one quiet Monday", () => {
  test("2027: lead-up 8–13 Mar, the day 14 Mar, afterglow 15 Mar, nothing on 7 or 16 Mar", () => {
    assert.equal(beat(2027, 3, 7), null);
    for (let i = 0; i < 6; i++) assert.deepEqual(beat(2027, 3, 8 + i), ["maslenita-ro", "lead", i], `${8 + i} Mar`);
    assert.deepEqual(beat(2027, 3, 14), ["maslenita-ro", "day", 0]);
    assert.deepEqual(beat(2027, 3, 15), ["maslenita-ro", "after", 0]);
    assert.equal(beat(2027, 3, 16), null);
  });
  test("the day: 27 Feb 2028, 18 Feb 2029, 10 Mar 2030, 23 Feb 2031; the lead-up starts on the Monday", () => {
    for (const [y, m, d] of [[2028, 2, 27], [2029, 2, 18], [2030, 3, 10], [2031, 2, 23]]) {
      assert.deepEqual(beat(y, m, d), ["maslenita-ro", "day", 0], `${y}-${m}-${d}`);
      const n = T.DAY.num(y, m, d);
      assert.deepEqual(T.resolveDate(n - 6, [S]).part, "lead");
      assert.equal(T.DAY.weekday(n - 6), 1, "Monday of Cheese Week");
      assert.equal(T.resolveDate(n - 7, [S]), null);
    }
  });
  test("every year 1950–2100: one day, a Sunday, Orthodox Easter − 49, between 14 Feb and 20 Mar", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end, o.start, `${y}: one day`);
      assert.equal(T.DAY.weekday(o.start), 0, `${y}: ${T.DAY.iso(o.start)} is a Sunday`);
      const [, m, d] = T.DAY.ymd(o.start), md = m * 100 + d;
      assert.ok(md >= 214 && md <= 320, `${y}: ${T.DAY.iso(o.start)}`);
    }
  });
  test("the countdown; seasonal_preview picks each beat; snow caps on; the region", () => {
    const l = T.resolveDate(T.DAY.num(2027, 3, 11), [S]);
    assert.deepEqual([l.part, l.dayIndex, l.partDays, l.daysToDay], ["lead", 3, 6, 3]);
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("maslenita-ro:lead"), ["lead", 0]);
    assert.deepEqual(pick("maslenita-ro:lead:5"), ["lead", 5]);
    assert.deepEqual(pick("maslenita-ro:day"), ["day", 0]);
    assert.deepEqual(pick("maslenita-ro:after"), ["after", 0]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Maslenița");
    assert.deepEqual(S.region, ["Dobrogea"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [6, 1]);
  });
  test("a show on the Monday after (as Cucii, Easter − 48) has that day; on the Sunday its lead-up yields to this main day", () => {
    const monday = T.makeSeason({ id: "stand-in-monday", date: T.DATE.orthodoxEaster(-48), parts: { lead: { days: 2 }, after: { days: 0 } }, play: async () => {} });
    const on = (y, m, d) => T.resolveAll(T.DAY.num(y, m, d), [S, monday]).map((b) => [b.id, b.part]);
    assert.deepEqual(on(2027, 3, 14), [["maslenita-ro", "day"]]);
    assert.deepEqual(on(2027, 3, 15), [["stand-in-monday", "day"]]);
    assert.deepEqual(on(2027, 3, 13), [["maslenita-ro", "lead"]], "the nearer main day");
  });
});

describe("the story", () => {
  const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
  const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
  const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
  const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "cool", phase: "afternoon", ...extra });
  const P = (c, rnd = () => 0.5, o) => I.plan(c, rnd, o);
  test("each day of the week has its named beat; the day is forgiveness, the Monday after is quiet", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => I.beatFor("lead", i)), ["meeting", "fun", "delicious", "wide", "visit", "gathering"]);
    assert.equal(I.beatFor("day", 0), "forgiveness");
    assert.equal(I.beatFor("after", 0), "quiet");
  });
  test("what plays each day", () => {
    assert.deepEqual(P(ctx("lead", 0), () => 0.9).beats, ["cook"]);
    assert.deepEqual(P(ctx("lead", 0), () => 0.1).beats, ["cook", "lotca"]);
    assert.deepEqual(P(ctx("lead", 1)).beats, ["dancers", "cook"]);
    assert.deepEqual(P(ctx("lead", 2)).beats, ["cook", "elder"]);
    assert.deepEqual(P(ctx("lead", 3)).beats.slice().sort(), ["chain", "strela"]);
    assert.deepEqual(P(ctx("lead", 4)).beats, ["visit"]);
    assert.deepEqual(P(ctx("lead", 5)).beats, ["dancers", "cook", "pelicans"]);
    assert.deepEqual(P(ctx("lead", 5)).dancers, 3);
    assert.deepEqual(P(ctx("day", 0, { phase: "morning" })).beats, ["cook", "meet", "haravod"]);
    assert.deepEqual(P(ctx("day", 0, { phase: "afternoon" })).beats, ["haravod", "cook", "meet"], "the dancing time of day: the haravod first");
    assert.deepEqual(P(ctx("day", 0, { phase: "dusk" })).beats, ["meet", "cook", "haravod"], "forgiveness first at dusk");
    assert.equal(P(ctx("day", 0, { phase: "dusk" })).glowHold, 1000);
    assert.deepEqual(P(ctx("after", 0), () => 0.9).beats, ["sweep", "lotca"]);
    assert.deepEqual(P(ctx("after", 0), () => 0.1).beats[0], "stroll");
    assert.deepEqual(P(ctx("after", 0, { phase: "night" }), () => 0.9).beats, ["sweep"], "no boat, no birds at night");
  });
  test("the tosses: one low, three rising on Wednesday (the last onto the stack), one high on Saturday and Sunday; one more in the morning", () => {
    assert.deepEqual(P(ctx("lead", 0)).tosses, [0]);
    assert.deepEqual(P(ctx("lead", 2)).tosses, [0, 1, 1]);
    assert.equal(P(ctx("lead", 2)).toStack, true);
    assert.deepEqual(P(ctx("lead", 5)).tosses, [1]);
    assert.deepEqual(P(ctx("day", 0)).tosses, [1]);
    assert.equal(P(ctx("day", 0)).toStack, true);
    assert.deepEqual(P(ctx("lead", 0, { phase: "morning" })).tosses, [0, 0]);
    assert.deepEqual(P(ctx("after", 0)).tosses, []);
    assert.deepEqual(P(ctx("lead", 2, { family: "rain", condition: "rainy" })).tosses, [0, 0, 0], "low only in the rain");
    assert.deepEqual(P(ctx("lead", 2, { family: "snow", condition: "snowy" })).tosses, [0, 0, 0], "and in snow (the cloth lifted)");
  });
  test("weather: no toss in a storm or the exceptional weather, no flybys in a storm, no pelicans at night, in snow or fog", () => {
    for (const fam of ["storm", "exceptional"]) for (const part of ["lead", "day"]) for (let i = 0; i < (part === "lead" ? 6 : 1); i++) {
      assert.deepEqual(P(ctx(part, i, { family: fam, condition: FAMILIES[fam] })).tosses, [], `${fam} ${part} ${i}`);
    }
    for (const part of ["lead", "day", "after"]) for (let i = 0; i < (part === "lead" ? 6 : 1); i++) for (const r of [0.1, 0.9]) {
      const p = P(ctx(part, i, { family: "storm", condition: "lightning-rainy" }), () => r);
      assert.ok(!p.beats.some((b) => ["lotca", "pelicans", "strela"].includes(b)) && !p.sky, `storm ${part} ${i}`);
    }
    for (const extra of [{ phase: "night" }, { family: "snow", condition: "snowy" }, { family: "fog", condition: "fog" }]) assert.equal(P(ctx("lead", 5, extra)).pelicans, false, JSON.stringify(extra));
    assert.equal(P(ctx("lead", 5)).pelicans, true);
  });
  test("no pelicans in the rain or a storm: not on Saturday, not in Sunday's sky, not on the quiet Monday", () => {
    for (const [family, condition] of [["rain", "rainy"], ["storm", "lightning-rainy"]]) for (const r of [0.05, 0.5, 0.95]) {
      const w = { family, condition, band: "mild" };
      assert.equal(P(ctx("lead", 5, w), () => r).pelicans, false, `${family} ${r}`);
      assert.ok(!P(ctx("lead", 5, w), () => r).beats.includes("pelicans"), `${family} Saturday ${r}`);
      assert.notEqual(P(ctx("day", 0, w), () => r).sky, "pelicans", `${family} Sunday ${r}`);
      assert.ok(!P(ctx("after", 0, w), () => r).beats.includes("pelicans"), `${family} Monday ${r}`);
    }
    assert.equal(P(ctx("day", 0, { band: "mild" }), () => 0.05).sky, "pelicans", "a dry Sunday may have them");
  });
  test("the villagers stand on a tile, not on the card right under it (its title and value stay readable)", () => {
    const card = (l, top, w, h, name) => ({ name, l, r: l + w, top, height: h, width: w });
    // a section: two tiles (56 px) over a wide gauge card, 8 px apart; another column with a heading gap
    const tiles = [card(16, 200, 150, 56, "outdoor"), card(174, 200, 150, 56, "home")], gauge = card(16, 264, 308, 180, "gauge");
    const server = card(360, 200, 300, 240, "server"), below = card(360, 448, 300, 120, "below");
    const names = (l) => l.map((c) => c.name).sort();
    assert.deepEqual(names(I.lifted([...tiles, gauge, server, below])), ["below", "home", "outdoor", "server"], "the gauge under the tiles is left out");
    assert.deepEqual(names(I.lifted([card(16, 200, 300, 200, "tall"), card(16, 408, 300, 120, "next")])), ["next", "tall"], "a tall card above covers no tile");
    assert.deepEqual(names(I.lifted([card(16, 200, 150, 56, "a"), card(16, 300, 300, 120, "far")])), ["a", "far"], "a tile far above (a heading between)");
    assert.deepEqual(names(I.lifted([card(16, 200, 40, 56, "small"), card(16, 264, 300, 120, "wide")])), ["small", "wide"], "a tile over less than a third");
    assert.deepEqual(names(I.lifted([tiles[0], gauge])), ["gauge", "outdoor"], "never fewer than two cards");
    // the first row under the weather strip: tiles with no room to stand on
    // still have their title and value right over the card below
    const strip = [card(16, 90, 170, 56, "t1"), card(204, 90, 170, 56, "t2")], wide = card(16, 154, 358, 200, "wide"), low = card(16, 400, 358, 120, "low"), far = card(16, 600, 358, 120, "far");
    assert.deepEqual(names(I.lifted([wide, low, far], [...strip, wide, low, far])), ["far", "low"], "a card under unstandable tiles is left out too");
    // every card under a tile: the least covered still make two places to stand
    const a = card(16, 300, 358, 120, "a"), b = card(16, 500, 358, 120, "b"), c3 = card(16, 700, 358, 120, "c");
    const over = [card(16, 236, 358, 56, "oa"), card(16, 436, 200, 56, "ob"), card(16, 636, 300, 56, "oc")];
    assert.deepEqual(names(I.lifted([a, b, c3], [...over, a, b, c3])), ["b", "c"], "all covered: the two least covered");
    assert.deepEqual(names(I.lifted([a], [over[0], a])), ["a"], "one covered card: still somewhere to stand");
    assert.deepEqual(I.lifted([], over), []);
    // the plate's cards: only those under no tile
    assert.deepEqual(names(I.clearOf([wide, low], [...strip, wide, low])), ["low"]);
  });
  test("the lotca: on the ice when freezing or in snow, under sail in the wind, else rowing; out at dawn, home at dusk; slower in fog", () => {
    assert.deepEqual(P(ctx("lead", 0, { band: "freezing" })).lotca.frames, [4, 2]);
    assert.deepEqual(P(ctx("lead", 0, { family: "snow", condition: "snowy", band: "mild" })).lotca.frames, [4, 2]);
    assert.deepEqual(P(ctx("lead", 0, { family: "partly", condition: "windy" })).lotca.frames, [2, 2]);
    assert.deepEqual(P(ctx("lead", 0)).lotca.frames, [0, 2]);
    assert.equal(P(ctx("lead", 0, { phase: "dawn" })).lotca.dir, 1);
    assert.equal(P(ctx("lead", 0, { phase: "dusk" })).lotca.dir, -1);
    assert.ok(P(ctx("lead", 0, { family: "fog", condition: "fog" })).lotca.ms > P(ctx("lead", 0)).lotca.ms);
    assert.equal(P(ctx("lead", 0, { phase: "night" })).lotca, null);
  });
  test("the arrow on Thursday glows only at dusk and night", () => {
    for (const phase of PHASES) assert.equal(P(ctx("lead", 3, { phase })).strela.glow, phase === "dusk" || phase === "night", phase);
    assert.equal(P(ctx("lead", 2)).strela, null);
  });
  test("steam from the stacks by temperature: 1.2, 2, 3, 5 s, none when warm or hot", () => {
    assert.deepEqual(BANDS.map(I.steamEvery), [1200, 2000, 3000, 5000, null, null]);
  });
  test("the plate: one more pancake each day; the full stack with butter on Sunday (run in the heat); covered in rain and snow; crumbs after", () => {
    for (let i = 0; i < 6; i++) assert.equal(I.stackFrame(ctx("lead", i)), i + 1);
    assert.equal(I.stackFrame(ctx("day", 0)), 8);
    assert.equal(I.stackFrame(ctx("day", 0, { band: "hot" })), 9);
    assert.equal(I.stackFrame(ctx("day", 0, { family: "rain", condition: "rainy" })), 10);
    assert.equal(I.stackFrame(ctx("lead", 2, { family: "storm", condition: "lightning-rainy" })), 10);
    assert.equal(I.stackFrame(ctx("day", 0, { family: "snow", condition: "snowy" })), 12, "the cloth with snow on it");
    assert.equal(I.stackFrame(ctx("after", 0)), 11);
    assert.equal(I.uncovered(ctx("after", 0)), 0, "swept clean");
    assert.equal(I.uncovered(ctx("lead", 2, { band: "warm" })), 15, "a pat of butter from Wednesday when warm");
    assert.equal(I.uncovered(ctx("lead", 1, { band: "warm" })), 2);
    assert.equal(I.uncovered(ctx("lead", 0, { band: "hot" })), 20, "the butter runs in the heat");
    for (let f = 0; f < I.STACK.length; f++) {
      const n = I.pancakesIn(f), rows = I.STACK[f].slice(0, 10).filter((r) => /p/.test(r)).length;
      assert.equal(rows, n, `frame ${f}: ${n} pancakes`);
      if (I.oneLess(f) !== f) assert.equal(I.pancakesIn(I.oneLess(f)), n - 1, `one less than ${f}`);
    }
  });
  test("Sunday: the first meeting of a window is young with old; later ones may pair any two", () => {
    for (const r of [0, 0.2, 0.4, 0.6, 0.8, 0.99]) {
      const [a, b] = I.pairFor(true, () => r);
      assert.ok(["lad", "dancer"].includes(a) && ["elder", "cook"].includes(b), `${a} ${b}`);
    }
    assert.deepEqual(I.pairFor(true, () => 0.1), ["lad", "cook"]);
    assert.deepEqual(I.pairFor(true, () => 0.9), ["dancer", "elder"]);
    assert.deepEqual(P(ctx("day", 0), () => 0.9, { first: true }).pair, ["dancer", "elder"]);
    const later = new Set();
    for (let i = 0; i < 400; i++) { const p = I.pairFor(false); later.add(p.join()); assert.ok(p[0] !== p[1] || p[0] === "dancer"); }
    assert.ok(later.size > 4);
  });
  test("the afterglow is quiet: no note, no toss, no dance", () => {
    for (const fam of Object.keys(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) for (const r of [0.1, 0.9]) {
      const p = P(ctx("after", 0, { family: fam, condition: FAMILIES[fam], band, phase }), () => r);
      assert.equal(p.notes, false);
      assert.deepEqual(p.tosses, []);
      assert.ok(!p.beats.some((b) => ["dancers", "chain", "haravod", "cook"].includes(b)), p.beats.join());
      assert.ok(p.house >= 2, "the pan hangs by the door");
    }
  });
  test("every family × band × phase × part has a plan with beats, none tied to a phase, and the main day always has the meeting", () => {
    const parts = [["lead", 6], ["day", 1], ["after", 1]];
    for (const [part, n] of parts) for (let i = 0; i < n; i++) for (const fam of Object.keys(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) {
      const c = ctx(part, i, { family: fam, condition: FAMILIES[fam], band, phase });
      const p = P(c, Math.random);
      assert.ok(p.beats.length > 0 && p.beats.some((b) => !["lotca", "pelicans", "strela"].includes(b)), `${part} ${i} ${fam} ${band} ${phase}: ${p.beats}`);
      if (part === "day") assert.ok(p.beats.includes("meet"), `${fam} ${phase}`);
    }
    assert.equal(S.parts.lead.phases, undefined);
    assert.equal(S.parts.day.phases, undefined);
    assert.equal(S.parts.after.phases, undefined);
  });
  test("the exceptional weather is calm: one walker at a time; Sunday's meeting still plays", () => {
    const e = { family: "exceptional", condition: "exceptional" };
    for (let i = 0; i < 6; i++) assert.ok(P(ctx("lead", i, e)).beats.every((b) => b.startsWith("walk:")), `${i}`);
    assert.deepEqual(P(ctx("day", 0, e)).beats, ["meet", "walk:dancer"]);
  });
  test("houses lit at night, dusk, in fog and storms; smoke doubled at dawn, none in the heat", () => {
    for (const phase of PHASES) assert.equal(P(ctx("lead", 0, { phase })).lit, phase === "night" || phase === "dusk", phase);
    assert.equal(P(ctx("lead", 0, { family: "fog", condition: "fog" })).lit, true);
    assert.equal(P(ctx("lead", 0, { family: "storm", condition: "lightning-rainy" })).lit, true);
    assert.equal(P(ctx("lead", 0, { phase: "dawn" })).smoke, 4);
    assert.equal(P(ctx("lead", 0, { band: "hot" })).smoke, 0);
    assert.equal(P(ctx("after", 0, { phase: "night" })).house, 3);
  });
  test("the four special days: every part plays in each phase the day brings", () => {
    const days = { "all night": ["night"], "morning and afternoon": ["morning", "afternoon"], "night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "dawn to dusk": ["dawn", "morning", "afternoon", "dusk"] };
    for (const [name, phases] of Object.entries(days)) for (const phase of phases) {
      for (let i = 0; i < 6; i++) assert.ok(I.beatsOf(ctx("lead", i, { phase })).length, `${name} lead ${i}`);
      assert.ok(I.beatsOf(ctx("day", 0, { phase })).includes("meet"), name);
      assert.ok(I.beatsOf(ctx("after", 0, { phase })).length, name);
    }
  });
});

describe("where a group stands at a stop", () => {
  test("the wind's drift keeps the cook on her leg and 22 px short of the plate; on the screen without cards", () => {
    const leg = { x0: 300, x1: 420, y: 0, c: { l: 274, r: 446 } }, tgt = { x: 400, leg };
    const a = { x: 376 }; // 24 px before the plate, walking right
    assert.equal(I.driftTo(a, tgt, 18), 2, "towards the plate: stops 22 px short of it");
    assert.equal(I.driftTo({ x: 378 }, tgt, 18), 0);
    assert.equal(I.driftTo({ x: 310 }, tgt, -18), -10, "away: not past the leg's start");
    assert.equal(I.driftTo(a, tgt, -18), -18);
    assert.equal(I.driftTo(a, tgt, 0), 0);
    assert.equal(I.driftTo({ x: 10 }, null, -18), 14, "no plate: kept on the screen");
    // three drifts towards the plate in a row add up to no more than the first
    let x = 376;
    for (let i = 0; i < 3; i++) x += I.driftTo({ x }, tgt, 18);
    assert.equal(x, 378);
  });
  test("meetX: the pair meets nearest the wanted x, 30 px clear of the plate and the house on the card", () => {
    const L = { x0: 100, x1: 500 };
    assert.equal(I.meetX(L, 300, []), 300);
    const x = I.meetX(L, 300, [{ x: 290, w: 22 }]);
    assert.ok(x + 30 <= 290 || x - 30 >= 312, String(x));
    assert.ok(Math.abs(x - 300) <= 44, String(x));
    const y = I.meetX(L, 460, [{ x: 400, w: 52 }]);
    assert.ok(y + 30 <= 400, String(y));
    assert.equal(I.meetX({ x0: 100, x1: 170 }, 135, [{ x: 120, w: 30 }]), 135, "no clear spot: the wanted one, on the leg");
  });
  test("reach: a leg on the plate's card reaches it and goes past it, inside the card", () => {
    const L = I.reach({ x0: 300, x1: 330, y: 0, c: { l: 274, r: 600 } }, 450);
    assert.ok(L.x0 <= 410 && L.x1 >= 480 && L.x1 <= 574, JSON.stringify(L));
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("every villager: one size, a walk cycle, a jump and a slip, and the poses", () => {
    for (const [k, n] of [["COOK", 12], ["BROOM", 8], ["ELDER", 11], ["LAD", 10], ["LAD_PLATE", 7], ["DANCER", 10]]) {
      assert.deepEqual(size(I[k]), [16, 20], k);
      assert.equal(I[k].length, n, k);
      assert.ok(I[k].length >= 6);
      for (const f of I[k]) assert.deepEqual(size([f]), [16, 20], k);
    }
    for (const [kind, K] of Object.entries(I.KINDS)) for (const f of ["stand", "jump", "slip"]) assert.ok(Number.isInteger(K[f]), `${kind}.${f}`);
    for (const k of ["cook", "elder", "lad", "dancer"]) for (const f of ["half", "bow", "raise", "clasp"]) assert.ok(Number.isInteger(I.KINDS[k][f]), `${k}.${f}`);
    // the clasp holds a hand out in front, not behind the back (the walk frames)
    for (const [k, F] of [["cook", I.COOK], ["elder", I.ELDER], ["lad", I.LAD], ["dancer", I.DANCER]]) {
      const f = F[I.KINDS[k].clasp];
      assert.equal(f[7][12], "s", `${k}: a hand at the front`);
      assert.notDeepEqual(f, F[0], k);
    }
  });
  test("every body strip has as many frames as its body, on the outlined grid", () => {
    for (const body of ["cook", "broom", "elder", "lad", "ladPlate", "dancerRed"]) {
      const b = I.ART[body].frames, base = body.startsWith("dancer") ? "dancer" : body;
      for (const s of [`${base}Snow`, `${base}Shades`]) {
        const f = I.ART[s].frames;
        assert.equal(f.length, b.length, s);
        assert.deepEqual(size(f), [b[0][0].length + 2, b[0].length + 2], s);
        assert.equal(I.ART[s].ring, false, s);
      }
    }
  });
  test("no sprite stacks white, blue and red bands in that order (no flag)", () => {
    const WHITE = new Set(["#ffffff", "#f6f6f2"]), BLUE = new Set(["#2d5ea8", "#5a8fd6"]), RED = new Set(["#d63a33", "#8e2320"]);
    const cls = (hex) => (WHITE.has(hex) ? "W" : BLUE.has(hex) ? "B" : RED.has(hex) ? "R" : "o");
    for (const [name, d] of Object.entries(I.ART)) {
      const pal = d.pal || T.PAL;
      d.frames.forEach((f, i) => {
        for (let x = 0; x < f[0].length; x++) {
          const runs = [];
          for (let y = 0; y < f.length; y++) { const ch = f[y][x]; if (ch === ".") continue; const c = cls(pal[ch]); if (runs[runs.length - 1] !== c) runs.push(c); }
          assert.ok(!runs.join("").includes("WBR"), `${name}[${i}] column ${x}: ${runs.join("")}`);
        }
      });
    }
  });
  test("the house has no red; the stack frames grow one pancake at a time; the plate is the same in every frame", () => {
    assert.ok(!I.HOUSE.flat().join("").match(/[rdf]/));
    assert.deepEqual(size(I.HOUSE), [26, 18]);
    assert.equal(I.HOUSE.length, 4);
    assert.deepEqual(size(I.STACK), [11, 12]);
    for (const f of I.STACK) assert.deepEqual(f.slice(10), I.STACK[0].slice(10));
    assert.deepEqual(size(I.LOTCA), [38, 16]); assert.equal(I.LOTCA.length, 6);
    assert.deepEqual(size(I.PELICANS), [44, 14]);
    assert.deepEqual(size(I.STRELA), [14, 5]);
    assert.deepEqual(size(I.BLIN), [7, 5]); assert.equal(I.BLIN.length, 4);
  });
  test("the lotca's sail is one plain colour; on the ice it has no water, on the water no ice", () => {
    const sail = I.LOTCA[2].slice(0, 9).map((r) => r.slice(28)).join("").replace(/[.b]/g, "");
    assert.match(sail, /^l+$/);
    for (const f of I.LOTCA.slice(0, 4)) assert.ok(!f.join("").includes("i"));
    for (const f of I.LOTCA.slice(4)) assert.ok(!f.slice(14).join("").match(/[vg]{2}/));
  });
});
