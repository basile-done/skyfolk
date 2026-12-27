#!/usr/bin/env node
// Puts the website's front page together: site/ (the page), the card as
// shipped (dist/skyfolk*.js, next to the page, where the core looks for its
// show files) and the one README picture the page falls back to.
//
//   node dev/build-site.mjs [outDir]     # default _site/ (not committed)
//
// The page runs the card itself, so there is nothing to generate: this only
// copies. .github/workflows/pages.yml publishes the folder.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.resolve(process.argv[2] || path.join(root, "_site"));
if (out === root || !path.relative(out, path.join(root, "site")).startsWith("..")) { console.error("the output folder cannot be the repository or hold site/"); process.exit(2); }

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "images"), { recursive: true });
let n = 0, bytes = 0;
const copy = (from, to) => { fs.copyFileSync(from, to); n++; bytes += fs.statSync(to).size; };
for (const f of fs.readdirSync(path.join(root, "site"))) copy(path.join(root, "site", f), path.join(out, f));
// The self-test is for a real Home Assistant; everything else is what an install gets.
for (const f of fs.readdirSync(path.join(root, "dist"))) if (/^skyfolk.*\.js$/.test(f) && f !== "skyfolk-selftest.js") copy(path.join(root, "dist", f), path.join(out, f));
copy(path.join(root, "docs", "images", "christmas-night.webp"), path.join(out, "images", "christmas-night.webp"));
fs.writeFileSync(path.join(out, ".nojekyll"), "");
console.log(`wrote ${out}: ${n} files, ${(bytes / 1048576).toFixed(1)} MB`);
