// The pre-push hook (tools/pre-push) and the privacy check it runs
// (tools/privacy-check.sh --commit), on throwaway repositories in a temp
// folder: the hook's ranges (with a stand-in check that prints its
// arguments), then the real check on leaks it must block. The private words
// are FAKE ones written to the temp repository's own .privacy-local; the
// leaks are built at run time so this file itself stays clean. Needs bash:
// Git for Windows' bash on Windows; skipped when there is none.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const HOOK = path.join(ROOT, "tools", "pre-push");
const CHECK = path.join(ROOT, "tools", "privacy-check.sh");

function findBash() {
  if (process.platform !== "win32") return "bash";
  try {
    // <Git>/mingw64/libexec/git-core -> <Git>/usr/bin/bash.exe (not the WSL bash in System32)
    const exec = execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim();
    const b = path.resolve(exec, "..", "..", "..", "usr", "bin", "bash.exe");
    return fs.existsSync(b) ? b : null;
  } catch { return null; }
}
const BASH = findBash();
const skip = BASH ? false : "no bash found";

// Fake private words and leaks (never real ones).
const WORD = "zarnokwip", CSWORD = "Quiblemoor";
const LOCAL = `# fake words for the test\n${WORD}\ncs:${CSWORD}\n`;
const IP = ["192", "168", "5", "9"].join(".");
const BADMAIL = ["pat", "mailbox.test"].join("@");
const NOREPLY = "1234+tester@users.noreply.github.com";
const Z = "0".repeat(40);

// A clean environment: no global or system git config (no hooks path, no
// signing), noreply identities, and none of the check's switches.
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "sf-prepush-"));
after(() => fs.rmSync(TMP, { recursive: true, force: true }));
const EMPTY_CONFIG = path.join(TMP, "empty.gitconfig");
fs.writeFileSync(EMPTY_CONFIG, "");
function baseEnv(extra = {}) {
  const env = {};
  for (const [k, v] of Object.entries(process.env)) if (!/^(SF_|GIT_)/.test(k)) env[k] = v;
  const pathKey = Object.keys(env).find((k) => k.toLowerCase() === "path") || "PATH";
  if (BASH && BASH !== "bash") env[pathKey] = path.dirname(BASH) + path.delimiter + env[pathKey];
  return {
    ...env,
    GIT_CONFIG_GLOBAL: EMPTY_CONFIG, GIT_CONFIG_NOSYSTEM: "1", GIT_TERMINAL_PROMPT: "0",
    GIT_AUTHOR_NAME: "Test Person", GIT_AUTHOR_EMAIL: NOREPLY,
    GIT_COMMITTER_NAME: "Test Person", GIT_COMMITTER_EMAIL: NOREPLY,
    ...extra,
  };
}

let n = 0;
// A repository with the hook and the check (or a stand-in) in tools/ (not
// committed), one commit on main and a remote-tracking origin/main there.
function repo({ local = LOCAL, stub = false } = {}) {
  const dir = path.join(TMP, `r${++n}`);
  fs.mkdirSync(path.join(dir, "tools"), { recursive: true });
  const lf = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
  fs.writeFileSync(path.join(dir, "tools", "pre-push"), lf(HOOK));
  fs.writeFileSync(path.join(dir, "tools", "privacy-check.sh"),
    stub ? "#!/bin/bash\necho \"check $*\"\n" : lf(CHECK));
  if (local !== null) fs.writeFileSync(path.join(dir, ".privacy-local"), local);
  const r = {
    dir,
    git: (args, extra) => execFileSync("git", args, { cwd: dir, encoding: "utf8", env: baseEnv(extra) }).trim(),
    write: (f, text) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), text); },
    commit(f, text, msg = "change", extra) {
      if (text === null) r.git(["rm", "-q", f]); else { r.write(f, text); r.git(["add", "--", f]); }
      r.git(["commit", "-q", "-m", msg], extra);
      return r.git(["rev-parse", "HEAD"]);
    },
    // runs the hook as git would: remote name and URL as arguments, the refs on stdin
    push(stdin, extra) {
      const p = spawnSync(BASH, [path.join(dir, "tools", "pre-push"), "origin", "file:///nowhere"],
        { cwd: dir, input: stdin, encoding: "utf8", env: baseEnv(extra) });
      return { status: p.status, out: p.stdout + p.stderr, checks: p.stdout.split("\n").filter((l) => l.startsWith("check ")) };
    },
  };
  r.git(["init", "-q", "-b", "main"]);
  r.base = r.commit("README.md", "a clean start\n", "start");
  r.git(["update-ref", "refs/remotes/origin/main", r.base]);
  r.git(["update-ref", "refs/remotes/other/main", r.base]);
  return r;
}
const branch = (r, sha, name = "main") => `refs/heads/${name} ${sha} refs/heads/${name} ${r.base}\n`;
const blocked = (p) => { assert.equal(p.status, 1, p.out); assert.match(p.out, /BLOCKED/); };

// ---- the hook's ranges (stand-in check) ----

test("an existing remote branch: the new commits since the remote sha, and the ref names", { skip }, () => {
  const r = repo({ stub: true });
  const head = r.commit("a.txt", "x\n");
  const p = r.push(branch(r, head));
  assert.equal(p.status, 0);
  assert.deepEqual(p.checks, [`check --commit ${head} --range ${r.base}..${head} --ref refs/heads/main --ref refs/heads/main`]);
});

test("a new branch, or a remote sha not known here: every commit not on that remote's refs", { skip }, () => {
  const r = repo({ stub: true });
  const head = r.commit("a.txt", "x\n");
  const unknown = "1234567".repeat(5) + "89abc";
  const p = r.push(`refs/heads/x ${head} refs/heads/test/new ${Z}\nrefs/heads/y ${head} refs/heads/test/y ${unknown}\n`);
  assert.deepEqual(p.checks, [
    `check --commit ${head} --range ${head} --not --remotes=origin --ref refs/heads/x --ref refs/heads/test/new`,
    `check --commit ${head} --range ${head} --not --remotes=origin --ref refs/heads/y --ref refs/heads/test/y`,
  ]);
});

test("a deletion is not checked; empty input passes", { skip }, () => {
  const r = repo({ stub: true });
  const p = r.push(`(delete) ${Z} refs/heads/test/old ${r.base}\n`);
  assert.equal(p.status, 0);
  assert.deepEqual(p.checks, []);
  assert.match(p.out, /refs\/heads\/test\/old deleted/);
  assert.equal(r.push("").status, 0);
});

test("the hook has no switch that turns it off", () => {
  const text = fs.readFileSync(HOOK, "utf8");
  assert.ok(!/SF_PRE_PUSH_DRY|DRY/.test(text));
});

// ---- the real check ----

test("a clean push passes", { skip }, () => {
  const r = repo();
  r.commit("src/a.js", "export const a = 1;\n", "Add a");
  const head = r.commit("src/b.js", "export const b = 2;\n", "Add b", { GIT_COMMITTER_EMAIL: "noreply@github.com" });
  const p = r.push(branch(r, head));
  assert.equal(p.status, 0, p.out);
  assert.match(p.out, /2 new commits, 2 added lines/);
});

test("a leak added and removed again within the pushed range is blocked", { skip }, () => {
  for (const leak of [`host ${WORD} here`, `server ${IP} here`, `ask ${BADMAIL}`]) {
    const r = repo();
    r.commit("notes.txt", `${leak}\n`, "Notes");
    const head = r.commit("notes.txt", null, "Remove the notes");
    const p = r.push(branch(r, head));
    blocked(p);
    assert.match(p.out, /added in [0-9a-f]{10} notes\.txt: /);
  }
});

test("a leak on a merged side branch is blocked", { skip }, () => {
  const r = repo();
  r.git(["checkout", "-q", "-b", "side"]);
  r.commit("side.txt", `the ${CSWORD} device\n`, "Side work");
  r.commit("side.txt", "nothing\n", "Side work, cleaned");
  r.git(["checkout", "-q", "main"]);
  r.commit("main.txt", "main work\n", "Main work");
  r.git(["merge", "-q", "--no-ff", "-m", "Merge side", "side"]);
  const p = r.push(branch(r, r.git(["rev-parse", "HEAD"])));
  blocked(p);
  assert.match(p.out, /added in [0-9a-f]{10} side\.txt: /);
  // cs: matches the case exactly
  const r2 = repo();
  const p2 = r2.push(branch(r2, r2.commit("x.txt", `the ${CSWORD.toLowerCase()} device\n`)));
  assert.equal(p2.status, 0, p2.out);
});

test("an invalid pattern in .privacy-local blocks, naming its line, not the pattern", { skip }, () => {
  const bad = "badpat[(";
  const r = repo({ local: `${WORD}\n# comment\n${bad}\n` });
  const p = r.push(branch(r, r.commit("a.txt", "clean\n")));
  assert.equal(p.status, 1, p.out);
  assert.match(p.out, /line 3 of \.privacy-local is not a valid extended regular expression/);
  assert.match(p.out, /could not run/);
  assert.ok(!p.out.includes(bad), "the pattern itself is not printed");
});

test("the last line of .privacy-local counts without a final newline", { skip }, () => {
  const r = repo({ local: `firstword\n${WORD}` });
  const p = r.push(branch(r, r.commit("a.txt", `a ${WORD}\n`)));
  blocked(p);
});

test("an annotated tag: its message and its tagger are checked", { skip }, () => {
  const r = repo();
  const tag = (name, msg, extra) => {
    r.git(["tag", "-a", name, "-m", msg, r.base], extra);
    return `refs/tags/${name} ${r.git(["rev-parse", name])} refs/tags/${name} ${Z}\n`;
  };
  assert.equal(r.push(tag("v1", "Release one")).status, 0);
  const p1 = r.push(tag("v2", `Release for ${WORD}`));
  blocked(p1);
  assert.match(p1.out, /tag message v2: /);
  const p2 = r.push(tag("v3", "Release three", { GIT_COMMITTER_EMAIL: BADMAIL }));
  blocked(p2);
  assert.match(p2.out, /e-mail of the tagger of tag v3/);
  const p3 = r.push(tag("v4", "Release four", { GIT_COMMITTER_NAME: `${WORD} Smith` }));
  blocked(p3);
  assert.match(p3.out, /tagger of tag v4: /);
});

test("a missing .privacy-local blocks, unless SF_PRIVACY_NO_LOCAL=1", { skip }, () => {
  const r = repo({ local: null });
  const head = r.commit("a.txt", "clean\n");
  const p = r.push(branch(r, head));
  assert.equal(p.status, 1, p.out);
  assert.match(p.out, /no \.privacy-local/);
  assert.match(p.out, /SF_PRIVACY_NO_LOCAL=1/);
  assert.equal(r.push(branch(r, head), { SF_PRIVACY_NO_LOCAL: "1" }).status, 0);
});

test("a linked worktree uses the main worktree's .privacy-local", { skip }, () => {
  const r = repo();
  const wt = path.join(TMP, `wt${n}`);
  r.git(["worktree", "add", "-q", wt, "-b", "wt"]);
  fs.cpSync(path.join(r.dir, "tools"), path.join(wt, "tools"), { recursive: true });
  const w = (args) => execFileSync("git", args, { cwd: wt, encoding: "utf8", env: baseEnv() }).trim();
  fs.writeFileSync(path.join(wt, "a.txt"), `a ${WORD}\n`);
  w(["add", "a.txt"]); w(["commit", "-q", "-m", "wt"]);
  const head = w(["rev-parse", "HEAD"]);
  const p = spawnSync(BASH, [path.join(wt, "tools", "pre-push"), "origin"], { cwd: wt, input: branch(r, head), encoding: "utf8", env: baseEnv() });
  assert.equal(p.status, 1, p.stdout + p.stderr);
  assert.ok(!(p.stdout + p.stderr).includes("no .privacy-local"));
});

test("own words in a file path, an author name and a ref name are blocked", { skip }, () => {
  const r1 = repo();
  const p1 = r1.push(branch(r1, r1.commit(`docs/${WORD}-notes.txt`, "clean\n")));
  blocked(p1);
  assert.match(p1.out, /path in [0-9a-f]{10}: docs\//);
  const r2 = repo();
  const p2 = r2.push(branch(r2, r2.commit("a.txt", "clean\n", "change", { GIT_AUTHOR_NAME: `Ana ${WORD}` })));
  blocked(p2);
  assert.match(p2.out, /author of [0-9a-f]{10}: /);
  const r3 = repo();
  const p3 = r3.push(branch(r3, r3.commit("a.txt", "clean\n"), `fix-${WORD}`));
  blocked(p3);
  assert.match(p3.out, /ref name: refs\/heads\/fix-/);
});

test("e-mails: noreply@github.com is allowed, any other non-noreply address blocks", { skip }, () => {
  const r = repo();
  const p = r.push(branch(r, r.commit("a.txt", "clean\n", "change", { GIT_AUTHOR_EMAIL: BADMAIL })));
  blocked(p);
  assert.match(p.out, /e-mail in [0-9a-f]{10}: /);
});

test("CRLF-free and installable: the hook starts with a bash shebang and has no CR", () => {
  const text = fs.readFileSync(HOOK, "utf8");
  assert.ok(text.startsWith("#!/bin/bash\n"));
  assert.ok(!text.includes("\r"));
});
