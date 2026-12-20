// Biikebrennen: its three fixed dates, every scene by part and phase, the
// first evening's speech-to-fire progression and later embers and supper,
// measured non-overlapping crowd slots, weather, and the original sprite art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "biikebrennen-de";
const S = T.season(ID), I = S.internals;
const { ART, BI_PAL, ADULT, LONG, KIND, PEOPLE, people, PILE, FIRE_FRAMES, FIR, TORCH, GLOW_MAX, CARRY, TORCH_AT, plan, crowdSpots, dealSpots } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, wet: 0, daysFromDay: 0 };
const at = (part, phase, o = {}, st = {}) => plan({ ...base, part, phase, dayIndex: 0, daysToDay: part === "lead" ? 1 : 0, partDays: 1, ...o }, st);
const small = { rising: true }, eve = { rising: false };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "snow", "fog", "storm", "exceptional"];
const count = (rows, chars) => [...rows.join("")].filter((c) => chars.includes(c)).length;
const crop = (rows, x, y, w, h) => rows.slice(y, y + h).map((r) => r.slice(x, x + w));

describe("biikebrennen-de on the calendar", () => {
  test("20 February is the one-day lead, 21 the day and 22 the one-day afterglow in 2027–2031, with 19 and 23 outside", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 19), null);
      assert.deepEqual(beat(y, 2, 20), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 2, 21), [ID, "day", 0]);
      assert.deepEqual(beat(y, 2, 22), [ID, "after", 0]);
      assert.equal(beat(y, 2, 23), null);
    }
  });
  test("a regional German show, also called Biike, resolved through the card only when switched on", () => {
    assert.equal(S.name, "Biikebrennen"); assert.deepEqual(S.aka, ["Biike"]); assert.equal(S.since, "0.3.3");
    assert.deepEqual(S.cultures, ["germany"]); assert.deepEqual(S.region, ["Schleswig-Holstein"]);
    const resolve = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(resolve("2027-02-20"), [ID, "lead"]); assert.deepEqual(resolve("2027-02-21"), [ID, "day"]); assert.deepEqual(resolve("2027-02-22"), [ID, "after"]);
    assert.equal(resolve("2027-02-21", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("biikebrennen-de: a character and a scene in every hour", () => {
  test("the lead grows from brush to two-fir readiness; the day gathers, carries torches and burns; the afterglow keeps cold ash", () => {
    assert.deepEqual(["night", "dawn", "morning", "afternoon", "dusk", "night"].map((phase, i) => at("lead", phase, i === 0 ? small : i === 5 ? eve : {}).scene), ["late", "brush", "firs", "ready", "check", "watch"]);
    assert.deepEqual([at("lead", "dawn").state, at("lead", "morning").state, at("lead", "afternoon").state], ["base", "half", "ready"]);
    assert.deepEqual(["night", "dawn", "morning", "afternoon", "dusk", "night"].map((phase, i) => at("day", phase, i === 0 ? small : i === 5 ? eve : {}).scene), ["late", "look", "gather", "gather", "torches", "fire"]);
    assert.deepEqual([at("day", "morning").beat, at("day", "afternoon").beat, at("day", "dawn").beat], ["gather", "gather", "look"], "the morning gathers like the afternoon");
    assert.deepEqual([at("day", "night", { rising: null }, { spoken: true }).beat, at("day", "night", { rising: null }, { spoken: true }).scene], ["look", "look"], "a night with unknown sun does not light the fire");
    assert.equal(at("day", "night", eve, { spoken: true }).beat, "lighting", "a night after sunset lights it");
    assert.deepEqual(["night", "dawn", "morning", "afternoon", "dusk", "night"].map((phase, i) => at("after", phase, i === 0 ? small : i === 5 ? eve : {}).scene), ["late", "look", "free-morning", "look", "look", "late"]);
    for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) assert.equal(at("after", phase, small).state, "ash");
  });
  test("one evening visit contains speech, lighting and the first burning ring; later visits burn, sink to embers, show supper and rest", () => {
    const states = [
      [{}, "speech", "ready"], [{ spoken: true }, "lighting", "ready"], [{ spoken: true, lit: true, rings: 1 }, "burning", "flames"],
      [{ spoken: true, lit: true, rings: 2 }, "embers", "flames"], [{ spoken: true, lit: true, embers: true }, "supper", "embers"],
      [{ spoken: true, lit: true, embers: true, supper: true }, "quiet", "embers"],
    ];
    for (const [st, beat, state] of states) { const p = at("day", "night", eve, st); assert.equal(p.scene, "fire"); assert.equal(p.beat, beat); assert.equal(p.state, state); }
    assert.equal(at("day", "dusk", {}, {}).state, "ready", "the torch arrival itself never lights the pile");
  });
  test("a lit or burnt pile never goes back when phase or weather changes", () => {
    for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const family of FAMILIES) {
      assert.equal(at("day", phase, { ...eve, family }, { lit: true, spoken: true, rings: 1 }).state, "flames");
      assert.equal(at("day", phase, { ...eve, family }, { lit: true, embers: true }).state, "embers");
    }
  });
  test("wet wood takes two tries but every weather burns once lit; wind, temperature and cold palms follow the plan", () => {
    for (const family of FAMILIES) {
      const fresh = at("day", "night", { ...eve, family });
      assert.equal(fresh.state, "ready"); assert.ok(fresh.glow > 0 && fresh.glow <= GLOW_MAX);
      assert.equal(at("day", "night", { ...eve, family }, { spoken: true, lit: true, rings: 1 }).state, "flames", `${family} burns`);
      assert.equal(at("day", "night", { ...eve, family }, { spoken: true, lit: true, embers: true }).state, "embers", `${family} sinks to embers`);
    }
    assert.deepEqual([at("day", "night", { ...eve, family: "rain" }).tries, at("day", "night", { ...eve, family: "snow" }).tries, at("day", "night", { ...eve, wet: 2 }).tries, at("day", "night", eve).tries], [2, 2, 2, 1]);
    assert.equal(at("day", "night", { ...eve, condition: "windy", family: "partly" }).windy, true);
    assert.deepEqual([at("day", "night", { ...eve, band: "warm" }).scale, at("day", "night", { ...eve, band: "hot" }).scale], [0.9, 0.8]);
    assert.deepEqual([at("day", "night", { ...eve, band: "cold" }).look, at("day", "night", { ...eve, band: "cold" }, { lit: true }).look], ["nod", "warm"]);
  });
  test("crowd places stay off the pile and apart with the pile at the left end, the middle and the right end, from both sides", () => {
    for (const cx of [64, 300, 536]) for (const dir of [-1, 1]) {
      const spots = crowdSpots(cx, 54, 26, 574, 4, { first: -dir, width: 28, back: 6 });
      assert.equal(spots.length, 4, `cx ${cx} dir ${dir}`);
      for (const s of spots) assert.ok(Math.abs(s.x - cx) >= 54 + 10 + 14 && s.x - 14 >= 26 && s.x + 14 <= 574, `spot ${s.x} off the pile and on the card`);
      for (let i = 1; i < spots.length; i++) for (let j = 0; j < i; j++) assert.ok(Math.abs(spots[i].x - spots[j].x) >= 34, "no two figures closer than 34 px");
      const dealt = dealSpots(spots, cx, (s) => (s.x - cx) * dir > 0);
      for (const far of [true, false]) {
        const stream = dealt.filter((s) => ((s.x - cx) * dir > 0) === far).map((s) => Math.abs(s.x - cx));
        assert.deepEqual(stream, [...stream].sort((a, b) => a - b), `stream ${far} innermost first, farthest from its entry (cx ${cx}, dir ${dir})`);
      }
    }
    assert.ok(crowdSpots(300, 54, 26, 574, 4, { upwind: 1, width: 28 }).every((s) => s.side === 1), "upwind places are all on the right");
    assert.ok(crowdSpots(300, 54, 26, 574, 4, { upwind: -1, width: 28 }).every((s) => s.side === -1), "upwind places are all on the left");
    const fir = crowdSpots(64, 54, 26, 574, 2, { width: 56 });
    assert.equal(fir.length, 2);
    assert.ok(Math.abs(fir[0].x - fir[1].x) >= 66, "a fir carrier keeps more room");
    assert.ok(crowdSpots(100, 54, 26, 174, 4, { first: -1, width: 28 }).length < 4, "a narrow card drops people instead of overlapping");
  });
});

describe("biikebrennen-de: the art", () => {
  test("every sprite is rectangular, uses the palette, and every posed or laden frame exists", () => {
    for (const [name, art] of Object.entries(ART)) for (const f of art.frames) {
      assert.equal(f.length, art.frames[0].length, name);
      for (const row of f) { assert.equal(row.length, art.frames[0][0].length, name); for (const ch of new Set(row)) assert.ok(ch === "." || BI_PAL[ch], `${name}: ${ch}`); }
    }
    for (const grid of [ADULT, LONG, KIND]) {
      assert.equal(grid.length, 12);
      assert.deepEqual(grid[CARRY + 1].slice(0, -4), grid[CARRY].slice(0, -4));
      assert.notDeepEqual(grid[CARRY + 1].slice(-4), grid[CARRY].slice(-4));
      for (const who of Object.keys(PEOPLE)) assert.equal(people(who).length, 12, who);
    }
    assert.equal(TORCH.length, 2); assert.equal(count(TORCH[0], "EF"), count(TORCH[1], "EF"));
    assert.deepEqual(TORCH_AT, { walk: [14, 8], stand: [10, 8], reach: [10, 6] }, "the torch shaft sits at the hand in walk, stand and reach");
  });
  test("two recognisable dry firs lie horizontally inside the ready pile, with bare brush below and no lit pixel before lighting", () => {
    assert.ok(FIR[0].length > FIR.length, "the tree lies on its side");
    for (const [x, y, fir] of [[3, 34, FIR], [26, 40, FIR.map((r) => [...r].reverse().join(""))]]) {
      const laid = crop(PILE[2], x, y, 23, 13);
      fir.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") assert.equal(laid[j][i], ch, `fir at ${x},${y}: ${i},${j}`); }));
    }
    for (const f of PILE.slice(0, 3)) assert.equal(count(f, "EF"), 0);
    assert.equal(count(PILE[FIRE_FRAMES.ash], "EF"), 0); assert.ok(count(PILE[FIRE_FRAMES.embers], "EF") > 0);
  });
  test("one broad blaze covers the pile and rises by half its height, with constant red, orange and pale-core counts", () => {
    const flames = PILE.slice(3, 9), topOf = (rows) => rows.findIndex((r) => /[^.]/.test(r));
    const pileTop = topOf(PILE[2]), flameTop = topOf(PILE[3]);
    assert.ok(pileTop - flameTop >= (PILE[2].length - pileTop) / 2);
    assert.ok(count(PILE[3], "EFR") > count(PILE[2].slice(pileTop), "ctqafjl") * 0.8);
    for (const f of flames) for (const ch of ["E", "F", "R"]) assert.equal(count(f, ch), count(flames[0], ch));
    assert.notDeepEqual(PILE[3], PILE[4]); assert.notDeepEqual(PILE[5], PILE[7], "left and right lean differ");
  });
});
