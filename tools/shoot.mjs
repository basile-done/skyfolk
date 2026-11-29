#!/usr/bin/env node
// Screenshot helper for reviewing a show on the test mock dashboard.
//
// Usage (from the repository root, after `npm ci`):
//   node tools/shoot.mjs "<sf_preview tokens>" <outDir> [width=1280] [times=3,7,12,18,26] [cols]
// Example:
//   node tools/shoot.mjs "paste:day:1,sunny,morning" /tmp/shots/paste-hunt 1280 3,7,12,18,26
//
// It builds the card from src/ (tests/.build/), serves this repository on
// 127.0.0.1, opens tests/browser/mock/index.html?sf_preview=<tokens> in
// headless Chromium (viewport <width> x 800), and saves one PNG per time
// (seconds after load) into <outDir>, plus info.json with the strip text, the
// actors, fixed things and decorations seen at each time, and any page or
// console errors. `cols` sets the number of tile columns per section of the
// mock (default 2).
// Do not pass "force": the helper's browser has normal motion.
// The token grammar and the link files of every show: tools/README.md.
import fs from "node:fs";
import path from "node:path";
import { launch, openMock } from "../tests/browser/lib/browser.mjs";
import { serve } from "../tests/browser/lib/server.mjs";
import { writeTestBuilds } from "../dev/build.mjs";

const [spec, out, width = "1280", times = "3,7,12,18,26", cols] = process.argv.slice(2);
if (!spec || !out) { console.error("usage: node tools/shoot.mjs <tokens> <outDir> [width] [times] [cols]"); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
writeTestBuilds(); // the mock loads tests/.build/skyfolk.js
const server = await serve(), browser = await launch();
const info = { spec, width: +width, shots: [], errors: [] };
try {
  const query = { sf_preview: spec, ...(cols ? { cols } : {}) };
  const p = await openMock({ browser, url: server.url }, { mode: "window", viewport: { width: +width, height: 800 }, query });
  const t0 = Date.now();
  for (const t of times.split(",").map(Number)) {
    const wait = t * 1000 - (Date.now() - t0);
    if (wait > 0) await p.waitForTimeout(wait);
    const file = path.join(out, `w${width}-t${String(t).padStart(2, "0")}.png`);
    await p.screenshot({ path: file });
    const seen = await p.evaluate(() => {
      const names = (sel, key) => [...document.querySelectorAll(sel)].map((e) => e.dataset[key]).filter(Boolean);
      const count = (a) => Object.entries(a.reduce((m, n) => ((m[n] = (m[n] || 0) + 1), m), {})).map(([k, v]) => `${k}×${v}`);
      const deep = (root, found = []) => { for (const e of root.querySelectorAll("*")) { if (e.localName === "skyfolk-card") found.push(e); if (e.shadowRoot) deep(e.shadowRoot, found); } return found; };
      const card = deep(document)[0];
      return {
        strip: card && card.shadowRoot ? card.shadowRoot.querySelector("ha-card").innerText.replace(/\s+/g, " ").trim() : null,
        actors: count(names("#skyfolk-show [data-sf-actor]", "sfActor")),
        fixed: count(names("#skyfolk-show [data-sf-fixed]", "sfFixed")),
        decor: count(names("#skyfolk-decor [data-sf-decor]", "sfDecor")),
        layer: (document.querySelector("#skyfolk-layer") || {}).className || null,
      };
    });
    info.shots.push({ t, file, ...seen });
  }
  info.errors = p.errs;
} catch (e) { info.errors.push(String(e)); }
fs.writeFileSync(path.join(out, "info.json"), JSON.stringify(info, null, 1));
console.log(JSON.stringify(info, null, 1));
await browser.close(); await server.close();
