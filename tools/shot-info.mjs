// Shared by tools/shoot.mjs and tools/readme-shots.mjs: what a frame shows
// (strip text, actors, things fixed to the screen, decorations) and which
// font the demo dashboard was set in.
import { FONT } from "../tests/browser/mock/demo/theme.mjs";

// In the page: the strip text and the show's parts seen right now.
export const seen = (p) => p.evaluate(() => {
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

// The first family of the demo's font list that is installed. (document.fonts.check()
// answers true for any family that needs no download, installed or not, so this
// compares text widths with the generic fallbacks instead.)
export const demoFont = (p) => p.evaluate((list) => {
  const c = document.createElement("canvas").getContext("2d");
  const w = (f) => { c.font = `14px ${f}`; return c.measureText("Living room 21.6 °C mmwwii").width; };
  for (const fam of list.split(",").map((f) => f.trim())) {
    if (/^(sans-serif|serif|monospace|system-ui)$/.test(fam)) return fam;
    if (w(`${fam}, monospace`) !== w("monospace") && w(`${fam}, serif`) !== w("serif")) return fam.replace(/"/g, "");
  }
  return null;
}, FONT);
