// Shared by tools/shoot.mjs (--dense) and tools/review-prompt.mjs: where a
// review's pictures and prompts may be written, what a links file holds, and
// which show a review looked at (its version and a hash of its sources).
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { versionIn } from "./show-version.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const text = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();

// The folder for a review: outside the repository (every checkout of it), or
// the git-ignored show-review/ at its root. → the absolute path, or an error.
export function reviewDir(dir, root = ROOT) {
  const out = path.resolve(dir), under = (a, b) => { const r = path.relative(b, a); return !r.startsWith("..") && !path.isAbsolute(r); };
  if (under(out, path.join(root, "show-review"))) return out;
  let main = root;
  try { main = path.dirname(path.resolve(root, execFileSync("git", ["rev-parse", "--git-common-dir"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim())); } catch { /* not a clone */ }
  if (under(out, root) || under(out, main)) throw new Error(`${out} is inside the repository: write reviews outside it, or in show-review/ (git-ignored)`);
  return out;
}

// The links of a links file: [{ n, label, spec }], n counted from 1.
export function linksOf(file) {
  const lines = text(file).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  return lines.map((l, i) => {
    const at = l.lastIndexOf("|");
    if (at < 0) throw new Error(`${file}, link ${i + 1}: not "<label> | <tokens>": ${l}`);
    return { n: i + 1, label: l.slice(0, at).trim(), spec: l.slice(at + 1).trim() };
  });
}
export const linksFile = (id, root = ROOT) => path.join(root, "tools", "links", `${id}.txt`);

// A show, or an entry (a holiday that plays another's show): the show whose
// code plays, its version, and a hash of its own sources and its links file.
export function showOf(id, root = ROOT) {
  const entry = path.join(root, "src", "entries", `${id}.json`);
  const plays = isFile(entry) ? JSON.parse(text(entry)).show : id;
  const source = path.join(root, "src", "seasons", `${plays}.js`);
  if (!isFile(source)) throw new Error(`no show ${id} in src/seasons/ or src/entries/`);
  const h = crypto.createHash("sha256");
  for (const f of [source, entry, linksFile(id, root)]) h.update(isFile(f) ? text(f) : "").update("\0");
  return {
    id, plays, source, version: versionIn(text(source)), hash: h.digest("hex").slice(0, 12),
    core: /VERSION = "([^"]+)"/.exec(text(path.join(root, "src", "core", "00-version.js")))[1],
  };
}
