// A phase of the day that may never come (issue #2): at high latitudes a
// day can be all night, all daylight, or miss its dawn or its dusk. The
// rule: a part tied to a phase that does not come does not play, and the
// rest of the show plays normally; nothing waits or stalls for it. The
// phase is read from the sun as always (no solar calculation, no stand-in
// phase). Simulated days, in the card's own phases (sun.sun's elevation and
// rising; at night rising true is the small hours, false the evening):
//   a: night only, all day
//   b: morning and afternoon only, never dawn, dusk or night
//   c: night -> dawn -> dusk -> night, never morning or afternoon
//   d: dawn -> morning -> afternoon -> dusk, never night
// plus two days with one of dawn and dusk but not the other:
//   e: night -> dawn -> morning -> afternoon (no dusk)
//   f: morning -> afternoon -> dusk -> night (no dawn)
import { test, describe, after } from "node:test";
import assert from "node:assert/strict";
import { T, card, hass } from "./env.mjs";

const { DAY, DATE, SF } = T;
const ELEVATION = { night: -20, dawn: 2, morning: 30, afternoon: 30, dusk: 2 };
const step = (phase, rising) => ({ phase, rising, sun: { state: ELEVATION[phase] < 0 ? "below_horizon" : "above_horizon", attributes: { elevation: ELEVATION[phase], rising } } });
const N0 = step("night", true), DAWN = step("dawn", true), MORNING = step("morning", true), AFTERNOON = step("afternoon", false), DUSK = step("dusk", false), N1 = step("night", false);
const DAYS = {
  a: [N0, N1],
  b: [MORNING, AFTERNOON],
  c: [N0, DAWN, DUSK, N1],
  d: [DAWN, MORNING, AFTERNOON, DUSK],
};
const MORE = { e: [N0, DAWN, MORNING, AFTERNOON], f: [MORNING, AFTERNOON, DUSK, N1] };
const iso = (n) => DAY.iso(n);
// A card on date n (a preview date) under this sun, with cfg.
const cardAt = (n, s, cfg = {}) => card({ ...cfg, preview: { date: iso(n) } }, hass("cloudy", { temperature: 5 }, s.sun));

describe("the simulated days", () => {
  test("each step is the phase and rising it names, from the sun", () => {
    for (const steps of Object.values({ ...DAYS, ...MORE })) for (const s of steps) {
      const el = cardAt(DAY.num(2027, 7, 1), s);
      assert.deepEqual([el._sc.phase, el._sc.rising], [s.phase, s.rising]);
    }
  });
  test("the days use the card's five phases only, and the core knows the same five", () => {
    assert.deepEqual(T.DAY_PHASES, SF.PHASES);
    const seen = new Set(Object.values(DAYS).flat().map((s) => s.phase));
    assert.deepEqual([...seen].sort(), [...SF.PHASES].sort(), "together the four days hold every phase");
    assert.equal(DAYS.a.some((s) => s.phase !== "night"), false);
    assert.equal(DAYS.b.some((s) => ["dawn", "dusk", "night"].includes(s.phase)), false);
    assert.equal(DAYS.c.some((s) => ["morning", "afternoon"].includes(s.phase)), false);
    assert.equal(DAYS.d.some((s) => s.phase === "night"), false);
  });
});

describe("every holiday plays something in every phase of every simulated day", () => {
  // Every date of each holiday's lead-up, day and afterglow (2027), with all
  // shows of every calendar switched on: the beat the calendar resolves may play now
  // (nothing waits for a phase), and the show's plan for it, where it has
  // one, gives a scene.
  const dated = T.SEASONS.filter((s) => s.kind === "date");
  for (const [name, steps] of Object.entries(DAYS)) test(`day ${name}: ${steps.map((s) => s.phase).join(" -> ")}`, (t) => {
    const every = { shows: { cultures: Object.keys(T.CULTURES), holidays: Object.fromEntries(T.SEASONS.filter((x) => !T.isEveryday(x)).map((x) => [x.id, true])) } }; // every calendar picked, every holiday on
    const all = T.SEASONS.filter((s) => T.seasonOn(s, every)), at0 = T.TURN.at;
    t.after(() => { T.TURN.at = at0; });
    let checked = 0;
    for (const s of dated) {
      const [o] = s.date.occ(2027), plan = s.internals && s.internals.plan;
      for (let n = o.start - s.parts.lead.days; n <= o.end + s.parts.after.days; n++) {
        const due = T.resolveDate(n, all);
        assert.ok(due, `${s.id} ${iso(n)}: some holiday is due`);
        for (const st of steps) {
          T.TURN.at = due.id; // the turn starts from the first of the shows due (else a random one)
          const el = cardAt(n, st, every), b = T.beatNow(el), where = `${s.id} ${iso(n)} (${due.id}:${due.part}) at ${st.phase}/${st.rising}`;
          // A part tied to some phases (dauwtrappen's day: dawn and morning)
          // plays nothing in the others; a show it takes turns with (the
          // same rank, the same day) whose phases are open plays in its place.
          if (due.phases && !due.phases.includes(st.phase)) {
            const mates = T.resolveAll(n, all).filter((x) => x.id !== due.id && (!x.phases || x.phases.includes(st.phase)));
            if (mates.length) assert.ok(b && mates.some((x) => x.id === b.id && x.part === b.part), `${where}: outside the part's phases a show it takes turns with plays, not ${b ? b.id : "nothing"}`);
            else assert.equal(b, null, `${where}: outside the part's phases nothing plays`);
            checked++; continue;
          }
          assert.ok(b, `${where}: nothing may play`);
          assert.deepEqual([b.id, b.part, b.dayIndex], [due.id, due.part, due.dayIndex], where);
          assert.equal(T.SHOW.still({ owner: el, pick: b }), true, `${where}: a window would go on`);
          const own = T.forcedBeat(s, n);
          assert.ok(own, `${where}: ${s.id} has a beat`);
          // A part tied to some phases that another holiday wins this day
          // (Leidens Ontzet's evening lead-up under Rosh Hashanah, 2 October
          // 2027) has nothing of its own to plan outside them.
          if (due.id !== s.id && own.phases && !own.phases.includes(st.phase)) { checked++; continue; }
          assert.ok(T.phaseOk(own, T.seasonCtx(el)), `${where}: ${s.id}'s own beat may play`);
          if (plan) {
            const p = plan(T.beatCtx(el, own));
            assert.ok(p && typeof p === "object", `${where}: ${s.id} has a plan`);
          }
          checked++;
        }
      }
    }
    const days = dated.reduce((k, s) => k + s.parts.lead.days + s.parts.after.days + s.date.occ(2027)[0].end - s.date.occ(2027)[0].start + 1, 0);
    assert.equal(checked, days * steps.length, `${checked} checks`);
  });
});

describe("a part tied to a phase that does not come does not play; the rest plays", () => {
  // Two test holidays: one whose day plays only at dawn, one whose day plays
  // only at dusk; their lead-ups and afterglows have no limit.
  const play = async () => {};
  const DAWN_ONLY = T.makeSeason({ id: "zz-dawn-only", date: DATE.fixed(7, 10), parts: { lead: 1, day: { phases: ["dawn"] }, after: 1 }, play });
  const DUSK_ONLY = T.makeSeason({ id: "zz-dusk-only", date: DATE.fixed(7, 20), parts: { lead: 1, day: { phases: ["dusk"] }, after: 1 }, play });
  for (const s of [DAWN_ONLY, DUSK_ONLY]) { s.loaded = true; T.SEASONS.push(s); }
  after(() => { for (const s of [DAWN_ONLY, DUSK_ONLY]) T.SEASONS.splice(T.SEASONS.indexOf(s), 1); });
  const cfg = { seasons: Object.fromEntries(T.SEASONS.map((s) => [s.id, s === DAWN_ONLY || s === DUSK_ONLY])) };
  const plays = (s, n, steps) => steps.map((st) => { const b = T.beatNow(cardAt(n, st, cfg)); return b ? `${b.id}:${b.part}` : null; });

  for (const [name, steps] of Object.entries({ ...DAYS, ...MORE })) test(`day ${name}: ${steps.map((s) => s.phase).join(" -> ")}`, () => {
    for (const s of [DAWN_ONLY, DUSK_ONLY]) {
      const n = s.date.occ(2027)[0].start, want = s.parts.day.phases[0];
      assert.deepEqual(plays(s, n, steps), steps.map((st) => (st.phase === want ? `${s.id}:day` : null)), `${s.id} on its day`);
      assert.deepEqual(plays(s, n - 1, steps), steps.map(() => `${s.id}:lead`), `${s.id}: the lead-up plays all day`);
      assert.deepEqual(plays(s, n + 1, steps), steps.map(() => `${s.id}:after`), `${s.id}: the afterglow plays all day`);
    }
  });
  test("the dawn-only part on a day with a dusk and no dawn (f), the dusk-only part on a day with a dawn and no dusk (e): not at the other one", () => {
    const dawnDay = DAWN_ONLY.date.occ(2027)[0].start, duskDay = DUSK_ONLY.date.occ(2027)[0].start;
    assert.deepEqual(plays(DAWN_ONLY, dawnDay, [DUSK]), [null], "dawn-only at dusk");
    assert.deepEqual(plays(DUSK_ONLY, duskDay, [DAWN]), [null], "dusk-only at dawn");
    assert.ok(plays(DAWN_ONLY, dawnDay, MORE.f).every((x) => x === null), "no dawn: the dawn-only part does not play");
    assert.ok(plays(DUSK_ONLY, duskDay, MORE.e).every((x) => x === null), "no dusk: the dusk-only part does not play");
    assert.deepEqual(plays(DAWN_ONLY, dawnDay, MORE.e), [null, "zz-dawn-only:day", null, null], "it plays at the dawn of a day without a dusk");
    assert.deepEqual(plays(DUSK_ONLY, duskDay, MORE.f), [null, null, "zz-dusk-only:day", null], "it plays at the dusk of a day without a dawn");
  });
  test("a window of the dawn-only part ends when dawn does; the scheduler does not hold a window for a phase", async () => {
    const n = DAWN_ONLY.date.occ(2027)[0].start;
    const el = cardAt(n, DAWN, cfg), b = T.beatNow(el);
    assert.equal(T.SHOW.still({ owner: el, pick: b }), true, "at dawn the window goes on");
    el.hass = hass("cloudy", { temperature: 5 }, MORNING.sun);
    assert.equal(T.SHOW.still({ owner: el, pick: b }), false, "morning: the window ends");
    // a look outside the phase returns at once, with nothing started
    const t0 = Date.now();
    assert.equal(await T.SHOW.play(undefined, el), false);
    assert.ok(Date.now() - t0 < 1000);
    assert.equal(T.SHOW.run, null);
  });
  test("phases must be a list of the card's phases", () => {
    for (const bad of [["twilight"], [], "dusk", ["dusk", "evening"]]) {
      assert.throws(() => T.makeSeason({ id: "zz-bad", date: DATE.fixed(1, 1), parts: { day: { phases: bad } }, play }), /phases: a list of dawn, morning, afternoon, dusk, night/, JSON.stringify(bad));
    }
    assert.doesNotThrow(() => T.makeSeason({ id: "zz-ok", date: DATE.fixed(1, 1), parts: { lead: { days: 1, phases: ["night", "dawn"] } }, play }));
  });
});
