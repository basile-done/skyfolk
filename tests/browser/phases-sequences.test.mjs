// A phase of the day that may never come (issue #2): the shows whose parts
// depend on a phase, on those dates, on a simulated day where that phase
// does not come (lib/phases.mjs: day a, night only; day b, morning and
// afternoon only). The part tied to the missing phase does not play, the
// rest of the show plays a whole sequence to its end, and nothing waits.
// (Every holiday at every step of every day: phases.test.mjs.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { only } from "./lib/helpers.mjs";
import { N1, AFTERNOON, PAGE, look, at } from "./lib/phases.mjs";

const h = harness();
// [show, date, the step of a polar day where its phase-tied part does not
// come, what plays instead, and that choice read from the show's own pure
// helper: [name, key of its result or null, value]]
const TIED = [
  ["craciun-ro", "2026-12-24", AFTERNOON, "no dusk or evening (day b): no Santa; the carollers", ["plan", "show", "carols"]],
  ["mos-nicolae-ro", "2026-12-05", AFTERNOON, "no dusk or night (day b): no tiptoeing; the boots polished", ["plan", "scene", "polish"]],
  ["mos-nicolae-ro", "2026-12-06", AFTERNOON, "no night or dawn (day b): the boots are not filled; the joy over full boots", ["plan", "scene", "joy"]],
  ["anul-nou-ro", "2026-12-31", AFTERNOON, "no dusk or night (day b): no masks, no fireworks; Plugușorul", ["plan", "scene", "plugusor"]],
  ["anul-nou-ro", "2027-01-01", AFTERNOON, "no night (day b): no last sparkler; the children play with the paper", ["plan", "scene", "paper"]],
  ["sf-andrei-ro", "2026-11-30", AFTERNOON, "no dusk or night (day b): no wolves or ghosts; the girl sows wheat", ["spooky", null, false]],
  ["ziua-nationala-ro", "2026-12-01", AFTERNOON, "no night (day b): no fireworks; the fly-past", ["skyShow", null, "flypast"]],
  ["sanziene-ro", "2027-06-24", AFTERNOON, "no dusk or night (day b): no night dance; wreaths tossed on the roofs", ["plan", "scene", "toss"]],
  ["sf-maria-ro", "2027-08-15", AFTERNOON, "no dusk or night (day b): no quiet beat; the day's walkers and ship", ["quiet", null, false]],
  ["paste-ro", "2027-05-03", N1, "no daylight (day a): nobody knocks eggs; the table, the lamb asleep", ["plan", "characters", false]],
];
describe("a part whose phase does not come: the rest plays a whole sequence", () => {
  for (const [id, date, st, what, [fn, key, want]] of TIED) h.test(`${id}, ${date}: ${what}`, async (p) => {
    const got = await look(p, date, st, true);
    const chose = await p.evaluate(({ id, fn, key }) => {
      const r = sfTest.season(id).internals[fn](sfTest.beatCtx(wb, sfTest.seasonFor(wb)));
      return key ? r[key] : r;
    }, { id, fn, key });
    assert.equal(chose, want, `${id}: ${fn}`);
    assert.deepEqual(got, { id, part: got.part, phase: st.phase, rising: st.rising, drawn: true, played: true }, `${date} at ${at(st)}`);
  }, { ...PAGE, cfg: only(id), timeout: 4 * 60000 }); // only this show: others may share its day and take turns with it
});
