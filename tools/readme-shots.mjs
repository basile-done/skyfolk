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
import { ensureMainTestBuild } from "../dev/build.mjs";
import { seen, demoFont } from "./shot-info.mjs";

const DESK = { width: 1280, height: 800 }, PHONE = { width: 390, height: 800 }, WIDE = { width: 1440, height: 900 };
const HD = { width: 1920, height: 1080 }, PHONE_HD = { width: 390, height: 844 };
const XMAS = "craciun-ro:day:0,snowy,night,rising:0,freezing,-8", DAY = "partlycloudy,afternoon,17";
const QUIET = { seasonal: false };
// name: the docs/images file it would replace (or what it is); show: what the chosen frame must show.
// The README gallery (design: desktop 1080p and a phone; see tools/README.md, "README screenshots").
// loop: a screencast of `seconds` from `from` s into <name>/loop/, cut and encoded by tools/readme-webp.mjs.
// every: stills every `every` s from 4 s to 40 s instead of every 2 s (crops are cut afterwards, by hand).
// hideTag: hide the strip's PREVIEW tag (the README says the shots come from the demo dashboard).
export const IMAGES = [
  { name: "christmas-night-loop", demo: "home", viewport: HD, tokens: XMAS, hideTag: true, loop: { from: 3, seconds: 40 }, show: "snow falling, the sleigh crossing, Santa on the card tops" },
  { name: "new-year-midnight", demo: "outside", viewport: HD, scale: 2, tokens: "new-year-us:day:0,clear-night,night,rising:0,-3", hideTag: true, every: 0.8, show: "the lit ball at midnight, neighbours in paper hats, a firework over the next card; crop 720×405" },
  { name: "sf-ilie-storm", demo: "outside", viewport: HD, tokens: "sf-ilie-ro:day,lightning,afternoon,22", hideTag: true, loop: { from: 3, seconds: 50 }, show: "the fire chariot crossing a thunderstorm, rain over the cards" },
  { name: "phone-koningsdag", demo: "outside", viewport: PHONE_HD, scale: 2, tokens: "koningsdag-nl:day,sunny,afternoon,18", hideTag: true, show: "sellers at blankets on the card tops, a trade" },
  { name: "phone-halloween", demo: "home", viewport: PHONE_HD, scale: 2, tokens: "halloween-us:day,clear-night,dusk,12", hideTag: true, show: "children in costume at glowing jack-o'-lanterns" },
  { name: "phone-martinstag", demo: "outside", viewport: PHONE_HD, scale: 2, tokens: "martinstag-de:day,clear-night,night,rising:0,7", hideTag: true, loop: { from: 3, seconds: 40 }, show: "St Martin on the white horse leading the lantern line" },
  { name: "christmas-snow-night", demo: "home", viewport: HD, scale: 2, tokens: XMAS, hideTag: true, every: 0.8, show: "the sleigh over snow-capped cards, Santa or the tree; crop 720×405" },
  { name: "junii-ride", demo: "outside", viewport: HD, scale: 2, tokens: "junii-brasovului-ro:day:0,sunny,morning,cool,10", hideTag: true, every: 0.8, show: "the Junii riding past the gate; crop 720×405" },
  { name: "sao-joao-night", demo: "home", viewport: HD, scale: 2, tokens: "sao-joao-pt:day:0,clear-night,night,rising:0,20", hideTag: true, every: 0.8, show: "revellers at the fire, the hill, a balloon; crop 720×405" },
  // design pass for the README targets: desktop 1080p and a phone, first screen and full page, no show
  { name: "frame-home-1080p", demo: "home", viewport: HD, tokens: DAY, cfg: QUIET, times: [3], show: "the first screen of the Home view at 1920×1080" },
  { name: "frame-outside-1080p", demo: "outside", viewport: HD, tokens: DAY, cfg: QUIET, times: [3], show: "the first screen of the Outside view at 1920×1080" },
  { name: "frame-home-1080p-full", demo: "home", viewport: HD, tokens: DAY, cfg: QUIET, full: true, times: [3], show: "the whole Home view at 1920 wide" },
  { name: "frame-outside-1080p-full", demo: "outside", viewport: HD, tokens: DAY, cfg: QUIET, full: true, times: [3], show: "the whole Outside view at 1920 wide" },
  { name: "frame-home-phone", demo: "home", viewport: PHONE_HD, scale: 2, tokens: DAY, cfg: QUIET, times: [3], show: "the first screen of the Home view on a 390×844 phone" },
  { name: "frame-outside-phone", demo: "outside", viewport: PHONE_HD, scale: 2, tokens: DAY, cfg: QUIET, times: [3], show: "the first screen of the Outside view on a 390×844 phone" },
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

// the mock loads tests/.build/skyfolk.js: built again only when src/ or the build changed
if (process.env.SF_PREBUILT !== "1") {
  const t = Date.now(), { built } = ensureMainTestBuild();
  console.log(built ? `card built (${Math.round((Date.now() - t) / 1000)} s)` : "card unchanged since the last build: reused");
} else if (!fs.existsSync(path.join(ROOT, "tests", ".build", "skyfolk.js"))) { console.error("SF_PREBUILT=1 but tests/.build/skyfolk.js is not built: run without it once"); process.exit(2); }
const server = await serve(), browser = await launch();
for (const img of list) {
  const dir = path.join(out, img.name);
  fs.mkdirSync(dir, { recursive: true });
  const info = { name: img.name, demo: img.demo, tokens: img.tokens, viewport: img.viewport, scale: img.scale || 1, show: img.show, font: null, frames: [], errors: [] };
  try {
    const p = await openMock({ browser, url: server.url }, { mode: "window", viewport: img.viewport, scale: img.scale || 1, cfg: img.cfg, query: { demo: img.demo, sf_preview: img.tokens } });
    const t0 = Date.now();
    info.font = await demoFont(p);
    if (img.hideTag) await p.evaluate(() => {
      const deep = (root, found = []) => { for (const e of root.querySelectorAll("*")) { if (e.localName === "skyfolk-card") found.push(e); if (e.shadowRoot) deep(e.shadowRoot, found); } return found; };
      for (const c of deep(document)) { const st = document.createElement("style"); st.textContent = ".p{display:none!important}"; c.shadowRoot.appendChild(st); }
    });
    if (img.loop) {
      // CDP screencast: lossless PNG frames with their timestamps, for an animated WebP (tools/README.md)
      const ld = path.join(dir, "loop"); fs.mkdirSync(ld, { recursive: true });
      const wait = img.loop.from * 1000 - (Date.now() - t0);
      if (wait > 0) await p.waitForTimeout(wait);
      const cdp = await p.context().newCDPSession(p);
      const frames = [];
      cdp.on("Page.screencastFrame", async (f) => {
        const file = path.join(ld, `f${String(frames.length).padStart(4, "0")}.png`);
        fs.writeFileSync(file, Buffer.from(f.data, "base64"));
        frames.push({ file, ts: f.metadata.timestamp });
        try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch {}
      });
      await cdp.send("Page.startScreencast", { format: "png", maxWidth: img.viewport.width * (img.scale || 1), maxHeight: img.viewport.height * (img.scale || 1) });
      await p.waitForTimeout(img.loop.seconds * 1000);
      await cdp.send("Page.stopScreencast");
      info.loop = frames;
      info.frames.push({ t: img.loop.from, ...(await seen(p)) });
    }
    const times = img.every ? Array.from({ length: Math.floor(36 / img.every) + 1 }, (_, i) => Math.round((4 + i * img.every) * 10) / 10) : img.times || TIMES;
    for (const t of img.loop ? [] : times) {
      const wait = t * 1000 - (Date.now() - t0);
      if (wait > 0) await p.waitForTimeout(wait);
      if (img.full) {
        // grow the viewport to the whole page, so the fixed sky covers it all
        const h = await p.evaluate(() => document.scrollingElement.scrollHeight);
        await p.setViewportSize({ width: img.viewport.width, height: h });
        await p.waitForTimeout(800);
      }
      const file = path.join(dir, `t${t.toFixed(img.every ? 1 : 0).padStart(img.every ? 4 : 2, "0")}.png`);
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
