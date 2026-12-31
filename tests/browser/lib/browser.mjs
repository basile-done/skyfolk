// Shared harness for the browser suites (node:test + node:assert + Playwright).
//
//   const h = harness();             // in a test file: one browser + server per file
//   h.test("name", async (p) => { … }, { mode, viewport, cfg, … });
//
// Every test gets a fresh page (its own browser context) on the mock
// dashboard, fails on any page error or console error, and leaves a
// screenshot in tests/artifacts/ when it fails.
//
// Browser choice: SF_BROWSER=chrome (system Chrome, channel "chrome"),
// SF_BROWSER=chromium (Playwright's bundled Chromium), or unset/auto: system
// Chrome when it can be launched, else the bundled Chromium.
import { test, before, after } from "node:test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { serve, ROOT } from "./server.mjs";
import { writeTestBuilds } from "../../../dev/build.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ARTIFACTS = path.join(ROOT, "tests", "artifacts");
const INSTRUMENT = path.join(HERE, "instrument.js");
const ARGS = ["--no-sandbox", "--disable-dev-shm-usage", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--no-first-run", "--no-default-browser-check", "--disable-domain-reliability", "--disable-client-side-phishing-detection"];

// o.scrollbars: keep classic scrollbars (Playwright hides them in headless
// mode with --hide-scrollbars; the scrollbar=classic mock mode needs them).
// o.args: more command-line switches for the browser (the television
// profile's spatial navigation, tv.test.mjs).
// SF_BROWSER=chromium-gpu: Playwright's Chromium in its full headless mode,
// which draws with the GPU (the plain "chromium" is the headless shell, which
// draws on the CPU, as on GitHub Actions).
export async function launch(o = {}) {
  const want = (process.env.SF_BROWSER || "auto").toLowerCase();
  const base = { args: [...ARGS, ...(o.args || [])], ...(o.scrollbars ? { ignoreDefaultArgs: ["--hide-scrollbars"] } : {}) };
  if (want === "chrome") return chromium.launch({ channel: "chrome", ...base });
  if (want === "chromium") return chromium.launch(base);
  if (want === "chromium-gpu") return chromium.launch({ channel: "chromium", ...base });
  try {
    return await chromium.launch({ channel: "chrome", ...base });
  } catch {
    return chromium.launch(base);
  }
}

// With a GPU, the first fade of the card's decorations in a new browser stays
// pending for about 200 ms (every later one, in any page of that browser,
// starts at once), which made the first timed fade of a file 200 ms late.
// One throwaway mock page with the caps, faded once, takes that wait before
// the tests. Without a GPU there is no such wait; the page is cheap anyway.
async function warmPage(env) {
  let p;
  try {
    p = await openMock(env, { cfg: { seasonal_preview: "craciun-ro:day:1" } });
    await p.waitForFunction(() => T.capOpacity() > 0.99, null, { timeout: 10000, polling: 50 });
    await p.evaluate(() => Promise.race([
      T.capsEl().animate([{ opacity: 1 }, { opacity: 0 }], { duration: 50 }).finished,
      new Promise((r) => setTimeout(r, 5000)),
    ]));
  } catch { /* the tests then see the wait themselves */ } finally {
    if (p) await p.context().close().catch(() => {});
  }
}

// SF_CPU_THROTTLE=<n>: every page runs n times slower (Chrome's CPU
// throttling through the DevTools protocol), to check that a suite holds up
// on a loaded machine. Unset or 1: full speed. A page opened with its own
// rate (openMock's throttle, the television profile's) runs at the larger
// of the two: the rates are not multiplied.
export const CPU_THROTTLE = Math.max(1, +(process.env.SF_CPU_THROTTLE || 1) || 1);
export async function throttle(p, rate) {
  const cdp = await p.context().newCDPSession(p);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate });
}

export const DESKTOP = { width: 1280, height: 800 };
export const PHONE = { width: 390, height: 800 };

// How long a page may take to load. Like every wait here, the deadline only
// ends a wait that will never succeed; a page slowed down on purpose gets
// four times as long (as the editor's page does, openEditorPage).
const LOAD = 30000;

// Open the mock dashboard. Options:
//   mode: "inner" | "window"; viewport; cfg (card config); reduced (true → prefers-reduced-motion);
//   query: extra query params; hash: text after "#" (e.g. "sf_preview=snowy"); clock: Date/ISO string → Playwright fake clock installed at that time
//   (time keeps flowing; use p.clock.fastForward to jump); waitCard: false to skip waiting;
//   init (+ initArg): a function run in the page before its own scripts (Playwright addInitScript);
//   onPage(page): called (and awaited) with the new page before it loads (to attach listeners, e.g.
//   page.on("request"), or routes).
//   scale: device pixel ratio (default 1); throttle: this page's CPU throttling rate (the larger of it and
//   SF_CPU_THROTTLE applies).
export async function openMock(env, o = {}) {
  const ctx = await env.browser.newContext({ viewport: o.viewport || DESKTOP, deviceScaleFactor: o.scale || 1, reducedMotion: o.reduced ? "reduce" : "no-preference" });
  const p = await ctx.newPage();
  const rate = Math.max(CPU_THROTTLE, o.throttle || 1);
  if (rate > 1) await throttle(p, rate);
  if (o.onPage) await o.onPage(p);
  p.errs = [];
  p.on("pageerror", (e) => p.errs.push(`pageerror: ${e.message}`));
  p.on("console", (m) => { if (m.type() === "error" && !/favicon/.test(m.text())) p.errs.push(`console: ${m.text()}`); });
  await p.addInitScript({ path: INSTRUMENT });
  // The browser keeps only 250 resource-timing entries by default, and a page that loads
  // every show file fills that list before its last scripts: the tests that read the list
  // ("this file was loaded", "that one was not") would then see a cut list.
  await p.addInitScript(() => performance.setResourceTimingBufferSize(100000));
  if (o.init) await p.addInitScript(o.init, o.initArg);
  if (o.clock) await p.clock.install({ time: new Date(o.clock) });
  const q = new URLSearchParams({ mode: o.mode || "inner", ...(o.query || {}) });
  if (o.cfg) q.set("cfg", JSON.stringify(o.cfg));
  if (o.wx) q.set("wx", JSON.stringify(o.wx));
  await p.goto(`${env.url}/tests/browser/mock/index.html?${q}${o.hash ? `#${o.hash}` : ""}`);
  if (o.waitCard !== false) {
    try {
      await p.waitForFunction(() => window.mockReady === true, null, { timeout: rate > 1 ? 4 * LOAD : LOAD });
    } catch (e) {
      await ctx.close();
      throw new Error(`mock page did not load: ${e.message}\n  ${p.errs.join("\n  ")}`);
    }
  }
  return p;
}

// harness({ scrollbars: true }): a browser that shows classic scrollbars.
// harness({ args: [...] }): the browser launched with these switches too.
// harness({ aliases }): the server also answers these URL paths with these
// files (server.mjs serve(aliases); a missing file is a 404).
export function harness(opts = {}) {
  const env = {};
  const record = timings();
  before(async () => {
    // tests/.build/: the card as built from src/ (and with the fixture
    // seasons); SF_PREBUILT=1: built already, once for the whole run
    // (tests/tools/shards.mjs --run, the local full run)
    if (process.env.SF_PREBUILT !== "1") writeTestBuilds();
    env.server = await serve(opts.aliases);
    env.url = env.server.url;
    env.browser = await launch(opts);
    await warmPage(env);
  });
  after(async () => {
    if (env.browser) await env.browser.close();
    if (env.server) await env.server.close();
    record.file();
  });
  // A test on a fresh mock page. fn(page, env). Extra: o.timeout (ms), o.allowErrors,
  // o.skip, o.todo (a known gap: runs, and a failure is reported, not counted).
  const pageTest = (name, fn, o = {}) => test(name, { timeout: o.timeout || 120000, concurrency: false, skip: o.skip, todo: o.todo }, async () => {
    const done = record.test(name, o.timeout || 120000);
    const p = await openMock(env, o);
    try {
      await fn(p, env);
      if (!o.allowErrors) assertNoErrors(p);
    } catch (e) {
      await snap(p, name);
      done.ok = false;
      throw e;
    } finally {
      await p.context().close();
      done();
    }
  });
  return { env, test: pageTest, open: (o) => openMock(env, o) };
}

// SF_TIMINGS=<file.jsonl> (set by tests/tools/full-run.mjs for each shard):
// one JSON line per test of the harness ({ file, test, ms, timeout, ok }),
// one when a test passes its timeout ({ file, test, timeout, over: true }),
// and one per file ({ file, ms }, from loading the file to closing its
// browser). tests/tools/timings.mjs makes the timing tables of
// tests/tools/shards.mjs from them; the full run lists the tests near
// their timeout. Without SF_TIMINGS nothing is written.
function timings() {
  const out = process.env.SF_TIMINGS, t0 = Date.now();
  const file = path.relative(path.join(ROOT, "tests", "browser"), process.argv[1] || "").split(path.sep).join("/");
  const write = (o) => { try { fs.appendFileSync(out, JSON.stringify({ file, ...o }) + "\n"); } catch { /* a timing is not worth a failure */ } };
  if (!out) { const none = () => none; return { file: () => {}, test: () => none }; }
  return {
    file: () => write({ ms: Date.now() - t0 }),
    test: (name, timeout) => {
      const t = Date.now(), over = setTimeout(() => write({ test: name, timeout, over: true }), timeout);
      over.unref();
      const done = () => { clearTimeout(over); write({ test: name, ms: Date.now() - t, timeout, ok: done.ok }); };
      done.ok = true;
      return done;
    },
  };
}

export function assertNoErrors(p) {
  if (p.errs.length) throw new Error(`page errors:\n  ${p.errs.join("\n  ")}`);
}

export async function snap(p, name) {
  try {
    fs.mkdirSync(ARTIFACTS, { recursive: true });
    await p.screenshot({ path: path.join(ARTIFACTS, name.replace(/[^\w.-]+/g, "_").slice(0, 120) + ".png") });
  } catch { /* page already gone */ }
}

// Minimal PNG decoder (8-bit RGB/RGBA, non-interlaced: what Playwright writes)
// → { width, height, px(x, y) → [r, g, b] }. Used for the top-layer pixel test.
import zlib from "node:zlib";
export function decodePng(buf) {
  let o = 8, width, height, ctype, idat = [];
  while (o < buf.length) {
    const len = buf.readUInt32BE(o), type = buf.toString("ascii", o + 4, o + 8), data = buf.subarray(o + 8, o + 8 + len);
    if (type === "IHDR") { width = data.readUInt32BE(0); height = data.readUInt32BE(4); ctype = data[9]; if (data[8] !== 8 || data[12]) throw new Error("unsupported PNG"); }
    if (type === "IDAT") idat.push(data);
    o += 12 + len;
  }
  const bpp = ctype === 6 ? 4 : ctype === 2 ? 3 : (() => { throw new Error("unsupported PNG colour type " + ctype); })();
  const raw = zlib.inflateSync(Buffer.concat(idat)), stride = width * bpp, out = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)], src = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)), row = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[row + x - bpp] : 0, b = y ? out[row - stride + x] : 0, c = x >= bpp && y ? out[row - stride + x - bpp] : 0;
      let v = src[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[row + x] = v & 255;
    }
  }
  return { width, height, px: (x, y) => [...out.subarray(y * stride + x * bpp, y * stride + x * bpp + 3)] };
}
