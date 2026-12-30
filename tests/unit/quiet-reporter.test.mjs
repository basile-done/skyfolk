// The quiet reporter (tests/tools/quiet-reporter.mjs): totals and each
// failure in full, nothing for a passing test, and output the full run's log
// parser still reads. The fixture test files are written to a temporary
// folder and run in a child node --test.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { quietArgs, wantsQuiet, QUIET_REPORTER } from "../tools/quiet.mjs";
import { OUTPUT_LINES, rel, testFileIn } from "../tools/quiet-reporter.mjs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseLog } from "../tools/full-run.mjs";

const FIXTURES = {
  "pass.test.mjs": `import { test } from "node:test";
for (let i = 0; i < 30; i++) test("passing " + i, () => { console.log("chatter " + i); });`,
  "fail.test.mjs": `import { test, describe } from "node:test";
import assert from "node:assert/strict";
describe("outer", () => {
  describe("inner", () => {
    test("fine", () => {});
    test("deep mismatch", () => { console.log("said before failing"); assert.deepEqual({ a: [1, 2] }, { a: [1, 3] }); });
  });
});
test("skipped", { skip: true }, () => {});
test("todo", { todo: true }, () => { throw new Error("a todo may fail"); });
test("long output", () => { for (let i = 0; i < 100; i++) console.log("line " + i); throw new Error("after the output"); });`,
  "late.test.mjs": `import { test } from "node:test";
test("before", () => {});
throw new Error("thrown at load");`,
  "exit.test.mjs": `import { test } from "node:test";
test("exits", () => { process.exit(7); });`,
  "lib/helper.mjs": `import { test } from "node:test";
export const check = (name, fn) => test(name, fn);`,
  "helper.test.mjs": `import { check } from "./lib/helper.mjs";
import assert from "node:assert/strict";
check("declared in a helper", () => { console.log("helper file output"); assert.equal(1, 2); });`,
  "sub.test.mjs": `import { test } from "node:test";
test("parent", async (t) => { await t.test("child", () => { throw new Error("child failed"); }); });`,
  "hang.test.mjs": `import { test } from "node:test";
test("fails first", () => { throw new Error("before the hang"); });
test("hangs", () => new Promise(() => setInterval(() => {}, 1000)));`,
};

function run(files, timeout) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-quiet-"));
  fs.mkdirSync(path.join(dir, "lib"));
  for (const [f, text] of Object.entries(FIXTURES)) fs.writeFileSync(path.join(dir, f), text);
  // A child run inside a test run reports to its parent unless this goes.
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  const r = spawnSync(process.execPath, ["--test", ...quietArgs(), ...files], { cwd: dir, env, encoding: "utf8", timeout });
  // Windows holds the folder until a stopped run's own test process is gone too
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 });
  return { code: r.status, out: r.stdout + r.stderr };
}

test("a passing run prints only the totals", () => {
  const { code, out } = run(["pass.test.mjs"]);
  assert.equal(code, 0);
  assert.doesNotMatch(out, /passing \d|chatter/);
  assert.deepEqual(out.trim().split("\n").map((l) => l.split(" ")[1]), ["tests", "suites", "pass", "fail", "cancelled", "skipped", "todo", "duration_ms"]);
  assert.match(out, /^ℹ tests 30$/m);
  assert.match(out, /^ℹ pass 30$/m);
  assert.deepEqual(parseLog(out).failing, []);
});

test("a failure is printed in full: its path, location, error and its file's output", () => {
  const { code, out } = run(["pass.test.mjs", "fail.test.mjs", "late.test.mjs"]);
  assert.equal(code, 1);
  assert.match(out, /^test at fail\.test\.mjs:6:\d+\n✖ outer › inner › deep mismatch \([\d.]+ms\)$/m);
  assert.match(out, /Expected values to be strictly deep-equal/);
  assert.match(out, /actual: \{ a: \[ 1, 2 \] \}/);
  assert.match(out, /expected: \{ a: \[ 1, 3 \] \}/);
  assert.match(out, /at .*fail\.test\.mjs:6:/, "the stack keeps the test's own frame");
  // (a file's own output, below, is printed as the file wrote it)
  assert.doesNotMatch(out.split(/^output of /m)[0], /node:internal/, "and drops Node's own");
  // a suite that failed only through its tests is not a failure of its own
  assert.doesNotMatch(out, /✖ outer( › inner)? \(/);
  // a todo or skipped test is not a failure
  assert.doesNotMatch(out, /✖ todo|✖ skipped/);
  // the failing file's output, its last OUTPUT_LINES lines; a passing file's none
  assert.match(out, /^output of fail\.test\.mjs \(its last \d+ lines\):$/m);
  assert.match(out, /\| line 99$/m);
  assert.doesNotMatch(out, /\| line 0$/m);
  assert.doesNotMatch(out, /said before failing/, "cut: it came before the last lines");
  assert.doesNotMatch(out, /chatter|passing \d/);
  // a file that throws after its tests: failed, with the runner's message
  assert.match(out, /^✖ late\.test\.mjs \(/m);
  assert.match(out, /output of late\.test\.mjs:\n(?: {2}\|.*\n)*? {2}\|.*thrown at load/);
  // the full run's parser reads it as it reads the spec reporter's
  const { counts, failing } = parseLog(out);
  assert.equal(counts.fail, 3);
  // 30 + "fine" + late's "before", which Node 26 (GitHub's lts) never runs when
  // the file throws at load
  assert.ok([31, 32].includes(counts.pass), `pass ${counts.pass}`);
  assert.equal(counts.skipped, 1);
  assert.equal(counts.todo, 1);
  assert.deepEqual(failing.sort(), ["late.test.mjs (late.test.mjs)", "long output (fail.test.mjs)", "outer › inner › deep mismatch (fail.test.mjs)"]);
  assert.ok(OUTPUT_LINES < 100);
});

test("a crashed file names its exit code; a helper's test names its test file; a parent of a failing subtest is counted, not listed", () => {
  const { code, out } = run(["exit.test.mjs", "helper.test.mjs", "sub.test.mjs"]);
  assert.equal(code, 1);
  assert.match(out, /✖ exit\.test\.mjs \(.*\n.*\n\s+\(the file's process exited with code 7\)/);
  assert.match(out, /^test at lib\/helper\.mjs:\d+:\d+\n✖ declared in a helper \([\d.]+ms\)\n {2}in helper\.test\.mjs$/m);
  assert.match(out, /output of helper\.test\.mjs:\n {2}\| helper file output/);
  assert.match(out, /^✖ parent › child \(/m);
  assert.doesNotMatch(out, /^✖ parent \(/m);
  assert.match(out, /\(1 more test failed only through its subtests above; ℹ fail counts it too\)/);
  assert.match(out, /^ℹ fail 4$/m);
  assert.doesNotMatch(out, /^\s*\}\s*$\n\s*\}/m, "no stray brace where Node's frames were dropped");
});

test("a run that is stopped still shows the failures before it", () => {
  const { out } = run(["hang.test.mjs"], 4000);
  assert.match(out, /✖ failing tests:[\s\S]*✖ fails first[\s\S]*before the hang/);
});

test("quiet is asked for with --quiet or SF_QUIET=1, and names the reporter file", () => {
  assert.equal(wantsQuiet(["--all"], {}), false);
  assert.equal(wantsQuiet(["--all", "--quiet"], {}), true);
  assert.equal(wantsQuiet([], { SF_QUIET: "1" }), true);
  assert.equal(wantsQuiet([], { SF_QUIET: "0" }), false);
  assert.ok(fs.existsSync(QUIET_REPORTER));
  assert.ok(quietArgs().some((a) => a.startsWith("--test-reporter=file:")));
});

test("the npm scripts run the quiet commands, and the full run keeps its logs whole", () => {
  const pkg = JSON.parse(fs.readFileSync(new URL("../../package.json", import.meta.url), "utf8")).scripts;
  assert.equal(pkg["test:unit:quiet"], "node tests/tools/unit-shards.mjs --all --quiet");
  assert.equal(pkg["test:quiet"], "node tests/tools/quiet.mjs");
  const full = fs.readFileSync(new URL("../tools/full-run.mjs", import.meta.url), "utf8");
  assert.match(full, /delete process\.env\.SF_QUIET;/);
});

test("file names come out short on Windows too: a stack's file: URL is read as a URL, not as a path", () => {
  // Windows, tried on any machine: Node's win32 path functions and Windows file: URLs
  const WIN_DIR = path.win32.join("D:/", "build", "sf-quiet-ab12");
  const win = { p: path.win32, toPath: (u) => fileURLToPath(u, { windows: true }), cwd: WIN_DIR };
  const stack = "AssertionError [ERR_ASSERTION]: 1 !== 2\n    at TestContext.<anonymous> (file:///D:/build/sf-quiet-ab12/helper.test.mjs:3:94)";
  assert.equal(testFileIn(stack, win), "helper.test.mjs");
  assert.equal(testFileIn("    at file:///D:/build/sf-quiet-ab12/tests/browser/a%20b.test.mjs:1:1", win), "tests/browser/a b.test.mjs");
  assert.equal(testFileIn(`    at ${path.win32.join(WIN_DIR, "x.test.mjs")}:2:3`, win), "x.test.mjs");
  assert.equal(rel(path.win32.join(WIN_DIR, "lib", "helper.mjs"), win), "lib/helper.mjs");
  assert.equal(rel("file:///D:/build/sf-quiet-ab12/fail.test.mjs", win), "fail.test.mjs");
  // and on this machine
  const here = path.join(process.cwd(), "tests", "unit", "x.test.mjs");
  assert.equal(testFileIn(`    at ${pathToFileURL(here).href}:4:5`), "tests/unit/x.test.mjs");
  assert.equal(testFileIn(`    at ${here}:4:5`), "tests/unit/x.test.mjs");
  assert.equal(testFileIn("no test file here"), "");
});
