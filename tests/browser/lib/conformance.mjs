// Shared by the browser conformance suites (conformance-*.test.mjs): the
// seasons to check (every season file of the fixtures build: shipped ones
// plus tests/fixtures/seasons/*; SF_SEASON=<id> narrows to one, a
// comma-separated list to several, as the CI shards do: tests/tools/shards.mjs)
// and the page they run on (the fixtures build of the card on the mock
// dashboard).
import { seasonFiles, seasonFacts, FIXTURE_SEASONS } from "../../../dev/build.mjs";

export const SRC = "/tests/.build/fixtures/skyfolk.js?v=test";
const FILES = seasonFiles([FIXTURE_SEASONS]);
export const ALL_IDS = FILES.map((s) => s.id);
// The seasons a SF_SEASON value selects, in build order: all of them when it
// is empty. An unknown id is an error, so a typo or a renamed season cannot
// pass by checking nothing.
export function pickSeasons(all, spec) {
  const want = String(spec || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!want.length) return all;
  const unknown = want.filter((id) => !all.includes(id));
  if (unknown.length) throw new Error(`SF_SEASON: unknown season ${unknown.join(", ")} (known: ${all.join(", ")})`);
  return all.filter((id) => want.includes(id));
}
export const IDS = pickSeasons(ALL_IDS, process.env.SF_SEASON);
// The calendar facts of the seasons checked (dev/build.mjs, seasonFacts), by
// id: their parts, the phases a part may play in, a weather moment's
// condition. The weather runs come from them (lib/matrix.mjs, weatherRuns).
export const FACTS = Object.fromEntries(seasonFacts(FILES.filter((s) => IDS.includes(s.id))).map((f) => [f.id, f]));
// The parts a season plays (a weather moment: its one beat).
export const partsOf = (f) => (f.weather ? ["day"] : ["lead", "day", "after"].filter((p) => p === "day" || f.parts[p].days > 0));
// Seasons checked at the same time (separate pages); default 1, so timing-
// sensitive checks are not starved on a small machine.
export const CONCURRENCY = Math.max(1, +(process.env.SF_CONFORMANCE_CONCURRENCY || 1));

// In the page: the season's test inputs. weather: its selftest weather, plus
// a phase its part allows; part: its selftest part (or day).
export const setup = (p, id) => p.evaluate((id) => {
  const s = sfTest.season(id), d = s.selftest || {};
  T.S = s;
  T.weather = (part) => {
    const w = { ...(d.weather || {}) }, ph = s.parts[part] && s.parts[part].phases;
    if (ph && !ph.includes(w.phase)) w.phase = ph[0];
    return w;
  };
  T.mainPart = d.part || "day";
  T.parts = ["lead", "day", "after"].filter((p) => (p === "day" ? true : s.parts[p].days > 0));
  if (s.kind === "weather") T.parts = ["day"];
  // only explicit windows: no automatic ones (the snowman would start in the snowy mock)
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  // things the season put on the cards or the screen right now
  T.tied = () => [...document.querySelectorAll("#skyfolk-show [data-sf-tied]")].filter((e) => +getComputedStyle(e).opacity > 0.05);
  T.fixed = () => [...document.querySelectorAll("#skyfolk-show [data-sf-fixed]")];
  T.actors = () => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")];
  T.ownDecor = () => [...document.querySelectorAll('#skyfolk-decor [data-sf-decor]:not([data-sf-decor="snow-caps"]) .db')];
  return { kind: s.kind, parts: T.parts, mainPart: T.mainPart };
}, id);
