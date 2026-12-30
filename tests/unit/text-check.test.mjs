// The text check (tools/text-check.mjs): what counts as a public text, what
// counts as a shared passage, and the way from a new text to a recorded one,
// through the real privacy check on throwaway repositories. No network: the
// sources are given with --source or cannot be fetched.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { pageText, shared, textId, textsOf } from "../../tools/text-check.mjs";

const TOOLS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../tools");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "sf-textcheck-"));
after(() => fs.rmSync(TMP, { recursive: true, force: true }));
function findBash() {
  if (process.platform !== "win32") return "bash";
  const b = path.resolve(execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim(), "..", "..", "..", "usr", "bin", "bash.exe");
  return fs.existsSync(b) ? b : null;
}
const BASH = findBash(), skip = BASH ? false : "no bash found";
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(SF_|GIT_)/.test(k)));
const pathKey = Object.keys(env).find((k) => k.toLowerCase() === "path") ?? "PATH";
if (BASH && BASH !== "bash") env[pathKey] = path.dirname(BASH) + path.delimiter + env[pathKey];
fs.writeFileSync(path.join(TMP, "empty.gitconfig"), "");
Object.assign(env, { GIT_CONFIG_GLOBAL: path.join(TMP, "empty.gitconfig"), GIT_CONFIG_NOSYSTEM: "1", SF_PRIVACY_NO_LOCAL: "1" });
for (const who of ["AUTHOR", "COMMITTER"]) { env[`GIT_${who}_NAME`] = "Test Person"; env[`GIT_${who}_EMAIL`] = "1+t@users.noreply.github.com"; }

const URL1 = "https://source.invalid/feast";
const OLD = "The feast is kept on the green beside the old church.";
const NEW = "Children carry paper lamps along the river and sing for sweets at every door.";
const about = (summary, scene) => JSON.stringify({ id: "x", summary, scenes: { a: scene }, sources: [{ publisher: "P", title: "A long title of a page about the feast", url: URL1 }] });
let n = 0;
function repo() {
  const dir = path.join(TMP, `r${++n}`);
  const r = {
    dir,
    git: (...a) => execFileSync("git", a, { cwd: dir, env, encoding: "utf8" }).trim(),
    write: (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); },
    commit: (f, t) => { r.write(f, t); r.git("add", "-A"); r.git("commit", "-q", "-m", "change"); return r.git("rev-parse", "HEAD"); },
    check: (...a) => { const p = spawnSync(process.execPath, [path.join(dir, "tools/text-check.mjs"), ...a], { cwd: dir, env, encoding: "utf8" }); return { status: p.status, out: p.stdout + p.stderr }; },
    privacy: (...a) => { const p = spawnSync(BASH, [path.join(dir, "tools/privacy-check.sh"), ...a], { cwd: dir, env, encoding: "utf8" }); return { status: p.status, out: p.stdout + p.stderr }; },
    range: () => r.privacy("--commit", "HEAD", "--range", `${r.base}..HEAD`),
  };
  fs.mkdirSync(path.join(dir, "tools"), { recursive: true });
  r.git("init", "-q", "-b", "main");
  for (const f of ["privacy-check.sh", "text-check.mjs"]) r.write(`tools/${f}`, fs.readFileSync(path.join(TOOLS, f), "utf8").replace(/\r\n/g, "\n"));
  r.base = r.commit("src/about/x.json", about(OLD, OLD));
  r.git("update-ref", "refs/remotes/origin/main", r.base);
  return r;
}

test("the texts of a file: no short labels, no list of sources, no markup", () => {
  const a = textsOf("src/about/x.json", about(OLD, NEW));
  assert.deepEqual(a.texts.map((t) => t.where), ["summary", "scenes.a"]);
  assert.deepEqual(a.urls, [URL1]);
  const page = textsOf("Feast.md", `# Feast\n\n- **Dawn.** ${NEW}<sup>1</sup>\n| **When** | ${OLD} |\n\n## Sources\n\n1. P: [A long title of a page about the feast](${URL1})\n`);
  assert.deepEqual(page.texts.map((t) => t.text), [NEW, OLD]);
  assert.deepEqual(page.urls, [URL1]);
  assert.equal(textId(NEW), textId(`*${NEW.toUpperCase()}*`), "a text is told by its words");
});

test("a shared passage is eight words in a row, whatever the page's markup", () => {
  const html = "<script>var x</script><p>At dusk children carry <b>paper</b>&nbsp;lamps along the river, and sing.</p>";
  assert.deepEqual(shared(NEW, pageText(html)), ["children carry paper lamps along the river and sing"]);
  assert.deepEqual(shared(NEW, "children carry paper lamps along the river"), [], "seven words are not a passage");
  assert.equal(pageText("S&atilde;o Jo&#227;o").trim(), "São João");
});

test("a new text blocks the push until it was compared, read and recorded", { skip }, () => {
  const r = repo();
  assert.equal(r.range().status === 2, false);
  r.commit("src/about/x.json", about(OLD, NEW));
  let p = r.range();
  assert.equal(p.status, 1, p.out);
  assert.match(p.out, /src\/about\/x\.json: scenes\.a: text not checked/);
  assert.doesNotMatch(p.out, /summary: text not checked/, "a published text is not asked for again");
  p = r.check("--ok", "read");
  assert.equal(p.status, 1); assert.match(p.out, /not compared yet/);
  r.write("page.txt", "Nothing alike here.");
  p = r.check("--source", `${URL1}=page.txt`);
  assert.equal(p.status, 0, p.out); assert.match(p.out, /0 sharing/);
  assert.equal(r.range().status, 1, "comparing alone records nothing as read");
  assert.equal(r.check("--ok", "read against P").status, 0);
  p = r.range();
  assert.equal(p.status, 0, p.out);
});

test("a text that shares a passage is recorded only by name", () => {
  const r = repo();
  r.write("src/about/x.json", about(OLD, NEW));
  r.write("page.txt", NEW);
  assert.match(r.check("--source", `${URL1}=page.txt`).out, /SHARED with https:\/\/source\.invalid/);
  const p = r.check("--ok", "read");
  assert.equal(p.status, 1); assert.match(p.out, /shares a passage/);
  assert.equal(r.check("--ok", "an official name", "--keep", textId(NEW)).status, 0);
  assert.match(r.check().out, /No new or changed text/);
});

test("a source that cannot be fetched is never called compared", () => {
  const r = repo();
  r.write("src/about/x.json", about(OLD, NEW));
  const p = r.check();
  assert.match(p.out, /NOT COMPARED, .+: https:\/\/source\.invalid/);
  assert.match(p.out, /1 of 1 sources not compared/);
});

test("a text added and rewritten within the push still blocks", { skip }, () => {
  const r = repo();
  r.commit("docs/guide/Help.md", `${NEW}\n`);
  r.commit("docs/guide/Help.md", `${OLD}\n`);
  const p = r.range();
  assert.equal(p.status, 1, p.out); assert.match(p.out, /Help\.md: line 1/);
});

test("a wiki clone: only what is new against its published pages and main", { skip }, () => {
  const r = repo(), w = path.join(TMP, `wiki${n}`);
  fs.mkdirSync(w);
  const g = (...a) => execFileSync("git", a, { cwd: w, env, encoding: "utf8" });
  fs.writeFileSync(path.join(w, "Home.md"), "# Home\n\nA front page with more than six words on it.\n");
  g("init", "-q", "-b", "master"); g("add", "-A"); g("commit", "-q", "-m", "pages"); g("update-ref", "refs/remotes/origin/master", "HEAD");
  fs.writeFileSync(path.join(w, "Feast.md"), `- **Dusk.** ${OLD}\n- ${NEW}\n`);
  const p = r.privacy(w);
  assert.match(p.out, /Feast\.md: line 2: text not checked/);
  assert.doesNotMatch(p.out, /line 1|Home\.md/);
});

test("a text check that cannot run, or does not finish, blocks the push", { skip }, () => {
  for (const broken of ["process.exit(3);\n", "\n"]) {
    const r = repo();
    r.write("tools/text-check.mjs", broken);
    const p = r.range();
    assert.equal(p.status, 2, p.out); assert.match(p.out, /text check (could not run|did not finish)/);
  }
});
