// The test limits and shard counts, read from tests/ci-config.json: the
// one place they are set. The local full run (full-run.mjs), the shard plans
// (shards.mjs, unit-shards.mjs) read them from here; GitHub Actions cannot
// read a file for a job's matrix or timeout-minutes without an extra job, so
// the workflows (unit.yml, tests.yml) write them out, and tests/unit/shards.test.mjs fails
// when a workflow's value differs from this file, naming both.
//
//   unit.shards        the "unit" job's matrix in unit.yml (the one unit
//                      job: tests.yml and release.yml both call it)
//   unit.shardMinutes  that job's timeout-minutes
//   unit.wholeMinutes  the whole unit suite in one go: the local full run
//   browser.shards     the "browser" job's matrix (CI_COUNT)
//   browser.shardMinutes  that job's timeout-minutes (SHARD_MINUTES)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const CI_CONFIG_FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../ci-config.json");
export const CI = Object.freeze(JSON.parse(fs.readFileSync(CI_CONFIG_FILE, "utf8")));
