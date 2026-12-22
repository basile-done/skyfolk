// Johannistag: the window on the calendar (24 June only), the scene each phase
// plays and its beats in order (the well dressed, the asparagus carried, the
// fire lit, watched, once burned down for the jump and laid on again), that
// the fire burns for most of the dusk and the evening, the weather's changes,
// where people get to stand on cards of every width, and the sprite and
// content rules (no flame colour outside the fire, nothing but the pile and
// the flames on the hill, the jump only over a flat bed of embers, nobody's
// place beside flames).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "johannistag-de";
const S = T.season(ID);
const I = S.internals;
const { ART, JT_PAL, FIRE, STATES, HILL, FIRE_SNOW, WELL, DECK, PILE, plan, marksOf, WATCH, BURNING, ringSpots, ringCast, fitSpots, fireSpots, riseAt, NEAR, HILL_MIN, JUMP_AT, HELD } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const base = { part: "day", family: "clear", band: "mild", condition: "sunny", phase: "dusk", rising: false, wet: 0, dayIndex: 0, daysToDay: 0, daysFromDay: 0, partDays: 1 };
const at = (o = {}, st = {}) => plan({ ...base, ...o }, st);
const SMALL = { phase: "night", rising: true }, EVENING = { phase: "night", rising: false };
const DAY = [{ phase: "morning", rising: true }, { phase: "afternoon" }];

describe("johannistag-de on the calendar", () => {
  test("24 June of 2027–2031 is the day; nothing on 23 or 25 June", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 6, 24), [ID, "day"], `${y}`);
      assert.equal(beat(y, 6, 23), null, `${y} 23 June`);
      assert.equal(beat(y, 6, 25), null, `${y} 25 June`);
    }
  });
  test("a nationwide German show, with its other names; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual([].concat(S.region), ["nationwide"]);
    assert.equal(S.name, "Johannistag");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Johannisfeuer", "Johanni", "Johannisnacht"]);
    const on = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(on("2027-06-24"), [ID, "day"]);
    assert.equal(on("2027-06-23"), null);
    assert.equal(on("2027-06-24", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("johannistag-de: the scene per phase", () => {
  test("small hours the embers, dawn ash and the well, no hill by day, a pile to light at dusk, a fire in the evening", () => {
    assert.deepEqual([at(SMALL).scene, at(SMALL).hill], ["still", "glut"]);
    assert.deepEqual([at({ phase: "dawn", rising: true }).scene, at({ phase: "dawn" }).hill], ["frueh", "rauch"]);
    for (const o of DAY) assert.deepEqual([at(o).scene, at(o).hill], ["tag", null]);
    assert.deepEqual([at().scene, at().beat, at().hill], ["abend", "anzuenden", "holz"]);
    assert.deepEqual([at(EVENING).scene, at(EVENING).beat, at(EVENING).hill], ["spaet", "wachen", "hoch"]);
    assert.deepEqual([at(EVENING, { fire: "pile" }).beat, at(EVENING, { fire: "pile" }).hill], ["anzuenden", "holz"], "a pile seen unlit is lit first");
  });
  test("by day: a bare well is dressed, one dressed since the night gets fresh flowers; then the asparagus, then a look", () => {
    for (const o of DAY) {
      assert.deepEqual([at(o).beat, at(o).dressed], ["schmuecken", false]);
      assert.deepEqual([at(o, { dressed: true }).beat, at(o, { dressed: true }).dressed], ["auffrischen", true]);
      let st = {};
      const seen = [0, 1, 2, 3].map(() => { const p = at(o, st); st = { ...st, ...marksOf(p) }; return p.beat; });
      assert.deepEqual(seen, ["schmuecken", "spargel", "schauen", "schauen"]);
      st = { dressed: true };
      st = { ...st, ...marksOf(at(o, st)) };
      assert.equal(at(o, st).beat, "spargel", "fresh flowers once");
      assert.equal(st.fresh, true, "and they stay");
    }
    for (const o of [SMALL, { phase: "dawn" }, {}, EVENING]) assert.equal(at(o).dressed, true);
  });
  test("the well, once dressed, is never bare again on the date", () => {
    let st = {}, was = false;
    for (const o of [SMALL, { phase: "dawn", rising: true }, ...DAY, {}, EVENING]) for (let i = 0; i < 3; i++) {
      const p = at(o, st);
      if (was) assert.equal(p.dressed, true, o.phase || "dusk");
      was = p.dressed;
      st = { ...st, ...(p.dressed ? { dressed: true } : {}), ...marksOf(p) };
    }
  });

  // n sequences in a row from the marks st, each with what it leaves seen
  const run = (o, n, st = {}) => Array.from({ length: n }, () => { const p = at(o, st), m = marksOf(p); st = { ...st, fire: I.fireOf(p.hill), ...m }; return { ...p, burns: st.fire === "lit", st }; });
  const kinds = (list, k) => list.filter((p) => p.beat === k).length;
  test("the fire burns for most of the dusk and the evening, whenever somebody opens the dashboard", () => {
    // dusk: lit in the first sequence, then burning for as long as dusk lasts
    const dusk = run({}, 40);
    assert.ok(dusk.every((p) => p.burns), "lit at once, and never burned down at dusk");
    assert.ok(dusk.slice(1).every((p) => p.beat === "wachen" && BURNING.includes(p.hill)));
    // the evening, opened late or after the dusk: burning from the first moment
    for (const st of [{}, dusk[39].st]) {
      const eve = run(EVENING, 40, st), burning = eve.filter((p) => BURNING.includes(p.hill));
      assert.ok(BURNING.includes(eve[0].hill));
      assert.ok(eve.slice(0, 4).every((p) => p.burns), "well over a minute of fire before it burns down");
      assert.ok(burning.length >= 38, `${burning.length} of 40 sequences begin with a burning fire`);
      assert.ok(eve.slice(0, 10).filter((p) => p.burns).length >= 8, "also in the first minutes");
      assert.deepEqual([kinds(eve, "sprung"), kinds(eve, "nachlegen"), kinds(eve, "anzuenden")], [1, 1, 0]);
    }
    // where the jump does not play, it never burns down
    for (const family of ["rain", "snow"]) assert.ok(run({ ...EVENING, family }, 40).every((p) => p.burns && p.beat === "wachen"), family);
  });
  test("the evening's order: four different watches, burned down on the next, the jump, fresh wood, the fire again", () => {
    const eve = run(EVENING, 9);
    assert.deepEqual(eve.map((p) => p.beat), ["wachen", "wachen", "wachen", "wachen", "wachen", "sprung", "nachlegen", "wachen", "wachen"]);
    assert.deepEqual(eve.slice(0, 5).map((p) => p.act), [...WATCH, null]);
    assert.deepEqual(eve.map((p) => p.slump), [false, false, false, false, true, false, false, false, false]);
    assert.equal(run({}, 9).some((p) => p.act || p.slump), false, "dusk's watches do not count");
  });
  test("the jump only in the evening, not at dusk, over embers, once, in dry weather", () => {
    const low = { fire: "embers" };
    assert.deepEqual([at(EVENING, low).beat, at(EVENING, low).hill], ["sprung", "glut"]);
    assert.equal(at({ phase: "dusk" }, low).beat, "nachlegen", "not at dusk");
    assert.equal(at(EVENING, { ...low, sprung: true }).beat, "nachlegen", "once");
    for (const fire of ["pile", "lit", "ash"]) assert.notEqual(at(EVENING, { fire }).beat, "sprung", `never over ${fire}`);
    for (const family of ["rain", "snow", "storm", "exceptional"]) assert.notEqual(at({ ...EVENING, family }, low).beat, "sprung", family);
    for (const o of [SMALL, { phase: "dawn" }, ...DAY, { phase: "dusk" }]) assert.notEqual(at(o, low).beat, "sprung", o.phase);
  });
  test("rain: two tries and a low fire; storm: covered and unlit, a burning one dies to ash; wind and fog", () => {
    assert.deepEqual([at({ family: "rain" }).tries, at({ family: "rain" }).end], [2, "klein"]);
    assert.deepEqual([at().tries, at().end], [1, "hoch"]);
    for (const family of ["storm", "exceptional"]) {
      for (const o of [{}, EVENING]) assert.deepEqual([at({ ...o, family }).beat, at({ ...o, family }).hill], ["zugedeckt", "zu"]);
      for (const fire of ["lit", "embers", "ash"]) assert.deepEqual([at({ family }, { fire }).beat, at({ family }, { fire }).hill], ["asche", "rauch"]);
      for (const o of [SMALL, { phase: "dawn" }]) assert.equal(at({ ...o, family }).hill, "zu");
    }
    assert.equal(at({ condition: "windy" }).windy, true);
    assert.ok(at({ family: "fog" }).glow > at().glow);
    assert.equal(at({ phase: "dusk" }).glow, at(EVENING).glow, "no step of the glow as dusk turns to night");
  });
  test("a fire a storm put out never flares up by itself: ash stays until fresh wood is laid and lit", () => {
    for (const o of [{}, EVENING]) {
      const p = at(o, { fire: "ash" });
      assert.deepEqual([p.beat, p.hill], ["nachlegen", "rauch"]);
      assert.deepEqual(marksOf(p), { fire: "lit" });
    }
    assert.equal(I.fireOf(at({ family: "storm" }, { fire: "lit" }).hill), "ash");
  });
  test("every phase, weather and state of the date plays a scene that exists, with its hill", () => {
    const beats = { still: ["still"], frueh: ["frueh"], tag: ["schmuecken", "auffrischen", "spargel", "schauen"], abend: ["anzuenden", "nachlegen", "wachen", "asche", "zugedeckt"], spaet: ["anzuenden", "nachlegen", "wachen", "sprung", "asche", "zugedeckt"] };
    for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [null, true, false]) for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) for (const fire of [undefined, "pile", "lit", "embers", "ash"]) {
      const p = at({ phase, rising, family }, { fire }), k = `${phase} ${rising} ${family} ${fire}`;
      assert.ok(beats[p.scene].includes(p.beat), `${k}: ${p.scene} ${p.beat}`);
      assert.ok(p.hill === null ? p.scene === "tag" : STATES[p.hill] != null, k);
      if (["storm", "exceptional"].includes(family)) assert.ok(!BURNING.includes(p.hill), k);
      assert.ok(p.glow > 0 && p.glow <= I.GLOW_MAX);
    }
  });
});

describe("johannistag-de: where people stand", () => {
  const RINGS = [];
  for (const phone of [false, true]) for (const windy of [false, true]) for (const back of [0, 10, 18]) RINGS.push({ phone, windy, back });
  test("the ring's wishes: both sides in turn, the left only in wind; further back in the heat", () => {
    for (const windy of [false, true]) for (const back of [0, 18]) {
      const spots = ringSpots(4, back, windy);
      assert.ok(spots.every((x) => Math.abs(x) >= NEAR + back), spots.join());
      if (windy) assert.ok(spots.every((x) => x < 0));
      else assert.ok(spots.some((x) => x < 0) && spots.some((x) => x > 0));
    }
    assert.ok(at({ band: "hot" }).back > at().back);
    assert.equal(ringCast(at(), true).length, 3);
    assert.equal(ringCast(at(), false).length, 4);
    assert.ok(riseAt(0) > riseAt(80) && riseAt(80) > 0 && riseAt(110) === 0, "people stand on the hill's slope");
  });
  test("on cards of 120 to 600 px, the hill in the middle or slid aside: nobody nearer to the fire than NEAR, nobody on another, all on the card, in wind only on the left", () => {
    for (let w = 120; w <= 600; w += 6) for (const slid of [0, 0.5, 1]) for (const r of RINGS) {
      const x0 = 26, x1 = w - 26, room = Math.max(0, w / 2 - 112), cx = w / 2 + slid * room;
      const wishes = ringCast({ ...r }, r.phone).map((m) => m.dx), side = -1;
      for (const list of [wishes, [side * (NEAR + r.back), ...wishes.slice(0, 3)]]) {
        const got = fireSpots(list, cx, x0, x1, r.windy).filter((d) => d != null), k = `${w} px: ${got.join()}`;
        assert.ok(got.every((d) => Math.abs(d) >= NEAR && cx + d >= x0 && cx + d <= x1), k);
        for (const [i, d] of got.entries()) assert.ok(got.every((e, j) => i === j || Math.abs(d - e) >= 24), k);
        if (r.windy) assert.ok(got.every((d) => d < 0), k);
        if (w >= HILL_MIN && !slid) assert.ok(got.length >= 1, `${w} px: somebody at the fire`);
        if (w < 160) assert.equal(got.length, 0, k);
      }
    }
  });
  test("the lighter and the ring share no place: four people are four", () => {
    const got = fireSpots([-NEAR, ...ringSpots(3)], 300, 60, 540, false);
    assert.equal(new Set(got).size, 4);
    assert.equal(got[0], -NEAR, "he chooses first");
  });
  test("at the jump, nobody stands where the couple sets off or lands, and nobody of the ring looks like them", () => {
    for (let w = HILL_MIN; w <= 600; w += 6) for (const windy of [false, true]) {
      const got = fireSpots(ringSpots(4, 112 - NEAR, windy), w / 2, 26, w - 26, windy, HELD).filter((d) => d != null);
      // 23 px: half the couple; 12 px: half a person
      for (const d of got) for (const p of [-JUMP_AT, JUMP_AT]) assert.ok(Math.abs(d - p) >= 23 + 12 + 12, `${w} px: ${got.join()}`);
    }
  });
  test("the well's cards: never the hill's, nor one so near it above or below that the pictures would meet", () => {
    const c = (el, l, r, top) => ({ el, l, r, top }), hill = c("hill", 20, 370, 374);
    const ok = (k) => I.clearOfHill([k], hill, 90).length === 1;
    assert.equal(ok(hill), false);
    assert.equal(ok(c("under", 20, 370, 424)), false, "the next card of a stack");
    assert.equal(ok(c("over", 20, 370, 300)), false, "the hill's box reaches it");
    assert.equal(ok(c("beside", 380, 700, 374)), true);
    assert.equal(ok(c("below", 20, 370, 474)), true);
    assert.equal(ok(c("above", 20, 370, 270)), true);
    assert.equal(I.clearOfHill([hill], null, 90).length, 1, "no hill by day");
  });
  test("the asparagus' bearer stops clear of the well, on the side with room", () => {
    for (const [x0, x1, cx, d] of [[26, 574, 300, 1], [574, 26, 300, -1], [364, 26, 330, -1], [26, 364, 60, 1]]) {
      const { past, stop } = I.bearerAt({ x0, x1 }, cx, d);
      assert.ok(Math.abs(stop - cx) >= 60, `${stop} by ${cx}`);
      assert.equal(past, (stop - cx) * d > 0);
      assert.equal(past, Math.abs(x0 - cx) < 60, "past it only with no room before it");
    }
  });
  test("a place that falls off the card moves to a free one, or is left out", () => {
    const spots = [-52, 52, -80, 80, -108, 108];
    assert.deepEqual(fitSpots([-52, 52], 300, 0, 600, spots), [-52, 52]);
    assert.deepEqual(fitSpots([-52, 52], 300, 0, 320, spots), [-52, -80]);
    assert.deepEqual(fitSpots([-52, 52, 80], 60, 0, 120, spots), [-52, 52, null]);
  });
});

describe("johannistag-de: the art", () => {
  const text = (f) => f.join("");
  test("every sprite uses the show's palette and has frames of one size", () => {
    for (const [k, a] of Object.entries(ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, k);
      for (const r of f) assert.equal(r.length, a.frames[0][0].length, k);
      for (const ch of new Set(text(f))) assert.ok(ch === "." || (a.pal || JT_PAL)[ch], `${k}: ${ch}`);
    }
  });
  test("flame colours only in lit states; the laid and the covered pile have none; the hill has none", () => {
    for (const s of ["holz", "zu"]) assert.doesNotMatch(text(FIRE[STATES[s]]), /[EFQWD]/, s);
    for (const s of ["hoch", "klein", "hochNebel", "kleinNebel"]) for (let i = 0; i < STATES[s][1]; i++) assert.match(text(FIRE[STATES[s][0] + i]), /[EF]/, s);
    for (const [k, a] of Object.entries(ART)) if (!["feuer", "laterne"].includes(k)) for (const f of a.frames) assert.doesNotMatch(text(f), /[EFQWD]/, k);
  });
  test("the embers are a flat low bed; the flames stand high over them", () => {
    const top = (f) => f.findIndex((r) => /[EFQ]/.test(r)), height = (f) => f.filter((r) => /[EFQ]/.test(r)).length;
    assert.ok(height(FIRE[STATES.glut]) <= 4, `${height(FIRE[STATES.glut])}`);
    assert.ok(top(FIRE[STATES.glut]) - top(FIRE[STATES.hoch[0]]) >= 10);
    // the couple stands clear of the bed before and after the jump (2 px per art px, 23 px half a couple)
    const cols = FIRE[STATES.glut].flatMap((r) => [...r].flatMap((ch, x) => (ch === "." ? [] : [x])));
    assert.ok(JUMP_AT - 23 > 2 * (Math.max(...cols) - Math.min(...cols) + 1) / 2);
  });
  test("the three high flame frames hold about as much flame each (nothing flashes)", () => {
    for (const s of ["hoch", "hochNebel"]) {
      const n = [0, 1, 2].map((i) => text(FIRE[STATES[s][0] + i]).replace(/[^EFQWD]/g, "").length);
      assert.ok(Math.max(...n) - Math.min(...n) <= 6, n.join());
    }
  });
  test("a plain pile, snow as an overlay on it, and the flowers an overlay of the well's size", () => {
    for (const r of PILE) assert.doesNotMatch(r, /[^.lTt]/);
    assert.equal(HILL.length, FIRE[0].length);
    for (const f of FIRE_SNOW) assert.match(text(f), /n/);
    assert.deepEqual([DECK.length, DECK[0].length], [WELL.length, WELL[0].length]);
    assert.ok(text(DECK).replace(/[^rym]/g, "").length > 20);
  });
});
