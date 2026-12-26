// The dense pictures of tools/shoot.mjs --dense=<seconds>: one scene played on
// the phone-sized demo dashboard and cut into 4 pictures a second, cropped to
// where the show plays, the time written above each. A picture equal to the one
// before it is left out (its second is then missing: nothing changed).
import fs from "node:fs";
import path from "node:path";
import { openMock } from "../tests/browser/lib/browser.mjs";
import { seen } from "./shot-info.mjs";

export const FPS = 4;
const PAD = 20, BAND = 40; // CSS px around the show; picture px for the time

// The area to keep, in CSS px: around everything the show moved, with the
// decorations that touch it; a scene of decorations alone keeps those.
export function area(boxes, view) {
  const join = (a, b) => (a ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : b);
  const grow = (a, p) => [a[0] - p, a[1] - p, a[2] + p, a[3] + p];
  const meet = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  let all = boxes.show.reduce(join, null);
  const decor = [...boxes.decor];
  if (!all) all = decor.reduce(join, null);
  else for (let i; (i = decor.findIndex((d) => meet(d, grow(all, PAD)))) >= 0; ) all = join(all, decor.splice(i, 1)[0]);
  if (!all) return { x: 0, y: 0, width: view.width, height: view.height };
  const [l, t, r, b] = grow(all, PAD), x = Math.max(0, Math.floor(l)), y = Math.max(0, Math.floor(t));
  return { x, y, width: Math.min(view.width, Math.ceil(r)) - x, height: Math.min(view.height, Math.ceil(b)) - y };
}

// In the page: collects the boxes the show draws in, several times a second.
const watch = () => {
  const B = (window.__sfBoxes = { show: {}, decor: {} });
  const add = (set, e) => {
    const r = e.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const b = [Math.max(0, r.left), Math.max(0, r.top), Math.min(W, r.right), Math.min(H, r.bottom)].map(Math.round);
    if (b[2] - b[0] < 1 || b[3] - b[1] < 1 || (r.width >= W && r.height >= H)) return; // off screen, or a full-screen layer
    if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
    set[b.join()] = b;
  };
  setInterval(() => {
    for (const e of document.querySelectorAll("#skyfolk-show *")) if (e.childElementCount === 0 || e.dataset.sfActor) add(B.show, e);
    for (const e of document.querySelectorAll("#skyfolk-decor [data-sf-decor]:not([data-sf-weather])")) add(B.decor, e);
  }, 100);
};

// In a blank page: crops one screen, writes the time above it. → the picture
// (base64), or null when the crop equals the last one.
const cut = async ({ png, c, k, band, label }) => {
  const img = new Image();
  img.src = `data:image/png;base64,${png}`;
  await img.decode();
  const w = Math.round(c.width * k), h = Math.round(c.height * k), W = Math.max(w, 160);
  const g = Object.assign(document.createElement("canvas"), { width: W, height: h + band }).getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, h + band);
  g.drawImage(img, Math.round(c.x * k), Math.round(c.y * k), w, h, 0, band, w, h);
  const now = g.getImageData(0, band, w, h).data, was = window.__last;
  window.__last = now;
  if (was && was.length === now.length && now.every((v, i) => v === was[i])) return null;
  g.fillStyle = "#000"; g.font = "30px sans-serif"; g.fillText(label, 12, 30);
  return g.canvas.toDataURL("image/png").split(",")[1];
};

// One scene: job { spec, dir }, o { seconds, demo, amb, width, height, scale }.
// → { crop, pictures, same (left out), screens (drawn by the browser), seen, errors }
export async function dense(env, job, o) {
  fs.mkdirSync(job.dir, { recursive: true });
  for (const f of fs.readdirSync(job.dir)) if (/^t\d\d\.\d\d\.png$/.test(f)) fs.rmSync(path.join(job.dir, f));
  const view = { width: o.width, height: o.height }, total = o.seconds * FPS, screens = [], glance = [];
  const p = await openMock(env, { mode: "window", viewport: view, scale: o.scale, query: { demo: o.demo, sf_preview: job.spec, ...(o.amb ? { amb: o.amb } : {}) } });
  let boxes, count = 0;
  try {
    await p.evaluate(watch);
    const cdp = await p.context().newCDPSession(p);
    let last = null, t0 = null;
    // a screen stays until the next one: picture k is the last one drawn by its time
    cdp.on("Page.screencastFrame", (f) => {
      const ts = f.metadata.timestamp;
      t0 ??= ts;
      while (last && screens.length < total && t0 + screens.length / FPS < ts) screens.push(last);
      last = f.data; count++;
      cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
    });
    await cdp.send("Page.startScreencast", { format: "png", maxWidth: view.width * o.scale, maxHeight: view.height * o.scale });
    for (let t = 0; t < o.seconds; t += 5) { glance.push({ t, ...(await seen(p)) }); await p.waitForTimeout(Math.min(5, o.seconds - t) * 1000); }
    await cdp.send("Page.stopScreencast");
    while (last && screens.length < total) screens.push(last);
    boxes = await p.evaluate(() => ({ show: Object.values(window.__sfBoxes.show), decor: Object.values(window.__sfBoxes.decor) }));
  } finally { await p.context().close().catch(() => {}); }
  if (!screens.length) throw new Error("the browser drew no screen");
  const crop = area(boxes, view), ctx = await env.browser.newContext(), q = await ctx.newPage();
  let pictures = 0;
  try {
    for (const [i, png] of screens.entries()) {
      const t = (i / FPS).toFixed(2).padStart(5, "0");
      // the same screen as before needs no look: only the browser's own drawings are compared
      const out = i && png === screens[i - 1] ? null : await q.evaluate(cut, { png, c: crop, k: o.scale, band: BAND, label: `${t} s` });
      if (out) { fs.writeFileSync(path.join(job.dir, `t${t}.png`), Buffer.from(out, "base64")); pictures++; }
    }
  } finally { await ctx.close().catch(() => {}); }
  return { crop, pictures, same: screens.length - pictures, screens: count, moved: boxes.show.length > 0, seen: glance, errors: p.errs };
}
