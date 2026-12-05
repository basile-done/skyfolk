// ---------------------------------------------------------------- the editor
// Mounted by the shell (card/30-editor.js) into its shadow root: one column
// of sections (Weather, Shows with the calendars, the holiday list, the
// everyday shows and the rhythm, Sky, Advanced) and a note for a device that
// asks for reduced motion. The plain options are Home Assistant's form
// (ha-form) with selector schemas, or the editor's own form when ha-form is
// not there after 2 seconds; the lists are the editor's own. Every change is
// one config-changed event with the whole configuration in canonical form
// (20-config.js); opening the editor and closing it without a change writes
// nothing.

// The forms' schemas (Home Assistant's selector language). The whole-number
// fields (the rhythm's minutes, the temperature bands) are the editor's own
// (docs/DECISIONS.md, "Input rules": two digits, anything else dropped as it
// arrives), and so are the countries and the lists.
const NUM = (min, max, step, mode, unit) => ({ number: { min, max, step, mode, ...(unit ? { unit_of_measurement: unit } : {}) } });
const SCHEMA = {
  weather: [
    { name: "entity", selector: { entity: { domain: "weather" } } },
    { name: "feels_like", selector: { boolean: {} } },
  ],
  seasonal: [{ name: "seasonal", selector: { boolean: {} } }],
  sky: ["intensity", "band_strength", "phase_strength"].map((name) => ({ name, selector: NUM(...NUMBERS[name], "slider", "%") })),
  advanced: [{ name: "sun", selector: { entity: { domain: "sun" } } }],
};
// The option keys each form holds.
const SLOTS = { weather: ["entity", "feels_like"], seasonal: ["seasonal"], sky: ["intensity", "band_strength", "phase_strength"], advanced: ["sun"] };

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
h3{margin:0 0 8px;font-size:var(--ha-font-size-l,16px);font-weight:500}
.hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
h4{margin:12px 0 6px;font-size:inherit;font-weight:500}
.agenda{list-style:none;margin:0 0 6px;padding:0}
.agenda li{padding:2px 0}
.agenda b{font-weight:500;margin-right:8px}
.warn{margin:0 0 8px;padding:8px 12px;border-left:4px solid var(--warning-color,GrayText);border-radius:var(--ha-border-radius-sm,4px);background:var(--secondary-background-color,Canvas)}
.info{border-left-color:var(--primary-color,Highlight)}
.lbl,.also,.note,.bad,.pend,.upn,.hint,.h{color:var(--secondary-text-color,GrayText);margin:0 0 8px}
.h{font-size:var(--ha-font-size-s,12px);margin:2px 0 8px}
.lbl{color:var(--primary-text-color,CanvasText);font-weight:500}
.pend{display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:var(--primary-text-color,CanvasText)}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:2px 10px;min-height:28px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
.cal{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:8px 10px;margin:0 0 6px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px)}
.cal b{font-weight:500;min-width:7em}
.sw{display:inline-flex;align-items:center;gap:8px;cursor:pointer}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
select,input.n{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px 6px}
input.n{width:4em}
.add{display:flex;gap:8px;align-items:center;margin:6px 0}
.flds{display:flex;flex-wrap:wrap;gap:8px 16px;margin:8px 0 0}
.flds label{display:flex;flex-direction:column;gap:2px}
fieldset{border:0;margin:8px 0 0;padding:0}
legend{font-weight:500;padding:0;margin:0 0 4px}
.unk ul{margin:0 0 8px;padding-left:18px}
.unk li{display:flex;gap:8px;align-items:center;margin:2px 0}
.ask{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap}
pre{margin:0 0 8px;padding:8px 12px;overflow:auto;background:var(--secondary-background-color,Canvas);border-radius:var(--ha-border-radius-sm,4px);font-family:var(--ha-font-family-code,monospace);font-size:var(--ha-font-size-s,12px);user-select:all}
details>summary{cursor:pointer;font-weight:500;padding:6px 0}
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

class Editor {
  constructor(shell) {
    this.shell = shell;
    this.today = shell._today ? {} : null; // the "what's on today" card's own config (its editor), else null
    this.token = this.today ? dashId() : null; // this editor's transient key (core/77-dashboard.js)
    this.target = null; // the Skyfolk card it edits (the today card's editor)
    this.ro = null; // why it cannot save: "yaml", "generated", "strategy", "none"
    this.cfg = {};
    this.h = null;
    this.forms = {};
    this.f = {}; // the holiday list's filters, as it reports them
    this.pending = null; // { name, part } of a preview picked here
    this.status = "";
    this.key = null;
    this.asking = false; // "Reset all" waits for its confirm
    this.started = false;
    const r = (this.root = shell.shadowRoot);
    r.innerHTML = `<style>${EDITOR_CSS}</style><div class="ed">
      <section class="target" hidden><p class="warn info tg" role="status"></p><p class="warn tp" role="status" hidden></p><p class="yl" hidden></p><pre class="yaml" hidden></pre></section>
      <p class="warn rs" role="status" hidden></p>
      <section class="weather"><h3></h3><p class="warn nw" role="status" hidden></p><p class="warn ns" role="status" hidden></p><div data-slot="weather"></div></section>
      <section class="shows"><div class="hd"><h3 class="t"></h3><div data-slot="seasonal"></div></div>
        <p class="lbl" aria-live="polite"></p><p class="hint" hidden></p><p class="bad" hidden></p>
        <div class="lists"><h4 class="tc"></h4><div class="cals"></div>
          <label class="add"><span></span><select class="addsel"></select></label>
          <div class="unk" hidden><h4></h4><p class="h"></p><ul></ul></div>
          <h4 class="th"></h4><h4 class="te"></h4><p class="pend" role="status" hidden><span></span><button type="button"></button></p>
          <details class="up"><summary></summary><ul class="agenda"></ul><p class="upn"></p></details></div>
        <details class="rh"><summary></summary><label class="sw"><input type="checkbox" role="switch" class="brk"><span></span></label><p class="h hb"></p><div class="flds mins"></div><p class="h hm"></p></details>
      </section>
      <details class="sky"><summary></summary><div data-slot="sky"></div></details>
      <details class="adv"><summary></summary><div data-slot="advanced"></div><fieldset class="bands"><legend></legend><div class="flds"></div><p class="h"></p><p class="warn bo" role="status" hidden></p></fieldset><p class="also" hidden></p></details>
      <div class="rst"><button type="button" class="ra"></button><span class="ask" role="group" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></span></div>
      <p class="note" hidden></p></div>`;
    const $ = (s) => r.querySelector(s);
    $(".weather h3").textContent = tr("weather");
    $(".shows .t").textContent = tr("shows");
    this.editing = new Set(); // the forms being typed into: not handed their data back meanwhile
    $(".tc").textContent = tr("calendars");
    $(".add span").textContent = tr("addCountryLabel");
    $(".addsel").setAttribute("aria-label", tr("addCountryLabel"));
    $(".unk h4").textContent = tr("notHere");
    $(".unk .h").textContent = tr("notHereHint");
    $(".th").textContent = tr("holidays");
    $(".te").textContent = tr("everydayShows");
    $(".rh summary").textContent = tr("rhythm");
    $(".rh .sw span").textContent = tr("label.breaks");
    $(".hb").textContent = tr("help.breaks");
    $(".hm").textContent = tr("help.whole", { lo: 1, hi: 99 });
    $(".up summary").textContent = tr("comingUp", { n: UPCOMING });
    $(".sky summary").textContent = tr("sky");
    $(".adv summary").textContent = tr("advanced");
    $(".bands legend").textContent = tr("label.bands");
    $(".bands .h").textContent = tr("help.bands");
    $(".bo").textContent = tr("bandsOrder");
    $(".bad").textContent = tr("unreadable");
    $(".hint").textContent = tr("noCountryHint");
    $(".note").textContent = tr("reducedNote");
    $(".yl").textContent = tr("yamlFor");
    $(".ra").textContent = tr("resetAll");
    $(".rst .ask > span").textContent = tr("resetAsk");
    $(".rst .yes").textContent = tr("resetYes");
    $(".rst .no").textContent = tr("keep");
    $(".pend button").textContent = tr("cancel");
    $(".pend button").addEventListener("click", () => { editorPreview(null); this.pending = null; this.status = ""; this.render(); });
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
    $(".rst .yes").addEventListener("click", () => { this.asking = false; this.wasReset = []; this.commit(CHANGE.reset(this.cfg)); });
    this.hol = document.createElement(NAMES.editorList);
    this.hol.dated = true;
    this.evd = document.createElement(NAMES.editorList);
    $(".th").after(this.hol);
    $(".te").after(this.evd);
    this.hol.addEventListener("sf-toggle", (e) => this.commit(CHANGE.toggle(this.cfg, e.detail.id)));
    this.evd.addEventListener("sf-toggle", (e) => this.commit(CHANGE.shows(this.cfg, { [e.detail.id]: !!e.detail.on })));
    this.hol.addEventListener("sf-filter", (e) => { this.f = e.detail.f; this.render(); });
    this.hol.addEventListener("sf-follow", () => { const g = filterGroup(this.cfg, this.f); if (g) this.commit(CHANGE.follow(this.cfg, g.calendar, g.half, !g.on)); });
    this.hol.addEventListener("sf-clear", () => this.commit(CHANGE.clear(this.cfg)));
    for (const l of [this.hol, this.evd]) {
      l.addEventListener("sf-preview", (e) => this.preview(e.detail.id, e.detail.part));
      l.addEventListener("sf-copy", (e) => this.copy(e.detail.id, e.detail.part));
    }
    formTag().then((tag) => this.makeForms(tag));
  }

  setConfig(cfg) {
    cfg = isPlainMap(cfg) ? cfg : {};
    if (this.today) return this.setToday(cfg);
    this.cfg = cfg;
    this.render();
    this.start();
  }

  // The "what's on today" card's editor: its own config is the today card's;
  // the settings it edits are the Skyfolk card's (dashTarget), or those
  // waiting in the today card's transient key from an earlier Save.
  setToday(cfg) {
    this.today = cfg;
    const p = pendingOf(cfg);
    if (p && p.id === this.token) { this.cfg = p.config; return this.render(); } // its own config handed back
    this.locate();
    this.carried = !!p && !this.ro;
    this.cfg = p ? p.config : this.target && this.target.state === "ok" ? this.target.config : {};
    this.render();
    // Settings waiting from an earlier Save are shown (with a note), not
    // handed to the dialog yet: the first change hands them on with this
    // editor's key, so that Cancel right away asks nothing.
    this.start();
  }

  // Where the settings are: the dashboard of the page (Home Assistant's
  // Lovelace object, found from a card on it) or the configuration the
  // dialog hands the editor; the view shown now; the Skyfolk card drawing.
  locate() {
    const found = pageLovelace(), dash = found ? found.lovelace.config : this.ll;
    const view = found && found.view != null ? found.view : viewFromUrl(dash);
    const drawing = [...SkyfolkCard._live].find((c) => c._sc && c._raw);
    this.target = dashTarget(dash, view, drawing ? drawing._raw : null);
    this.ro = dashReadOnly(found && found.lovelace) || (this.target.state === "ok" ? null : this.target.state);
  }

  // Settings an update reset: shown at their new default with a note, and
  // dropped from the editor's text at once; that text reaches the dialog
  // with the first change (opening the editor hands the dialog nothing, so
  // Cancel right away asks nothing), and Save then drops them.
  start() {
    if (this.started) return;
    this.started = true;
    this.wasReset = resetBy(this.cfg);
    if (this.wasReset.length && !this.ro) { this.cfg = canonical(this.cfg, Object.keys(this.cfg)); this.render(); }
  }

  set hass(h) {
    this.h = h;
    for (const f of Object.values(this.forms)) f.hass = h;
    // the lists depend on the locale, the date and the entities only
    const ids = Object.keys((h && h.states) || {}).filter((id) => /^(weather|sun)\./.test(id)).sort().join();
    const key = [localeOf(h), today(), ids].join("|");
    if (key !== this.key) this.render();
  }

  set lovelace(l) {
    this.ll = l;
  }

  // One form per slot, of the chosen kind.
  makeForms(tag) {
    for (const slot of Object.keys(SLOTS)) {
      const el = document.createElement(tag);
      el.computeLabel = (s) => tr(`label.${s.name}`);
      el.computeHelper = (s) => this.helper(s.name);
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
    this.render();
  }

  helper(name) {
    if (name === "entity") {
      const id = weatherEntity(undefined, this.h && this.h.states);
      return id ? tr("help.entityAuto", { id }) : tr("help.entityNone");
    }
    return TEXT[`help.${name}`] || "";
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
  // typed into is not redrawn (render leaves the focused field alone).
  commit(next) {
    if (JSON.stringify(next) === JSON.stringify(this.cfg)) return this.render();
    this.cfg = next;
    this.send();
    this.render();
  }

  // One config-changed: the Skyfolk card's config, or, from the today
  // card's editor, the today card's config with the transient key. Nothing
  // where the dashboard cannot be saved.
  send() {
    let out = this.cfg;
    if (this.today) {
      if (this.ro) return;
      out = todayConfig(this.today, this.token, this.target, this.cfg);
      if (pendingOf(out)) DASH.ids.add(this.token);
      this.today = out;
    }
    this.shell.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config: out } }));
  }

  // Why previews are off on this device or card, or null.
  previewOff() {
    if (gated(this.cfg).seasonal === false) return tr("showsOff");
    return null;
  }

  preview(id, part) {
    const s = byId(id);
    if (!s || this.previewOff()) return;
    editorPreview(isEveryday(s) ? id : `${id}:${part}`);
    this.pending = { name: s.name || id, part };
    this.status = "";
    this.render();
  }

  copy(id, part) {
    const s = byId(id);
    if (!s) return;
    const link = previewLink(location.href, isEveryday(s) ? id : `${id}:${part}`);
    const done = (text) => { this.status = text; this.render(); };
    try {
      navigator.clipboard.writeText(link).then(() => done(tr("copied")), () => done(link));
    } catch (e) {
      done(link); // no clipboard here: the link to copy by hand
    }
  }

  render() {
    const r = this.root, $ = (s) => r.querySelector(s), cfg = this.cfg, h = this.h, g = gated(cfg);
    this.key = [localeOf(h), today(), Object.keys((h && h.states) || {}).filter((id) => /^(weather|sun)\./.test(id)).sort().join()].join("|");
    // the today card's editor: where the settings go
    const tgt = $(".target"), ro = this.ro, none = this.today && (!this.target || ro === "none" || ro === "strategy" || ro === "generated");
    tgt.hidden = !this.today;
    if (this.today) {
      const t = this.target || { state: "none" };
      $(".tg").textContent = ro ? tr(`target.${ro}`) : t.state !== "ok" ? tr("target.none") : t.count > 1 ? tr("target.many", { n: t.count }) : !t.here ? tr("target.other", { view: t.view.title }) : tr("target.ok");
      $(".tp").hidden = !this.carried;
      $(".tp").textContent = tr("target.pending");
      $(".yaml").hidden = $(".yl").hidden = ro !== "yaml";
      if (ro === "yaml") $(".yaml").textContent = yamlText(canonical(cfg, Object.keys(cfg)));
    }
    for (const s of [".weather", ".shows", ".sky", ".adv", ".rst"]) $(s).hidden = !!none;
    if (none) return;
    // settings an update reset
    // (named from the first configuration: the note stays after they are dropped)
    const reset = [...new Set([...(this.wasReset || []), ...resetBy(cfg)])].sort();
    $(".rs").hidden = !reset.length;
    $(".rs").textContent = reset.length ? tr("resetByUpdate", { list: andList(reset.map((n) => (TEXT[`setting.${n}`] ? tr(`setting.${n}`) : TEXT[`label.${n}`] ? tr(`label.${n}`) : n))) }) : "";
    const sum = summary(cfg), off = g.seasonal === false;
    for (const [slot, el] of Object.entries(this.forms)) {
      if (!el.schema || el.schema !== SCHEMA[slot]) el.schema = SCHEMA[slot];
      if (!this.editing.has(slot)) el.data = this.data(slot);
    }
    $(".shows").classList.toggle("off", off);
    $(".lbl").textContent = sum ? sum.text : "";
    $(".hint").hidden = !(sum && sum.none);
    $(".bad").hidden = !!sum;
    $(".lists").hidden = !sum;
    if (sum) {
      const n = today(), pvOff = this.previewOff();
      // the country blocks
      $(".cals").replaceChildren(...calendarBlocks(cfg).map((b) => this.block(b, off)));
      const add = $(".addsel"), opts = addable(cfg);
      add.replaceChildren(new Option(tr("addCountry"), ""), ...opts.map((o) => new Option(o.label, o.value)));
      add.disabled = off || !opts.length;
      $(".add").hidden = !opts.length;
      // what this version does not know
      const unk = unknowns(cfg);
      $(".unk").hidden = !unk.length;
      $(".unk ul").replaceChildren(...unk.map((u) => {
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
      this.hol.countries = Object.keys(CULTURES).map((value) => ({ value, label: CULTURES[value] }));
      this.hol.rows = rows;
      this.hol.group = filterGroup(cfg, this.f);
      this.hol.changes = sum.changed;
      this.evd.rows = everydayRows(cfg);
      for (const l of [this.hol, this.evd]) { l.disabled = off; l.previewOff = pvOff; }
      // "Coming up": read-only, recomputed on every change
      const up = comingUp(cfg, n, localeOf(h));
      $(".agenda").replaceChildren(...up.map((x) => {
        const li = document.createElement("li"), b = document.createElement("b");
        b.textContent = x.when;
        li.append(b, x.text);
        return li;
      }));
      $(".upn").textContent = off ? tr("showsOff") : up.length ? tr("upHint") : tr("upNone", { n: UPCOMING });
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
    const pend = $(".pend"), text = this.status || (this.pending ? tr("pending", { name: this.pending.name, part: tr(`partWord.${this.pending.part}`) }) : "");
    pend.hidden = !text;
    pend.querySelector("span").textContent = text;
    pend.querySelector("button").hidden = !this.pending || !!this.status;
    const also = alsoYaml(cfg);
    $(".also").hidden = !also.length;
    $(".also").textContent = also.length ? tr("alsoYaml", { keys: also.join(", ") }) : "";
    $(".note").hidden = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    // what the card needs and Home Assistant does not have (only once hass is here)
    const miss = missing(cfg, h);
    $(".nw").hidden = !miss.weather;
    $(".nw").textContent = miss.weather === "entity" ? tr("noWeatherId", { id: miss.weatherId }) : miss.weather ? tr("noWeather") : "";
    $(".ns").hidden = !miss.sun;
    const sunKey = miss.sunWhy === "unavailable" ? "sunOff" : miss.sun === CONFIG_DEFAULTS.sun ? "noSun" : "noSunId";
    $(".ns").textContent = miss.sun ? tr(sunKey, { id: miss.sun }) : "";
  }

  // One country block: its name, the two switches, "Show in list".
  block(b, off) {
    const d = document.createElement("div"), name = document.createElement("b"), show = document.createElement("button");
    d.className = "cal";
    d.dataset.calendar = b.calendar;
    name.textContent = b.name;
    d.append(name);
    for (const half of HALVES) {
      const l = document.createElement("label"), c = document.createElement("input");
      l.className = "sw";
      c.type = "checkbox";
      c.setAttribute("role", "switch");
      c.dataset.half = half;
      c.checked = b[half].on;
      c.disabled = off;
      c.setAttribute("aria-label", `${b.name}: ${tr(`half.${half}`, { n: b[half].n })}`);
      c.addEventListener("change", () => this.commit(CHANGE.follow(this.cfg, b.calendar, half, c.checked)));
      l.append(c, tr(`half.${half}`, { n: b[half].n }));
      d.append(l);
    }
    show.type = "button";
    show.textContent = tr("showInList");
    show.setAttribute("aria-label", `${tr("showInList")}: ${b.name}`);
    show.addEventListener("click", () => this.hol.showCountry(b.calendar));
    d.append(show);
    return d;
  }
}

// The editor's elements, once per page (the dev build has its own names).
for (const [tag, cls] of [[NAMES.editorForm, SfForm], [NAMES.editorList, SfShowList]]) if (!customElements.get(tag)) customElements.define(tag, cls);

// What the shell gets: mount(shell) → the editor ({ setConfig, hass,
// lovelace }); pure: the functions the unit tests call.
const EDITOR_API = {
  mount: (shell) => new Editor(shell),
  pure: {
    TEXT, tr, KEY_ORDER, NUMBERS, WHOLE, SCHEMA, SLOTS, FORM_WAIT, SEARCH_MAX, DROPPED,
    readable, gated, resetBy, canonical, CHANGE, fit, digits, wholeOf, bandsOutOfOrder, rowState, effective, summary, alsoYaml, UNCONTROLLED, calendarBlocks, addable, unknowns, filterRows, filterGroup, todayConfig, yamlText,
    missing, fold, regionOf, kindText, nextOcc, localeOf, dateFormat, dateText, phasesText, partsOf, playingOn, partOff, holidayRows, everydayRows, turnMates, comingUp, UPCOMING, conditionWords, today, phaseNow, previewLink,
  },
};
