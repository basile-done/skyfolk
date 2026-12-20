// A node:test reporter that prints only the totals and each failure in full.
//
//   node --test --test-reporter=./tests/tools/quiet-reporter.mjs <files>
//   npm run test:unit:quiet, npm run test:quiet -- <files>  (tests/tools/quiet.mjs)
//
// Meant for runs whose whole output is read by an agent or a tool: a passing
// unit run is a few lines instead of one line per test. The plain commands
// keep Node's own spec reporter.
//
// What it prints, in the spec reporter's own words, so the full run's log
// parser (parseLog in tests/tools/full-run.mjs) reads it too:
//   - for each failing test, as it fails (under one "✖ failing tests:"):
//     "test at <file>:<line>:<col>", then "✖ <suite> › <test> (<ms>ms)"
//     ("in <test file>" when the test was declared in a helper file), and
//     the error as util.inspect gives it
//     (message, actual and expected, stack without Node's own frames, cause); a file that fails to load
//     is a failing test named after the file, with its exit code or signal;
//   - the output a failing file wrote (its console.log and console.error
//     lines, and its diagnostics, such as an error thrown after its tests
//     ended), up to OUTPUT_LINES of its last lines, under its failures;
//   - the totals: "ℹ tests …", "ℹ pass …", "ℹ fail …" and the rest, as the
//     spec reporter ends.
// A passing test, its output and the diagnostics a test writes are not
// printed. The exit code is Node's own (1 when anything failed).
import util from "node:util";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const OUTPUT_LINES = 40;
const TOTALS = ["tests", "suites", "pass", "fail", "cancelled", "skipped", "todo", "duration_ms"];

// A file as a path from the working folder with "/", whether Node gave it as
// a path or as a file: URL. The path functions are a parameter so a unit test
// can try Windows paths on any machine.
export const rel = (f, { p = path, toPath = fileURLToPath, cwd = process.cwd() } = {}) => {
  if (!f) return "";
  const r = p.relative(cwd, f.startsWith("file:") ? toPath(f) : f);
  return r.split(p.sep).join("/");
};

// The error a failing test carries: Node wraps a test's own error in an
// ERR_TEST_FAILURE whose cause is the thrown value.
// A whole file that failed (it crashed, exited early, was killed) carries
// only "test failed" there: its exit code or signal says more.
function describeError(err) {
  if (err == null) return "";
  const inner = err.code === "ERR_TEST_FAILURE" && err.cause !== undefined ? err.cause : err;
  // Node's own frames (the test runner's) say nothing about the failure; the
  // last frame may carry the " {" that opens the error's properties.
  let text = util.inspect(inner, { depth: 6, colors: false, breakLength: 100 })
    .split("\n").map((l) => (/^\s+at (.*\(?node:(internal|async_hooks)|async Promise\.all )/.test(l) ? (l.endsWith(" {") ? "{" : null) : l))
    .filter((l) => l !== null).join("\n").replace(/\n\{\n/g, " {\n");
  if (err.signal) text += `\n(the file's process was ended by ${err.signal})`;
  else if (err.exitCode != null && err.exitCode !== 1 && typeof inner === "string") text += `\n(the file's process exited with code ${err.exitCode})`;
  return text;
}

// The test file a failure belongs to when the test was declared in a helper
// (tests/browser/lib/…): the first *.test.mjs file in its error's stack.
// A stack names a file as a file: URL (file:///C:/… on Windows, where
// leaving "file://" off would keep "/C:/…", not a path) or as a plain path.
export const testFileIn = (text, opts) => {
  const m = /(file:\/\/[^\s()'"]*?\.test\.mjs|(?:[A-Za-z]:)?[^\s()'"]*?\.test\.mjs):\d+/.exec(text);
  return m ? rel(m[1], opts) : "";
};

const indent = (text, pad = "  ") => text.split(/\r?\n/).map((l) => (l ? pad + l : pad.trimEnd())).join("\n");

export default async function* quietReporter(source) {
  const stacks = new Map(); // file -> names of the tests started at each nesting level
  const failures = [];
  const output = new Map(); // file -> its output lines (only the last OUTPUT_LINES kept)
  const cut = new Set(); // files whose output was longer
  const totals = {};
  let through = 0; // tests (not suites) that failed only through their subtests
  const own = { tests: 0, suites: 0, pass: 0, fail: 0, cancelled: 0, skipped: 0, todo: 0 };

  const keep = (file, text) => {
    const key = rel(file);
    const lines = output.get(key) ?? [];
    lines.push(...text.replace(/\r?\n$/, "").split(/\r?\n/));
    if (lines.length > OUTPUT_LINES) { lines.splice(0, lines.length - OUTPUT_LINES); cut.add(key); }
    output.set(key, lines);
  };

  for await (const { type, data } of source) {
    if (type === "test:start") {
      const s = stacks.get(data.file) ?? [];
      s.length = data.nesting;
      s[data.nesting] = data.name;
      stacks.set(data.file, s);
    } else if (type === "test:pass" || type === "test:fail") {
      const d = data.details ?? {};
      const isSuite = d.type === "suite";
      if (isSuite) own.suites++;
      else {
        own.tests++;
        if (data.skip !== undefined) own.skipped++;
        else if (data.todo !== undefined) own.todo++;
        else if (type === "test:pass") own.pass++;
        else if (d.error?.failureType === "cancelledByParent") own.cancelled++;
        else own.fail++;
      }
      if (type !== "test:fail" || data.todo !== undefined) continue;
      // A suite or test that failed only because a test in it failed adds
      // nothing (a test is still in Node's count: see "through" below).
      if (d.error?.failureType === "subtestsFailed") { if (!isSuite) through++; continue; }
      const names = [...(stacks.get(data.file) ?? []).slice(0, data.nesting), data.name].filter((n) => n != null);
      const error = describeError(d.error);
      let file = rel(data.file);
      const where = data.file ? `${file}:${data.line ?? 0}:${data.column ?? 0}` : "";
      const owner = file.endsWith(".test.mjs") ? "" : testFileIn(error);
      if (owner) file = owner;
      failures.push({ file });
      // Each failure is printed when it comes, so a run that is stopped
      // (a time limit, Ctrl+C) still shows the failures before it.
      if (failures.length === 1) yield "\n✖ failing tests:\n";
      yield `\n${where ? `test at ${where}\n` : ""}✖ ${names.join(" › ")}${d.duration_ms != null ? ` (${(+d.duration_ms).toFixed(3)}ms)` : ""}\n`;
      if (owner) yield `  in ${owner}\n`;
      if (error) yield `${indent(error)}\n`;
    } else if (type === "test:stdout" || type === "test:stderr") {
      keep(data.file, String(data.message));
    } else if (type === "test:diagnostic") {
      const m = /^(\w+) ([\d.]+)$/.exec(String(data.message));
      // The runner's own totals name no file.
      if (!data.file && m && TOTALS.includes(m[1])) totals[m[1]] = m[2];
      // A file's diagnostics (an error thrown after its tests ended, a
      // test's t.diagnostic()) join its output: shown only when it failed.
      else if (data.file) keep(data.file, `ℹ ${data.message}`);
    }
  }

  if (failures.length) {
    if (through) yield `\n(${through} more ${through === 1 ? "test" : "tests"} failed only through ${through === 1 ? "its" : "their"} subtests above; ℹ fail counts ${through === 1 ? "it" : "them"} too)\n`;
    const shown = new Set();
    for (const f of failures) {
      const lines = output.get(f.file);
      if (!f.file || shown.has(f.file) || !lines?.length) continue;
      shown.add(f.file);
      yield `\noutput of ${f.file}${cut.has(f.file) ? ` (its last ${OUTPUT_LINES} lines)` : ""}:\n${indent(lines.join("\n"), "  | ")}\n`;
    }
    yield "\n";
  }
  // The runner's totals when it gave them (it counts files that failed to
  // load too), else this reporter's own count.
  for (const k of TOTALS) {
    const v = totals[k] ?? own[k];
    if (v !== undefined) yield `ℹ ${k} ${v}\n`;
  }
}
