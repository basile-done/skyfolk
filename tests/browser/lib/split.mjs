// The files the CI shards split by show (tests/tools/shards.mjs): the
// conformance suites (lib/conformance.mjs), keep-clear.test.mjs and
// phases.test.mjs. A shard runs such a file with SF_SEASON=<its shows>
// (the seasons of the fixtures build, comma-separated), and the file checks
// only those; SF_SHARED=<files> (keep-clear,phases) names the files whose
// other tests, the ones not about one show, run in this shard too. With
// SF_SEASON empty everything runs, as before the split.
import { seasonFiles, FIXTURE_SEASONS } from "../../../dev/build.mjs";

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

// A file split by show: { shows: the ones of `shows` to check here, shared:
// whether its other tests run here }. `name` is the file's name without
// .test.mjs. SF_SEASON is checked against every season of the fixtures
// build (a shard's list also names test seasons a shipped-shows file has not).
export function splitByShow(name, shows, env = process.env, known = () => seasonFiles([FIXTURE_SEASONS]).map((s) => s.id)) {
  if (!String(env.SF_SEASON || "").trim()) return { shows, shared: true };
  const want = pickSeasons(known(), env.SF_SEASON);
  const shared = String(env.SF_SHARED || "").split(",").map((s) => s.trim()).includes(name);
  return { shows: shows.filter((id) => want.includes(id)), shared };
}
