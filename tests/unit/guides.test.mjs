// The README and the wiki guides (docs/guide/, tools/wiki-guides.mjs): every
// link between them, to a heading or to a file of the repository, leads
// somewhere.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { guides, wikiLinks } from "../../tools/wiki-guides.mjs";

const ROOT = new URL("../../", import.meta.url);
const HOME = "https://github.com/basile-done/skyfolk";
const readme = fs.readFileSync(new URL("README.md", ROOT), "utf8").replace(/\r\n/g, "\n");
const pages = new Map(guides().map(([f, md]) => [f.replace(/\.md$/, ""), md]));
const links = (md) => [...md.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
const anchors = (md) => new Set([...md.matchAll(/^#+ (.+)$/gm)].map((m) => m[1].toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/ /g, "-")));

function check(from, own, link) {
  const [url, hash] = link.split("#"), at = `${from}: ${link}`;
  const wiki = url.startsWith(`${HOME}/wiki/`) ? url.slice(HOME.length + 6) : from !== "README" && /^[\w-]+$/.test(url) ? url : null;
  if (wiki === "Home") return;
  if (wiki !== null) {
    assert.ok(pages.has(wiki), at);
    if (hash) assert.ok(anchors(pages.get(wiki)).has(hash), at);
  } else if (url === "" || url === HOME) {
    if (hash) assert.ok(anchors(url === "" ? own : readme).has(hash), at);
  } else if (url.startsWith(`${HOME}/blob/main/`)) assert.ok(fs.existsSync(new URL(url.slice(HOME.length + 11), ROOT)), at);
  else if (!url.startsWith("https://")) assert.ok(from === "README" && fs.existsSync(new URL(url, ROOT)), at);
}

test("every link of the README and the guides leads to a page, a heading or a file that exists", () => {
  for (const l of links(readme)) check("README", readme, l);
  for (const [name, md] of pages) for (const l of links(md)) check(name, md, l);
});

test("the sidebar lists every guide, and the README links to every one", () => {
  for (const name of pages.keys()) if (name !== "_Sidebar") {
    assert.ok(links(pages.get("_Sidebar")).includes(name), `_Sidebar: ${name}`);
    assert.ok(links(readme).includes(`${HOME}/wiki/${name}`), `README: ${name}`);
  }
});

test("the README keeps the headings that released cards and the website link to", () => {
  for (const a of ["configuration", "a-ready-made-dashboard", "quick-start"]) assert.ok(anchors(readme).has(a), a);
});

test("wikiLinks: a guide loses its .md, a file of the repository gets its address", () => {
  assert.equal(wikiLinks("[a](Settings.md#x) [b](../../dev/SEASONS.md) [c](#y)"), `[a](Settings#x) [b](${HOME}/blob/main/dev/SEASONS.md) [c](#y)`);
});
