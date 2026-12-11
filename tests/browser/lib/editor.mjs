// The mock editor page (mock/editor.html), shared by the suites that open the
// visual editor: editor.test.mjs and tv.test.mjs (the television profile).
import path from "node:path";
import { fileURLToPath } from "node:url";
import { throttle, CPU_THROTTLE } from "./browser.mjs";
import { until, SOON, LATER } from "./helpers.mjs";

const INSTRUMENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "instrument.js");

// A page of the mock editor. o: { haform, cfg, query, reduced, src, tag,
// route(context) (to answer the editor file's requests), missing (a 404 in
// the console is expected), viewport (default 700 × 900), scale (device
// pixel ratio, default 1), touch (the page has a touch screen, for tap()), throttle (this page's CPU throttling rate; the
// larger of it and SF_CPU_THROTTLE applies, as in openMock; without it the
// page is not throttled, SF_CPU_THROTTLE or not) }.
export async function openEditorPage(env, o = {}) {
  const ctx = await env.browser.newContext({ viewport: o.viewport || { width: 700, height: 900 }, deviceScaleFactor: o.scale || 1, hasTouch: !!o.touch, reducedMotion: o.reduced ? "reduce" : "no-preference" });
  if (o.route) await o.route(ctx);
  const p = await ctx.newPage();
  if (o.throttle) await throttle(p, Math.max(CPU_THROTTLE, o.throttle));
  p.errs = [];
  p.reqs = [];
  p.on("pageerror", (e) => p.errs.push(`pageerror: ${e.message}`));
  p.on("console", (m) => { if (m.type() === "error" && !(o.missing && /Failed to load resource|Failed to fetch dynamically imported module/.test(m.text()))) p.errs.push(`console: ${m.text()}`); });
  p.on("request", (r) => p.reqs.push({ url: r.url(), at: Date.now() }));
  await p.addInitScript({ path: INSTRUMENT });
  const q = new URLSearchParams({ ...(o.haform ? { haform: "1" } : {}), ...(o.cfg ? { cfg: JSON.stringify(o.cfg) } : {}), ...(o.src ? { src: o.src, tag: o.tag } : {}), ...(o.query || {}) });
  await p.goto(`${env.url}/tests/browser/mock/editor.html?${q}`);
  await p.waitForFunction(() => window.mockReady === true, null, { timeout: o.throttle ? 4 * SOON : SOON });
  return p;
}

// The editor has drawn its forms (ha-form at once; its own after the 2 s wait).
export const editorReady = (p, timeout = LATER) => until(p, () => {
  const r = window.ed && window.ed.shadowRoot;
  return !!(r && r.querySelector(".ed") && r.querySelector('[data-slot="sky"]').firstElementChild);
}, null, timeout);
