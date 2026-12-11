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
// It covers the sky when it paints at full opacity; below 100% the sky
// shows through, and nothing is paused.
const NO_PAINT = ["", "none", "transparent", "initial", "unset", "inherit", "revert", "revert-layer"];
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
  if (bgPaints(b)) return true;
  if (!isPlainMap(b)) return false;
  if (!(bgPaints(b.image) || (isPlainMap(b.image) && bgPaints(b.image.media_content_id)))) return false;
  return !b.opacity || fullOpacity(`${b.opacity}%`);
}
// From the page: does this hui-view-background cover the sky (its inline
// --view-background paints, at full opacity)?
function bgCovers(el) {
  const st = el && el.style;
  if (!st || typeof st.getPropertyValue !== "function") return false;
  return bgPaints(st.getPropertyValue(VIEW_BG.prop)) && fullOpacity(st.getPropertyValue(VIEW_BG.opacity));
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
