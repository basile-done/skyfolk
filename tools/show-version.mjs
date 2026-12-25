// A show's own version (docs/DECISIONS.md, "Every show has its own version"):
// the line `version: 2` in the show's defineSeason({...}), beside `since`. A
// show without the line is version 1. A change to a show raises it by one.
//
//   node tools/show-version.mjs            # the shows whose version is not 1
//   node tools/show-version.mjs --staged   # what the pre-commit hook runs
//
// --staged looks at each src/seasons/<id>.js in the commit being made: when it
// differs from the one on main and its version is not higher than main's, the
// version becomes main's plus one, in the commit and in the working file. When
// the show's built file (dist/skyfolk-show-<id>.js) is in the commit too, the
// same line is raised there, so that dist/ stays what src/ builds. A show that
// is not on main yet keeps its version.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LINE = /^  version: (\d+),.*$/m, SINCE = /^(  since: "[^"\n]*",.*?)(\r?)$/m;
const lf = (s) => s.replace(/\r\n/g, "\n");

// The version a show's source states, else 1.
export const versionIn = (src) => { const m = LINE.exec(lf(src)); return m ? +m[1] : 1; };
// The source with this version: the line changed, or added below `since`.
export function withVersion(src, n) {
  if (LINE.test(lf(src))) return src.replace(/^(  version: )\d+,/m, `$1${n},`);
  if (!SINCE.test(src)) throw new Error("no `since:` line to write the version below");
  return src.replace(SINCE, (all, line, cr) => `${line}${cr}\n  version: ${n},${cr}`);
}
// The version a changed show must state: null when it is right as it is.
export function due(now, before) {
  if (before === null || lf(now) === lf(before)) return null;
  const was = versionIn(before);
  return versionIn(now) > was ? null : was + 1;
}

function staged(root) {
  const git = (args, input) => execFileSync("git", args, { cwd: root, encoding: "utf8", input, maxBuffer: 1 << 28, stdio: ["pipe", "pipe", "pipe"] });
  const has = (ref) => { try { git(["rev-parse", "-q", "--verify", `${ref}^{commit}`]); return true; } catch { return false; } };
  const show = (spec) => { try { return git(["show", spec]); } catch { return null; } };
  const main = ["refs/remotes/origin/main", "refs/heads/main"].find(has);
  if (!main) return;
  const files = git(["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"]).split("\0").filter(Boolean);
  const raise = (file, n) => {
    const text = withVersion(show(`:${file}`), n);
    const mode = git(["ls-files", "-s", "--", file]).split(" ")[0];
    const blob = git(["hash-object", "-w", "--stdin"], text).trim();
    git(["update-index", "--cacheinfo", `${mode},${blob},${file}`]);
    const work = path.join(root, file); // may hold more than the commit does: only the line changes
    if (fs.existsSync(work)) fs.writeFileSync(work, withVersion(fs.readFileSync(work, "utf8"), n));
  };
  for (const file of files) {
    const id = /^src\/seasons\/([a-z][a-z0-9-]*)\.js$/.exec(file)?.[1];
    const n = id && due(show(`:${file}`), show(`${main}:${file}`));
    if (!n) continue;
    raise(file, n);
    const built = `dist/skyfolk-show-${id}.js`;
    if (files.includes(built)) raise(built, n);
    console.log(`pre-commit: ${id} changed: version ${n}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  if (process.argv[2] === "--staged") staged(process.cwd());
  else {
    const dir = path.join(ROOT, "src", "seasons");
    for (const f of fs.readdirSync(dir).filter((x) => /^[a-z].*\.js$/.test(x))) {
      const v = versionIn(fs.readFileSync(path.join(dir, f), "utf8"));
      if (v !== 1) console.log(`${f.slice(0, -3)}: ${v}`);
    }
  }
}
