// ---------------------------------------------------------------- the editor
// Mounted by the shell (card/30-editor.js) into its shadow root: one column,
// the most used first (docs/DECISIONS.md, "Visual editor"): Shows with its
// switch and summary, the countries, the holiday list, the everyday shows;
// then four fold-away sections (Rhythm, Weather, Sky, Advanced with Reset
// all at its end), each saying in its closed header what is set, and
// opening by itself when it holds a warning; a note for a device that asks
// for reduced motion. The answer to a click appears where the click was;
// the card in the dialog's preview repeats it under itself ("With these
// settings", the panel below, drawn from this editor's live settings). The plain options are Home Assistant's form
// (ha-form) with selector schemas, or the editor's own form when ha-form is
// not there after 2 seconds; the lists are the editor's own. Every change is
// one config-changed event with the whole configuration in canonical form
// (20-config.js); opening the editor and closing it without a change writes
// nothing.

// The forms' schemas (Home Assistant's selector language). The whole-number
// fields (the rhythm's minutes, the temperature bands) are the editor's own
// (docs/DECISIONS.md, "Visual editor", "Number fields": two digits,
// anything else dropped as it arrives), and so are the countries and the
// lists.
const NUM = (min, max, step, mode, unit) => ({ number: { min, max, step, mode, ...(unit ? { unit_of_measurement: unit } : {}) } });
const SCHEMA = {
  weather: [
    { name: "entity", selector: { entity: { domain: "weather" } } },
    { name: "feels_like", selector: { boolean: {} } },
  ],
  seasonal: [{ name: "seasonal", selector: { boolean: {} } }],
  // "Sky and weather" (sky: false turns the sky off), leading the Sky section
  skyon: [{ name: "sky", selector: { boolean: {} } }],
  sky: ["intensity", "band_strength", "phase_strength"].map((name) => ({ name, selector: NUM(...NUMBERS[name], "slider", "%") })),
  advanced: [{ name: "sun", selector: { entity: { domain: "sun" } } }],
};
// The option keys each form holds.
const SLOTS = { weather: ["entity", "feels_like"], seasonal: ["seasonal"], skyon: ["sky"], sky: ["intensity", "band_strength", "phase_strength"], advanced: ["sun"] };

// Which form draws the plain options: Home Assistant's when it is defined
// (now, or within 2 seconds), else the editor's own. One console line says
// which.
const FORM_WAIT = 2000;
let formChoice = null;
function formTag() {
  if (customElements.get("ha-form")) return Promise.resolve("ha-form");
  if (!formChoice) {
    formChoice = Promise.race([
      customElements.whenDefined("ha-form").then(() => "ha-form"),
      new Promise((r) => setTimeout(() => r(NAMES.editorForm), FORM_WAIT)),
    ]).then((tag) => {
      console.info(`${NAMES.log}: the editor draws its forms with ${tag === "ha-form" ? "Home Assistant's form (ha-form)" : "its own form (Home Assistant's was not there)"}`);
      if (tag !== "ha-form") formChoice = null; // the next opening looks again
      return tag;
    });
  }
  return formChoice;
}

const EDITOR_CSS = `
.ed{display:flex;flex-direction:column;gap:12px;color:var(--primary-text-color,CanvasText);font-size:var(--ha-font-size-m,14px)}
section{border-bottom:1px solid var(--divider-color,GrayText);padding-bottom:12px}
h3{margin:0 0 4px;font-size:var(--ha-font-size-l,16px);font-weight:500}
.hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
h4{margin:14px 0 6px;font-size:inherit;font-weight:500}
.warn{margin:0 0 8px;padding:8px 12px;border-left:4px solid var(--warning-color,GrayText);border-radius:var(--ha-border-radius-sm,4px);background:var(--secondary-background-color,Canvas)}
.info{border-left-color:var(--primary-color,Highlight)}
.vb p{margin:0}
.vb .vq{margin:6px 0 0;padding:0 10px}
.tip{margin:8px 0 0;padding:8px 12px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,4px);background:var(--card-background-color,Canvas)}
.tip ol{margin:4px 0 0;padding-left:22px}
.tip .skyoff{margin:6px 0 10px}
.lbl,.also,.note,.bad,.hint,.h{color:var(--secondary-text-color,GrayText);margin:0 0 8px}
.h{font-size:var(--ha-font-size-s,12px);margin:2px 0 8px}
.say{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:2px 10px;min-height:28px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
.cal{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;align-items:center;gap:6px;padding:6px 0;border-bottom:1px solid var(--divider-color,GrayText)}
.cal b{font-weight:500;overflow-wrap:anywhere}
.cal .tg{padding:0 10px}
.cal .tg[aria-pressed=true]{background:var(--primary-color,Highlight);border-color:var(--primary-color,Highlight);color:var(--text-primary-color,HighlightText)}
.cal .rm{min-width:30px;padding:0 8px;color:var(--secondary-text-color,GrayText)}
.sw{display:inline-flex;align-items:center;gap:8px;cursor:pointer}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
select,input.n{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px 6px}
input.n{width:4em}
.add{display:block;margin:8px 0 0}
.add select{color:var(--primary-color,LinkText);background:none;border:1px dashed var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:4px 12px;cursor:pointer}
.flds{display:flex;flex-wrap:wrap;gap:8px 16px;margin:8px 0 0}
.flds label{display:flex;flex-direction:column;gap:2px}
fieldset{border:0;margin:8px 0 0;padding:0}
legend{font-weight:500;padding:0;margin:0 0 4px}
.unk ul{margin:0 0 8px;padding-left:18px}
.unk li{display:flex;gap:8px;align-items:center;margin:2px 0}
.ask{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap}
.rst{margin:12px 0 0;padding:12px 0 0;border-top:1px solid var(--divider-color,GrayText)}
pre{margin:0 0 8px;padding:8px 12px;overflow:auto;background:var(--secondary-background-color,Canvas);border-radius:var(--ha-border-radius-sm,4px);font-family:var(--ha-font-family-code,monospace);font-size:var(--ha-font-size-s,12px);user-select:all}
details{border-bottom:1px solid var(--divider-color,GrayText);padding:0 0 4px}
details>summary{cursor:pointer;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;padding:8px 0;list-style:none}
details>summary::-webkit-details-marker{display:none}
details>summary::before{content:"";flex:none;align-self:center;width:6px;height:6px;margin:0 2px 0 4px;border:solid var(--secondary-text-color,GrayText);border-width:0 2px 2px 0;transform:rotate(-45deg)}
details[open]>summary::before{transform:rotate(45deg)}
.st{font-weight:500}
.sv{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);min-width:0;overflow-wrap:anywhere}
.warned .sv{color:var(--warning-color,CanvasText);font-weight:500}
details[open]>summary{margin-bottom:4px}
[hidden]{display:none!important}
`;

// A whole-number field of the editor's own (the rhythm's minutes, a band):
// <label>text <input inputmode=numeric></label>, keeping only what digits()
// keeps as it arrives (typed or pasted); a usable number is written at
// once (as a number), anything else writes nothing, and on leaving the
// field it shows the last good value again (render).
function wholeField(key, text, neg, onText) {
  const l = document.createElement("label"), i = document.createElement("input");
  i.className = "n";
  i.type = "text";
  i.inputMode = "numeric";
  i.maxLength = neg ? 3 : 2;
  i.autocomplete = "off";
  i.dataset.k = key;
  i.addEventListener("input", () => {
    const d = digits(i.value, neg);
    if (d !== i.value) i.value = d;
    onText(d);
  });
  l.append(text, i);
  return l;
}

// The panel "With these settings" (Editor.panel), under the card in the
// dialog's preview: the card's look, a strip of the next 30 days (solid: the
// day; pale: lead-up or afterglow; striped: takes turns; outlined: behind
// another show), theme variables only.
const PANEL_CSS = `
:host{display:block;margin-top:8px}
.wp{padding:12px 14px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-card-border-radius,12px);background:var(--ha-card-background,var(--card-background-color,Canvas));color:var(--primary-text-color,CanvasText);font-size:var(--ha-font-size-s,13px)}
h3{margin:0;font-size:var(--ha-font-size-m,15px);font-weight:500}
h4{margin:12px 0 6px;font-size:inherit;font-weight:500}
p{margin:6px 0 0}
.mk,.ev,.none,.key,.ax{color:var(--secondary-text-color,GrayText)}
.mk{margin:0;font-size:var(--ha-font-size-xs,11px)}
.pk{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin:10px 0 0;padding:6px 10px;border-left:3px solid var(--primary-color,Highlight);background:var(--secondary-background-color,Canvas);border-radius:var(--ha-border-radius-sm,6px)}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:2px 10px;min-height:28px;cursor:pointer}
.ax,.cells{display:grid;grid-template-columns:repeat(30,minmax(0,1fr));gap:1px}
.ax{margin:0 0 2px 38%;font-size:var(--ha-font-size-xs,10px);white-space:nowrap}
ul{list-style:none;margin:0;padding:0}
li{display:flex;align-items:center;gap:8px;padding:2px 0}
.nm{flex:0 0 37%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cells{flex:1 1 auto;min-width:0;background:var(--secondary-background-color,Canvas);border-radius:2px}
.c{display:block;height:12px;border-radius:2px;box-sizing:border-box}
.c.day{background:var(--primary-color,Highlight)}
.c.near{background:var(--primary-color,Highlight);opacity:.35}
.c.turns{background:repeating-linear-gradient(135deg,var(--primary-color,Highlight) 0 3px,transparent 3px 6px)}
.c.behind{border:1px solid var(--primary-color,Highlight)}
.key{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:var(--ha-font-size-xs,11px)}
.key span{display:inline-flex;align-items:center;gap:4px}
.key .c{width:14px;height:10px}
.fr iframe{display:block;width:100%;max-width:${FRAME.MAX_W}px;margin:10px auto 0;border:0;border-radius:var(--ha-card-border-radius,12px);pointer-events:none;background:transparent}
.say{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
[hidden]{display:none!important}
`;

// How long "Preview link copied." stays in its row.
const COPIED_FOR = 4000;

class Editor {
  constructor(shell) {
    this.shell = shell;
    this.covered = false; // the view's own background covers the sky (look)
    this.cfg = {};
    this.h = null;
    this.forms = {};
    this.f = {}; // the holiday list's filters, as it reports them
    this.pick = null; // the preview picked: { id, key, text, said, here }, drawn in its row (here: playing in the preview frame)
    this.slot = null; // the panel's place under the card in the dialog's preview, last drawn (panel)
    this.frame = new PreviewFrame(this);
    this.copied = null; // the last copy of a preview link: { id, text, link }, drawn in its row
    this.copyTimer = 0;
    // the pick ended (played, expired, cancelled, replaced): its line goes;
    // an editor no longer on the page only clears the line in its lists
    // (a full draw would reach the cards' panels for nothing)
    this.ended = (key) => {
      if (!this.pick || this.pick.key !== key) return;
      this.pick = null;
      if (this.shell.isConnected) this.render();
      else for (const l of [this.hol, this.evd]) l.picked = null;
    };
    this.key = null;
    this.asking = false; // "Reset all" waits for its confirm
    this.started = false;
    const r = (this.root = shell.shadowRoot);
    r.innerHTML = `<style>${EDITOR_CSS}</style><div class="ed">
      <p class="warn rs" role="status" hidden></p>
      <section class="shows"><div class="hd"><h3 class="t"></h3><div data-slot="seasonal"></div></div>
        <p class="lbl" aria-live="polite"></p><p class="hint" hidden></p><p class="bad" hidden></p>
        <div class="lists"><h4 class="tc"></h4><div class="cals"></div>
          <label class="add"><select class="addsel"></select></label>
          <p class="h cmiss" role="status" hidden></p>
          <div class="unk" hidden><h4></h4><p class="h"></p><ul></ul></div>
          <h4 class="th"></h4><h4 class="te"></h4><p class="say" role="status"></p></div>
      </section>
      <details class="rh"><summary><span class="st"></span><span class="sv"></span></summary><label class="sw"><input type="checkbox" role="switch" class="brk"><span></span></label><p class="h hb"></p><div class="flds mins"></div><p class="h hm"></p></details>
      <details class="weather"><summary><span class="st"></span><span class="sv"></span></summary><p class="warn nw" role="status" hidden></p><div class="caps"></div><div data-slot="weather"></div><p class="h wl" hidden></p></details>
      <details class="sky"><summary><span class="st"></span><span class="sv"></span></summary><div data-slot="skyon"></div><div class="warn info vb" hidden><p class="vt" role="status"></p><div class="tipw"><button type="button" class="vq" aria-expanded="false" aria-controls="sf-vbtip"></button><div class="tip" id="sf-vbtip" hidden><p class="t1"></p><button type="button" class="skyoff"></button><p class="t2"></p><ol></ol></div></div></div><p class="h sb" role="status" hidden></p><div data-slot="sky"></div></details>
      <details class="adv"><summary><span class="st"></span><span class="sv"></span></summary><p class="warn ns" role="status" hidden></p><div data-slot="advanced"></div><fieldset class="bands"><legend></legend><div class="flds"></div><p class="h"></p><p class="warn bo" role="status" hidden></p></fieldset><p class="also" hidden></p>
        <div class="rst"><button type="button" class="ra"></button><span class="ask" role="group" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></span></div></details>
      <p class="note" hidden></p></div>`;
    const $ = (s) => r.querySelector(s);
    $(".shows .t").textContent = tr("shows");
    this.editing = new Set(); // the forms being typed into: not handed their data back meanwhile
    this.opened = new Set(); // the warnings that opened their section once (it stays as the user leaves it)
    $(".tc").textContent = tr("countries");
    $(".addsel").setAttribute("aria-label", tr("addCountryLabel"));
    $(".unk h4").textContent = tr("notHere");
    $(".unk .h").textContent = tr("notHereHint");
    $(".th").textContent = tr("holidays");
    $(".te").textContent = tr("everydayShows");
    for (const [cls, key] of [[".rh", "rhythm"], [".weather", "weather"], [".sky", "sky"], [".adv", "advanced"]]) $(`${cls} .st`).textContent = tr(key);
    $(".rh .sw span").textContent = tr("label.breaks");
    $(".hb").textContent = tr("help.breaks");
    $(".hm").textContent = tr("help.whole", { lo: 1, hi: 99 });
    $(".bands legend").textContent = tr("label.bands");
    $(".bands .h").textContent = tr("help.bands");
    $(".bo").textContent = tr("bandsOrder");
    $(".bad").textContent = tr("unreadable");
    $(".sb").textContent = tr("skyBothOff");
    $(".wl").textContent = tr("weatherNoSky");
    $(".vt").textContent = tr("viewBackground");
    $(".vq").textContent = tr("vbTip.open");
    $(".tip .t1").textContent = tr("vbTip.sky");
    $(".tip .skyoff").textContent = tr("vbTip.off");
    $(".tip .t2").textContent = tr("vbTip.remove");
    $(".tip ol").replaceChildren(...[1, 2, 3, 4, 5].map((i) => Object.assign(document.createElement("li"), { textContent: tr(`vbTip.step${i}`) })));
    this.viewTip($);
    $(".ra").textContent = tr("resetAll");
    $(".rst .ask > span").textContent = tr("resetAsk");
    $(".rst .yes").textContent = tr("resetYes");
    $(".rst .no").textContent = tr("keep");
    // the countries: "Add a country" (a native dropdown: typing a name finds it)
    const add = $(".addsel");
    add.addEventListener("change", () => { const c = add.value; add.value = ""; if (c) this.commit(CHANGE.follow(this.cfg, c, null, true)); });
    // the rhythm: the switch, and the two fields while it is on
    $(".brk").addEventListener("change", (e) => this.commit(CHANGE.option(this.cfg, "breaks", e.target.checked)));
    for (const k of Object.keys(WHOLE)) $(".mins").append(wholeField(k, tr(`label.${k}`), false, (d) => this.commit(CHANGE.whole(this.cfg, k, d))));
    for (const k of BAND_KEYS) $(".bands .flds").append(wholeField(k, tr(`band.${k}`), true, (d) => this.commit(CHANGE.band(this.cfg, k, d))));
    r.addEventListener("focusout", (e) => { if (e.target && e.target.classList && e.target.classList.contains("n")) setTimeout(() => this.render(), 0); });
    // Reset all, with an inline confirm; stored only on Save
    $(".ra").addEventListener("click", () => { this.asking = true; this.render(); $(".rst .no").focus(); });
    $(".rst .no").addEventListener("click", () => { this.asking = false; this.render(); $(".ra").focus(); });
    $(".rst .yes").addEventListener("click", () => { this.asking = false; this.wasReset = []; this.commit(CHANGE.reset(this.cfg, this.h), false, true); $(".ra").focus(); });
    this.hol = document.createElement(NAMES.editorList);
    this.hol.dated = true;
    this.evd = document.createElement(NAMES.editorList);
    $(".th").after(this.hol);
    $(".te").after(this.evd);
    this.hol.addEventListener("sf-toggle", (e) => this.commit(CHANGE.toggle(this.cfg, e.detail.id), true));
    this.evd.addEventListener("sf-toggle", (e) => this.commit(CHANGE.shows(this.cfg, { [e.detail.id]: !!e.detail.on }), true));
    this.hol.addEventListener("sf-filter", (e) => { this.f = e.detail.f; this.render(); });
    this.hol.addEventListener("sf-follow", () => { const g = filterGroup(this.cfg, this.f); if (g) this.commit(CHANGE.follow(this.cfg, g.calendar, g.half, !g.on)); });
    this.hol.addEventListener("sf-clear", () => this.commit(CHANGE.clear(this.cfg)));
    for (const l of [this.hol, this.evd]) {
      l.addEventListener("sf-preview", (e) => this.preview(e.detail.id, e.detail.part));
      l.addEventListener("sf-copy", (e) => this.copy(e.detail.id, e.detail.part));
      l.addEventListener("sf-cancel", () => this.cancel());
    }
    // a pick made before this editor opened (the dialog opened again before it played): shown in its row
    const live = editorPicked(this.ended);
    if (live) {
      const [id, part = "day"] = live.split(":"), s = byId(id);
      if (s) this.pick = { id: s.id, key: live, ...this.pickText(s, part) };
    }
    formTag().then((tag) => this.makeForms(tag));
  }

  // The view background's tooltip (docs/DECISIONS.md, "The sky"): the two
  // ways out, in a disclosure (a button with aria-expanded and
  // aria-controls; the panel it opens holds a button, so it is no
  // role="tooltip"). Hover opens it and leaving closes it; a click or a
  // tap pins it open or closes it; by the keyboard, Enter or Space on the
  // button opens it at the first press (the focus alone opens nothing) and
  // closes it at the next; Escape closes it and puts the focus back on the
  // button; the focus leaving it closes it. "Turn off the sky" is the only
  // thing in it that changes anything, and only when it is clicked:
  // sky: false, as the switch writes it.
  viewTip($) {
    const w = $(".tipw"), q = $(".vq");
    this.tip = false;
    this.tipPinned = false;
    const set = (on, pin = false) => {
      this.tip = on;
      this.tipPinned = on && pin;
      q.setAttribute("aria-expanded", String(on));
      $(".tip").hidden = !on;
    };
    this.setTip = set;
    const inside = () => w.contains(this.root.activeElement);
    w.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !this.tip) set(true); });
    w.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !this.tipPinned && !inside()) set(false); });
    w.addEventListener("focusout", (e) => { if (!e.relatedTarget || !w.contains(e.relatedTarget)) set(false); });
    // a click by mouse pins it (hover had opened it) or closes it; a tap,
    // Enter or Space (no pointer: detail 0) toggles it
    let pinned = null;
    q.addEventListener("pointerdown", (e) => { pinned = e.pointerType === "mouse" ? this.tipPinned : null; });
    q.addEventListener("click", (e) => {
      const on = e.detail !== 0 && pinned !== null ? !pinned : !this.tip;
      pinned = null;
      set(on, on);
    });
    w.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !this.tip) return;
      e.preventDefault(); // a native <dialog> would close on it
      e.stopPropagation(); // the tooltip closes, not the dialog
      set(false);
      q.focus();
    });
    $(".tip .skyoff").addEventListener("click", () => {
      set(false);
      this.commit(CHANGE.option(this.cfg, "sky", false));
      const sum = $(".sky summary");
      if (sum) sum.focus();
      this.say(tr("vbTip.done"));
    });
  }

  setConfig(cfg) {
    cfg = isPlainMap(cfg) ? cfg : {};
    this.cfg = cfg;
    this.look();
    this.render();
    this.start();
  }

  // Settings an update reset: shown at their new default with a note, and
  // dropped from the editor's text at once; that text reaches the dialog
  // with the first change (opening the editor hands the dialog nothing, so
  // Cancel right away asks nothing), and Save then drops them.
  start() {
    if (this.started) return;
    this.started = true;
    this.look();
    this.wasReset = resetBy(this.cfg);
    if (this.wasReset.length) { this.cfg = canonical(this.cfg, Object.keys(this.cfg)); this.render(); }
  }

  set hass(h) {
    this.h = h;
    homeFrom(h);
    this.frame.hass(h);
    for (const f of Object.values(this.forms)) f.hass = h;
    if (this.keyOf(h) !== this.key) this.render();
  }

  // What a new hass redraws for: the locale, the date, the home (its country,
  // and whether Skyfolk has its calendar), the entities (the lists), what
  // the weather entity gives (the Weather section's notes and header), and
  // the sun warning (the sun entity missing or unavailable, with or without
  // a location: missing). Other state changes redraw nothing.
  keyOf(h) {
    const ids = Object.keys((h && h.states) || {}).filter((id) => /^(weather|sun)\./.test(id)).sort().join();
    const cfg = this.cfg || {};
    return [localeOf(h), today(), homeFrom(h), uncoveredHome(), ids, (({ sunWhy, clock }) => `${sunWhy}${clock}`)(missing(cfg, h)), weatherNotes(cfg, h).map((n) => n.text).join(), weatherValue(cfg, h)].join("|");
  }

  set lovelace(l) {
    this.ll = l;
    this.look();
    if (this.started) this.render();
  }

  // Does the view's own background cover the sky? (docs/DECISIONS.md, "The
  // sky": it wins, the card never overrides it and pauses the sky under it;
  // the same rule as the card's, core/78-view-background.js.) As the card
  // decides it: from the page's hui-view-background when there is one (the
  // view shown now), and only from the dashboard's configuration of the
  // card's view when the page has none (the dialog's preview without a
  // dashboard behind it). Read only; looked at when the configuration or
  // the dashboard arrives (setConfig, lovelace, start), not on every draw:
  // render reads this.covered.
  look() {
    const el = viewBgEl(viewBgRoot([...SkyfolkCard._live, ...SkyfolkTodayCard._live]));
    if (el) { this.covered = bgCovers(el); return; }
    const found = pageLovelace(), dash = found ? found.lovelace.config : this.ll;
    const view = found && found.view != null ? found.view : viewFromUrl(dash);
    this.covered = viewHasBackground(viewsOf(dash)[view]);
  }

  // One form per slot, of the chosen kind.
  makeForms(tag) {
    for (const slot of Object.keys(SLOTS)) {
      const el = document.createElement(tag);
      el.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        this.fromForm(slot, (e.detail && e.detail.value) || {});
      });
      el.addEventListener("focusin", () => this.editing.add(slot));
      el.addEventListener("focusout", () => { this.editing.delete(slot); this.render(); });
      this.forms[slot] = el;
      if (this.h) el.hass = this.h;
      this.root.querySelector(`[data-slot="${slot}"]`).append(el);
    }
    this.labels();
    this.render();
  }

  // The forms' labels and help, new functions each time, so that a form
  // draws them again: they follow the sky (skyTr), switched on or off.
  labels() {
    for (const el of Object.values(this.forms)) {
      el.computeLabel = (s) => skyTr(`label.${s.name}`, {}, noSky(this.cfg));
      el.computeHelper = (s) => this.helper(s.name);
    }
  }

  helper(name) {
    if (name === "entity") {
      const id = weatherEntity(undefined, this.h && this.h.states);
      return id ? tr("help.entityAuto", { id }) : tr("help.entityNone");
    }
    return TEXT[`help.${name}`] == null ? "" : skyTr(`help.${name}`, {}, noSky(this.cfg));
  }

  // A form's new data → the changes it makes, as one config-changed.
  fromForm(slot, value) {
    const was = this.data(slot);
    let cfg = this.cfg;
    for (const k of SLOTS[slot]) {
      if (JSON.stringify(value[k]) === JSON.stringify(was[k])) continue;
      cfg = CHANGE.option(cfg, k, value[k]);
    }
    this.commit(cfg);
  }

  data(slot) {
    const eff = effective(this.cfg);
    return Object.fromEntries(SLOTS[slot].map((k) => [k, eff[k]]));
  }

  // A new configuration: kept, and handed to Home Assistant. A field being
  // typed into is not redrawn (render leaves the focused field alone). Any
  // change but a row's own tick (toggle) lets the holiday list forget the
  // rows it kept in view after a tick: they belonged to the settings before.
  // Every change writes the calendars down (pinned), except "Reset all"
  // (bare), which leaves the card following its home's calendar; what
  // changes nothing writes nothing.
  commit(next, toggle = false, bare = false) {
    if (!toggle) this.hol.forget();
    if (JSON.stringify(next) === JSON.stringify(this.cfg)) return this.render();
    if (!bare) next = pinned(next);
    if (JSON.stringify(next) === JSON.stringify(this.cfg)) return this.render();
    this.cfg = next;
    this.send();
    this.render();
  }

  // One config-changed with the Skyfolk card's own config: Home Assistant's
  // dialog keeps it and saves it when the user presses Save. The editor
  // writes nothing itself.
  send() {
    this.shell.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config: this.cfg } }));
  }

  // Why previews are off on this device or card, or null.
  previewOff() {
    if (gated(this.cfg).seasonal === false) return tr("showsOff");
    return null;
  }

  // What a pick says until the dialog closes (here: while it plays in the
  // preview frame): in its row (text: the name is on the row's line
  // already), and in the announcement and the preview's panel (said: with
  // the name).
  pickText(s, part, here = false) {
    const name = s.name || s.id, ev = isEveryday(s), word = tr(`partWord.${part}`);
    if (here) return { here: true, text: tr("playingRow"), said: ev ? tr("playingEveryday", { name }) : tr("playing", { name, part: word }) };
    return { here: false, text: ev ? tr("pendingRowEveryday") : tr("pendingRow", { part: word }), said: ev ? tr("pendingEveryday", { name }) : tr("pending", { name, part: word }) };
  }

  // The one polite announcement of the pick and the copy (the row shows them).
  say(text) {
    const el = this.root.querySelector(".say");
    if (el) el.textContent = text;
  }

  // A preview picked, its line in the row that was clicked (the one picked
  // before goes): played in the preview frame where the dialog has two
  // columns (PreviewFrame), else, or when the frame does not come up, kept
  // by the core until the dialog closes (editorPreview). A pick played in
  // the frame is spent: it does not play on the dashboard afterwards.
  preview(id, part) {
    const s = byId(id);
    if (!s || this.previewOff()) return;
    const key = isEveryday(s) ? id : `${id}:${part}`;
    const wait = () => {
      editorPreview(key, this.ended);
      this.pick = { id, key, ...this.pickText(s, part) };
      this.say(this.pick.said);
      this.render();
    };
    this.frame.stop();
    if (!this.frame.usable()) return wait();
    editorPreview(null); // a pick waiting for the dialog to close goes
    this.pick = { id, key, ...this.pickText(s, part, true) };
    this.say(this.pick.said);
    this.render();
    const mine = this.pick;
    const back = () => { if (this.pick === mine) wait(); };
    this.frame.start(key, this.cfg, this.h, this.ended, back).then((up) => { if (!up) back(); });
  }

  cancel() {
    const here = !!(this.pick && this.pick.here);
    this.pick = null;
    if (here) this.frame.stop();
    else editorPreview(null);
    this.say(tr(here ? "stopped" : "cancelled"));
    this.render();
  }

  // "Copy preview link": the clipboard where the page has one (https or
  // localhost), else, still inside the click, a hidden text field and the
  // browser's copy command (plain http, where most homes run). If neither
  // works, the row shows the link in a field, selected, to copy by hand.
  // Nothing is stored and nothing is requested.
  copy(id, part) {
    const s = byId(id);
    if (!s) return;
    const link = previewLink(location.href, isEveryday(s) ? id : `${id}:${part}`);
    const shown = (ok) => {
      clearTimeout(this.copyTimer);
      const c = (this.copied = ok ? { id, text: tr("copied") } : { id, text: tr("copyHere"), link });
      this.say(c.text);
      if (ok) this.copyTimer = setTimeout(() => { if (this.copied === c) { this.copied = null; this.render(); } }, COPIED_FOR);
      this.render();
      if (!ok) for (const l of [this.hol, this.evd]) l.selectLink(id);
    };
    const clip = navigator.clipboard;
    if (clip && typeof clip.writeText === "function") {
      let p;
      try {
        p = Promise.resolve(clip.writeText(link));
      } catch (e) {
        p = Promise.reject(e);
      }
      p.then(() => shown(true), () => shown(this.copyByHand(link)));
    } else shown(this.copyByHand(link));
  }

  // The copy without the clipboard: a text field out of sight holding the
  // link, selected, document.execCommand("copy"), then removed; the focus
  // goes back where it was. True when the browser says it copied.
  copyByHand(link) {
    let back = document.activeElement;
    while (back && back.shadowRoot && back.shadowRoot.activeElement) back = back.shadowRoot.activeElement;
    const t = document.createElement("textarea");
    t.value = link;
    t.readOnly = true;
    t.tabIndex = -1;
    t.setAttribute("aria-hidden", "true");
    t.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;border:0;padding:0;margin:0";
    this.root.append(t);
    let ok = false;
    try {
      t.focus({ preventScroll: true });
      t.select();
      t.setSelectionRange(0, link.length);
      // After a clipboard that refused (copy() above), some browsers refuse
      // execCommand too: the click's gesture is over by then. It answers
      // false, and the row shows the link in a field to copy by hand.
      ok = document.execCommand("copy") === true;
    } catch (e) {
      ok = false;
    }
    t.remove();
    if (back && back.focus) back.focus({ preventScroll: true });
    return ok;
  }

  render() {
    const r = this.root, $ = (s) => r.querySelector(s), cfg = this.cfg, h = this.h, g = gated(cfg);
    this.key = this.keyOf(h);
    // settings an update reset
    // (named from the first configuration: the note stays after they are dropped)
    const reset = [...new Set([...(this.wasReset || []), ...resetBy(cfg)])].sort();
    $(".rs").hidden = !reset.length;
    $(".rs").textContent = reset.length ? tr("resetByUpdate", { list: andList(reset.map((n) => (TEXT[`setting.${n}`] ? tr(`setting.${n}`) : TEXT[`label.${n}`] ? tr(`label.${n}`) : n))) }) : "";
    const sum = summary(cfg, localeOf(h)), off = g.seasonal === false, ns = noSky(cfg);
    // the sky off: the sliders hidden (their values kept), the texts without the sky
    if (this.skyWas !== ns) { this.skyWas = ns; this.labels(); }
    $('[data-slot="sky"]').hidden = ns;
    $(".sb").hidden = !(ns && off);
    $(".wl").hidden = !ns;
    // the view's own background covers the sky: said under the switch, and
    // in the closed header, in the plain look (a state the user chose, not
    // a warning); it opens the section once
    const covered = !ns && !!this.covered;
    $(".vb").hidden = !covered;
    if (!covered && this.tip) this.setTip(false);
    for (const [slot, el] of Object.entries(this.forms)) {
      if (!el.schema || el.schema !== SCHEMA[slot]) el.schema = SCHEMA[slot];
      if (!this.editing.has(slot)) el.data = this.data(slot);
    }
    $(".shows").classList.toggle("off", off);
    $(".lbl").textContent = sum ? sum.text : "";
    $(".hint").hidden = !(sum && sum.none);
    $(".hint").textContent = noneText(localeOf(h)).hint;
    $(".bad").hidden = !!sum;
    $(".lists").hidden = !sum;
    if (sum) {
      const n = today(), pvOff = this.previewOff();
      // the countries: one compact row each; the focus stays on the button it was on
      const cals = $(".cals"), had = r.activeElement && cals.contains(r.activeElement) ? r.activeElement : null, row = had && had.closest("[data-calendar]"), was = had && { calendar: row && row.dataset.calendar, half: had.dataset.half };
      // rebuilt only when they changed: a render while the browser moves the
      // focus into them (Tab out of the form, its focusout) must not replace
      // the button about to get it (#107)
      const blocks = calendarBlocks(cfg), key = JSON.stringify([blocks, off]);
      if (key !== this.calsKey || cals.childElementCount !== blocks.length) {
        this.calsKey = key;
        cals.replaceChildren(...blocks.map((b) => this.block(b, off)));
      }
      const add = $(".addsel"), opts = addable(cfg);
      add.replaceChildren(new Option(tr("addCountryLabel"), ""), ...opts.map((o) => new Option(o.label, o.value)));
      add.disabled = off || !opts.length;
      $(".add").hidden = !opts.length;
      if (was) {
        const back = cals.querySelector(`[data-calendar="${was.calendar}"] [data-half="${was.half}"]`) || (add.hidden ? null : add);
        if (back) back.focus();
      }
      // calendars whose file did not load (the page tries again; calendarsArrived draws again)
      const miss = missingCalendars();
      $(".cmiss").hidden = !miss;
      $(".cmiss").textContent = miss;
      if (miss) CALENDARS.need(Object.keys(CULTURES));
      // what this version does not know
      const unk = unknowns(cfg);
      $(".unk").hidden = !unk.length;
      const unkKey = JSON.stringify(unk); // rebuilt only when changed (#107, as the countries)
      if (unkKey !== this.unkKey) this.unkKey = unkKey, $(".unk ul").replaceChildren(...unk.map((u) => {
        const li = document.createElement("li"), b = document.createElement("button");
        b.type = "button";
        b.textContent = tr("remove");
        b.setAttribute("aria-label", `${tr("remove")} ${tr(`unknown.${u.kind}`, { key: u.key })}`);
        b.addEventListener("click", () => this.commit(CHANGE.drop(this.cfg, u.kind, u.key)));
        li.append(tr(`unknown.${u.kind}`, { key: String(u.key) }), b);
        return li;
      }));
      // the lists
      const rows = holidayRows(cfg, n, localeOf(h), phaseNow());
      this.hol.countries = CALENDAR_ORDER.map((value) => ({ value, label: CULTURES[value] }));
      this.hol.rows = rows;
      this.hol.group = filterGroup(cfg, this.f);
      this.hol.changes = sum.changed;
      this.evd.rows = everydayRows(cfg);
      for (const l of [this.hol, this.evd]) { l.disabled = off; l.previewOff = pvOff; l.picked = this.pick; l.copied = this.copied; }
    }
    // the rhythm: the switch, and its two fields only while it is on
    const eff = effective(cfg), focused = r.activeElement;
    $(".brk").checked = eff.breaks;
    $(".mins").hidden = $(".hm").hidden = !eff.breaks;
    for (const i of r.querySelectorAll("input.n")) {
      const v = i.closest(".bands") ? eff.bands[i.dataset.k] : eff[i.dataset.k];
      if (i !== focused) i.value = String(v);
    }
    $(".bo").hidden = !bandsOutOfOrder(cfg);
    // Reset all
    $(".ra").hidden = this.asking;
    $(".rst .ask").hidden = !this.asking;
    const also = alsoYaml(cfg);
    $(".also").hidden = !also.length;
    $(".also").textContent = also.length ? tr("alsoYaml", { keys: also.join(", ") }) : "";
    $(".note").hidden = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    $(".note").textContent = skyTr("reducedNote", {}, ns);
    // what the card needs and Home Assistant does not have (only once hass
    // is here), and what the weather entity does not give
    const miss = missing(cfg, h), notes = miss.weather ? [] : weatherNotes(cfg, h);
    $(".nw").hidden = !miss.weather;
    $(".nw").textContent = miss.weather === "entity" ? skyTr("noWeatherId", { id: miss.weatherId }, ns) : miss.weather ? skyTr("noWeather", {}, ns) : "";
    const caps = $(".caps"), capText = notes.map((x) => x.text).join("|");
    if (caps.dataset.t !== capText) {
      caps.dataset.t = capText;
      caps.replaceChildren(...notes.map((x) => Object.assign(document.createElement("p"), { className: "warn cap", textContent: x.text })));
    }
    // the sun: a missing or unavailable entity, and (a location never set)
    // the clock sun, which the card follows then even with a sun entity
    $(".ns").hidden = !miss.sun && !miss.clock;
    const sunKey = !miss.sun ? "noPlace" : miss.sunWhy === "unavailable" ? "sunOff" : miss.sun === CONFIG_DEFAULTS.sun ? "noSun" : "noSunId";
    $(".ns").textContent = miss.sun || miss.clock ? skyTr(miss.clock ? `${sunKey}Clock` : sunKey, { id: miss.sun }, ns) : "";
    // the fold-away sections: what is set, in the closed header; a warning
    // there instead, and the section opens by itself (once per warning)
    const weatherWarn = miss.weather === "entity" ? tr("warn.noWeatherId", { id: miss.weatherId }) : miss.weather ? tr("warn.noWeather") : notes.length ? notes[0].short : "";
    const sunWarn = miss.sun ? (miss.sunWhy === "unavailable" ? tr("warn.sunOff", { id: miss.sun }) : tr("warn.noSun")) : miss.clock ? tr("warn.noPlace") : "";
    this.fold(".rh", rhythmValue(cfg), "");
    this.fold(".weather", weatherValue(cfg, h), weatherWarn);
    this.fold(".sky", skyValue(cfg), "", covered ? tr("val.viewBackground") : "");
    this.fold(".adv", advancedValue(cfg), sunWarn);
    editorPanels(); // the card in the dialog's preview follows
  }

  // A fold-away section's closed header: its value, or its warning (⚠),
  // which opens the section the first time it appears; or a note (a state
  // worth knowing, in the plain look) instead of the value, which opens it
  // once the same way.
  fold(sel, value, warn, note = "") {
    const d = this.root.querySelector(sel), sv = d.querySelector(".sv"), why = warn || note;
    sv.textContent = warn ? `⚠ ${warn}` : note || value;
    d.classList.toggle("warned", !!warn);
    if (why && !this.opened.has(`${sel} ${why}`)) {
      this.opened.add(`${sel} ${why}`);
      d.open = true;
    }
  }

  // One country's compact row: its name, the two halves as toggle buttons
  // ("National 6", pressed: followed; both off removes the country, as the
  // core's showsFollow does), and a remove button.
  block(b, off) {
    const d = document.createElement("div"), name = document.createElement("b"), rm = document.createElement("button");
    d.className = "cal";
    d.dataset.calendar = b.calendar;
    name.textContent = b.name;
    d.append(name);
    for (const half of HALVES) {
      const t = document.createElement("button"), text = tr(`half.${half}`, { n: b[half].n });
      t.type = "button";
      t.className = "tg";
      t.dataset.half = half;
      t.textContent = text;
      t.setAttribute("aria-pressed", String(!!b[half].on));
      t.setAttribute("aria-label", tr(`halfLabel.${half}`, { n: b[half].n, name: b.name }));
      t.disabled = off;
      t.addEventListener("click", () => this.commit(CHANGE.follow(this.cfg, b.calendar, half, !b[half].on)));
      d.append(t);
    }
    rm.type = "button";
    rm.className = "rm";
    rm.dataset.half = "all";
    rm.textContent = "✕";
    rm.setAttribute("aria-label", tr("removeCountry", { name: b.name }));
    rm.disabled = off;
    rm.addEventListener("click", () => this.commit(CHANGE.follow(this.cfg, b.calendar, null, false)));
    d.append(rm);
    return d;
  }

  // "With these settings": drawn by the card in the dialog's preview into
  // slot (core: editorPanel), from this editor's live settings and pick, in
  // memory; read-only but for Cancel preview. Under it: the card itself.
  // Nothing is stored and nothing is requested; worked out again only when
  // the settings, the pick, the day or the language changed.
  panel(slot) {
    const r = slot.shadowRoot || slot.attachShadow({ mode: "open" });
    if (!r.firstChild) {
      r.innerHTML = `<style>${PANEL_CSS}</style><section class="wp"><h3></h3><p class="mk"></p><p class="pk" hidden><span></span><button type="button"></button></p><div class="fr"></div><h4></h4><div class="ax" aria-hidden="true"></div><ul class="st"></ul><p class="none" hidden></p><p class="ev"></p><p class="key" aria-hidden="true"></p></section>`;
      r.querySelector("h3").textContent = tr("withThese");
      r.querySelector(".mk").textContent = tr("editOnly");
      r.querySelector("h4").textContent = tr("comingUp", { n: UPCOMING });
      r.querySelector(".wp").setAttribute("aria-label", tr("withThese"));
      const cx = r.querySelector(".pk button");
      cx.addEventListener("click", (e) => { e.stopPropagation(); this.cancel(); });
      r.querySelector(".key").replaceChildren(...["day", "near", "turns", "behind"].map((k) => {
        const x = document.createElement("span"), c = document.createElement("i");
        c.className = `c ${k}`;
        x.append(c, tr(`key.${k === "behind" ? "hidden" : k}`));
        return x;
      }));
    }
    this.slot = slot;
    const n = today(), locale = localeOf(this.h), readable = !!summary(this.cfg), here = !!(this.pick && this.pick.here);
    const key = JSON.stringify([this.cfg, this.pick && this.pick.key, here, n, locale, readable]);
    if (slot.dataset.k === key) return;
    slot.dataset.k = key;
    const pk = r.querySelector(".pk");
    pk.hidden = !this.pick;
    pk.querySelector("span").textContent = this.pick ? this.pick.said : "";
    pk.querySelector("button").textContent = tr(here ? "stop" : "cancelPreview");
    const st = readable ? strip(this.cfg, n, locale) : { days: [], rows: [], free: 0, everyday: [], off: false };
    const cells = (list) => list.map((c) => { const i = document.createElement("i"); i.className = c ? `c ${c.kind === "hidden" ? "behind" : c.kind}` : "c"; return i; });
    // the days: a date every week over the strip
    const f = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" });
    r.querySelector(".ax").replaceChildren(...st.days.filter((d, i) => i % 7 === 0).map((d, i) => {
      const x = document.createElement("span");
      x.textContent = f.format(DAY.date(d));
      x.style.gridColumn = `${i * 7 + 1} / span 7`;
      return x;
    }));
    r.querySelector(".st").replaceChildren(...st.rows.map((row) => {
      const li = document.createElement("li"), nm = document.createElement("span"), strip1 = document.createElement("span"), say = document.createElement("span");
      li.dataset.id = row.id;
      nm.className = "nm";
      nm.textContent = row.name;
      nm.setAttribute("aria-hidden", "true");
      strip1.className = "cells";
      strip1.setAttribute("aria-hidden", "true");
      strip1.append(...cells(row.cells));
      say.className = "say";
      say.textContent = row.text;
      li.append(nm, strip1, say);
      return li;
    }));
    const none = r.querySelector(".none");
    none.hidden = st.off || !!st.rows.length || !readable;
    none.textContent = tr("upNone", { n: UPCOMING });
    r.querySelector(".ev").textContent = readable ? everydayLine(st) : "";
    r.querySelector(".ax").hidden = r.querySelector(".key").hidden = !st.rows.length;
  }
}

// The editor's elements, once per page (the dev build has its own names).
for (const [tag, cls] of [[NAMES.editorForm, SfForm], [NAMES.editorList, SfShowList]]) if (!customElements.get(tag)) customElements.define(tag, cls);

// What the shell gets: mount(shell) → the editor ({ setConfig, hass,
// lovelace }); pure: the functions the unit tests call.
const EDITOR_API = {
  mount: (shell) => new Editor(shell),
  pure: {
    TEXT, tr, skyTr, noSky, KEY_ORDER, NUMBERS, WHOLE, SCHEMA, SLOTS, FORM_WAIT, SEARCH_MAX, DROPPED, LIST_SIZES: { CAP, OVER },
    readable, gated, resetBy, canonical, pinned, CHANGE, fit, digits, wholeOf, bandsOutOfOrder, rowState, effective, summary, noneText, alsoYaml, UNCONTROLLED, calendarBlocks, addable, unknowns, missingCalendars, filterRows, filterGroup, 
    framePage, frameHass, FRAME, missing, weatherNotes, rhythmValue, weatherValue, skyValue, advancedValue, fold, SHOW_AKA, regionOf, kindText, nextOcc, localeOf, dateFormat, dateText, shortDate, datesOf, phasesText, partsOf, playingOn, partOff, holidayRows, everydayRows, turnMates, strip, everydayLine, UPCOMING, conditionWords, today, phaseNow, previewLink,
  },
};
