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

// The forms' schemas (Home Assistant's selector language).
const NUM = (min, max, step, mode, unit) => ({ number: { min, max, step, mode, ...(unit ? { unit_of_measurement: unit } : {}) } });
const SCHEMA = {
  weather: [
    { name: "entity", selector: { entity: { domain: "weather" } } },
    { name: "feels_like", selector: { boolean: {} } },
  ],
  seasonal: [{ name: "seasonal", selector: { boolean: {} } }],
  // the calendars: a list while there are few, a dropdown from seven
  cultures: (extra = []) => {
    const options = [...Object.entries(CULTURES).map(([value, label]) => ({ value, label })), ...extra.filter((c) => !CULTURES[c]).map((c) => ({ value: c, label: c }))];
    return [{ name: "cultures", selector: { select: { multiple: true, mode: options.length >= 7 ? "dropdown" : "list", options } } }];
  },
  // the rhythm (#10): continuous play, or breaks with two whole-minute fields
  rhythm: [
    { name: "breaks", selector: { boolean: {} } },
    { type: "grid", name: "", column_min_width: "160px", schema: [
      { name: "play_minutes", selector: NUM(...NUMBERS.play_minutes, "box", "min") },
      { name: "break_minutes", selector: NUM(...NUMBERS.break_minutes, "box", "min") },
    ] },
  ],
  sky: ["intensity", "band_strength", "phase_strength"].map((name) => ({ name, selector: NUM(...NUMBERS[name], "slider") })),
  advanced: [{ name: "sun", selector: { entity: { domain: "sun" } } }],
};
// The option keys each form holds.
const SLOTS = { weather: ["entity", "feels_like"], seasonal: ["seasonal"], cultures: ["cultures"], rhythm: ["breaks", "play_minutes", "break_minutes"], sky: ["intensity", "band_strength", "phase_strength"], advanced: ["sun"] };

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
.lbl,.also,.note,.bad,.pend,.upn{color:var(--secondary-text-color,GrayText);margin:0 0 8px}
.pend{display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:var(--primary-text-color,CanvasText)}
.pend button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:2px 10px;min-height:28px;cursor:pointer}
details>summary{cursor:pointer;font-weight:500;padding:6px 0}
[hidden]{display:none!important}
`;

class Editor {
  constructor(shell) {
    this.shell = shell;
    this.cfg = {};
    this.h = null;
    this.forms = {};
    this.pending = null; // { name, part } of a preview picked here
    this.status = "";
    this.key = null;
    const r = (this.root = shell.shadowRoot);
    r.innerHTML = `<style>${EDITOR_CSS}</style><div class="ed">
      <section class="weather"><h3></h3><p class="warn nw" role="status" hidden></p><p class="warn ns" role="status" hidden></p><div data-slot="weather"></div></section>
      <section class="shows"><div class="hd"><h3 class="t"></h3><div data-slot="seasonal"></div></div>
        <p class="lbl" aria-live="polite"></p><p class="bad" hidden></p>
        <div class="lists"><div data-slot="cultures"></div><h4 class="th"></h4><h4 class="te"></h4><p class="pend" role="status" hidden><span></span><button type="button"></button></p>
          <details class="up"><summary></summary><ul class="agenda"></ul><p class="upn"></p></details></div>
        <details class="rh"><summary></summary><div data-slot="rhythm"></div></details>
      </section>
      <details class="sky"><summary></summary><div data-slot="sky"></div></details>
      <details class="adv"><summary></summary><div data-slot="advanced"></div><p class="also" hidden></p></details>
      <p class="note" hidden></p></div>`;
    const $ = (s) => r.querySelector(s);
    $(".weather h3").textContent = tr("weather");
    $(".shows .t").textContent = tr("shows");
    this.editing = new Set(); // the forms being typed into: not handed their data back meanwhile
    $(".th").textContent = tr("holidays");
    $(".te").textContent = tr("everydayShows");
    $(".rh summary").textContent = tr("rhythm");
    $(".up summary").textContent = tr("comingUp", { n: UPCOMING });
    $(".sky summary").textContent = tr("sky");
    $(".adv summary").textContent = tr("advanced");
    $(".bad").textContent = tr("unreadable");
    $(".note").textContent = tr("reducedNote");
    $(".pend button").textContent = tr("cancel");
    $(".pend button").addEventListener("click", () => { editorPreview(null); this.pending = null; this.status = ""; this.render(); });
    this.hol = document.createElement(NAMES.editorList);
    this.hol.dated = true;
    this.evd = document.createElement(NAMES.editorList);
    $(".th").after(this.hol);
    $(".te").after(this.evd);
    for (const l of [this.hol, this.evd]) {
      l.addEventListener("sf-toggle", (e) => this.commit(CHANGE.shows(this.cfg, { [e.detail.id]: e.detail.on })));
      l.addEventListener("sf-all", (e) => this.commit(CHANGE.shows(this.cfg, Object.fromEntries(e.detail.ids.map((id) => [id, e.detail.on])))));
      l.addEventListener("sf-back", () => this.commit(CHANGE.back(this.cfg)));
      l.addEventListener("sf-preview", (e) => this.preview(e.detail.id, e.detail.part));
      l.addEventListener("sf-copy", (e) => this.copy(e.detail.id, e.detail.part));
    }
    formTag().then((tag) => this.makeForms(tag));
  }

  setConfig(cfg) {
    this.cfg = isPlainMap(cfg) ? cfg : {};
    this.render();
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
      cfg = k === "cultures" ? CHANGE.cultures(cfg, Array.isArray(value[k]) ? value[k] : []) : CHANGE.option(cfg, k, value[k]);
    }
    this.commit(cfg);
  }

  data(slot) {
    const eff = effective(this.cfg);
    return Object.fromEntries(SLOTS[slot].map((k) => [k, eff[k]]));
  }

  commit(next) {
    if (JSON.stringify(next) === JSON.stringify(this.cfg)) return this.render();
    this.cfg = next;
    this.shell.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config: next } }));
    this.render();
  }

  // Why previews are off on this device or card, or null.
  previewOff() {
    if (this.cfg.seasonal === false) return tr("showsOff");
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
    const r = this.root, $ = (s) => r.querySelector(s), cfg = this.cfg, h = this.h;
    this.key = [localeOf(h), today(), Object.keys((h && h.states) || {}).filter((id) => /^(weather|sun)\./.test(id)).sort().join()].join("|");
    const sum = summary(cfg), off = cfg.seasonal === false;
    for (const [slot, el] of Object.entries(this.forms)) {
      if (slot === "cultures") {
        const extra = readable(cfg) ? followedCalendars(cfg) : [];
        const key = JSON.stringify(extra.filter((c) => !CULTURES[c]));
        if (el.sfKey !== key) { el.sfKey = key; el.schema = SCHEMA.cultures(extra); }
        el.disabled = off;
      } else if (!el.schema || el.schema !== SCHEMA[slot]) el.schema = SCHEMA[slot];
      if (!this.editing.has(slot)) el.data = this.data(slot);
    }
    $(".shows").classList.toggle("off", off);
    $(".lbl").textContent = sum ? sum.text : "";
    $(".bad").hidden = !!sum;
    $(".lists").hidden = !sum;
    if (sum) {
      const n = today(), cult = culturesOf(cfg), pvOff = this.previewOff();
      this.hol.rows = holidayRows(cfg, n, localeOf(h), phaseNow());
      this.hol.regions = regionsOf(cult); // the chips of the calendars ticked
      this.hol.back = sum.changed ? (cult.length === 1 ? tr("backTo", { name: CULTURES[cult[0]] || cult[0] }) : tr("backToNone")) : null;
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
}

// The editor's elements, once per page (the dev build has its own names).
for (const [tag, cls] of [[NAMES.editorForm, SfForm], [NAMES.editorList, SfShowList]]) if (!customElements.get(tag)) customElements.define(tag, cls);

// What the shell gets: mount(shell) → the editor ({ setConfig, hass,
// lovelace }); pure: the functions the unit tests call.
const EDITOR_API = {
  mount: (shell) => new Editor(shell),
  pure: {
    TEXT, tr, KEY_ORDER, NUMBERS, SCHEMA, SLOTS, FORM_WAIT,
    readable, canonical, CHANGE, fit, effective, summary, alsoYaml, UNCONTROLLED,
    missing, fold, regionOf, regionName, regionsOf, nextOcc, localeOf, dateFormat, dateText, phasesText, partsOf, playingOn, partOff, holidayRows, everydayRows, turnMates, comingUp, UPCOMING, conditionWords, today, phaseNow, previewLink,
  },
};
