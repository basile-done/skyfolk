#!/usr/bin/env node
// Candidate frames for the README images, taken on the demo dashboard.
//
// Usage (from the repository root, after `npm ci`):
//   node tools/readme-shots.mjs <outDir> [name …]
//
// For each image below (all of them, or the names given) it opens the mock
// dashboard in window mode with the image's demo view, viewport, device scale
// and sf_preview tokens, takes a frame every 2 s from 4 s to 40 s into
// <outDir>/<name>/tNN.png, and writes <outDir>/<name>/info.json (per frame:
// strip text, actors, fixed things, decorations; plus the font and any page
// errors). Pick the frame that shows what the list says, by eye. The
// "overview" entries are single full-page captures without a show, for
// review. It never writes into docs/images/: copy an approved frame there by
// hand (see tools/README.md).
import fs from "node:fs";
import path from "node:path";
import { launch, openMock } from "../tests/browser/lib/browser.mjs";
import { serve, ROOT } from "../tests/browser/lib/server.mjs";
import { writeTestBuilds } from "../dev/build.mjs";
import { seen, demoFont } from "./shot-info.mjs";

const DESK = { width: 1280, height: 800 }, PHONE = { width: 390, height: 800 }, WIDE = { width: 1440, height: 900 };
const XMAS = "christmas:day,snowy,night,freezing,-8", DAY = "partlycloudy,afternoon,17";
const QUIET = { seasonal: false };
// name: the docs/images file it would replace (or what it is); show: what the chosen frame must show.
export const IMAGES = [
  { name: "christmas-snow-night", demo: "home", viewport: DESK, tokens: XMAS, show: "the sleigh over the cards, caps on every card, Santa or a gift on a card top; the porch camera at night with snow" },
  { name: "easter-egg-hunt", demo: "home", viewport: DESK, tokens: "paste:day:1,sunny,morning,mild,12", show: "the hare on a card top and at least three eggs on card tops" },
  { name: "childrens-day-kite", demo: "outside", viewport: DESK, tokens: "unu-iunie:day,sunny,afternoon,22", show: "the girl with the kite, and balloons or bubbles" },
  { name: "storm-sky", demo: "home", viewport: DESK, tokens: "lightning-rainy,dusk,14,2026-10-15", show: "rain over a dusk sky, no characters; a lightning flash if a frame has one" },
  { name: "phone-national-day", demo: "home", viewport: PHONE, tokens: "ziua-nationala:day,partlycloudy,afternoon", show: "bunting on the card tops and the hora dancers" },
  // alternatives for the maintainer's choice
  { name: "christmas-snow-night-1440", demo: "home", viewport: WIDE, tokens: XMAS, show: "as christmas-snow-night, four columns" },
  { name: "christmas-snow-night-2x", demo: "home", viewport: DESK, scale: 2, tokens: XMAS, show: "as christmas-snow-night, device scale 2" },
  { name: "easter-egg-hunt-2x", demo: "home", viewport: DESK, scale: 2, tokens: "paste:day:1,sunny,morning,mild,12", show: "as easter-egg-hunt, device scale 2" },
  // overviews without a show (full page)
  { name: "overview-home-1280", demo: "home", viewport: DESK, tokens: DAY, cfg: QUIET, full: true, times: [3], show: "the whole Home view" },
  { name: "overview-home-390", demo: "home", viewport: PHONE, tokens: DAY, cfg: QUIET, full: true, times: [3], show: "the whole Home view on a phone" },
  { name: "overview-outside-1280", demo: "outside", viewport: DESK, tokens: DAY, cfg: QUIET, full: true, times: [3], show: "the whole Outside view" },
  { name: "overview-outside-390", demo: "outside", viewport: PHONE, tokens: DAY, cfg: QUIET, full: true, times: [3], show: "the whole Outside view on a phone" },
  { name: "overview-gallery", demo: "gallery", viewport: WIDE, tokens: DAY, cfg: QUIET, full: true, times: [3], show: "every card type, scene variant and icon" },
];
const TIMES = Array.from({ length: 19 }, (_, i) => 4 + i * 2);

const [out, ...names] = process.argv.slice(2);
if (!out) { console.error(`usage: node tools/readme-shots.mjs <outDir> [name …]\nnames: ${IMAGES.map((i) => i.name).join(", ")}`); process.exit(2); }
if ((path.resolve(out) + path.sep).startsWith(path.join(ROOT, "docs") + path.sep)) { console.error("refusing to write under docs/: candidates go to a folder outside the repository"); process.exit(2); }
const list = names.length ? IMAGES.filter((i) => names.includes(i.name)) : IMAGES;
for (const n of names) if (!IMAGES.some((i) => i.name === n)) { console.error(`unknown image ${n}`); process.exit(2); }

writeTestBuilds();
const server = await serve(), browser = await launch();
for (const img of list) {
  const dir = path.join(out, img.name);
  fs.mkdirSync(dir, { recursive: true });
  const info = { name: img.name, demo: img.demo, tokens: img.tokens, viewport: img.viewport, scale: img.scale || 1, show: img.show, font: null, frames: [], errors: [] };
  try {
    const p = await openMock({ browser, url: server.url }, { mode: "window", viewport: img.viewport, scale: img.scale || 1, cfg: img.cfg, query: { demo: img.demo, sf_preview: img.tokens } });
    const t0 = Date.now();
    info.font = await demoFont(p);
    for (const t of img.times || TIMES) {
      const wait = t * 1000 - (Date.now() - t0);
      if (wait > 0) await p.waitForTimeout(wait);
      if (img.full) {
        // grow the viewport to the whole page, so the fixed sky covers it all
        const h = await p.evaluate(() => document.scrollingElement.scrollHeight);
        await p.setViewportSize({ width: img.viewport.width, height: h });
        await p.waitForTimeout(800);
      }
      const file = path.join(dir, `t${String(t).padStart(2, "0")}.png`);
      await p.screenshot({ path: file });
      info.frames.push({ t, file, ...(await seen(p)) });
    }
    info.errors = p.errs;
    await p.context().close();
  } catch (e) { info.errors.push(String(e)); }
  fs.writeFileSync(path.join(dir, "info.json"), JSON.stringify(info, null, 1));
  console.log(`${img.name}: ${info.frames.length} frames, font ${info.font}, ${info.errors.length} errors`);
}
await browser.close(); await server.close();
