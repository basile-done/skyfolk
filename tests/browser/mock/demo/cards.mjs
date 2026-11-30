// Renderers of the demo cards: (card, ctx) => ({ tag, html }), strings only.
// Each html holds exactly one <ha-card>. ctx: { amb: { night, snow, temp } }.
import { icon } from "./icons.mjs";
import { color } from "./theme.mjs";
import { SCENES } from "./scenes.mjs";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const n2 = (v) => Math.round(v * 100) / 100; // short numbers in SVG paths

// Grid rows of a card (heights: rows * 56 + (rows - 1) * 8).
const ROWS = { heading: 0, thermostat: 5, gauge: 2, graph: 3, bars: 3, media: 3, tv: 2, picture: 4, ring: 3, stack: 4 };
export const rowsOf = (c) => c.rows || (c.type === "tile" ? 1 + (c.features || []).length : ROWS[c.type]);
export const heightOf = (rows) => rows * 56 + (rows - 1) * 8;

// Values that depend on the ambience are functions of it in the data.
export const resolve = (card, amb) => Object.fromEntries(Object.entries(card).map(([k, v]) => [k, typeof v === "function" ? v(amb) : v]));

// Deterministic chart data: two sines plus a small seeded jitter.
export function series(seed, n = 48, base = 0, amp = 1) {
  let s = (seed * 2654435761) >>> 0;
  const rnd = () => { s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) >>> 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; };
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    out.push(base + amp * (0.65 * Math.sin(t + seed) + 0.3 * Math.sin(3 * t + seed * 1.7) + 0.12 * (rnd() - 0.5)));
  }
  return out;
}

// A smooth line through the points (Catmull-Rom as cubic Béziers).
function smooth(pts) {
  let d = `M${n2(pts[0][0])} ${n2(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${n2(c1[0])} ${n2(c1[1])} ${n2(c2[0])} ${n2(c2[1])} ${n2(p2[0])} ${n2(p2[1])}`;
  }
  return d;
}

// Point on a circle; angles in degrees, clockwise from 3 o'clock (screen coordinates).
const pt = (cx, cy, r, a) => [n2(cx + r * Math.cos((a * Math.PI) / 180)), n2(cy + r * Math.sin((a * Math.PI) / 180))];
const arc = (cx, cy, r, a0, a1) => {
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
  return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const pct = (v) => `${n2(clamp01(v) * 100)}%`;

// ---- tile and its features ----
const FEATURES = {
  slider: (f) => `<div class="f sl"><div class="fill" style="width:${pct(f.value)}"></div><div class="kn" style="left:calc(${pct(f.value)} - 12px)"></div></div>`,
  modes: (f) => `<div class="f md">${f.options.map((o) => `<span${o.on ? ' class="on"' : ""}>${icon(o.icon, 20)}</span>`).join("")}</div>`,
  buttons: (f) => `<div class="f bt">${f.options.map((o) => `<span>${icon(o.icon, 20)}</span>`).join("")}</div>`,
  target: (f) => `<div class="f tg"><span class="b">${icon("minus", 20)}</span><span class="v">${esc(f.text)}</span><span class="b">${icon("plus", 20)}</span></div>`,
  select: (f) => `<div class="f se"><span class="el">${esc(f.text)}</span>${icon("chevron-down", 20)}</div>`,
};
const tileRow = (c) => {
  const badge = c.avatar
    ? `<div class="av" style="background:${esc(c.avatar.color)}">${esc(c.avatar.text)}</div>`
    : `<div class="ic">${icon(c.icon, 24)}</div>`;
  return `<div class="row">${badge}<div class="tx"><span class="nm">${esc(c.name)}</span><span class="st">${esc(c.state)}</span></div></div>`;
};

export const CARDS = {
  heading: (c) => ({
    tag: "hui-heading-card",
    html: `<ha-card class="hd">${icon(c.icon, 18)}<span class="ti">${esc(c.title)}</span>${(c.badges || []).length
      ? `<span class="bd">${c.badges.map((b) => `<span>${icon(b.icon, 14)}${esc(b.text)}</span>`).join("")}</span>` : ""}</ha-card>`,
  }),

  tile: (c) => ({
    tag: "hui-tile-card",
    html: `<ha-card class="tile" style="--c:${color(c.color || "default")}">${tileRow(c)}${(c.features || []).length
      ? `<div class="ft">${c.features.map((f) => FEATURES[f.type](f)).join("")}</div>` : ""}</ha-card>`,
  }),

  thermostat: (c) => {
    const f = clamp01((c.target - c.min) / (c.max - c.min)), fc = clamp01((c.current - c.min) / (c.max - c.min));
    const A0 = 135, SPAN = 270, R = 92, CX = 110, CY = 110;
    const at = A0 + SPAN * f, ac = A0 + SPAN * fc;
    const [dx, dy] = pt(CX, CY, R, at), [t0x, t0y] = pt(CX, CY, R - 13, ac), [t1x, t1y] = pt(CX, CY, R + 13, ac);
    const [whole, dec] = c.target.toFixed(1).split(".");
    const col = color(c.color);
    return {
      tag: "hui-thermostat-card",
      html: `<ha-card class="thermo"><div class="thh"><span class="nm el">${esc(c.name)}</span>${icon("dots", 22)}</div>
<div class="dial"><svg viewBox="0 0 220 220" width="220" height="220" fill="none" stroke-linecap="round">
<path d="${arc(CX, CY, R, A0, A0 + SPAN)}" stroke="var(--d-fill)" stroke-width="18"/>
<path d="${arc(CX, CY, R, A0, at)}" stroke="${col}" stroke-width="18"/>
<path d="M${t0x} ${t0y} L${t1x} ${t1y}" stroke="var(--d-text)" stroke-opacity=".55" stroke-width="2"/>
<circle cx="${dx}" cy="${dy}" r="7" fill="#fff" stroke="${col}" stroke-width="2"/></svg>
<div class="mid"><div class="mo" style="color:${col}">${esc(c.mode)}</div><div class="tt">${whole}<sup>.${dec} °C</sup></div>
<div class="cu">${icon("thermometer", 16)}<span>${esc(c.currentText || `${c.current.toFixed(1)} °C`)}</span></div></div>
<span class="bn" style="left:64px">${icon("minus", 20)}</span><span class="bn" style="left:120px">${icon("plus", 20)}</span></div></ha-card>`,
    };
  },

  gauge: (c) => {
    const f = clamp01(c.value / c.max), R = 56, CX = 68, CY = 66;
    return {
      tag: "hui-gauge-card",
      html: `<ha-card class="gauge"><svg viewBox="0 0 136 76" width="136" height="76" fill="none">
<path d="${arc(CX, CY, R, 180, 360)}" stroke="var(--d-fill)" stroke-width="14"/>
${f > 0 ? `<path d="${arc(CX, CY, R, 180, 180 + 180 * f)}" stroke="${color(c.color)}" stroke-width="14"/>` : ""}
<text x="${CX}" y="${CY + 2}" text-anchor="middle" font-size="20" font-weight="500" fill="currentColor">${esc(c.text)}</text></svg>
<span class="lb">${esc(c.name)}</span></ha-card>`,
    };
  },

  graph: (c) => {
    const rows = rowsOf(c), H = heightOf(rows), top = rows >= 3 ? 72 : 64, h = H - top, W = 400;
    const lines = c.series.map((s, k) => {
      const v = series(s.seed, 48, s.base, s.amp), lo = Math.min(...v), hi = Math.max(...v);
      // the first series fills the lower part, the second floats a little higher
      const y0 = k ? 0.14 : 0.24, y1 = k ? 0.62 : 0.9;
      const pts = v.map((x, i) => [(i / (v.length - 1)) * W, n2(h * (y1 - ((x - lo) / (hi - lo || 1)) * (y1 - y0)))]);
      const d = smooth(pts), col = color(s.color);
      return (k ? "" : `<path d="${d} L${W} ${h} L0 ${h} Z" fill="${col}" fill-opacity=".12"/>`)
        + `<path d="${d}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
    }).join("");
    const guides = [0.25, 0.5, 0.75].map((g) => `<path d="M0 ${n2(h * g)} H${W}" stroke="var(--d-divider)" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join("");
    const [a, b] = c.series;
    return {
      tag: "hui-history-graph-card",
      html: `<ha-card class="graph"><div class="top"><span class="nm el">${esc(c.name)}</span>${icon(c.icon || "chart", 20)}</div>
<div class="big"><b>${esc(a.value)}</b><u>${esc(a.unit)}</u>${b ? `<i style="color:${color(b.color)}">${esc(b.value)} ${esc(b.unit)}</i>` : ""}</div>
<div class="plot" style="height:${h}px"><svg viewBox="0 0 ${W} ${h}" preserveAspectRatio="none">${guides}${lines}</svg></div></ha-card>`,
    };
  },

  bars: (c) => {
    const v = series(c.seed, 24, c.base, c.amp).map((x) => Math.max(x, c.base * 0.15)), hi = Math.max(...v);
    const [h0, h1] = c.highlight || [99, -1];
    return {
      tag: "hui-statistics-graph-card",
      html: `<ha-card class="bars-card"><div class="top"><span class="nm el">${esc(c.name)}</span>${icon(c.icon || "chart", 20)}</div>
<div class="big"><b>${esc(c.value)}</b><u>${esc(c.unit)}</u></div>
<div class="bars" style="height:82px">${v.map((x, i) => `<i style="height:${n2((x / hi) * 100)}%${i >= h0 && i <= h1 ? ";background:var(--orange)" : ""}"></i>`).join("")}</div>
<div class="hrs"><span>00</span><span>06</span><span>12</span><span>18</span></div></ha-card>`,
    };
  },

  media: (c) => ({
    tag: "hui-media-control-card",
    html: `<ha-card class="media"><div class="cov"><svg viewBox="0 0 96 96" width="96" height="96">
<rect width="96" height="96" fill="#f3d9b1"/><circle cx="36" cy="40" r="30" fill="#e8875c"/><circle cx="62" cy="52" r="28" fill="#d4566a" fill-opacity=".85"/>
<circle cx="44" cy="68" r="22" fill="#f2b84b" fill-opacity=".85"/></svg></div>
<div class="info"><span class="sm">${esc(c.name)}</span><span class="tl">${esc(c.title)}</span><span class="sm">${esc(c.subtitle)}</span></div>
<div class="ctl">${icon("prev", 24)}<span class="pp">${icon(c.playing ? "pause" : "play", 26)}</span>${icon("next", 24)}</div>
<div class="vol">${icon("volume", 20)}<span class="tr"><b style="width:${pct(c.volume)}"></b><i style="left:${pct(c.volume)}"></i></span></div></ha-card>`,
  }),

  tv: (c) => ({
    tag: "hui-media-control-card",
    html: `<ha-card class="tv">${tileRow({ ...c, icon: c.icon || "tv" })}<div class="ft"><div class="f bt">${c.buttons.map((b) => `<span>${icon(b, 20)}</span>`).join("")}</div></div></ha-card>`,
  }),

  picture: (c, ctx) => ({
    tag: "hui-picture-entity-card",
    html: `<ha-card class="picture"><div class="pic">${SCENES[c.scene](c.amb || ctx.amb)}<div class="vig"></div>
<div class="foot"><span>${esc(c.name)}</span><span class="live">${icon("camera", 18)}${esc(c.state)}</span></div></div></ha-card>`,
  }),

  ring: (c) => {
    const R = 42, seg = 45, cap = (5 / R) * (180 / Math.PI), gap = 6;
    const segs = Array.from({ length: 8 }, (_, i) => {
      const a0 = -90 + i * seg + gap / 2 + cap, a1 = -90 + (i + 1) * seg - gap / 2 - cap;
      return `<path d="${arc(48, 48, R, a0, a1)}" stroke="${i < c.done ? color(c.color) : "var(--d-fill)"}"/>`;
    }).join("");
    return {
      tag: "demo-ring-card",
      html: `<ha-card class="ring"><span class="nm el">${esc(c.name)}</span><div class="rg"><svg viewBox="0 0 96 96" width="96" height="96" fill="none" stroke-width="10" stroke-linecap="round">${segs}</svg>
<span class="val">${esc(c.value)}</span></div><span class="ln">${esc(c.line)}</span></ha-card>`,
    };
  },

  // The outer ha-card only; build() puts the inner tiles (c.cards) into its .in as separate card elements.
  stack: (c) => ({
    tag: "hui-vertical-stack-card",
    html: `<ha-card class="stack"><span class="sh el">${esc(c.title)}</span><div class="in"></div></ha-card>`,
  }),
};
