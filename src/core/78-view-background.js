// ---------------------------------------------------------------- the view's own background
// A background of the view's own (docs/DECISIONS.md, "The sky"): Home
// Assistant draws it in hui-view-background, over the sky, and the card
// never overrides it. The card and the editor only read it: the card
// pauses the sky while it covers it (VIEW_COVER), the editor says so. Nothing
// is written to the page or to the view.
//
// How Home Assistant paints it (hui-view-background.ts, 2026.12): the
// view's `background` (else the dashboard's) becomes the element's inline
// --view-background: a CSS value as written, or, for the map its view
// settings write ({ image, opacity, size, … }), the image (a text, or
// { media_content_id }, painted once resolved); none otherwise. Its inline
// --view-background-opacity is `${opacity}%` only for a map with an image
// and an opacity that is not 0 or empty; unset, the image is painted at
// full opacity (an opacity of 0 included). A theme's background is not
// the view's: the card makes --lovelace-background and
// --ha-panel-background transparent.
//
// It covers the sky only when it paints the whole view, opaque, at full
// opacity; anything else leaves the sky showing (or may), and nothing is
// paused. Read without layout: only the configuration and the inline
// variables Home Assistant writes.
//  - The map of the view's settings: an image with size cover (Home
//    Assistant's default when unset), or repeated (repeat: repeat). Fit
//    view (contain) or Original (auto) not repeated (no-repeat, the
//    default) leave the rest of the view empty.
//  - A CSS value written as the view's background, and the page's
//    --view-background (where Home Assistant writes the map as
//    `${alignment} / ${size} ${repeat} url('…')`): read as the background
//    shorthand. A layer covers with an image (url(), image-set() or an
//    opaque gradient) sized cover or repeated (the shorthand's own
//    default, repeat, included), or a gradient at its default size, or an
//    opaque colour. Not: a CSS variable anywhere (var(…): not resolved
//    here), a colour or gradient stop with alpha below 1 (rgba, hsla,
//    `/ a`, #RGBA, #RRGGBBAA, transparent), currentcolor, color-mix() and
//    other functions, words that are not CSS (an address: Home Assistant's
//    media text, which paints nothing).
//  - The opacity: unset, 0 or at least 100.
const NO_PAINT = ["", "none", "transparent", "currentcolor", "initial", "unset", "inherit", "revert", "revert-layer"];
const BG_WORDS = {
  pos: ["top", "bottom", "left", "right", "center"],
  size: ["cover", "contain", "auto"],
  repeat: ["repeat", "no-repeat", "repeat-x", "repeat-y", "space", "round"],
  other: ["scroll", "fixed", "local", "border-box", "padding-box", "content-box", "text"],
};
const BG_IMAGE = /^(url|image-set|-webkit-image-set)\(/;
const BG_GRADIENT = /^(repeating-)?(linear|radial|conic)-gradient\(/;
const BG_COLOUR_FN = /^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/;
// A CSS value split at the top level: by commas into layers, each into
// words (a function call, a quoted text and "/" each one word).
function bgSplit(s, comma) {
  const out = [[]];
  let w = "", depth = 0, q = "";
  const end = () => { if (w) out[out.length - 1].push(w); w = ""; };
  for (const c of s) {
    if (q) { w += c; if (c === q) q = ""; continue; }
    if (c === "\"" || c === "'") { q = c; w += c; continue; }
    if (c === "(") depth++;
    if (c === ")") depth--;
    if (depth > 0 || c === "(" || c === ")") { w += c; continue; }
    if (c === "," && comma) { end(); out.push([]); continue; }
    if (/\s/.test(c)) { end(); continue; }
    if (c === "/") { end(); out[out.length - 1].push("/"); continue; }
    w += c;
  }
  end();
  return out;
}
const fnBody = (w) => w.slice(w.indexOf("(") + 1, w.lastIndexOf(")"));
// An alpha as written ("0.5", "50%", "none"): at least 1? No alpha: yes.
function alphaFull(a) {
  if (a == null) return true;
  const n = parseFloat(a);
  return Number.isFinite(n) && (a.endsWith("%") ? n / 100 : n) >= 1;
}
// A colour that paints opaque: true; one with alpha below 1, or not a
// colour: false. Named colours are taken as opaque.
function bgColourOpaque(w) {
  if (/^#[0-9a-f]+$/.test(w)) {
    const h = w.slice(1);
    return h.length === 3 || h.length === 6 || (h.length === 4 && h[3] === "f") || (h.length === 8 && h.slice(6) === "ff");
  }
  if (BG_COLOUR_FN.test(w)) {
    const [layer] = bgSplit(fnBody(w), false), slash = layer.indexOf("/");
    if (slash >= 0) return alphaFull(layer[slash + 1]);
    const parts = fnBody(w).split(",");
    return alphaFull(parts.length === 4 ? parts[3].trim() : null);
  }
  return /^[a-z]+$/.test(w) && !NO_PAINT.includes(w) && !Object.values(BG_WORDS).some((l) => l.includes(w));
}
// A gradient with no stop below full alpha.
function bgGradientOpaque(w) {
  return bgSplit(fnBody(w), true).every((stop) => stop.every((x) => !(BG_COLOUR_FN.test(x) || x.startsWith("#") || NO_PAINT.includes(x)) || bgColourOpaque(x)));
}
// One layer of the shorthand: does it cover the view?
function bgLayerCovers(words) {
  let image = null, colour = false, size = [], repeat = [], afterSlash = false;
  for (const w of words) {
    if (w === "/") { afterSlash = true; continue; }
    const sized = afterSlash && (BG_WORDS.size.includes(w) || /^-?[\d.]+(%|[a-z]+)?$/.test(w));
    if (sized) { size.push(w); continue; }
    afterSlash = false;
    if (BG_IMAGE.test(w)) image = "image";
    else if (BG_GRADIENT.test(w)) { if (!bgGradientOpaque(w)) return false; image = "gradient"; }
    else if (BG_WORDS.repeat.includes(w)) repeat.push(w);
    else if (BG_WORDS.pos.includes(w) || BG_WORDS.other.includes(w) || /^-?[\d.]+(%|[a-z]+)?$/.test(w) || w === "none") continue;
    else if (bgColourOpaque(w)) colour = true;
    else return false; // not a word of the background shorthand, or a colour that is not opaque
  }
  if (colour) return true;
  if (!image) return false;
  const sz = size.join(" ");
  const full = sz === "cover" || (image === "gradient" && ["", "auto", "auto auto", "100%", "100% 100%"].includes(sz));
  const tiled = !repeat.length || repeat.every((r) => r === "repeat" || r === "round");
  return full || tiled;
}
// A CSS background value: does it cover the view?
function bgTextCovers(v) {
  if (typeof v !== "string") return false;
  const s = v.trim().toLowerCase();
  if (NO_PAINT.includes(s) || s.includes("var(") || s.startsWith("/") || /:\/\//.test(s.replace(/url\([^)]*\)|"[^"]*"|'[^']*'/g, ""))) return false;
  return bgSplit(s, true).some((layer) => layer.length > 0 && bgLayerCovers(layer));
}
const bgPaints = (v) => typeof v === "string" && !NO_PAINT.includes(v.trim().toLowerCase());
// An opacity as the page gives it ("50%", or a number from 0 to 1): at
// least 100%? Unset or unreadable (Home Assistant's CSS then falls back to
// full opacity): yes.
function fullOpacity(v) {
  const s = String(v == null ? "" : v).trim(), n = parseFloat(s);
  return !Number.isFinite(n) || (s.endsWith("%") ? n : n * 100) >= 100;
}
// From the view's configuration: does its background cover the sky?
function viewHasBackground(view) {
  const b = isPlainMap(view) ? view.background : null;
  if (typeof b === "string") return bgTextCovers(b);
  if (!isPlainMap(b)) return false;
  if (!(bgPaints(b.image) || (isPlainMap(b.image) && bgPaints(b.image.media_content_id)))) return false;
  const size = String(b.size || "cover").trim().toLowerCase(), repeat = String(b.repeat || "no-repeat").trim().toLowerCase();
  if (size !== "cover" && repeat !== "repeat") return false;
  return !b.opacity || fullOpacity(`${b.opacity}%`);
}
// From the page: does this hui-view-background cover the sky (its inline
// --view-background covers, at full opacity)?
function bgCovers(el) {
  const st = el && el.style;
  if (!st || typeof st.getPropertyValue !== "function") return false;
  return bgTextCovers(st.getPropertyValue(VIEW_BG.prop)) && fullOpacity(st.getPropertyValue(VIEW_BG.opacity));
}
// Where the page's view background is: the shadow root of hui-root above a
// Skyfolk or today card on the dashboard (cards: those on the page), else
// home-assistant-main's (never the edit dialog's), else null.
function viewBgRoot(cards = []) {
  for (const c of cards) {
    if (!lovelaceOf(c)) continue; // the dialog's preview has no dashboard above it
    const root = ancestors(c).find((n) => n.localName === "hui-root" && n.shadowRoot);
    if (root) return root.shadowRoot;
  }
  const ha = typeof document !== "undefined" && typeof document.querySelector === "function" && document.querySelector("home-assistant");
  const main = ha && ha.shadowRoot && ha.shadowRoot.querySelector("home-assistant-main");
  return (main && main.shadowRoot) || null;
}
// The first view background under root, through the shadow roots (at most
// VIEW_BG.nodes elements looked at; hui-root holds it in its own shadow
// root, so it is found among the first), or null.
const VIEW_BG = { tag: "hui-view-background", prop: "--view-background", opacity: "--view-background-opacity", nodes: 5000 };
function viewBgEl(root) {
  const roots = root ? [root] : [];
  let n = 0;
  while (roots.length) {
    const r = roots.pop();
    if (!r || typeof r.querySelectorAll !== "function") continue;
    for (const el of r.querySelectorAll("*")) {
      if (++n > VIEW_BG.nodes) return null;
      if (el.shadowRoot) roots.push(el.shadowRoot);
      if (el.localName === VIEW_BG.tag) return el;
    }
  }
  return null;
}
// Does the view background under root cover the sky?
const pageViewBackground = (root) => bgCovers(viewBgEl(root));

// The sky paused while the view's background covers it (docs/DECISIONS.md,
// "The sky"), as a hidden tab pauses it: the layer is not drawn (display:
// none, so its animations and the storm's lightning stop), and the top
// bar's and the headings' colours are the theme's own; the shows, the
// decorations and the weather strip carry on. The card looks for the
// hui-view-background once, when a card starts drawing and when the
// address changes (another view), then watches its inline style (a
// MutationObserver on that one attribute: a view switch, the view's
// settings saved, an image resolved, each reach it); the hass updates only
// check, at no cost, that the watched element is still on the page, and
// look again (at most every REFIND_MS) when it is not. Read only. (The
// address changing: urlPreviewChanged, card/20-card.js.)
const VIEW_COVER = {
  on: false, // the sky is paused
  el: null, // the hui-view-background watched
  mo: null,
  t: 0, // when it was last looked for
  timer: 0,
  REFIND_MS: 2000,
  // Look again soon (several cards starting together look once).
  soon() {
    if (this.timer) return;
    this.timer = setTimeout(() => { this.timer = 0; this.find(); }, 0);
  },
  find() {
    this.t = Date.now();
    const live = [...SkyfolkCard._live];
    const el = live.length ? viewBgEl(viewBgRoot(live)) : null;
    if (el !== this.el) {
      if (this.mo) this.mo.disconnect();
      this.el = el;
      if (el && typeof MutationObserver === "function") {
        this.mo = this.mo || new MutationObserver(() => this.check());
        this.mo.observe(el, { attributes: true, attributeFilter: ["style"] });
      }
    }
    this.check();
  },
  check() {
    this.set(!!(this.el && this.el.isConnected && SkyfolkCard._live.size && bgCovers(this.el)));
  },
  // On every hass update: the watched element gone from the page (the
  // dashboard drawn again) → look again.
  touch() {
    if (this.el && !this.el.isConnected && Date.now() - this.t >= this.REFIND_MS) this.find();
  },
  set(on) {
    if (on === this.on) return;
    this.on = on;
    SkyfolkCard._cover();
  },
  // No card left drawing: nothing watched, nothing paused.
  stop() {
    clearTimeout(this.timer);
    this.timer = 0;
    if (this.mo) this.mo.disconnect();
    this.el = null;
    this.set(false);
  },
};
