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
import zlib from "node:zlib";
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
function repo({ local = LOCAL, stub = false, first = "a clean start\n", check = (t) => t } = {}) {
  const dir = path.join(TMP, `r${++n}`);
  fs.mkdirSync(path.join(dir, "tools"), { recursive: true });
  const lf = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
  fs.writeFileSync(path.join(dir, "tools", "pre-push"), lf(HOOK));
  fs.writeFileSync(path.join(dir, "tools", "privacy-check.sh"),
    stub ? "#!/bin/bash\necho \"check $*\"\n" : check(lf(CHECK)));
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
    push(stdin, extra, remote = "origin") {
      const p = spawnSync(BASH, [path.join(dir, "tools", "pre-push"), remote, "file:///nowhere"],
        { cwd: dir, input: stdin, encoding: "utf8", env: baseEnv(extra) });
      return { status: p.status, out: p.stdout + p.stderr, checks: p.stdout.split("\n").filter((l) => l.startsWith("check ")) };
    },
  };
  r.git(["init", "-q", "-b", "main"]);
  r.base = r.commit("README.md", first, "start");
  r.git(["update-ref", "refs/remotes/origin/main", r.base]);
  r.git(["update-ref", "refs/remotes/other/main", r.base]);
  return r;
}
const branch = (r, sha, name = "main") => `refs/heads/${name} ${sha} refs/heads/${name} ${r.base}\n`;
// blocked: the check ran and found something (exit 1); crashed: the check
// could not run (exit 2), which blocks the push too but is not a finding
const blocked = (p) => { assert.equal(p.status, 1, p.out); assert.match(p.out, /BLOCKED/); assert.doesNotMatch(p.out, /could not run/, p.out); };
const crashed = (p, re) => { assert.equal(p.status, 1, p.out); assert.match(p.out, /could not run \(exit 2\)/, p.out); if (re) assert.match(p.out, re); };

// ---- the hook's ranges (stand-in check) ----

test("an existing remote branch: the new commits since the remote sha, and the ref names", { skip }, () => {
  const r = repo({ stub: true });
  const head = r.commit("a.txt", "x\n");
  const p = r.push(branch(r, head));
  assert.equal(p.status, 0);
  assert.deepEqual(p.checks, [`check --commit ${head} --rev ${r.base}..${head} --ref refs/heads/main --ref refs/heads/main`]);
});

test("a new branch, or a remote sha not known here: every commit not on that remote's refs", { skip }, () => {
  const r = repo({ stub: true });
  const head = r.commit("a.txt", "x\n");
  const unknown = "1234567".repeat(5) + "89abc";
  const p = r.push(`refs/heads/x ${head} refs/heads/test/new ${Z}\nrefs/heads/y ${head} refs/heads/test/y ${unknown}\n`);
  assert.deepEqual(p.checks, [
    `check --commit ${head} --rev ${head} --rev --not --rev --remotes=origin --ref refs/heads/x --ref refs/heads/test/new`,
    `check --commit ${head} --rev ${head} --rev --not --rev --remotes=origin --ref refs/heads/y --ref refs/heads/test/y`,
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
  assert.match(p.out, /e-mail of the author of [0-9a-f]{10}: /);
});

// ---- the hook's input and output ----

test("the last input line counts without a newline; a URL remote is never printed and checks the whole history", { skip }, () => {
  const r = repo({ stub: true });
  const head = r.commit("a.txt", "x\n");
  const p1 = r.push(`refs/heads/main ${head} refs/heads/main ${r.base}`);
  assert.deepEqual(p1.checks, [`check --commit ${head} --rev ${r.base}..${head} --ref refs/heads/main --ref refs/heads/main`]);
  const url = `https://${["someone:hunter2pw", "git.test"].join("@")}/a b`;
  const p2 = r.push(`refs/heads/x ${head} refs/heads/x ${Z}\n`, {}, url);
  assert.deepEqual(p2.checks, [`check --commit ${head} --rev ${head} --ref refs/heads/x --ref refs/heads/x`]);
  assert.ok(!p2.out.replace(/^check .*$/m, "").includes("hunter2pw"), p2.out);
});

// ---- what the real check reads ----

test("a leak only in a merge commit is blocked", { skip }, () => {
  const r = repo();
  r.git(["checkout", "-q", "-b", "side"]);
  r.commit("side.txt", "side\n", "Side");
  r.git(["checkout", "-q", "main"]);
  r.commit("main.txt", "main\n", "Main");
  r.git(["merge", "-q", "--no-ff", "--no-commit", "side"]);
  r.commit("merge.txt", `at ${IP}\n`, "Merge side");
  const head = r.commit("merge.txt", null, "Remove");
  const p = r.push(branch(r, head));
  blocked(p);
  assert.match(p.out, /added in [0-9a-f]{10} merge\.txt: /);
});

test("a leak in the root commit is blocked, whatever log.showRoot says", { skip }, () => {
  const r = repo({ first: `${WORD}\n` });
  const head = r.commit("README.md", "clean\n", "Clean");
  const noRoot = { GIT_CONFIG_COUNT: "1", GIT_CONFIG_KEY_0: "log.showRoot", GIT_CONFIG_VALUE_0: "false" };
  const p = r.push(`refs/heads/main ${head} refs/heads/main ${Z}\n`, noRoot, "elsewhere");
  blocked(p);
  assert.match(p.out, /added in [0-9a-f]{10} README\.md: /);
});

test("an empty range still checks the tree of the pushed commit", { skip }, () => {
  const r = repo();
  const head = r.commit("notes.txt", `${WORD}\n`);
  r.git(["update-ref", "refs/remotes/origin/main", head]);
  const p = r.push(`refs/heads/test/x ${head} refs/heads/test/x ${Z}\n`);
  blocked(p);
  assert.match(p.out, /0 new commits/);
  assert.match(p.out, /^notes\.txt:1:/m);
});

test("a tag of a tag: the inner tag's message is checked", { skip }, () => {
  const r = repo();
  r.git(["tag", "-a", "inner", "-m", `For ${WORD}`, r.base]);
  r.git(["-c", "advice.nestedTag=false", "tag", "-a", "outer", "-m", "Outer", "inner"]);
  const p = r.push(`refs/tags/outer ${r.git(["rev-parse", "outer"])} refs/tags/outer ${Z}\n`);
  blocked(p);
  assert.match(p.out, /tag message inner: /);
});

test("messages: own words and the line rules", { skip }, () => {
  for (const [msg, re] of [[`Fix for ${WORD}`, /message [0-9a-f]{10}: Fix/], [`Moved to ${IP}`, /message [0-9a-f]{10}: Moved/]]) {
    const r = repo();
    const p = r.push(branch(r, r.commit("a.txt", "clean\n", msg)));
    blocked(p);
    assert.match(p.out, re);
  }
});

// main merged into a branch brings main's merge commits into the pushed range
test("merged-name: passes one exact name, only as the author or committer of a merge already on origin/main", { skip }, () => {
  const NAME = `Ana ${WORD}`, by = (name) => ({ GIT_AUTHOR_NAME: name, GIT_COMMITTER_NAME: name });
  // a side branch, a merge made under `name`, and the check of the range
  function run({ local = `${LOCAL}merged-name:${NAME}\n`, name = NAME, onMain = true, merge = true, msg = "merge", after }) {
    const r = repo({ local });
    r.git(["checkout", "-q", "-b", "side"]);
    r.commit("side.txt", "clean\n");
    r.git(["checkout", "-q", "main"]);
    r.commit("main.txt", "clean\n");
    if (merge) r.git(["merge", "-q", "--no-ff", "-m", msg, "side"], by(name)); else r.commit("b.txt", "clean\n", msg, by(name));
    if (onMain) r.git(["update-ref", "refs/remotes/origin/main", "HEAD"]);
    return r.push(branch(r, after ? after(r) : r.git(["rev-parse", "HEAD"]), "x"));
  }
  const ok = run({});
  assert.equal(ok.status, 0, ok.out);
  // without the line; a merge not on origin/main yet; an ordinary commit on it; another name, or the name in other letters or with more around it
  for (const o of [{ local: LOCAL }, { onMain: false }, { merge: false }, { name: `Eve ${WORD}` }, { name: NAME.toUpperCase() }, { name: `${NAME} Jr` }]) {
    const p = run(o);
    blocked(p);
    assert.match(p.out, /author of [0-9a-f]{10}: /);
    assert.match(p.out, /committer of [0-9a-f]{10}: /);
  }
  // everything else stays checked: the merge's message, a file, a new commit's author
  blocked(run({ msg: `merge for ${NAME}` }));
  blocked(run({ after: (r) => r.commit("c.txt", `${NAME}\n`) }));
  blocked(run({ after: (r) => r.commit("c.txt", "clean\n", "change", by(NAME)) }));
});

test("merged-name: without a name stops the check", { skip }, () => {
  for (const l of ["merged-name:", "merged-name: Ana"]) {
    const r = repo({ local: `${LOCAL}${l}\n` });
    crashed(r.push(branch(r, r.commit("a.txt", "clean\n"))), /line 4 of \.privacy-local/);
  }
});

test("the committer's name and e-mail are checked", { skip }, () => {
  const r1 = repo();
  const p1 = r1.push(branch(r1, r1.commit("a.txt", "clean\n", "change", { GIT_COMMITTER_NAME: `Ana ${WORD}` })));
  blocked(p1);
  assert.match(p1.out, /committer of [0-9a-f]{10}: /);
  const r2 = repo();
  const p2 = r2.push(branch(r2, r2.commit("a.txt", "clean\n", "change", { GIT_COMMITTER_EMAIL: BADMAIL })));
  blocked(p2);
  assert.match(p2.out, /e-mail of the committer of [0-9a-f]{10}: /);
});

test("file names: a .env in the tree, a .map added and removed again", { skip }, () => {
  const r1 = repo();
  const p1 = r1.push(branch(r1, r1.commit("config/.env", "A=1\n")));
  blocked(p1);
  assert.match(p1.out, /path in [0-9a-f]{10}: config\/\.env/);
  const r2 = repo();
  r2.commit("app.js.map", "{}\n");
  const p2 = r2.push(branch(r2, r2.commit("app.js.map", null)));
  blocked(p2);
  assert.match(p2.out, /path in [0-9a-f]{10}: app\.js\.map/);
});

test(".privacy-local: CRLF and a byte-order mark work; NUL, UTF-16, CR-only and stray blanks stop the check", { skip }, () => {
  const r = repo({ local: `﻿${WORD}\r\ncs:${CSWORD}  \r\n` });
  blocked(r.push(branch(r, r.commit("a.txt", `a ${WORD.toUpperCase()}\n`))));
  const r2 = repo({ local: `﻿first\r\ncs:${CSWORD}\r\n` });
  blocked(r2.push(branch(r2, r2.commit("a.txt", `a ${CSWORD}\n`))));
  for (const [local, re] of [
    [Buffer.from(`${WORD}\n`, "utf16le"), /contains NUL bytes/],
    [Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(`${WORD}\n`, "utf16le")]), /is UTF-16/],
    [`first\r${WORD}\r`, /line 1 of \.privacy-local contains a carriage return/],
    [`first\n ${WORD}\n`, /line 2 of \.privacy-local starts with a blank/],
  ]) {
    const r3 = repo({ local });
    const p = r3.push(branch(r3, r3.commit("a.txt", "clean\n")));
    assert.equal(p.status, 1, p.out);
    assert.match(p.out, re);
    assert.match(p.out, /could not run \(exit 2\)/);
  }
});

test("a non-ASCII word matches without regard to case", { skip }, () => {
  const r = repo({ local: "žarnöq\n" });
  blocked(r.push(branch(r, r.commit("a.txt", "the ŽARNÖQ box\n"))));
});

test("UTF-16 text is decoded and checked; other binary files block unless approved for the push", { skip }, () => {
  const utf16 = (s, bom) => Buffer.concat([Buffer.from(bom ? [0xff, 0xfe] : []), Buffer.from(s, "utf16le")]);
  for (const bom of [true, false]) {
    const r = repo();
    const p = r.push(branch(r, r.commit("notes.txt", utf16(`see ${WORD}\r\n`, bom))));
    blocked(p);
    assert.match(p.out, /UTF-16 text of notes\.txt .*: see/);
  }
  const bin = Buffer.from([0, 1, 2, 3, 0, 255, 0]);
  const r = repo();
  const head = r.commit("data/blob.bin", bin);
  const p = r.push(branch(r, head));
  blocked(p);
  assert.match(p.out, /binary file: data\/blob\.bin .*inspect this file and get the maintainer's approval/);
  assert.equal(r.push(branch(r, head), { SF_PRIVACY_ALLOW_BINARY: "other.bin data/blob.bin" }).status, 0);
  // a NUL byte does not hide a word from the added lines
  const r2 = repo();
  const p2 = r2.push(branch(r2, r2.commit("data/x.bin", Buffer.concat([bin, Buffer.from(`\n${WORD}\n`)]))));
  assert.match(p2.out, /added in [0-9a-f]{10} data\/x\.bin: /);
});

// a minimal PNG with the given extra chunks
function png(chunks = [], size = 1) {
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(body) >>> 0);
    return Buffer.concat([len, body, crc]);
  };
  const ihdr = Buffer.from([0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0]);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr),
    ...chunks.map(([t, d]) => chunk(t, Buffer.from(d, "latin1"))),
    chunk("IDAT", zlib.deflateSync(Buffer.from([0, 0]))), chunk("IEND", Buffer.alloc(0))]);
}

// the images in docs/images and the sprites: only the chunks that draw the
// picture; everything else (text, metadata, comments) blocks
test("a PNG may hold only IHDR, PLTE, tRNS, IDAT and IEND: text, compressed text and metadata chunks block", { skip }, () => {
  const r1 = repo();
  assert.equal(r1.push(branch(r1, r1.commit("docs/images/a.png", png([["PLTE", "\0\0\0"], ["tRNS", "\0"]])))).status, 0);
  for (const [type, data] of [["tEXt", "Software\0painter"], ["zTXt", "Author\0\0" + zlib.deflateSync(Buffer.from(WORD)).toString("latin1")],
    ["iTXt", "Author\x00\x01\x00\x00\x00" + zlib.deflateSync(Buffer.from(WORD)).toString("latin1")], ["caBX", "made by some tool"], ["eXIf", "MM\0*"]]) {
    const r = repo();
    const p = r.push(branch(r, r.commit("docs/images/a.png", png([[type, data]]))));
    blocked(p);
    assert.match(p.out, new RegExp(`image docs/images/a\\.png .*a ${type} chunk \\(only IHDR, PLTE, tRNS, IDAT and IEND`), type);
  }
  const r3 = repo();
  const p3 = r3.push(branch(r3, r3.commit("docs/images/b.png", "not an image\n")));
  blocked(p3);
  assert.match(p3.out, /image docs\/images\/b\.png .*not a PNG file/);
  // truncated: cut inside the IDAT chunk, or without its IEND chunk
  const whole = png();
  for (const [cut, re] of [[whole.length - 16, /truncated/], [whole.length - 12, /truncated \(no IEND chunk\)/]]) {
    const r = repo();
    const p = r.push(branch(r, r.commit("docs/images/c.png", whole.subarray(0, cut))));
    blocked(p);
    assert.match(p.out, new RegExp(`image docs/images/c\\.png .*${re.source}`));
  }
  const r4 = repo();
  const p4 = r4.push(branch(r4, r4.commit("docs/images/d.png", Buffer.concat([whole, Buffer.from("extra")]))));
  blocked(p4);
  assert.match(p4.out, /data after the end of the image/);
});

// a GIF of w x h with the given extension blocks (label, first sub-block,
// raw bytes after it) before one
// frame [x, y, fw, fh]
function gif(w, h, { ext = [], frame = [0, 0, w, h], trailer = true } = {}) {
  const u16 = (v) => [v & 255, v >> 8];
  const bytes = [...Buffer.from("GIF89a", "latin1"), ...u16(w), ...u16(h), 0x80, 0, 0, 0, 0, 0, 255, 255, 255];
  for (const [label, data, tail = []] of ext) bytes.push(0x21, label, data.length, ...data, ...tail, 0);
  const [x, y, fw, fh] = frame;
  bytes.push(0x2c, ...u16(x), ...u16(y), ...u16(fw), ...u16(fh), 0, 2, 2, 0x4c, 0x01, 0);
  if (trailer) bytes.push(0x3b);
  return Buffer.from(bytes);
}
const NETSCAPE = [...Buffer.from("NETSCAPE2.0", "latin1")], LOOP = [3, 1, 0, 0];

test("a sprite of at most 128x128 passes elsewhere; a larger image, a frame outside it or a GIF comment blocks", { skip }, () => {
  const r1 = repo();
  assert.equal(r1.push(branch(r1, r1.commit("src/sprites/cat.png", png([], 16)))).status, 0);
  const r2 = repo();
  const p2 = r2.push(branch(r2, r2.commit("src/sprites/big.png", png([], 200))));
  blocked(p2);
  assert.match(p2.out, /image src\/sprites\/big\.png .*200x200 pixels.*inspect this file/);
  // a GIF with a graphic control extension and the looping extension passes
  const ok = gif(16, 16, { ext: [[0xf9, [0, 10, 0, 0]], [0xff, NETSCAPE, LOOP]] });
  const r3 = repo();
  assert.equal(r3.push(branch(r3, r3.commit("src/sprites/cat.gif", ok))).status, 0, "a clean GIF");
  for (const [name, data, re] of [
    ["big", gif(200, 16), /200x16 pixels, larger than a 128x128 sprite/],
    ["frame", gif(16, 16, { frame: [0, 0, 400, 400] }), /a frame of 400x400 at 0,0, outside its 16x16 size/],
    ["shifted", gif(16, 16, { frame: [10, 10, 16, 16] }), /a frame of 16x16 at 10,10, outside its 16x16 size/],
    ["comment", gif(16, 16, { ext: [[0xfe, [...Buffer.from(`by ${WORD}`)]]] }), /an extension block of type 254/],
    ["xmp", gif(16, 16, { ext: [[0xff, [...Buffer.from("XMP DataXMP")]]] }), /an extension block of type 255/],
    ["cut", gif(16, 16, { trailer: false }), /truncated \(no trailer\)/],
  ]) {
    const r = repo();
    const p = r.push(branch(r, r.commit(`src/sprites/${name}.gif`, data)));
    blocked(p);
    assert.match(p.out, new RegExp(`image src/sprites/${name}\\.gif .*${re.source}`), name);
  }
});

// an animated WebP of w x h: VP8X, ANIM, then one ANMF frame [x, y, fw, fh]
// holding the given sub-chunks, then any extra top-level chunks
function webp(w, h, { frame = [0, 0, w, h], sub = [["VP8 ", "frame data"]], extra = [], flags = 0x12 } = {}) {
  const u24 = (v) => [v & 255, (v >> 8) & 255, v >> 16];
  const chunk = (type, data) => {
    const b = Buffer.from(data);
    const head = Buffer.alloc(8); head.write(type, 0, "latin1"); head.writeUInt32LE(b.length, 4);
    return Buffer.concat([head, b, Buffer.alloc(b.length % 2)]);
  };
  const [x, y, fw, fh] = frame;
  const anmf = Buffer.concat([Buffer.from([...u24(x / 2), ...u24(y / 2), ...u24(fw - 1), ...u24(fh - 1), 100, 0, 0, 0]),
    ...sub.map(([t, d]) => chunk(t, d))]);
  const body = Buffer.concat([Buffer.from("WEBP", "latin1"), chunk("VP8X", [flags, 0, 0, 0, ...u24(w - 1), ...u24(h - 1)]),
    chunk("ANIM", [0, 0, 0, 0, 0, 0]), chunk("ANMF", anmf), ...extra.map(([t, d]) => chunk(t, d))]);
  const head = Buffer.alloc(8); head.write("RIFF", 0, "latin1"); head.writeUInt32LE(body.length, 4);
  return Buffer.concat([head, body]);
}

test("a README WebP: a new or changed one needs approval, and only the chunks that draw it pass even then", { skip }, () => {
  // random-looking frame data that happens to hold a word is not text
  const clean = webp(64, 32, { sub: [["ALPH", "alpha"], ["VP8 ", `frame ${WORD} data`]] });
  const r1 = repo();
  const h1 = r1.commit("docs/images/loop.webp", clean);
  const p1 = r1.push(branch(r1, h1));
  blocked(p1);
  assert.match(p1.out, /binary file: docs\/images\/loop\.webp .*inspect this file/);
  assert.doesNotMatch(p1.out, /added in/);
  const ok = r1.push(branch(r1, h1), { SF_PRIVACY_ALLOW_BINARY: "docs/images/loop.webp" });
  assert.equal(ok.status, 0, ok.out);
  // once in the tree, an unchanged WebP is neither searched nor judged again
  const h2 = r1.commit("README.md", "more\n");
  const p2 = r1.push(`refs/heads/main ${h2} refs/heads/main ${h1}\n`);
  assert.equal(p2.status, 0, p2.out);
  for (const [name, data, re] of [
    ["exif", webp(64, 32, { extra: [["EXIF", `Make ${WORD}`]] }), /a EXIF chunk \(only VP8, VP8L, VP8X, ALPH, ANIM and ANMF/],
    ["xmp", webp(64, 32, { extra: [["XMP ", "<x:xmpmeta/>"]], flags: 0x16 }), /announces an ICC profile, EXIF or XMP/],
    ["iccp", webp(64, 32, { extra: [["ICCP", "profile"]] }), /a ICCP chunk/],
    ["inframe", webp(64, 32, { sub: [["VP8 ", "x"], ["EXIF", "y"]] }), /a EXIF chunk in a frame/],
    ["outside", webp(64, 32, { frame: [32, 0, 64, 32] }), /a frame outside its 64x32 canvas/],
    ["cut", clean.subarray(0, clean.length - 4), /truncated/],
    ["tail", Buffer.concat([clean, Buffer.from("tail")]), /data after the end of the image/],
    ["notwebp", Buffer.from("RIFF\0\0\0\0AVI LIST"), /not a WebP file/],
  ]) {
    const r = repo();
    const f = `docs/images/${name}.webp`;
    const p = r.push(branch(r, r.commit(f, data)), { SF_PRIVACY_ALLOW_BINARY: f });
    blocked(p);
    assert.match(p.out, new RegExp(`image docs/images/${name}\\.webp .*${re.source}`), name);
  }
});

test("binaries git would call text: a diff attribute, or a control byte after the first 8000 bytes, still block", { skip }, () => {
  const r = repo();
  r.commit(".gitattributes", "*.dat diff\n");
  const p = r.push(branch(r, r.commit("data/a.dat", Buffer.from([0, 1, 2, 3, 0, 255, 0]))));
  blocked(p);
  assert.match(p.out, /binary file: data\/a\.dat .*inspect this file/);
  const r2 = repo();
  const late = Buffer.concat([Buffer.from("x".repeat(9000) + "\n"), Buffer.from([1, 2, 3, 0x7f, 10])]);
  const p2 = r2.push(branch(r2, r2.commit("data/late.bin", late)));
  blocked(p2);
  assert.match(p2.out, /binary file: data\/late\.bin .*inspect this file/);
});

test("an approved binary is still searched as text", { skip }, () => {
  const r = repo();
  const head = r.commit("docs/guide.bin", Buffer.concat([Buffer.from([0, 1, 2, 0]), Buffer.from(`\nby ${WORD}\n`)]));
  const p = r.push(branch(r, head), { SF_PRIVACY_ALLOW_BINARY: "docs/guide.bin" });
  blocked(p);
  assert.match(p.out, /added in [0-9a-f]{10} docs\/guide\.bin: by zarnokwip/);
  assert.match(p.out, /approved for this push/);
});

test("UTF-32 is decoded and checked; text that only looks like UTF-16 or UTF-32 is a binary file", { skip }, () => {
  const utf32 = (s, le, bom) => {
    const cps = [...(bom ? "﻿" : ""), ...s].map((c) => c.codePointAt(0));
    const b = Buffer.alloc(cps.length * 4);
    cps.forEach((v, i) => (le ? b.writeUInt32LE(v, i * 4) : b.writeUInt32BE(v, i * 4)));
    return b;
  };
  for (const [le, bom] of [[true, true], [false, true], [true, false], [false, false]]) {
    const r = repo();
    const p = r.push(branch(r, r.commit("notes.txt", utf32(`see ${WORD}\n`, le, bom))));
    blocked(p);
    assert.match(p.out, /UTF-32 text of notes\.txt .*: see zarnokwip/, `le ${le}, bom ${bom}`);
  }
  // a byte-order mark, then bytes that decode to control characters
  for (const data of [Buffer.from([0xff, 0xfe, 1, 0, 2, 0, 3, 0]), Buffer.from([0x41, 0, 1, 0, 2, 0]), Buffer.from([0xff, 0xfe, 0, 0, 1, 0, 0, 0])]) {
    const r = repo();
    const p = r.push(branch(r, r.commit("data/fake.bin", data)));
    blocked(p);
    assert.match(p.out, /binary file: data\/fake\.bin .*inspect this file/, data.toString("hex"));
  }
  // UTF-16 text in the tree only, without a NUL byte (every character above U+00FF)
  const r2 = repo();
  const cyr = Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from("Привет", "utf16le")]);
  const h1 = r2.commit("notes.txt", cyr);
  r2.git(["update-ref", "refs/remotes/origin/main", h1]);
  const p2 = r2.push(`refs/heads/main ${r2.commit("b.txt", "clean\n")} refs/heads/main ${h1}\n`);
  assert.equal(p2.status, 0, p2.out);
});

test("a file that becomes a symbolic link passes; a change in the counts stops the check (exit 2)", { skip }, () => {
  const r = repo();
  r.commit("a.txt", "clean\n");
  const link = execFileSync("git", ["hash-object", "-w", "--stdin"], { cwd: r.dir, input: "README.md", env: baseEnv() }).toString().trim();
  r.git(["update-index", "--cacheinfo", `120000,${link},a.txt`]);
  r.git(["commit", "-q", "-m", "a.txt becomes a link"]);
  const head = r.git(["rev-parse", "HEAD"]);
  const p = r.push(branch(r, head));
  assert.equal(p.status, 0, p.out);
  // the same push with the check counting one diff too many
  const r2 = repo({ check: (t) => { assert.ok(t.includes("raw++; split")); return t.replace("raw++; split", "raw += 2; split"); } });
  crashed(r2.push(branch(r2, r2.commit("a.txt", "clean\n"))), /do not agree/);
});

test("a blob that cannot be read stops the check (exit 2), never passes as text", { skip }, () => {
  const r = repo({ check: (t) => { assert.ok(t.includes('git cat-file blob "$1" >')); return t.replace('git cat-file blob "$1" >', 'git cat-file blob "0000000000000000000000000000000000000001" >'); } });
  crashed(r.push(branch(r, r.commit("data/a.bin", Buffer.from([0, 1, 2])))), /could not read the blob/);
});

test("a hit on a very long line is quick and printed short", { skip }, () => {
  const r = repo();
  const line = "var a=1;".repeat(400000) + ` ${WORD}\n`;
  const t0 = Date.now();
  const p = r.push(branch(r, r.commit("dist/big.js", line)));
  const secs = (Date.now() - t0) / 1000;
  blocked(p);
  const hits = p.out.split("\n").filter((l) => l.startsWith("added in") || l.startsWith("dist/big.js"));
  assert.ok(hits.length >= 1 && hits.every((l) => l.length <= 200), hits.map((l) => l.length).join());
  console.log(`# a 3.2 MB line checked in ${secs.toFixed(1)} s`);
  assert.ok(secs < 60, `${secs} s`);
});

test("odd file names: a blank, a quote or a backslash do not hide a binary", { skip }, () => {
  const late = Buffer.concat([Buffer.from("x".repeat(9000) + "\n"), Buffer.from([1, 2, 3, 10])]);
  for (const f of ["data/la te.bin", 'data/la"te.bin', "data/la\\te.bin"]) {
    if (process.platform === "win32" && /["\\]/.test(f)) continue;
    const r = repo();
    const p = r.push(branch(r, r.commit(f, late)));
    blocked(p);
    assert.match(p.out, /binary file: .*inspect this file/, f);
  }
  const r = repo();
  r.commit(".gitattributes", "*.dat diff\n");
  blocked(r.push(branch(r, r.commit("a b.dat", Buffer.from([0, 1, 2, 0])))));
  // an image name with a blank is still judged as an image
  const r2 = repo();
  const p2 = r2.push(branch(r2, r2.commit("docs/images/a b.png", png([["tEXt", "x\0y"]]))));
  blocked(p2);
  assert.match(p2.out, /a tEXt chunk/);
});

test("a symbolic link where an image belongs blocks, even added and removed again", { skip }, () => {
  for (const f of ["docs/images/shot.webp", "docs/images/shot.png"]) {
    const r = repo();
    const link = execFileSync("git", ["hash-object", "-w", "--stdin"], { cwd: r.dir, input: "/somewhere/else.png", env: baseEnv() }).toString().trim();
    r.git(["update-index", "--add", "--cacheinfo", `120000,${link},${f}`]);
    r.git(["commit", "-q", "-m", "link"]);
    const head = r.commit(f, null, "unlink");
    const p = r.push(branch(r, head));
    blocked(p);
    assert.match(p.out, new RegExp(`not a regular file: ${f.replace(".", "\\.")} .*where an image belongs`));
  }
});

test("sprites are small in bytes too, and GIF extensions have their exact shape", { skip }, () => {
  for (const [name, data, re] of [
    ["fat.png", png([["tRNS", "\0".repeat(300)]], 1), /a tRNS chunk of 300 bytes/],
    ["huge.png", png([["IDAT", "PK\x03\x04" + "x".repeat(70000)]], 1), /more than a 64 KB sprite/],
    ["gce.gif", gif(16, 16, { ext: [[0xf9, Array(200).fill(7)]] }), /an extension block of type 249/],
    ["loop.gif", gif(16, 16, { ext: [[0xff, NETSCAPE, [200, ...Array(200).fill(7)]]] }), /an extension block of type 255/],
  ]) {
    const r = repo();
    const p = r.push(branch(r, r.commit(`src/sprites/${name}`, data)));
    blocked(p);
    assert.match(p.out, new RegExp(`image src/sprites/${name.replace(".", "\\.")} .*${re.source}`), name);
  }
  // the same blob in docs/images and as a sprite: judged as a sprite
  const r = repo();
  r.write("docs/images/a.png", png([], 300));
  r.git(["add", "docs/images/a.png"]);
  const p = r.push(branch(r, r.commit("src/sprites/a.png", png([], 300))));
  blocked(p);
  assert.match(p.out, /300x300 pixels, larger than a 128x128 sprite/);
});

test("a WebP frame before its VP8X header blocks", { skip }, () => {
  const w = webp(64, 32);
  // move VP8X (18 bytes after "WEBP") behind the ANIM and ANMF chunks
  const vp8x = w.subarray(12, 30), rest = w.subarray(30);
  const r = repo();
  const p = r.push(branch(r, r.commit("docs/images/x.webp", Buffer.concat([w.subarray(0, 12), rest, vp8x]))), { SF_PRIVACY_ALLOW_BINARY: "docs/images/x.webp" });
  blocked(p);
  assert.match(p.out, /a frame before its VP8X header/);
});

test("an image pass that cannot read its input stops the check (exit 2)", { skip }, () => {
  const r = repo({ check: (t) => { assert.ok(t.includes('LC_ALL=C od -An -v -tu1 "$TMP/batch"')); return t.replace('LC_ALL=C od -An -v -tu1 "$TMP/batch"', 'LC_ALL=C od -An -v -tu1 "$TMP/nowhere"'); } });
  crashed(r.push(branch(r, r.commit("docs/images/b.png", "not an image\n"))), /could not read the images/);
  const r2 = repo({ check: (t) => t.replace('LC_ALL=C od -An -v -tu1 "$TMP/batch"', 'head -c 40 "$TMP/batch" | LC_ALL=C od -An -v -tu1') });
  crashed(r2.push(branch(r2, r2.commit("docs/images/c.png", png()))), /the images could not all be read/);
});

test("exemptions are judged per address, any case; only the documentation example domains", { skip }, () => {
  const ok = ["docs@example.com and x@example.org", `${NOREPLY} and noreply@github.com`, "@media print { a { color: red } }", "@import url(a.css);", "icon@2x.png and shot@1.5x.webp"];
  const r = repo();
  assert.equal(r.push(branch(r, r.commit("a.txt", ok.join("\n") + "\n"))).status, 0);
  for (const line of [`${NOREPLY} ${BADMAIL}`, `@media x ${BADMAIL}`, ["ana", "media.ro"].join("@"), ["x", "import.com"].join("@"), BADMAIL.toUpperCase(), ["x", "example.io"].join("@"), `localhost and http://${["nas", "lan"].join(".")}/`]) {
    const r2 = repo();
    const p = r2.push(branch(r2, r2.commit("a.txt", `${line}\n`)));
    blocked(p);
    assert.match(p.out, /added in [0-9a-f]{10} a\.txt: /, line);
  }
});

test("local host names: only the address Home Assistant's documentation gives passes", { skip }, () => {
  const r = repo();
  assert.equal(r.push(branch(r, r.commit("a.txt", "http://homeassistant.local/lovelace/0#sf_preview=off\n"))).status, 0);
  // joined here, so that this file passes the check itself
  for (const [name, tld] of [["nas", "local"], ["my-homeassistant", "local"], ["homeassistant2", "local"], ["homeassistant", "lan"]]) {
    const r2 = repo(), line = `http://homeassistant.local/ and http://${[name, tld].join(".")}/x`;
    const p = r2.push(branch(r2, r2.commit("a.txt", `${line}\n`)));
    blocked(p);
    assert.match(p.out, /added in [0-9a-f]{10} a\.txt: /, line);
  }
});

test("a result that cannot be written blocks (exit 2)", { skip }, () => {
  const r = repo({
    check: (t) => {
      assert.ok(t.includes('check > "$TMP/out"'));
      return t.replaceAll('"$TMP/out"', '"$TMP/nowhere/out"');
    },
  });
  const p = r.push(branch(r, r.commit("a.txt", "clean\n")));
  assert.equal(p.status, 1, p.out);
  assert.match(p.out, /could not write the result/);
  assert.match(p.out, /could not run \(exit 2\)/);
});

// ---- folder mode: the word list of the script's repository, never the checked folder's ----

// runs the check of repository r on a folder (relative to r.dir when not absolute)
function folder(r, args, extra) {
  const p = spawnSync(BASH, [path.join(r.dir, "tools", "privacy-check.sh"), ...args],
    { cwd: r.dir, encoding: "utf8", env: baseEnv(extra) });
  return { status: p.status, out: p.stdout + p.stderr, stdout: p.stdout };
}
// a folder outside the repository holding one text file
function outside(text, files = {}) {
  const dir = path.join(TMP, `out${++n}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "summary.md"), text);
  for (const [f, t] of Object.entries(files)) fs.writeFileSync(path.join(dir, f), t);
  return dir;
}

test("folder mode on a folder outside the repository uses the repository's .privacy-local", { skip }, () => {
  const r = repo();
  const p = folder(r, [outside(`a ${WORD} here\n`)]);
  assert.equal(p.status, 0, p.out);
  assert.match(p.stdout, /== MUST BE EMPTY ==\n\.\/summary\.md:1:a zarnokwip here/);
  const clean = folder(r, [outside("nothing private\n")]);
  assert.equal(clean.status, 0, clean.out);
  assert.match(clean.stdout, /== MUST BE EMPTY ==\n== last commit/);
});

test("folder mode: no word list blocks (exit 2) before any result, unless SF_PRIVACY_NO_LOCAL=1; the folder's own list is not used", { skip }, () => {
  const r = repo({ local: null });
  // a list inside the checked folder does not count, and is not searched
  const dir = outside(`a ${WORD} here\n`, { ".privacy-local": `${WORD}\n` });
  const p = folder(r, [dir]);
  assert.equal(p.status, 2, p.out);
  assert.match(p.out, /BLOCKED: no \.privacy-local/);
  assert.match(p.out, /SF_PRIVACY_NO_LOCAL=1/);
  assert.ok(!p.stdout.includes("MUST BE EMPTY"), p.out);
  const ok = folder(r, [dir], { SF_PRIVACY_NO_LOCAL: "1" });
  assert.equal(ok.status, 0, ok.out);
  assert.ok(!ok.stdout.includes(WORD), ok.out);
  // the repository itself, without arguments, blocks the same way
  assert.equal(folder(r, []).status, 2);
});

test("folder mode in a linked worktree uses the main worktree's .privacy-local", { skip }, () => {
  const r = repo();
  const wt = path.join(TMP, `wt${n}`);
  r.git(["worktree", "add", "-q", wt, "-b", "wtf"]);
  fs.cpSync(path.join(r.dir, "tools"), path.join(wt, "tools"), { recursive: true });
  const p = spawnSync(BASH, [path.join(wt, "tools", "privacy-check.sh"), outside(`a ${WORD}\n`)],
    { cwd: TMP, encoding: "utf8", env: baseEnv() });
  assert.equal(p.status, 0, p.stdout + p.stderr);
  assert.match(p.stdout, /summary\.md:1:a zarnokwip/);
});

test("--local names the word list; a missing one blocks; it is never searched or printed", { skip }, () => {
  const r = repo({ local: null });
  const other = "plomvetrix";
  const list = path.join(TMP, `list${++n}.txt`);
  fs.writeFileSync(list, `${other}\n`);
  const p = folder(r, ["--local", list, outside(`a ${other}\n`)]);
  assert.equal(p.status, 0, p.out);
  assert.match(p.stdout, /summary\.md:1:a plomvetrix/);
  const missing = folder(r, ["--local", path.join(TMP, "no-such-list"), outside("x\n")]);
  assert.equal(missing.status, 2, missing.out);
  assert.match(missing.out, /BLOCKED: the word list given with --local/);
  assert.ok(!missing.out.includes("no-such-list"), missing.out);
  // a list kept inside the checked folder under another name is left out of the search
  const dir = outside("clean\n", { "words.txt": `${other}\n` });
  const inside = folder(r, ["--local", path.join(dir, "words.txt"), dir]);
  assert.equal(inside.status, 0, inside.out);
  assert.ok(!inside.out.includes(other), inside.out);
  // --local works with --commit too
  const head = r.commit("a.txt", `${other}\n`);
  const c = folder(r, ["--local", list, "--commit", head]);
  assert.equal(c.status, 1, c.out);
  assert.match(c.out, /a\.txt:1:plomvetrix/);
});

test("500 new commits are checked in well under a minute", { skip }, () => {
  const r = repo();
  let s = "", t = 1700000000;
  for (let i = 1; i <= 500; i++) {
    const data = `line ${i}\nanother line ${i}\n`;
    s += `commit refs/heads/main\ncommitter Test Person <${NOREPLY}> ${t + i} +0000\ndata 7\nchange\n`;
    if (i === 1) s += `from ${r.base}\n`;
    s += `M 100644 inline f${i % 20}.txt\ndata ${data.length}\n${data}\n`;
  }
  execFileSync("git", ["fast-import", "--quiet", "--force"], { cwd: r.dir, input: s, env: baseEnv() });
  const head = r.git(["rev-parse", "main"]);
  const t0 = Date.now();
  const p = r.push(branch(r, head));
  const secs = (Date.now() - t0) / 1000;
  assert.equal(p.status, 0, p.out);
  assert.match(p.out, /500 new commits, 1000 added lines/);
  console.log(`# 500 commits checked in ${secs.toFixed(1)} s`);
  assert.ok(secs < 60, `${secs} s`);
});

test("CRLF-free and installable: the hook starts with a bash shebang and has no CR", () => {
  const text = fs.readFileSync(HOOK, "utf8");
  assert.ok(text.startsWith("#!/bin/bash\n"));
  assert.ok(!text.includes("\r"));
});
