// The preview frame (docs/DECISIONS.md, "Visual editor"; dev/EDITOR.md,
// "The preview frame"): where the dialog has two columns, ▶ plays the pick
// in the dialog's preview half, on a model dashboard of its own: an iframe
// made from text (srcdoc) in the panel "With these settings", holding a top
// bar, a place for the strip and five plain cards (data-sf-perch), with the
// theme's card colour, radius and font copied in as values. The core is
// loaded into it again from its own address (CORE_URL; normally from the
// browser's cache), and through it the pick's show and helper files; the
// frame's <html> carries NAMES.frame, so its core plays only what it is
// handed (SkyfolkCard.framePlay). Its card gets the editor's settings and a
// cut-down hass (the weather entity's and the sun's states, the home's
// location, dark mode; no connection, no callWS: no request to Home
// Assistant). Inside it the sky and the stage are full-screen layers as
// they are built to be: the frame is the screen.
// Read-only: taps pass through, no focus, a screen reader skips it. It goes
// when the window ends, on Stop, when the editor leaves the page, when the
// tab is hidden, or when it did not come up within FRAME.WAIT (the editor
// then falls back to the pick waiting for the dialog to close).
const FRAME = { WAIT: 4000, LOOK: 500, MIN_H: 400, MAX_H: 560, MAX_W: 500, ONE: 440, HEAD: 56, CHROME: 208 };
// The theme's values the model dashboard takes, read where the frame sits.
const FRAME_VARS = ["--primary-text-color", "--secondary-text-color", "--primary-background-color", "--secondary-background-color",
  "--card-background-color", "--ha-card-background", "--ha-card-border-radius", "--ha-card-box-shadow", "--primary-color",
  "--state-icon-color", "--divider-color", "--app-header-background-color", "--app-header-text-color"];
const FRAME_FONTS = ["--ha-font-family-body", "--paper-font-body1_-_font-family"];

// Pure: the frame's page. vars: [[name, value]] (only those set), font, one
// (one column), h (the frame's height): five cards under the strip.
function framePage(vars, font, one, h) {
  const rows = one ? 5 : 3, top = FRAME.HEAD + 8 + 44 + 8, gap = 8;
  const card = Math.max(40, Math.min(110, Math.floor((h - top - 8 - gap * (rows - 1)) / rows)));
  // a value cannot leave its rule or the style, nor fetch anything (url())
  const css = (v) => (/url\s*\(|image-set|@import/i.test(String(v)) ? "" : String(v).replace(/[<>{};]/g, ""));
  const root = vars.map(([k, v]) => [k, css(v)]).filter(([, v]) => v).map(([k, v]) => `${k}:${v}`).join(";");
  const cards = `<div class="c" data-sf-perch><i></i><i></i></div>`.repeat(5);
  return `<!DOCTYPE html><html ${NAMES.frame}><head><meta charset="utf-8"><style>
:root{${root}}
html,body{margin:0;height:100%;overflow:hidden}
html{background:var(--primary-background-color,Canvas)}
body{font-family:${css(font) || "Roboto,Noto,sans-serif"};font-size:14px;color:var(--primary-text-color,CanvasText)}
.hd{height:${FRAME.HEAD}px;background:var(--app-header-background-color,var(--primary-color,Highlight))}
.v{display:grid;grid-template-columns:${one ? "1fr" : "1fr 1fr"};gap:${gap}px;padding:8px}
.s{grid-column:1/-1;height:44px}
.c{height:${card}px;box-sizing:border-box;padding:10px 12px;background:var(--ha-card-background,var(--card-background-color,Canvas));border-radius:var(--ha-card-border-radius,12px);box-shadow:var(--ha-card-box-shadow,none)}
.c i{display:block;height:8px;width:55%;border-radius:4px;background:currentColor;opacity:.18}
.c i+i{margin-top:8px;width:35%;opacity:.12}
</style></head><body><div class="hd"></div><div class="v"><div class="s"></div>${cards}</div></body></html>`;
}

// Pure: the cut-down hass the frame's card gets: the weather entity's and
// the sun's states (as the card would pick them), the home's location and
// time zone, dark mode, the language. Nothing to call or subscribe with. A
// config only when the hass has one, so that the frame's card picks the
// same sun as the cards on the page (card/20-card.js sunOf).
function frameHass(h, cfg) {
  const states = (h && h.states) || {}, c = h && h.config && typeof h.config === "object" ? h.config : null, out = {};
  for (const id of [weatherEntity(cfg && cfg.entity, states), (cfg && typeof cfg.sun === "string" && cfg.sun) || CONFIG_DEFAULTS.sun]) {
    if (id && states[id]) out[id] = states[id];
  }
  const config = c ? {} : undefined;
  if (c) for (const k of ["latitude", "longitude", "elevation", "time_zone", "country", "unit_system"]) if (c[k] !== undefined) config[k] = c[k];
  return { states: out, ...(config ? { config } : {}), themes: { darkMode: !!(h && h.themes && h.themes.darkMode) }, language: (h && h.language) || "en", locale: (h && h.locale) || undefined };
}

class PreviewFrame {
  constructor(ed) {
    this.ed = ed;
    this.f = null; // the iframe while it is up
    this.card = null; // the Skyfolk card in it
    this.key = null; // the pick it plays
    this.onEnd = null;
    this.gen = 0;
    this.timer = 0;
    this.sent = null; // the states last handed to its card
    this.vis = () => { if (document.hidden) this.stop(); };
  }

  // Can ▶ play here: the panel drawn and on the page, beside the editor
  // (two columns: measured, no breakpoint read), wide enough.
  usable() {
    const slot = this.ed.slot, shell = this.ed.shell;
    if (!slot || !slot.isConnected || !shell || !shell.isConnected || !slot.shadowRoot || !slot.shadowRoot.querySelector(".fr")) return false;
    const a = shell.getBoundingClientRect(), b = slot.getBoundingClientRect();
    return a.width > 0 && b.width >= 280 && (b.left >= a.right - 1 || b.right <= a.left + 1);
  }

  get playing() {
    return !!this.f;
  }

  // Bring the frame up and play key in it → Promise: true once it plays,
  // false if it could not come up (nothing is left behind; onEnd is not
  // called). onEnd(key) once when it ends after that; failed() instead
  // when its window could not play (the show's file not loaded in it, the
  // part not playable now): the frame goes and the caller falls back.
  start(key, cfg, h, onEnd, failed = null) {
    this.stop();
    const gen = this.gen, at = this.usable() && this.ed.slot.shadowRoot.querySelector(".fr");
    if (!at) return Promise.resolve(false);
    const cs = getComputedStyle(at), vars = FRAME_VARS.map((k) => [k, cs.getPropertyValue(k).trim()]).filter(([, v]) => v);
    const font = FRAME_FONTS.map((k) => cs.getPropertyValue(k).trim()).find(Boolean) || cs.fontFamily;
    const w = Math.min(FRAME.MAX_W, at.getBoundingClientRect().width), hgt = Math.max(FRAME.MIN_H, Math.min(FRAME.MAX_H, innerHeight - FRAME.CHROME));
    const f = (this.f = document.createElement("iframe"));
    f.className = "frame";
    f.title = "";
    f.tabIndex = -1;
    f.setAttribute("aria-hidden", "true");
    f.setAttribute("inert", "");
    f.style.height = `${hgt}px`;
    f.srcdoc = framePage(vars, font, w < FRAME.ONE, hgt);
    Object.assign(this, { key, onEnd, cfg: { ...cfg, type: `custom:${NAMES.tag}` }, sent: null });
    const up = new Promise((done) => {
      const t = (this.wait = setTimeout(() => done(false), FRAME.WAIT));
      const ok = (v) => { clearTimeout(t); done(v); };
      f.addEventListener("load", () => {
        const win = f.contentWindow, d = f.contentDocument;
        if (gen !== this.gen || !win || !d) return ok(false);
        const s = d.createElement("script");
        s.type = "module";
        s.src = CORE_URL;
        s.onerror = () => ok(false);
        s.onload = () => {
          if (gen !== this.gen) return ok(false);
          try {
            if (!win.customElements.get(NAMES.tag)) return ok(false);
            const card = d.createElement(NAMES.tag);
            card.setConfig(win.JSON.parse(JSON.stringify(this.cfg)));
            this.card = card;
            this.hass(h);
            d.querySelector(".s").append(card);
            ok(true);
          } catch (e) {
            ok(false);
          }
        };
        d.head.append(s);
      }, { once: true });
    });
    at.append(f);
    return up.then((ok) => {
      if (gen !== this.gen) return false;
      if (!ok) {
        this.onEnd = null; // the caller falls back
        this.stop();
        return false;
      }
      document.addEventListener("visibilitychange", this.vis);
      this.timer = setInterval(() => this.look(), FRAME.LOOK);
      const ended = (played) => {
        if (gen !== this.gen) return;
        if (played === false && failed) this.onEnd = null; // not played: the caller falls back, no "ended"
        this.stop();
        if (played === false && failed) failed(key);
      };
      Promise.resolve(this.card.framePlay(key)).then(ended, () => ended(false));
      return true;
    });
  }

  // While it plays: gone with the panel or the editor, or a hidden tab.
  look() {
    if (!this.f) return;
    if (!this.f.isConnected || !this.ed.shell.isConnected || document.hidden) this.stop();
  }

  // New states from Home Assistant: the weather's and the sun's handed on
  // when they changed.
  hass(h) {
    const card = this.card, win = this.f && this.f.contentWindow;
    if (!card || !win || !h) return;
    const m = frameHass(h, this.cfg), ids = Object.keys(m.states).sort(), was = this.sent;
    const same = was && was.ids.join() === ids.join() && ids.every((id) => was.states[id] === m.states[id]) && was.dark === m.themes.darkMode;
    if (same) return;
    this.sent = { ids, states: m.states, dark: m.themes.darkMode };
    try {
      card.hass = win.JSON.parse(JSON.stringify(m));
    } catch (e) { /* a frame going away */ }
  }

  // Take it away (its realm and everything in it go with it); onEnd(key)
  // once, if it was playing.
  stop() {
    this.gen++;
    clearTimeout(this.wait);
    clearInterval(this.timer);
    this.timer = 0;
    document.removeEventListener("visibilitychange", this.vis);
    const f = this.f, end = this.onEnd, key = this.key;
    Object.assign(this, { f: null, card: null, key: null, onEnd: null, sent: null });
    if (f) f.remove();
    if (f && end && key) {
      try {
        end(key);
      } catch (e) { /* an editor already gone */ }
    }
  }
}
