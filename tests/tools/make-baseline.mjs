#!/usr/bin/env node
// Regenerate the rendering baseline (tests/fixtures/render-baseline.json):
// the "no season, no preview" output of the card for every scene in
// tests/browser/lib/matrix.mjs. The sky does not depend on which seasons the
// build contains (the scenes run with seasonal: false).
//
//   npm run baseline                                   # from the test build of src/ (tests/.build/)
//   node tests/tools/make-baseline.mjs --file other.js --out /tmp/b.json
//
// Only regenerate on purpose, after a deliberate change to the sky, and
// review the diff of the JSON in the commit.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { serve, ROOT } from "../browser/lib/server.mjs";
import { launch, openMock } from "../browser/lib/browser.mjs";
import { scenes, collect, pack } from "../browser/lib/matrix.mjs";

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const file = path.resolve(arg("--file", path.join(ROOT, "tests", ".build", "skyfolk.js")));
const out = path.resolve(arg("--out", path.join(ROOT, "tests", "fixtures", "render-baseline.json")));

const server = await serve({ "/__alt/skyfolk.js": file });
const browser = await launch();
try {
  const env = { url: server.url, browser };
  const p = await openMock(env, { mode: "window", query: { src: "/__alt/skyfolk.js?v=baseline", tiles: "0", lazy: "1" }, cfg: { seasonal: false } });
  const snaps = await collect(p, scenes());
  if (p.errs.length) throw new Error(p.errs.join("\n"));
  const sha1 = crypto.createHash("sha1").update(fs.readFileSync(file)).digest("hex");
  const data = { generated: new Date().toISOString().slice(0, 10), source: path.relative(ROOT, file), sha1, count: snaps.length, ...pack(snaps) };
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(data, null, 1) + "\n");
  console.log(`wrote ${path.relative(process.cwd(), out)}: ${snaps.length} scenes, ${data.html.length} distinct layers (from ${data.source}, sha1 ${sha1.slice(0, 8)})`);
} finally {
  await browser.close();
  await server.close();
}
