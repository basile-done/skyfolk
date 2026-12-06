// Reports a local full run (tests/tools/full-run.mjs) on GitHub: the commit
// status "local-full-suite" on the tested commit, success or failure with a
// one-line description. A failed run's summary.md goes into a secret gist
// (not listed, readable by whoever has its link), linked from the status, but
// only when tools/privacy-check.sh finds nothing in it; otherwise the status
// says the summary was withheld. Only the summary: no log, no screenshot.
//
//   node tests/tools/post-status.mjs test-results/full-run/<date>_<time>
//
// It uses the gh command line and the account signed in there; it stores no
// token. Nothing is posted for a run with uncommitted changes, or for a
// commit GitHub does not have yet (push it, then run this again).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { ROOT } from "./shards.mjs";

export const CONTEXT = "local-full-suite";

// The one-line description (GitHub keeps 140 characters).
export function describe(s) {
  const shards = s.steps.filter((r) => r.name.startsWith("shard "));
  const tests = s.steps.reduce((t, r) => t + (r.counts?.tests ?? 0), 0);
  const earlier = s.steps.some((r) => r.ok && r.skipped) ? ", unit tests from an earlier run" : "";
  if (s.ok) return `passed: ${tests} tests, ${shards.length} shards, ${s.minutes} min${earlier}`.slice(0, 140);
  const bad = s.steps.filter((r) => !r.ok && !r.skipped);
  const failing = s.steps.reduce((t, r) => t + (r.failing?.length ?? 0), 0);
  const names = bad.map((r) => r.name.replace(/^shard (\d+)\/\d+$/, "$1")).join(", ");
  const d = `failed: ${bad.length} step${bad.length === 1 ? "" : "s"} (${names}), ${failing} failing test${failing === 1 ? "" : "s"}`;
  return d.length > 140 ? `${d.slice(0, 137)}...` : d;
}

// The hits of tools/privacy-check.sh on a folder: [] when it found nothing.
export function privacyHits(output) {
  const lines = output.split(/\r?\n/);
  const i = lines.findIndex((l) => l.startsWith("== MUST BE EMPTY"));
  if (i < 0) return ["the privacy check did not run"];
  const hits = [];
  for (const l of lines.slice(i + 1)) { if (l.startsWith("==") || l.startsWith("(")) break; if (l.trim()) hits.push(l); }
  return hits;
}

// Git's own bash on Windows (not the one of WSL), else bash.
function bash() {
  if (process.platform !== "win32") return "bash";
  const exec = spawnSync("git", ["--exec-path"], { encoding: "utf8" }).stdout.trim();
  for (const up of ["../../..", "../../../.."]) {
    const b = path.resolve(exec, up, "bin", "bash.exe");
    if (fs.existsSync(b)) return b;
  }
  return "bash";
}

function gh(args, input) {
  for (const bin of ["gh", ...(process.platform === "win32" ? ["C:\Program Files\GitHub CLI\gh.exe"] : [])]) {
    const r = spawnSync(bin, args, { cwd: ROOT, encoding: "utf8", input });
    if (!r.error) return r;
  }
  return { status: 127, stdout: "", stderr: "gh not found" };
}

export function postStatus(dir) {
  const say = (m) => console.log(`[post-status] ${m}`);
  const s = JSON.parse(fs.readFileSync(path.join(dir, "summary.json"), "utf8"));
  if (s.dirty) return say(`not posted: the run had uncommitted changes`), false;
  if (!s.sha) return say(`not posted: summary.json names no commit`), false;
  const repo = gh(["repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner"]);
  if (repo.status) return say(`not posted: gh cannot reach the repository (${repo.stderr.trim()})`), false;
  const name = repo.stdout.trim();
  if (gh(["api", `repos/${name}/commits/${s.sha}`, "--silent"]).status)
    return say(`not posted: GitHub does not have commit ${s.sha.slice(0, 10)} yet; push it, then: node tests/tools/post-status.mjs ${path.relative(ROOT, dir)}`), false;
  let url = "", desc = describe(s);
  if (!s.ok) {
    // the summary alone, in a folder of its own, through the privacy check
    const g = path.join(dir, "gist");
    fs.mkdirSync(g, { recursive: true });
    const file = path.join(g, `skyfolk-full-run-${s.commit}.md`);
    fs.copyFileSync(path.join(dir, "summary.md"), file);
    const pc = spawnSync(bash(), ["tools/privacy-check.sh", g], { cwd: ROOT, encoding: "utf8" });
    const hits = privacyHits(`${pc.stdout}\n${pc.stderr}`);
    if (hits.length) {
      say(`summary withheld from the gist, the privacy check found:\n  ${hits.join("\n  ")}`);
      desc = `${desc.slice(0, 115)}; summary withheld`;
    } else {
      const r = gh(["gist", "create", file, "--desc", `Skyfolk full test run, commit ${s.commit}`]);
      if (r.status) say(`no gist: ${r.stderr.trim()}`);
      else url = r.stdout.trim().split(/\s+/).pop();
    }
  }
  const args = ["api", "--method", "POST", `repos/${name}/statuses/${s.sha}`, "-f", `state=${s.ok ? "success" : "failure"}`, "-f", `context=${CONTEXT}`, "-f", `description=${desc}`];
  if (url) args.push("-f", `target_url=${url}`);
  const r = gh([...args, "--silent"]);
  if (r.status) return say(`not posted: ${r.stderr.trim()}`), false;
  say(`${CONTEXT} on ${s.sha.slice(0, 10)}: ${s.ok ? "success" : "failure"}, "${desc}"${url ? `, ${url}` : ""}`);
  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2];
  if (!dir) { console.error("usage: node tests/tools/post-status.mjs test-results/full-run/<date>_<time>"); process.exitCode = 2; }
  else process.exitCode = postStatus(path.resolve(dir)) ? 0 : 1;
}
