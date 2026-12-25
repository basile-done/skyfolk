#!/usr/bin/env node
// Writes the review prompts of a show, one per photographed link, without a
// model (tools/README.md, "Reviewing a show from pictures"):
//
//   node tools/review-prompt.mjs <id> <reviewDir> [--folder=<path>]
//
// Reads <reviewDir>/<id>/stills/<nn>/info.json (tools/shoot.mjs --dense) and
// <reviewDir>/<id>/scenario.md, the show's design notes; without that file it
// uses what the repository says of the show (scenario-thin.md, written here).
// Writes <reviewDir>/<id>/prompt-<nn>.txt: tools/review-rules.md filled in.
// --folder is where the reviewer finds the pictures, when not where they are.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { linksFile, linksOf, reviewDir, ROOT, showOf } from "./review-lib.mjs";

const RULES = path.join(path.dirname(fileURLToPath(import.meta.url)), "review-rules.md");
const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
// Changes by itself when the rules or the question change.
export const promptVersion = () => crypto.createHash("sha256").update(read(RULES)).digest("hex").slice(0, 8);

// What the repository says of a show that has no design notes at hand: the
// first comment of its source, its about file and its links' labels.
export function thinScenario(id, root = ROOT) {
  const { source } = showOf(id, root), head = [];
  for (const l of read(source).split("\n")) { if (!l.startsWith("//") || /^\/\/ -{3}/.test(l)) break; head.push(l.replace(/^\/\/ ?/, "")); }
  const about = JSON.parse(read(path.join(root, "src", "about", `${id}.json`)));
  const told = (o) => Object.entries(o || {}).filter(([, v]) => typeof v === "string").map(([k, v]) => `${k}: ${v}`);
  const list = (title, a) => (a.length ? `\n## ${title}\n\n${a.map((x) => `- ${x}`).join("\n")}\n` : "");
  return `## What the show plays\n\n${head.join("\n")}\n\n## The holiday\n\n${about.summary}\n${list("Its scenes", told(about.scenes))}${list("Its weather", told(about.weather))}${list("What each review link shows", linksOf(linksFile(id, root)).map((k) => k.label))}`;
}

export function promptFor(info, scenario, folder) {
  const last = `t${(info.seconds - 1 / info.perSecond).toFixed(2).padStart(5, "0")}.png`;
  const fill = { ...info, folder, last, tokens: info.spec, scenario: scenario.trim() };
  return read(RULES).replace(/\{\{(\w+)\}\}/g, (all, k) => { if (fill[k] === undefined) throw new Error(`review-rules.md: nothing to put at ${all}`); return fill[k]; });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2), folder = args.find((a) => a.startsWith("--folder="))?.slice(9);
  const [id, dir] = args.filter((a) => !a.startsWith("--"));
  if (!id || !dir) { console.error("usage: node tools/review-prompt.mjs <id> <reviewDir> [--folder=<path>]"); process.exit(2); }
  const home = path.join(reviewDir(dir), id), stills = path.join(home, "stills"), own = path.join(home, "scenario.md");
  let scenario;
  if (fs.existsSync(own)) scenario = read(own);
  else fs.writeFileSync(path.join(home, "scenario-thin.md"), (scenario = thinScenario(id)));
  let n = 0;
  for (const nn of fs.readdirSync(stills).filter((d) => /^\d\d+$/.test(d)).sort()) {
    const info = path.join(stills, nn, "info.json");
    if (!fs.existsSync(info)) continue;
    const i = JSON.parse(read(info));
    if (!i.pictures) { console.error(`link ${nn}: no pictures (${i.errors[0] || "?"})`); continue; }
    fs.writeFileSync(path.join(home, `prompt-${nn}.txt`), promptFor(i, scenario, folder || path.join(stills, nn)));
    n++;
  }
  console.log(`${id}: ${n} prompt(s), ${fs.existsSync(own) ? "scenario.md" : "thin scenario"}, prompt version ${promptVersion()}`);
}
