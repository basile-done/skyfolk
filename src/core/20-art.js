// ---------------------------------------------------------------- pixel art
// Everything from here on runs in the browser only: no Home Assistant calls,
// no fetches; the inputs are the weather/sun states the card already receives.
//
// Sprites: one string per pixel row, one character per pixel ("." = clear),
// colours from a palette (PAL, or a season's own palette built on it).
// Sprites get a 1-pixel dark outline ("o") when painted; overlays (snow,
// sunglasses) are drawn on the outlined frame grid without one.
const PAL = {
  r: "#d63a33", d: "#8e2320", w: "#f6f6f2", s: "#f3c39c", k: "#2e2a2a", y: "#f2c443", b: "#8b5a2e", l: "#c99a63",
  a: "#6a4a2a", o: "#33201f", u: "#2d5ea8", v: "#5a8fd6", g: "#9ad0ff", n: "#ffffff", e: "#3f9a4a",
};
// fr(base, { row: "replacement", … }): a frame made from another one.
const fr = (base, rows) => base.map((row, i) => rows[i] || row);
// Building frames (dev/SEASONS.md, "Pixel art"): all pure, rows in, rows out.
// w × h of clear pixels.
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
// Single pixels [[x, y, ch], …] (at ox, oy) on top of rows; outside the grid ignored.
function dots(rows, list, ox = 0, oy = 0) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y + oy] && x + ox >= 0 && x + ox < g[y + oy].length) g[y + oy][x + ox] = ch;
  return g.map((r) => r.join(""));
}
const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));
const padTo = (rows, w) => rows.map((r) => r + ".".repeat(Math.max(0, w - r.length)));
// Drawing on a grid changed in place: grid(w, h) of clear cells, out(g) its
// rows; px a pixel, hl a row from x0 to x1 (outside the grid ignored).
const grid = (w, h) => Array.from({ length: h }, () => Array(w).fill("."));
const out = (g) => g.map((r) => r.join(""));
const px = (g, x, y, ch) => { if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch; };
const hl = (g, x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) px(g, x, y, ch); };
// The three pens of grid g: [P(x, y, ch) a pixel, H(x0, x1, y, ch) a row, V(x, y0, y1, ch) a column].
const pen = (g) => [(x, y, ch) => px(g, x, y, ch), (x0, x1, y, ch) => hl(g, x0, x1, y, ch), (x, y0, y1, ch) => { for (let y = y0; y <= y1; y++) px(g, x, y, ch); }];
// Dark glasses on a character (the hot look): per frame an overlay on its
// outlined grid (paint it with ring: false), a dark line on row y from x0 to
// x1 of the frame; at(f, i) → [y, x0, x1], or null: none on that frame.
const shadesOn = (frames, at) => frames.map((f, i) => {
  const g = grid(f[0].length + 2, f.length + 2), s = at(f, i);
  if (s) hl(g, s[1] + 1, s[2] + 1, s[0] + 1, "k");
  return out(g);
});
// Snow resting on a character: per frame an overlay on its outlined grid (one
// more pixel each side; paint it with ring: false), "n" on the top pixel of
// every column whose top pixel is in rows 0…maxRow. o: maxRow (3); thick: 2
// also whitens the outline pixel above it; rel: maxRow counts from the
// figure's own top row; skip: colours whose columns stay bare (a stick);
// on: colours instead: snow on the top two rows drawn in them (a hat).
function snowTop(frames, o = {}) {
  const maxRow = o.maxRow != null ? o.maxRow : 3, skip = o.skip || "", on = o.on;
  return frames.map((f) => {
    const H = f.length, W = f[0].length, g = Array.from({ length: H + 2 }, () => Array(W + 2).fill("."));
    if (on) {
      const top = f.findIndex((r) => [...r].some((c) => on.includes(c)));
      for (const y of top < 0 ? [] : [top, top + 1]) for (let x = 0; y < H && x < W; x++) {
        if (on.includes(f[y][x]) && (y === top || f[y - 1][x] === "." || x === 0)) g[y + 1][x + 1] = "n";
      }
    } else {
      let top = 0;
      if (o.rel) while (top < H && !/[^.]/.test(f[top])) top++;
      for (let x = 0; x < W; x++) {
        let y = 0;
        while (y < H && f[y][x] === ".") y++;
        if (y >= H || y - top > maxRow || skip.includes(f[y][x])) continue;
        g[y + 1][x + 1] = "n";
        if (o.thick > 1) g[y][x + 1] = "n";
      }
    }
    return g.map((r) => r.join(""));
  });
}
// A straight line of pixels on grid g from (x0, y0) to (x1, y1), both ends included.
function line(g, x0, y0, x1, y1, ch) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) px(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
}
// Frames recoloured for one figure of a cast (the same body in other
// clothes): each capital letter becomes map[letter], or "." (left out)
// where the map has none. keep: a string of small letters recoloured the
// same way but kept as they are where the map has none ("s": a skin the
// map may change), or true: every capital the map does not name is kept.
// Used at a show's top level too (its art), so it is the core's, not a family's.
function tint(frames, map, keep = "") {
  const re = keep === true || !keep ? /[A-Z]/g : new RegExp(`[A-Z${keep}]`, "g");
  return frames.map((f) => f.map((row) => row.replace(re, (ch) => map[ch] || (keep === true || (keep && keep.includes(ch)) ? ch : "."))));
}
// Snowdrops for a flower bed on a card (Dragobete, Mărțișor): the cells of
// a cluster 11 × 12, each 6 × 12 with its foot on the bottom row, in the
// show's palette: stem, the letter of the stems and leaves; e (the dark
// leaf) and n (the white petals) as they are. A snowdrop hangs from its
// arched stem: a green cap, a white bell three pixels wide and four tall
// against the stem (no gap for the outline to fill), a green tip between
// the outer petals. → { SHOOT, LEAF, BUD, DROP (open), cell (rows, 12 or
// fewer → a cell, the rows at its foot: another flower), pair (a, b → the
// cluster, b 5 px right of a), snowy (a cluster → it with a mound of snow
// round the stems, the bottom two rows) }. Rows for a show's art, at its top level.
function snowdrops(stem) {
  const k = (rows) => rows.map((r) => r.replace(/x/g, stem)), cell = (rows) => [...blank(6, 12 - rows.length), ...padTo(rows, 6)];
  return {
    SHOOT: cell(k([".....", ".....", ".....", ".....", ".....", ".....", "..x..", ".xx..", ".ex.."])),
    LEAF: cell(k([".....", ".....", ".....", "..x..", "..x..", ".xx..", ".xex.", "..x..", ".exe."])),
    BUD: padTo(k([".xxx.", ".e.x.", ".n.x.", ".nnx.", ".n.x.", "...x.", "...x.", "...x.", "..ex.", "...xx", "..xxe", "..exe"]), 6),
    DROP: padTo(k([".xxx.", ".e.x.", "nnnx.", "nnnx.", "nnnx.", "nxnx.", "...x.", "...x.", "..ex.", ".x.xx", ".xxxe", ".exe."]), 6),
    cell,
    pair: (a, b) => stamp(stamp(blank(11, 12), a, 0, 0), b, 5, 0),
    snowy: (f) => fr(f, { 10: f[10].replace(/^(.)(.*)(.)$/, (m, a, mid, b) => a + mid.replace(/\./g, "n") + b), 11: f[11].replace(/\./g, "n") }),
  };
}
// A face's eyes on a frame: the lowest row holding skin, eye, skin, eye,
// skin ("sksks") → [y, first eye x, last eye x]; one: a row holding "sks"
// (a face in profile, one eye) counts too, [y, x, x]. None: null.
function eyesOf(f, one = false) {
  for (let y = f.length - 1; y >= 0; y--) {
    const i = f[y].indexOf("sksks");
    if (i >= 0) return [y, i + 1, i + 3];
    const j = one ? f[y].indexOf("sks") : -1;
    if (j >= 0) return [y, j + 1, j + 1];
  }
  return null;
}
// shadesOn's at for faces found by eyesOf: the dark line one pixel past each
// outer eye; none on the frames in skip (a bow, a face hidden).
const shadesAt = (skip = [], one = false) => (f, i) => { if (skip.includes(i)) return null; const e = eyesOf(f, one); return e && [e[0], e[1] - 1, e[2] + 1]; };
// A small mark pinned on a figure's coat (a buttonhole flower, a badge): per
// frame an overlay on its outlined grid (paint it with ring: false). The
// mark's rows go `down` (2) rows under the collar (the first row that
// o.row(r) says, default the first holding the coat colour), its right edge
// one pixel inside the coat's front (right) edge on that row and the next
// (o.out: that many pixels further out). No coat on a frame: none.
function pinOn(frames, coat, mark, o = {}) {
  const down = o.down != null ? o.down : 2, row = o.row || ((r) => r.includes(coat));
  return frames.map((f) => {
    const g = blank(f[0].length + 2, f.length + 2), y = f.findIndex(row);
    if (y < 0) return g;
    const xr = Math.min(f[y + down].lastIndexOf(coat), f[y + down + 1].lastIndexOf(coat));
    return xr < 0 ? g : stamp(g, mark, xr + (o.out || 0) - mark[0].length + 1, y + down + 1);
  });
}
// The basil pot of the June saints (manjerico), 9 × 14: 0 bare, 1 with its
// folded paper flag on a stick, 2 the flag and the dome stroked flat on the
// left. Colours of the show's palette: B basil, m its dapple, T clay, t its
// shade, f the paper, H the verse on it, a the stick. more(P, H): pixels
// added to the flagged frames (pen's pixel and row: a paper carnation).
function basilPot(more) {
  return [0, 1, 2].map((k) => {
    const g = grid(9, 14), [P, H] = pen(g);
    [5, 7, 9, 9, 9, 7, 5].forEach((w, i) => { const a = (9 - w) / 2; for (let x = a; x < a + w; x++) if (!(k === 2 && x < 4 && i === 0)) P(x, 3 + i, (x + i) % 3 ? "B" : "m"); });
    H(1, 7, 10, "T"); for (let y = 11; y <= 13; y++) { H(2, 5, y, "T"); P(6, y, "t"); }
    if (k) { P(6, 2, "a"); H(6, 8, 0, "f"); H(6, 8, 1, "f"); P(7, 1, "H"); if (more) more(P, H); }
    return out(g);
  });
}
// A clay jug (jarro), 6 × 8, its handle on the right: T clay, t its shade,
// f the glaze's light.
const CLAY_JUG = ["TTTT..", ".TTt..", "TTTTTT", "TfTTtT", "TfTTtT", "TTTTT.", ".TTt..", ".ttt.."];
// Umbrella, 17 × 17: canopy and shaft (col 8). Any character can carry it
// (LOOKS.dress); the hand on the shaft is the holder's own (heldUmbrella).
const UMBRELLA = [
  "......uuuuu......", "....uuvvvvvuu....", "..uuvvvvvvvvvuu..", ".uvvvvvvvvvvvvvu.", "uuuuuuuuuuuuuuuuu",
  "u.u.u.u.k.u.u.u.u", ...Array(11).fill("........k........"),
];
// The same umbrella folding shut on its shaft: half open, drawn in, furled
// (LOOKS.inside, as its holder steps indoors; backwards as they go out). A
// show with an umbrella in its own colours gives its sprite a `fold` of these
// frames in the same colours.
const UMBRELLA_FOLD = [
  [".......uuu.......", ".....uuvvvuu.....", "....uvvvvvvvu....", "...uvvvvvvvvvu...", "...uvvvvvvvvvu...", "...uvvvvvvvvvu...", "...uu.u.k.u.uu...", ...Array(10).fill("........k........")],
  ["........u........", ".......uvu.......", "......uvvvu......", "......uvvvu......", ".....uvvvvvu.....", ".....uvvvvvu.....", ".....uvvvvvu.....", ".....uvuvuvu.....", ".....u..k..u.....", ...Array(8).fill("........k........")],
  ["........k........", "........u........", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uuu.......", ...Array(7).fill("........k........")],
];

// Paint frames side by side into one image (once, on first use). ring adds
// the 1-pixel transparent border and dark outline. pal: the palette.
// → { url (data: PNG), w, h (one frame, px), n (frames), from }
function paint(frames, k, ring = true, pal = PAL) {
  const b = ring ? 1 : 0, rows = frames[0].length, cols = frames[0][0].length, n = frames.length;
  const W = cols + 2 * b, H = rows + 2 * b;
  const c = document.createElement("canvas");
  c.width = W * n; c.height = H;
  const g = c.getContext("2d"), img = g.createImageData(W * n, H);
  const at = (f, x, y) => (frames[f][y] && frames[f][y][x]) || ".";
  for (let f = 0; f < n; f++) for (let y = -b; y < rows + b; y++) for (let x = -b; x < cols + b; x++) {
    let ch = at(f, x, y);
    if (ring && ch === "." && (at(f, x - 1, y) + at(f, x + 1, y) + at(f, x, y - 1) + at(f, x, y + 1)) !== "....") ch = "o";
    if (ch === ".") continue;
    img.data.set([...SF.hex2rgb(pal[ch] || PAL[ch]), 255], ((y + b) * W * n + f * W + x + b) * 4);
  }
  g.putImageData(img, 0, 0);
  return { url: c.toDataURL(), w: W * k, h: H * k, n, from: { frames, k, ring, pal } }; // from: what it was painted from (heldUmbrella reads a body's colours)
}

// A season's art: { name: { frames, scale = 2, ring = true, pal = PAL } }.
// lazyArt(defs) → a function that paints them all once (on the first show)
// and returns { name: sprite }. The same defs go into the season's `art`
// field, so the conformance tests can check the data. art.release() drops the
// painted images (painted again on the next use); the art a season file makes
// is released when its show stops being the current one (core/85-loader.js).
const ART_MADE = []; // made since the last defineSeason: that season's art
function lazyArt(defs) {
  let done = null;
  const art = () => done || (done = Object.fromEntries(Object.entries(defs).map(([k, d]) => [k, paint(d.frames, d.scale || 2, d.ring !== false, d.pal || PAL)])));
  art.release = () => { done = null; };
  art.painted = () => !!done;
  ART_MADE.push(art);
  return art;
}
// A firefly, 5 × 2, facing right: wings, abdomen (unlit), thorax, head. Every
// show's fireflies are this one picture (helpers/fireflies.js, firefly()).
const FIREFLY_PAL = { ...PAL, m: "#7d8f2e", f: "#d9ff6a", h: "#c4e85a" }; // m: abdomen unlit, f: lamp, h: the outline lit by it
const FIREFLY = [
  ".ww..",
  "mmkkd",
];
// Its lamp, on the outlined grid (7 × 4), no outline of its own.
const FIREFLY_LAMP = [
  ".......",
  ".......",
  "hff....",
  ".hh....",
];
const SHARED_ART = {
  umbrella: { frames: [UMBRELLA] },
  umbrellaFold: { frames: UMBRELLA_FOLD },
  firefly: { frames: [FIREFLY], pal: FIREFLY_PAL }, // 14 × 8 px
  fireflyLamp: { frames: [FIREFLY_LAMP], ring: false, pal: FIREFLY_PAL },
};
const sharedArt = lazyArt(SHARED_ART);
// Puddles (core/55-puddles.js) by stage, 0 damp mark … 3 large: body p,
// highlight h, rim q; ice the same with i, n, j. Row 0 is the rim, on the
// card's border; the water lies below it, narrower with depth, as in a dip
// of the card's top; a highlight never on its outline (on a white card a hole).
// The ripple: 8 frames, the last 4 clear, on the water (never on the rim). Painted flat.
const PUD_PAL = {
  day: { p: "#5d86b3", h: "#d6ebfa", q: "#3c5f8c", i: "#9dbfdc", j: "#5f80a8", n: "#e4f1fb" },
  low: { p: "#6a7fa8", h: "#f7cfae", q: "#40547e", i: "#b3b6d2", j: "#7c8bb0", n: "#ffe9d6" },
  night: { p: "#3f6190", h: "#a9bedd", q: "#27416b", i: "#8fa9c8", j: "#4f6b93", n: "#dfe9f7" },
};
const PUD_WATER = [["q.qqq.q"], ["qqqqqqqqq", ".ppphhpp.", "...pppp.."], ["qqqqqqqqqqqqqqq", ".pppphhhhppppp.", "...ppppppppp..."],
  ["qqqqqqqqqqqqqqqqqqqqqqq", ".ppppphhhhhhpppphhpppp.", "...ppppppphhppppppppp..", "......ppppppppppp......"]];
const PUD_FRAMES = {
  water: PUD_WATER,
  ice: PUD_WATER.map((f) => f.map((r) => r.replace(/[pqh]/g, (ch) => ({ p: "i", q: "j", h: "n" })[ch]))),
  ripple: [[".......", "...h...", "......."], [".......", "..h.h..", "...q..."], [".......", ".qq.qq.", "......."], [".......", "q.....q", "......."], ...Array(4).fill(blank(7, 3))],
};
const pudDefs = (pal) => ({
  ...Object.fromEntries(["w", "i"].flatMap((k) => PUD_FRAMES[k === "w" ? "water" : "ice"].map((f, s) => [k + s, { frames: [f], ring: false, pal }]))),
  ripple: { frames: PUD_FRAMES.ripple, ring: false, pal },
});
const pudArt = { day: lazyArt(pudDefs(PUD_PAL.day)), low: lazyArt(pudDefs(PUD_PAL.low)), night: lazyArt(pudDefs(PUD_PAL.night)) };
ART_MADE.length = 0; // the core's own art is kept
