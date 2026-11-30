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
// Umbrella, 17 × 17: canopy and shaft (col 8 ends in the holder's hand). Any
// character can carry it (LOOKS.dress).
const UMBRELLA = [
  "......uuuuu......", "....uuvvvvvuu....", "..uuvvvvvvvvvuu..", ".uvvvvvvvvvvvvvu.", "uuuuuuuuuuuuuuuuu",
  "u.u.u.u.k.u.u.u.u", ...Array(11).fill("........k........"),
];

// Paint frames side by side into one image (once, on first use). ring adds
// the 1-pixel transparent border and dark outline. pal: the palette.
// → { url (data: PNG), w, h (one frame, px), n (frames) }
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
  return { url: c.toDataURL(), w: W * k, h: H * k, n };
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
const SHARED_ART = { umbrella: { frames: [UMBRELLA] } };
const sharedArt = lazyArt(SHARED_ART);
ART_MADE.length = 0; // the core's own art is kept
