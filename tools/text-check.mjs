// The text check, a part of the privacy check (tools/README.md, "Text check"):
// a new or changed public text is compared with the pages it cites, read by
// somebody, and recorded, before it is pushed. The public texts are the "what's
// on today" card's (src/about/*.json) and the wiki's (docs/guide/*.md,
// tools/wiki/*.json and the pages of a wiki clone).
//
//   node tools/text-check.mjs [<wiki clone>] [--source <url>=<file>]...
//       compares every text not recorded yet with its sources and prints it.
//       --source gives the saved text of a page the script cannot fetch.
//   node tools/text-check.mjs [<wiki clone>] --ok "<note>" [--keep <id>]...
//       records the compared texts as read; the note says what they were read
//       against. A text that shares a passage with a source is recorded only
//       when --keep names it.
//   node tools/text-check.mjs --pending [<folder> | --commit <sha> <rev-list argument>...]
//       one line per text not recorded (tools/privacy-check.sh runs this).
//
// New means: not in origin/main of this repository (nor where the branch left
// it), nor in the published pages of the wiki clone. A text is told by its
// words alone, so the wiki's copy of a checked card text needs no second check.
// The records are in the git folder (skyfolk-text-checks), shared by the
// worktrees and never pushed.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RUN = 8; // words in a row shared with a source that count as a passage
const SHORT = 6; // a text of fewer words is a name or a label
const PUBLIC = /^(src\/about\/[^/]+\.json|tools\/wiki\/[^/]+\.json|docs\/guide\/[^/]+\.md)$/;

const git = (dir, args, input) => execFileSync("git", ["-C", dir, "-c", "core.quotepath=false", ...args], { input, maxBuffer: 1 << 30, stdio: ["pipe", "pipe", "pipe"] });
const tryGit = (dir, args) => { try { return git(dir, args).toString().trim(); } catch { return ""; } };

export const words = (t) => t.normalize("NFC").toLowerCase().replace(/[\u2019']/g, "").match(/[\p{L}\p{N}\p{M}]+/gu) ?? [];
export const textId = (t) => createHash("sha256").update(words(t).join(" ")).digest("hex").slice(0, 12);

// The texts of one file: [{ where, text }], and the addresses it cites.
export function textsOf(file, body) {
  const texts = [], urls = new Set();
  const add = (where, text) => { if (words(text).length >= SHORT) texts.push({ where, text: text.trim() }); };
  if (file.endsWith(".json")) {
    const data = JSON.parse(body);
    for (const s of Array.isArray(data.sources) ? data.sources : []) if (s.url) urls.add(s.url);
    const walk = (v, at) => {
      if (typeof v === "string") add(at, v);
      // the titles of the sources are citations
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) if (at || !/^(sources|source_title)$/.test(k)) walk(x, at ? `${at}.${k}` : k);
    };
    walk(data, "");
    return { texts, urls: [...urls] };
  }
  let sources = false, code = false;
  body.split(/\r?\n/).forEach((line, i) => {
    if (/^\s*```/.test(line)) { code = !code; return; }
    if (code) return;
    if (/^#+ /.test(line)) sources = /^#+ Sources\s*$/.test(line);
    if (sources && /^\d+\. /.test(line)) { for (const m of line.matchAll(/\]\((https?:[^)\s]+)\)/g)) urls.add(m[1]); return; }
    const plain = line.replace(/<sup>.*?<\/sup>/g, "").replace(/<[^>]*>/g, " ").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\\\|/g, "\u0001").replace(/^\s*(?:[-*]|\d+\.) \*\*.*?\*\*/, "").replace(/\\([*_`<>[\]])/g, "$1");
    for (const cell of plain.split("|")) add(`line ${i + 1}`, cell.replace(/\u0001/g, "|"));
  });
  return { texts, urls: [...urls] };
}

// blobs: [[sha, file]] -> [{ file, texts, urls }]
function readBlobs(dir, blobs) {
  if (!blobs.length) return [];
  const out = git(dir, ["cat-file", "--batch"], blobs.map(([sha]) => `${sha}\n`).join(""));
  let p = 0;
  return blobs.map(([sha, file]) => {
    const nl = out.indexOf(10, p), [, type, size] = out.toString("utf8", p, nl).split(" ");
    if (type !== "blob") throw new Error(`could not read ${file} (${sha})`);
    const body = out.toString("utf8", nl + 1, nl + 1 + Number(size));
    p = nl + 2 + Number(size);
    try { return { file, ...textsOf(file, body) }; } catch (e) { throw new Error(`${file}: ${e.message}`); }
  });
}
const isPage = (f) => /^[^/]+\.md$/.test(f);
const tree = (dir, rev, want) => git(dir, ["ls-tree", "-r", "--full-tree", rev]).toString().split("\n")
  .map((l) => l.match(/^\S+ blob (\S+)\t(.*)$/)).filter((m) => m && want(m[2])).map((m) => [m[1], m[2]]);
const isPublic = (f) => PUBLIC.test(f);

// What is published already: the ids of its texts.
function published(tip, wiki) {
  const known = new Set();
  const addTree = (dir, rev, want) => { for (const f of readBlobs(dir, tree(dir, rev, want))) for (const t of f.texts) known.add(textId(t.text)); };
  const main = tryGit(REPO, ["rev-parse", "-q", "--verify", "refs/remotes/origin/main^{commit}"]);
  if (main) {
    addTree(REPO, main, isPublic);
    const base = tryGit(REPO, ["merge-base", main, tip]);
    if (base && base !== main) addTree(REPO, base, isPublic);
  }
  if (wiki) for (const b of ["master", "main"]) {
    const rev = tryGit(wiki, ["rev-parse", "-q", "--verify", `refs/remotes/origin/${b}^{commit}`]);
    if (rev) addTree(wiki, rev, isPage);
  }
  return known;
}

const read = (dir, files) => files.map((file) => {
  try { return { file, ...textsOf(file, fs.readFileSync(path.join(dir, file), "utf8")) }; } catch (e) { throw new Error(`${file}: ${e.message}`); }
});
const real = (p) => fs.realpathSync(p);
function candidates({ folder, commit, revs }) {
  if (commit) {
    const raw = git(REPO, ["log", "--no-show-signature", "--raw", "--no-abbrev", "--no-renames", "-m", "--root", "--format=", ...revs, "--", "src/about", "tools/wiki", "docs/guide"]).toString();
    const blobs = new Map(tree(REPO, commit, isPublic).map(([s, f]) => [`${s} ${f}`, [s, f]]));
    for (const l of raw.split("\n")) {
      const m = l.match(/^:\d+ 100\d+ \S+ (\S+) [^D]\S*\t(.*)$/);
      if (m && isPublic(m[2])) blobs.set(`${m[1]} ${m[2]}`, [m[1], m[2]]);
    }
    return { files: readBlobs(REPO, [...blobs.values()]), known: published(commit) };
  }
  const dir = folder ? path.resolve(folder) : REPO;
  // a wiki clone has its front page at its root
  const wiki = fs.existsSync(path.join(dir, "Home.md"));
  const list = wiki ? fs.readdirSync(dir).filter(isPage)
    : ["src/about", "tools/wiki", "docs/guide"].flatMap((d) => (fs.existsSync(path.join(dir, d)) ? fs.readdirSync(path.join(dir, d)).map((f) => `${d}/${f}`) : [])).filter(isPublic);
  const top = wiki && tryGit(dir, ["rev-parse", "--show-toplevel"]);
  return { files: read(dir, list), known: published("HEAD", top && real(top) === real(dir) ? dir : null) };
}

// The records, one per line: id, state (ok; seen: compared; hit: compared and
// shares a passage), date, note. The last line of an id counts.
const ledger = () => path.resolve(REPO, git(REPO, ["rev-parse", "--git-common-dir"]).toString().trim(), "skyfolk-text-checks");
function records() {
  const m = new Map();
  if (fs.existsSync(ledger())) for (const l of fs.readFileSync(ledger(), "utf8").split("\n")) { const [id, state] = l.split("\t"); if (state) m.set(id, state); }
  return m;
}
const record = (rows, note) => { if (rows.length) fs.appendFileSync(ledger(), rows.map(([id, state]) => `${id}\t${state}\t${new Date().toISOString().slice(0, 10)}\t${note.replace(/\s+/g, " ")}\n`).join("")); };

// [{ id, file, where, text, urls }], each text once, with the sources of every
// file that holds it.
function pending(from) {
  const { files, known } = candidates(from), done = records(), out = new Map();
  for (const { file, texts, urls } of files) for (const t of texts) {
    const id = textId(t.text);
    if (known.has(id) || done.get(id) === "ok") continue;
    if (!out.has(id)) out.set(id, { id, file, ...t, urls: new Set() });
    for (const u of urls) out.get(id).urls.add(u);
  }
  return [...out.values()].map((t) => ({ ...t, urls: [...t.urls] }));
}

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "\u2019", lsquo: "\u2018", ndash: "\u2013", mdash: "\u2014", shy: "" };
const LETTER = { grave: "\u0300", acute: "\u0301", circ: "\u0302", tilde: "\u0303", uml: "\u0308", ring: "\u030a", cedil: "\u0327" };
export function pageText(html) {
  return html.replace(/<!--[\s\S]*?-->/g, " ").replace(/<(script|style|noscript)\b[\s\S]*?<\/\1\s*>/gi, " ")
    // inline tags do not part a word
    .replace(/<\/?(a|b|i|em|strong|span|u|abbr|mark|small)\b[^>]*>/gi, "").replace(/<[^>]*>/g, " ")
    .replace(/&#(x?)([0-9a-f]+);/gi, (m, x, n) => { const c = parseInt(n, x ? 16 : 10); return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : " "; })
    .replace(/&([a-z])(grave|acute|circ|tilde|uml|ring|cedil);/gi, (_, c, a) => (c + LETTER[a.toLowerCase()]).normalize("NFC"))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? " ");
}

// The passages of RUN words or more that both hold, as the text's words.
export function shared(text, page) {
  const a = words(text), b = Array.isArray(page) ? page : words(page), at = new Set();
  if (a.length < RUN) return [];
  const grams = new Map();
  for (let i = 0; i + RUN <= a.length; i++) { const g = a.slice(i, i + RUN).join(" "); grams.set(g, [...(grams.get(g) ?? []), i]); }
  const first = new Set([...grams.keys()].map((g) => g.slice(0, g.indexOf(" "))));
  for (let j = 0; j + RUN <= b.length; j++) if (first.has(b[j])) for (const i of grams.get(b.slice(j, j + RUN).join(" ")) ?? []) at.add(i);
  const out = [];
  for (let i = 0; i < a.length; i++) if (at.has(i)) { let e = i; while (at.has(e + 1)) e++; out.push(a.slice(i, e + RUN).join(" ")); i = e; }
  return out;
}

async function fetchPage(url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { "user-agent": "Mozilla/5.0 (compatible; skyfolk-text-check)", accept: "text/html,text/plain" } });
    if (!r.ok) return { why: `HTTP ${r.status}` };
    const type = r.headers.get("content-type") ?? "";
    if (!/text\/|xhtml/.test(type)) return { why: `not a web page (${type.split(";")[0] || "no type"})` };
    const buf = Buffer.from(await r.arrayBuffer());
    const cs = (type.match(/charset=["']?([\w-]+)/i) ?? buf.toString("latin1", 0, 2048).match(/charset=["']?([\w-]+)/i))?.[1] ?? "utf-8";
    let html; try { html = new TextDecoder(cs).decode(buf); } catch { html = buf.toString("utf8"); }
    const w = words(pageText(html));
    // a consent page, or a page written by its scripts
    if (w.length < 100) return { why: `only ${w.length} words without its scripts` };
    return { words: w, lang: html.match(/<html[^>]*\blang=["']?([a-z]+)/i)?.[1]?.toLowerCase() };
  } catch (e) { return { why: e.cause?.code || e.cause?.message || e.message || "failed" }; }
}

async function compare(list, given) {
  const pages = new Map(), urls = [...new Set(list.flatMap((t) => t.urls))];
  const queue = urls.filter((u) => !given.has(u));
  for (const [u, f] of given) pages.set(u, { words: words(pageText(fs.readFileSync(f, "utf8"))) });
  await Promise.all(Array.from({ length: 4 }, async () => { for (let u; (u = queue.shift());) pages.set(u, await fetchPage(u)); }));
  const rows = [];
  let file;
  for (const t of list) {
    if (t.file !== file) {
      console.log(`\n== ${file = t.file}`);
      for (const u of t.urls) { const p = pages.get(u); console.log(`   ${!p.words ? `NOT COMPARED, ${p.why}` : `compared${p.lang && p.lang !== "en" ? ` (language: ${p.lang})` : ""}`}: ${u}`); }
      if (!t.urls.length) console.log("   cites no address: nothing to compare with");
    }
    const hits = t.urls.flatMap((u) => (pages.get(u).words ? shared(t.text, pages.get(u).words).map((s) => [u, s]) : []));
    console.log(`\n[${t.id}] ${t.where}\n  ${t.text}`);
    for (const [u, s] of hits) console.log(`  SHARED with ${u}:\n    "${s}"`);
    rows.push([t.id, hits.length ? "hit" : "seen"]);
  }
  record(rows, "compared");
  const n = rows.filter(([, s]) => s === "hit").length, lost = urls.filter((u) => !pages.get(u).words).length;
  console.log(`\n${list.length} texts to read, ${n} sharing ${RUN} words or more in a row with a source; ${lost} of ${urls.length} sources not compared.
Read each text beside its sources. The comparison sees neither a close
translation nor a paraphrase, nor a source it could not fetch: open those in a
browser. Rewrite what follows a source too closely, run this again, then:
  node tools/text-check.mjs ${process.argv[2] && !process.argv[2].startsWith("--") ? `"${process.argv[2]}" ` : ""}--ok "<what they were read against>"`);
}

async function main(argv) {
  const usage = () => { console.error('usage: node tools/text-check.mjs [<wiki clone>] [--source <url>=<file>]... | [<wiki clone>] --ok "<note>" [--keep <id>]... | --pending [<folder> | --commit <sha> <revs>...]'); process.exit(2); };
  if (argv[0] === "--pending") {
    const from = argv[1] === "--commit" ? { commit: argv[2], revs: argv.slice(3) } : { folder: argv[1] };
    if (argv[1] === "--commit" && argv.length < 4) usage();
    for (const t of pending(from)) console.log(`${t.file}: ${t.where}: text not checked for copying (tools/README.md, "Text check"): ${t.text.slice(0, 60)}`);
    console.log("text check: complete"); // privacy-check.sh wants this line
    return;
  }
  let folder, note; const given = new Map(), keep = new Set();
  for (let i = 0; i < argv.length; i++) {
    const v = argv[i + 1];
    if (argv[i] === "--ok" && v?.trim() && !v.startsWith("--")) { note = v; i++; }
    else if (argv[i] === "--keep" && v) { keep.add(v); i++; }
    else if (argv[i] === "--source" && v?.includes("=")) { const k = v.lastIndexOf("="); given.set(v.slice(0, k), v.slice(k + 1)); i++; }
    else if (!argv[i].startsWith("--") && folder === undefined) folder = argv[i];
    else usage();
  }
  const list = pending({ folder });
  if (!list.length) { console.log("No new or changed text."); return; }
  if (!note) return compare(list, given);
  const done = records(), ok = [], left = [];
  for (const t of list) (done.get(t.id) === "seen" || (done.get(t.id) === "hit" && keep.has(t.id)) ? ok : left).push(t);
  record(ok.map((t) => [t.id, "ok"]), note);
  console.log(`${ok.length} texts recorded as read.`);
  for (const t of left) console.log(`left: [${t.id}] ${t.file}: ${t.where}: ${done.get(t.id) === "hit" ? "shares a passage with a source: rewrite it, or name it with --keep" : "not compared yet: run the comparison first"}`);
  if (left.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href)
  main(process.argv.slice(2)).catch((e) => { console.error(`text-check: ${e.message}`); process.exit(2); });
