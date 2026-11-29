// The pre-push hook (tools/pre-push): how it reads git's stdin and which
// privacy checks it runs, in its dry mode (SF_PRE_PUSH_DRY=1: it prints the
// checks instead of running them). Needs bash: Git for Windows' bash on
// Windows; skipped when there is none.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const HOOK = path.join(ROOT, "tools", "pre-push");
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8" }).trim();

function findBash() {
  if (process.platform !== "win32") return "bash";
  try {
    // <Git>/mingw64/libexec/git-core -> <Git>/usr/bin/bash.exe (not the WSL bash in System32)
    const b = path.resolve(git("--exec-path"), "..", "..", "..", "usr", "bin", "bash.exe");
    return fs.existsSync(b) ? b : null;
  } catch { return null; }
}
const BASH = findBash();
let HEAD = null;
try { HEAD = git("rev-parse", "HEAD"); } catch { /* not a git checkout */ }
const skip = !BASH ? "no bash found" : !HEAD ? "not a git checkout" : false;

const run = (stdin) => {
  const r = spawnSync(BASH, [HOOK], { cwd: ROOT, input: stdin, encoding: "utf8", env: { ...process.env, SF_PRE_PUSH_DRY: "1" } });
  return { status: r.status, checks: r.stdout.split("\n").filter((l) => l.startsWith("check ")), out: r.stdout };
};
const Z = "0".repeat(40), UNKNOWN = "1234567".repeat(5) + "89abc";

test("an existing remote branch: the new commits since the remote sha", { skip }, () => {
  const r = run(`refs/heads/x ${HEAD} refs/heads/test/x ${HEAD}\n`);
  assert.equal(r.status, 0);
  assert.deepEqual(r.checks, [`check --commit ${HEAD} --range ${HEAD}..${HEAD}`]);
});

test("a new branch, or a remote sha not known here: every commit not on a remote ref", { skip }, () => {
  const r = run(`refs/heads/x ${HEAD} refs/heads/test/new ${Z}\nrefs/heads/y ${HEAD} refs/heads/test/y ${UNKNOWN}\n`);
  assert.deepEqual(r.checks, [`check --commit ${HEAD} --range ${HEAD} --not --remotes`, `check --commit ${HEAD} --range ${HEAD} --not --remotes`]);
});

test("a deletion is not checked; empty input passes", { skip }, () => {
  const r = run(`(delete) ${Z} refs/heads/test/old ${HEAD}\n`);
  assert.equal(r.status, 0);
  assert.deepEqual(r.checks, []);
  assert.match(r.out, /refs\/heads\/test\/old deleted/);
  assert.equal(run("").status, 0);
});

test("CRLF-free and installable: the hook starts with a bash shebang and has no CR", () => {
  const text = fs.readFileSync(HOOK, "utf8");
  assert.ok(text.startsWith("#!/bin/bash\n"));
  assert.ok(!text.includes("\r"));
});
