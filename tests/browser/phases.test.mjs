// A phase of the day that may never come (issue #2), on the mock dashboard.
// The rule (docs/DECISIONS.md): a part tied to a phase that does not come
// does not play, the rest of the show plays normally, and nothing waits or
// stalls. Simulated days in the card's own phases (sun.sun's elevation and
// rising; at night rising true is the small hours, false the evening):
//   a: night only, all day
//   b: morning and afternoon only, never dawn, dusk or night
//   c: night -> dawn -> dusk -> night, never morning or afternoon
//   d: dawn -> morning -> afternoon -> dusk, never night
// - every holiday (every calendar picked), on every date of its lead-up, day
//   and afterglow, at every step of every day: the scheduler's look starts the show due on that date
//   and it draws something;
// - two test holidays, one whose day plays only at dawn and one only at
//   dusk, on days with the other phase and not their own.
// Whole sequences of the shows whose parts depend on a phase:
// phases-sequences.test.mjs. The beat and the scheduler's decision under
// every phase are also checked in tests/unit/phases.test.mjs (every date).
// The CI shards split this file by show (lib/split.mjs): SF_SEASON=<shows>
// checks only those holidays, and the two test holidays run where SF_SHARED
// names phases (all of it with SF_SEASON empty).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { DAYS, MORE, PAGE, look, at } from "./lib/phases.mjs";
import { seasonFiles } from "../../dev/build.mjs";
import { splitByShow } from "./lib/split.mjs";

const h = harness();
const { shows: SHOWS, shared } = splitByShow("phases", seasonFiles().map((s) => s.id));
describe("every holiday draws something at every step of every simulated day", () => {
  for (const id of SHOWS) h.test(id, async (p) => {
    // Every date of its lead-up, day and afterglow (2027), and the show the
    // calendar has for it (another holiday's on a shared date).
    const dates = await p.evaluate((id) => {
      const s = sfTest.season(id);
      if (s.kind !== "date") return [];
      // Every calendar picked: every holiday is on, and the most shows meet.
      wb.setConfig({ ...wb._config, shows: { cultures: Object.keys(sfTest.CULTURES) } });
      const on = sfTest.SEASONS.filter((x) => sfTest.seasonOn(x, wb._config)), [o] = s.date.occ(2027), out = [];
      for (let n = o.start - s.parts.lead.days; n <= o.end + s.parts.after.days; n++) { const b = sfTest.resolveAll(n, on)[0]; out.push([sfTest.DAY.iso(n), b.id, b.phases]); }
      return out;
    }, id);
    if (!dates.length) return; // an everyday show has no dates
    for (const [date, due, phases] of dates) for (const [name, steps] of Object.entries(DAYS)) for (const st of steps) {
      if (phases && !phases.includes(st.phase)) continue; // a part tied to some phases: tested below
      await p.evaluate((d) => { sfTest.TURN.at = d; }, due); // shows taking turns: start from the first (else a random one)
      const got = await look(p, date, st, false);
      assert.deepEqual(got, { id: due, part: got.part, phase: st.phase, rising: st.rising, drawn: true, played: true }, `${date}, day ${name}, at ${at(st)}`);
    }
  }, { ...PAGE, timeout: 5 * 60000 });
});

if (shared) describe("a part only at dawn and a part only at dusk", () => {
  // Two test holidays (not shipped), alone on the card: the day of one
  // plays only at dawn, of the other only at dusk; their lead-ups and
  // afterglows have no limit. A sequence puts a marker on the stage.
  const add = (p) => p.evaluate(() => {
    const play = async (run) => { const d = document.createElement("div"); d.className = "zz-marker"; run.stage.appendChild(d); await run.sleep(400); d.remove(); };
    for (const [id, m, d, ph] of [["zz-dawn-only", 7, 10, "dawn"], ["zz-dusk-only", 7, 20, "dusk"]]) {
      const s = sfTest.makeSeason({ id, date: sfTest.DATE.fixed(m, d), parts: { lead: 1, day: { phases: [ph] }, after: 1 }, play });
      s.loaded = true;
      sfTest.SEASONS.push(s);
    }
    wb.setConfig({ ...wb._config, seasons: Object.fromEntries(sfTest.SEASONS.map((s) => [s.id, s.id.startsWith("zz-")])) });
  });
  for (const [name, steps] of Object.entries({ ...DAYS, ...MORE })) h.test(`day ${name} (${steps.map((s) => s.phase).join(" -> ")})`, async (p) => {
    await add(p);
    for (const [id, date, want] of [["zz-dawn-only", "2027-07-10", "dawn"], ["zz-dusk-only", "2027-07-20", "dusk"]]) {
      for (const st of steps) {
        const got = await look(p, date, st, true);
        if (st.phase === want) assert.deepEqual([got.id, got.part, got.drawn, got.played], [id, "day", true, true], `${id} at ${at(st)}: plays`);
        else assert.deepEqual([got.id, got.drawn, got.played], [undefined, false, false], `${id} at ${at(st)}: does not play, and nothing waits`);
      }
      const lead = date.replace(/\d+$/, (d) => String(+d - 1)), after = date.replace(/\d+$/, (d) => String(+d + 1));
      for (const [d, part] of [[lead, "lead"], [after, "after"]]) for (const st of steps) {
        const got = await look(p, d, st, true);
        assert.deepEqual([got.id, got.part, got.drawn, got.played], [id, part, true, true], `${id}'s ${part} at ${at(st)}: plays`);
      }
    }
    assert.equal(await p.evaluate(() => sfTest.SHOW.run), null);
  }, { ...PAGE, timeout: 3 * 60000 });
});
