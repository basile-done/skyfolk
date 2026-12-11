#!/usr/bin/env node
// Screenshot helper for reviewing a show on the test mock dashboard.
//
// Usage (from the repository root, after `npm ci`):
//   node tools/shoot.mjs "<sf_preview tokens>" <outDir> [width=1280] [times=3,7,12,18,26] [cols] [flags]
// Flags (anywhere): --look=demo|plain (default demo; plain when `cols` is given),
//   --demo=home|outside|gallery (default home), --amb=auto|day|night|snow|night-snow,
//   --height=800, --scale=1
// Example:
//   node tools/shoot.mjs "paste-ro:day:1,sunny,morning" /tmp/shots/paste-hunt 1280 3,7,12,18,26
//   node tools/shoot.mjs "unu-iunie-ro:day,sunny,afternoon,22" /tmp/shots/kite --demo=outside
//
// It builds the card from src/ (tests/.build/), serves this repository on
// 127.0.0.1, opens tests/browser/mock/index.html?sf_preview=<tokens> in
// headless Chromium (viewport <width> x <height>), and saves one PNG per time
// (seconds after load) into <outDir>, plus info.json with the strip text, the
// actors, fixed things and decorations seen at each time, the look, the font
// and any page or console errors. The demo look is a realistic dashboard
// (tests/browser/mock/demo/); the plain look is the empty tiles of the test
// suites, where `cols` sets the number of tile columns per section (default 2).
// Do not pass "force": the helper's browser has normal motion.
// The token grammar and the link files of every show: tools/README.md.
import fs from "node:fs";
import path from "node:path";
import { launch, openMock } from "../tests/browser/lib/browser.mjs";
import { serve } from "../tests/browser/lib/server.mjs";
import { writeTestBuilds } from "../dev/build.mjs";
import { seen, demoFont } from "./shot-info.mjs";

const args = process.argv.slice(2), flags = {};
const pos = args.filter((a) => { const m = /^--([a-z]+)=(.*)$/.exec(a); if (m) flags[m[1]] = m[2]; return !m; });
const [spec, out, width = "1280", times = "3,7,12,18,26", cols] = pos;
if (!spec || !out) { console.error("usage: node tools/shoot.mjs <tokens> <outDir> [width] [times] [cols] [--look=demo|plain] [--demo=home|outside|gallery] [--amb=…] [--height=800] [--scale=1]"); process.exit(2); }
const look = flags.look || (cols ? "plain" : "demo"), demo = flags.demo || "home", height = +(flags.height || 800), scale = +(flags.scale || 1);
const FLAGS = ["look", "demo", "amb", "height", "scale"];
const bad = (msg) => { console.error(msg); process.exit(2); };
for (const a of args) if (a.startsWith("--") && !/^--([a-z]+)=/.test(a)) bad(`unknown flag ${a} (flags take a value: --name=value)`);
for (const k of Object.keys(flags)) if (!FLAGS.includes(k)) bad(`unknown flag --${k} (known: ${FLAGS.map((f) => `--${f}`).join(", ")})`);
if (!["demo", "plain"].includes(look)) bad(`unknown --look=${look} (demo or plain)`);
if (!["home", "outside", "gallery"].includes(demo)) bad(`unknown --demo=${demo} (home, outside or gallery)`);
if (flags.amb && !["auto", "day", "night", "snow", "night-snow"].includes(flags.amb)) bad(`unknown --amb=${flags.amb} (auto, day, night, snow or night-snow)`);
if (!(height > 0) || !(scale > 0)) bad("--height and --scale take a positive number");
fs.mkdirSync(out, { recursive: true });
writeTestBuilds(); // the mock loads tests/.build/skyfolk.js
const server = await serve(), browser = await launch();
const info = { spec, width: +width, height, scale, look, ...(look === "demo" ? { demo } : {}), font: null, shots: [], errors: [] };
try {
  const query = { sf_preview: spec, ...(cols ? { cols } : {}), ...(look === "demo" ? { demo, ...(flags.amb ? { amb: flags.amb } : {}) } : {}) };
  const p = await openMock({ browser, url: server.url }, { mode: "window", viewport: { width: +width, height }, scale, query });
  const t0 = Date.now();
  if (look === "demo") info.font = await demoFont(p);
  for (const t of times.split(",").map(Number)) {
    const wait = t * 1000 - (Date.now() - t0);
    if (wait > 0) await p.waitForTimeout(wait);
    const file = path.join(out, `w${width}-t${String(t).padStart(2, "0")}.png`);
    await p.screenshot({ path: file });
    info.shots.push({ t, file, ...(await seen(p)) });
  }
  info.errors = p.errs;
} catch (e) { info.errors.push(String(e)); }
fs.writeFileSync(path.join(out, "info.json"), JSON.stringify(info, null, 1));
console.log(JSON.stringify(info, null, 1));
await browser.close(); await server.close();
