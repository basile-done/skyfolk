// A show's own version (tools/show-version.mjs, docs/DECISIONS.md "Every show
// has its own version"): the shows of this tree against the latest release,
// the line itself, and the pre-commit hook's script on a throwaway repository.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { due, versionIn, withVersion } from "../../tools/show-version.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const FIRST = [0, 3, 4]; // the first release the rule holds against
const run = (cwd, env) => (...args) => execFileSync("git", args, { cwd, env, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] });

// The latest release this tree came after: "v0.3.4", or null.
function release(git) {
  const num = (t) => t.slice(1).split(".").map(Number), cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  try {
    const shallow = git("rev-parse", "--is-shallow-repository").trim() === "true"; // no history to ask
    return git("tag", "--list", "v*", ...(shallow ? [] : ["--merged", "HEAD"])).split("\n").filter((t) => /^v\d+\.\d+\.\d+$/.test(t))
      .filter((t) => cmp(num(t), FIRST) >= 0).sort((a, b) => cmp(num(b), num(a)))[0] || null;
  } catch { return null; } // not a clone
}

test("a show changed since the latest release has a higher version", (t) => {
  const git = run(ROOT), tag = release(git);
  if (!tag) return t.skip(`no release from ${FIRST.join(".")} on here (git fetch --tags)`);
  const missed = [];
  for (const file of git("ls-tree", "--name-only", tag, "src/seasons/").split("\n").filter((f) => /\/[a-z][^/]*\.js$/.test(f))) {
    const now = path.join(ROOT, file);
    if (!fs.existsSync(now)) continue;
    const n = due(fs.readFileSync(now, "utf8"), git("show", `${tag}:${file}`));
    if (n) missed.push(`${file}: changed since ${tag}: version: ${n}`);
  }
  assert.deepEqual(missed, [], "npm run hooks installs the hook that writes it");
});

const SHOW = (body, version = "") => `// zz: a show\ndefineSeason({\n  id: "zz",\n  since: "0.3.4", // first\n${version}  play: ${body},\n});\n`;
test("the line: read, added below since, raised, with either line ending", () => {
  assert.equal(versionIn(SHOW("a")), 1);
  assert.equal(withVersion(SHOW("a"), 2), SHOW("a", "  version: 2,\n"));
  assert.equal(withVersion(SHOW("a", "  version: 9, // x\n"), 10), SHOW("a", "  version: 10, // x\n"));
  const crlf = (s) => s.replace(/\n/g, "\r\n");
  assert.equal(withVersion(crlf(SHOW("a")), 2), crlf(SHOW("a", "  version: 2,\n")));
  assert.equal(versionIn(crlf(SHOW("a", "  version: 3,\n"))), 3);
  assert.equal(due(SHOW("a"), null), null, "a new show");
  assert.equal(due(crlf(SHOW("a")), SHOW("a")), null, "unchanged");
  assert.equal(due(SHOW("b"), SHOW("a")), 2);
  assert.equal(due(SHOW("b", "  version: 2,\n"), SHOW("a")), null, "raised already");
  assert.equal(due(SHOW("b", "  version: 2,\n"), SHOW("a", "  version: 2,\n")), 3, "main moved on");
});

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "sf-version-"));
after(() => fs.rmSync(TMP, { recursive: true, force: true }));
test("the hook raises a changed show in the commit, its built file and the working file", () => {
  const none = path.join(TMP, "empty.gitconfig"), repo = path.join(TMP, "repo"), who = "1+t@users.noreply.github.com";
  fs.writeFileSync(none, "");
  for (const d of ["src/seasons", "dist"]) fs.mkdirSync(path.join(repo, d), { recursive: true });
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^GIT_/.test(k)));
  Object.assign(env, { GIT_CONFIG_GLOBAL: none, GIT_CONFIG_NOSYSTEM: "1", GIT_AUTHOR_NAME: "T", GIT_AUTHOR_EMAIL: who, GIT_COMMITTER_NAME: "T", GIT_COMMITTER_EMAIL: who });
  const git = run(repo, env), src = "src/seasons/zz.js", built = "dist/skyfolk-show-zz.js";
  const write = (f, s) => fs.writeFileSync(path.join(repo, f), s), read = (f) => fs.readFileSync(path.join(repo, f), "utf8");
  const commit = (m) => { execFileSync(process.execPath, [path.join(ROOT, "tools", "show-version.mjs"), "--staged"], { cwd: repo, env }); git("commit", "-qm", m); };
  git("init", "-q", "-b", "main");
  write(src, SHOW("a")); write(built, `x\n${SHOW("a")}`);
  git("add", "."); commit("a new show");
  assert.equal(versionIn(read(src)), 1);
  git("checkout", "-qb", "work");
  write(src, SHOW("b")); write(built, `x\n${SHOW("b")}`); git("add", ".");
  write(src, `${SHOW("b")}// not in the commit\n`);
  commit("changed");
  assert.equal(git("show", `HEAD:${src}`), SHOW("b", "  version: 2,\n"));
  assert.equal(git("show", `HEAD:${built}`), `x\n${SHOW("b", "  version: 2,\n")}`);
  assert.equal(read(src), `${SHOW("b", "  version: 2,\n")}// not in the commit\n`);
  git("add", "."); commit("changed again on the same branch");
  assert.equal(versionIn(git("show", `HEAD:${src}`)), 2);
});
