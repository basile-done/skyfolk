#!/usr/bin/env node
// Cuts a screencast taken by tools/readme-shots.mjs (an entry with `loop`)
// into an animated WebP for the README.
//
// Usage (needs ffmpeg with libwebp):
//   node tools/readme-webp.mjs <shotDir> <out.webp> --from <s> --seconds <s>
//        [--fps 12] [--crop x,y,w,h] [--width <px>] [--q 80]
//
// <shotDir> is <outDir>/<name> of readme-shots.mjs (with info.json and loop/).
// --from is counted from the first frame of the screencast. The frames are
// resampled to a constant rate by their timestamps (each tick shows the latest
// frame at or before it), cropped (in frame pixels), scaled down with an area
// filter to --width when given, and written as a looping, lossy animated WebP.
// It prints the size; lower --q or --fps when a file is too large.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const [dir, out, ...rest] = process.argv.slice(2);
const opt = { fps: 12, q: 80 };
for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, "")] = rest[i + 1];
if (!dir || !out || opt.from == null || opt.seconds == null) {
  console.error("usage: node tools/readme-webp.mjs <shotDir> <out.webp> --from <s> --seconds <s> [--fps 12] [--crop x,y,w,h] [--width px] [--q 80]");
  process.exit(2);
}
const info = JSON.parse(fs.readFileSync(path.join(dir, "info.json"), "utf8"));
const frames = info.loop || [];
if (!frames.length) { console.error(`${dir}: no screencast frames (an entry without loop?)`); process.exit(2); }
const t0 = frames[0].ts, from = +opt.from, secs = +opt.seconds, fps = +opt.fps;
const n = Math.round(secs * fps), list = [];
let j = 0;
for (let k = 0; k < n; k++) {
  const t = t0 + from + k / fps;
  while (j + 1 < frames.length && frames[j + 1].ts <= t) j++;
  list.push(frames[j].file);
}
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sf-webp-"));
const concat = path.join(tmp, "list.txt");
fs.writeFileSync(concat, list.map((f) => `file '${f.replace(/'/g, "'\\''")}'\nduration ${1 / fps}`).join("\n") + `\nfile '${list[list.length - 1]}'\n`);
const vf = [];
if (opt.crop) { const [x, y, w, h] = opt.crop.split(",").map(Number); vf.push(`crop=${w}:${h}:${x}:${y}`); }
if (opt.width) vf.push(`scale=${opt.width}:-2:flags=area`);
vf.push(`fps=${fps}`);
execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", concat,
  "-vf", vf.join(","), "-c:v", "libwebp_anim", "-lossless", "0", "-compression_level", "6", "-q:v", String(opt.q),
  "-loop", "0", "-an", out], { stdio: "inherit" });
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${out}: ${n} frames at ${fps} fps, ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
