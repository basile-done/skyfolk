// Writes the wiki's guide pages from docs/guide/ (tools/README.md, "Guide
// pages"). The holiday pages are written by tools/wiki.mjs.
//
//   node tools/wiki-guides.mjs <clone of the wiki>
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const GUIDE = fileURLToPath(new URL("../docs/guide/", import.meta.url));
const BLOB = "https://github.com/basile-done/skyfolk/blob/main/";

// Settings.md#x -> Settings#x; ../../dev/SEASONS.md -> its address on GitHub
export const wikiLinks = (md) => md
  .replace(/\]\(\.\.\/\.\.\/([^)\s]+)\)/g, (_, file) => `](${BLOB}${file})`)
  .replace(/\]\(([A-Za-z][\w-]*)\.md(#[^)\s]*)?\)/g, (_, page, hash) => `](${page}${hash ?? ""})`);

export const guides = () => fs.readdirSync(GUIDE).filter((f) => f.endsWith(".md")).sort()
  .map((f) => [f, wikiLinks(fs.readFileSync(path.join(GUIDE, f), "utf8").replace(/\r\n/g, "\n"))]);

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = process.argv[2];
  if (!out || !fs.existsSync(out)) { console.error("usage: node tools/wiki-guides.mjs <clone of the wiki>"); process.exit(2); }
  for (const [f, md] of guides()) fs.writeFileSync(path.join(out, f), md);
  console.log(`${guides().length} files in ${out}`);
}
