#!/usr/bin/env node
// Screenshot helper for reviewing a show on the test mock dashboard.
//
// Usage (from the repository root, after `npm ci`):
//   node tools/shoot.mjs "<sf_preview tokens>" <outDir> [width=1280] [times=3,7,12,18,26] [cols] [flags]
//   node tools/shoot.mjs --links=<id|file> <outDir> [width=1280] [times=3,7,12,18,26] [cols] [flags]
// Flags (anywhere): --look=demo|plain (default demo; plain when `cols` is given),
//   --demo=home|outside|gallery (default home), --amb=auto|day|night|snow|night-snow,
//   --height=800, --scale=1; with --links also --only=<n,n,…> (those lines only,
//   counted from 1), --phone=<n,n,…> (those lines also at 390 px), --jobs=<n>
//   (scenes at once, default 1)
// Example:
//   node tools/shoot.mjs "paste-ro:day:1,sunny,morning" /tmp/shots/paste-hunt 1280 3,7,12,18,26
//   node tools/shoot.mjs "unu-iunie-ro:day,sunny,afternoon,22" /tmp/shots/kite --demo=outside
//   node tools/shoot.mjs --links=hanukkah-us /tmp/shots/hanukkah --phone=4,7,16
//
// It builds the card from src/ into tests/.build/skyfolk.js, unless that
// build is already of the current src/ and build code (a content hash in
// tests/.build/.inputs.json; under SF_PREBUILT=1 it uses the build as it is,
// unchecked), serves this repository on 127.0.0.1, opens
// tests/browser/mock/index.html?sf_preview=<tokens> in headless Chromium
// (viewport <width> x <height>), and saves one PNG per time (seconds after
// load) into <outDir>, plus info.json with the strip text, the actors, fixed
// things and decorations seen at each time, the look, the font and any page
// or console errors. With --links it does that for every line of a links
// file (tools/links/<id>.txt, or a path), each scene in a fresh page of the
// same browser, into <outDir>/<nn>-<label>/; the card is built at most once.
// The demo look is a realistic dashboard (tests/browser/mock/demo/); the
// plain look is the empty tiles of the test suites, where `cols` sets the
// number of tile columns per section (default 2).
// Do not pass "force": the helper's browser has normal motion.
// The token grammar and the link files of every show: tools/README.md.
import fs from "node:fs";
import path from "node:path";
import { launch, openMock } from "../tests/browser/lib/browser.mjs";
import { serve, ROOT } from "../tests/browser/lib/server.mjs";
import { ensureMainTestBuild } from "../dev/build.mjs";
import { seen, demoFont } from "./shot-info.mjs";

const args = process.argv.slice(2), flags = {};
const pos = args.filter((a) => { const m = /^--([a-z]+)=(.*)$/.exec(a); if (m) flags[m[1]] = m[2]; return !m; });
const batch = "links" in flags;
const [spec, out, width = "1280", times = "3,7,12,18,26", cols] = batch ? [null, ...pos] : pos;
if (!(batch ? flags.links : spec) || !out) { console.error("usage: node tools/shoot.mjs <tokens> <outDir> [width] [times] [cols] [--look=demo|plain] [--demo=home|outside|gallery] [--amb=…] [--height=800] [--scale=1]\n       node tools/shoot.mjs --links=<id|file> <outDir> [width] [times] [cols] [--only=n,n] [--phone=n,n] [--jobs=1] [same flags]"); process.exit(2); }
const look = flags.look || (cols ? "plain" : "demo"), demo = flags.demo || "home", height = +(flags.height || 800), scale = +(flags.scale || 1);
const FLAGS = ["look", "demo", "amb", "height", "scale", ...(batch ? ["links", "only", "phone", "jobs"] : [])], BATCH = ["only", "phone", "jobs"];
const bad = (msg) => { console.error(msg); process.exit(2); };
for (const a of args) if (a.startsWith("--") && !/^--([a-z]+)=/.test(a)) bad(`unknown flag ${a} (flags take a value: --name=value)`);
for (const k of Object.keys(flags)) if (!batch && BATCH.includes(k)) bad(`--${k} goes with --links=<id|file>`);
for (const k of Object.keys(flags)) if (!FLAGS.includes(k)) bad(`unknown flag --${k} (known: ${FLAGS.map((f) => `--${f}`).join(", ")})`);
if (!["demo", "plain"].includes(look)) bad(`unknown --look=${look} (demo or plain)`);
if (!["home", "outside", "gallery"].includes(demo)) bad(`unknown --demo=${demo} (home, outside or gallery)`);
if (flags.amb && !["auto", "day", "night", "snow", "night-snow"].includes(flags.amb)) bad(`unknown --amb=${flags.amb} (auto, day, night, snow or night-snow)`);
if (!(height > 0) || !(scale > 0)) bad("--height and --scale take a positive number");
if (!/^[1-9]\d*$/.test(width)) bad(`the width is a number of pixels, not ${width}${batch ? " (with --links, the tokens come from the file: the output folder comes first)" : ""}`);
if (!/^\d+(\.\d+)?(,\d+(\.\d+)?)*$/.test(times)) bad(`the times are seconds after load, comma-separated, not ${times}`);
const nums = (k) => (flags[k] ? flags[k].split(",").map((n) => (/^[1-9]\d*$/.test(n) ? +n : bad(`--${k} takes line numbers counted from 1: ${flags[k]}`))) : []);

// The scenes to shoot: [{ spec, dir, width, info }].
let jobs;
if (batch) {
  const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
  const file = isFile(flags.links) ? flags.links : path.join(ROOT, "tools", "links", `${flags.links}.txt`);
  if (!isFile(file)) bad(`no links file ${flags.links} (an id from tools/links/ or a path)`);
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  const links = lines.map((l, i) => {
    const at = l.lastIndexOf("|");
    if (at < 0) bad(`${file}, link ${i + 1}: not "<label> | <tokens>": ${l}`);
    return { n: i + 1, label: l.slice(0, at).trim(), spec: l.slice(at + 1).trim() };
  });
  const only = nums("only"), phone = nums("phone");
  if (!links.length) bad(`${file} has no links`);
  for (const n of [...only, ...phone]) if (n > links.length) bad(`${file} has ${links.length} links, not ${n}`);
  for (const n of phone) if (only.length && !only.includes(n)) bad(`--phone=${n}: line ${n} is not in --only`);
  if (!/^[1-9]\d*$/.test(flags.jobs || "1")) bad("--jobs takes a whole number from 1");
  const dirOf = (k) => path.join(out, `${String(k.n).padStart(2, "0")}-${k.label.replace(/[^A-Za-z0-9]/g, "-").slice(0, 16)}`);
  const chosen = links.filter((k) => !only.length || only.includes(k.n));
  jobs = [
    ...chosen.map((k) => ({ spec: k.spec, dir: dirOf(k), width: +width, info: "info.json" })),
    ...chosen.filter((k) => phone.includes(k.n) && +width !== 390).map((k) => ({ spec: k.spec, dir: dirOf(k), width: 390, info: "info-w390.json" })),
  ];
} else jobs = [{ spec, dir: out, width: +width, info: "info.json" }];

// One scene in a fresh page: its PNGs and its info file.
async function shoot(env, job) {
  fs.mkdirSync(job.dir, { recursive: true });
  const info = { spec: job.spec, width: job.width, height, scale, look, ...(look === "demo" ? { demo } : {}), font: null, shots: [], errors: [] };
  let p;
  try {
    const query = { sf_preview: job.spec, ...(cols ? { cols } : {}), ...(look === "demo" ? { demo, ...(flags.amb ? { amb: flags.amb } : {}) } : {}) };
    p = await openMock(env, { mode: "window", viewport: { width: job.width, height }, scale, query });
    const t0 = Date.now();
    if (look === "demo") info.font = await demoFont(p);
    for (const t of times.split(",").map(Number)) {
      const wait = t * 1000 - (Date.now() - t0);
      if (wait > 0) await p.waitForTimeout(wait);
      const file = path.join(job.dir, `w${job.width}-t${String(t).padStart(2, "0")}.png`);
      await p.screenshot({ path: file });
      info.shots.push({ t, file, ...(await seen(p)) });
    }
    info.errors = p.errs;
  } catch (e) { info.errors.push(String(e)); }
  fs.writeFileSync(path.join(job.dir, job.info), JSON.stringify(info, null, 1));
  if (p) await p.context().close().catch(() => {});
  return info;
}

// the mock loads tests/.build/skyfolk.js: built again only when src/ or the build
// changed (dev/build.mjs, ensureMainTestBuild); the line goes to stderr, since
// one link's stdout is its info JSON
if (process.env.SF_PREBUILT !== "1") {
  const t = Date.now(), { built } = ensureMainTestBuild();
  console.error(built ? `card built (${Math.round((Date.now() - t) / 1000)} s)` : "card unchanged since the last build: reused");
} else if (!fs.existsSync(path.join(ROOT, "tests", ".build", "skyfolk.js"))) bad("SF_PREBUILT=1 but tests/.build/skyfolk.js is not built: run without it once");
const server = await serve(), browser = await launch(), env = { browser, url: server.url };
if (!batch) console.log(JSON.stringify(await shoot(env, jobs[0]), null, 1));
else {
  // A pool of --jobs pages; each scene reports one line as it finishes.
  const queue = [...jobs], t0 = Date.now(), summary = [];
  await Promise.all(Array.from({ length: Math.min(+(flags.jobs || 1), queue.length) }, async () => {
    for (let job; (job = queue.shift()); ) {
      const info = await shoot(env, job), file = path.join(job.dir, job.info);
      summary.push(file);
      console.log(`${path.relative(out, file)}: ${info.errors.length ? `${info.errors.length} error(s): ${info.errors[0]}` : "ok"} (${Math.round((Date.now() - t0) / 1000)} s)`);
    }
  }));
  console.log(`${summary.length} scene(s) in ${out}`);
}
await browser.close(); await server.close();
