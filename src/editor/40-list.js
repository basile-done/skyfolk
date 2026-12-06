// ---------------------------------------------------------------- the show list
// One element (NAMES.editorList) for both lists: the holidays (dated: a
// search field, the Country, Kind and State dropdowns, the switch of the one
// group the filters name, "Clear my changes") and the everyday shows (a
// short list of switches). Native controls: every checkbox sits in a <label>
// with the show's name and is described by its second line; the list is a
// <ul>; the count of matches is announced politely. The search filters rows
// already in memory as the user types, ignoring case and accents; it is
// never stored. Above about 300 rows only the visible ones are drawn.
// Nothing animates.
// A holiday's checkbox has four states (docs/DECISIONS.md, "Visual
// editor"): a grey tick (on with its followed group), empty and tagged
// "switched off by you", a coloured tick (ticked by hand), empty.
// Properties: rows (see holidayRows), dated, disabled, previewOff (why
// previews are off, or null), countries ([{ value, label }]), group (the
// group the filters name: { text, on }, or null), changes (hand-made changes,
// for "Clear my changes").
// Events (on the element): sf-toggle { id }, sf-follow {} (the group line's
// switch), sf-filter { f } (the filters changed), sf-clear, sf-preview { id,
// part }, sf-copy { id, part }.
const LIST_CSS = `
:host{display:block}
.bar,.acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}
input[type=search]{flex:1 1 14em;font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:6px 8px}
select{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px}
.bar label{display:flex;gap:4px;align-items:center}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:3px 10px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
.grp{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:6px 10px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px)}
.count,.ask{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin:0 0 6px}
.ask{display:inline-flex;gap:8px;align-items:center;color:var(--primary-text-color,CanvasText)}
ul{list-style:none;margin:0;padding:0;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px);max-height:420px;overflow:auto}
li{padding:6px 10px;border-top:1px solid var(--divider-color,GrayText)}
li:first-child{border-top:0}
.top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.top label{display:flex;align-items:center;gap:8px;font-weight:500;flex:1 1 auto;min-width:8em;cursor:pointer}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
input.inh{accent-color:var(--disabled-text-color,GrayText)}
.tag,.kd{font-size:var(--ha-font-size-s,12px);color:var(--secondary-text-color,GrayText)}
.tag{border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:0 6px}
.by{font-size:var(--ha-font-size-s,12px);font-style:italic;color:var(--secondary-text-color,GrayText)}
.now,.new{font-size:var(--ha-font-size-xs,10px);font-weight:700;letter-spacing:.05em;color:var(--primary-color,Highlight);border:1px solid currentColor;border-radius:var(--ha-border-radius-sm,6px);padding:0 4px}
.new{font-weight:500;letter-spacing:0}
.pv{min-width:32px;min-height:28px;padding:0 8px}
.why{font-size:var(--ha-font-size-s,12px);color:var(--secondary-text-color,GrayText)}
.line{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin:2px 0 0 26px}
.menu{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px 26px}
.menu button{min-height:28px}
[hidden]{display:none!important}
:host([disabled]) ul{opacity:.6}
`;
const MANY = 300; // above this, only the visible rows are drawn
const FILTERS = ["country", "kind", "state"];

class SfShowList extends HTMLElement {
  constructor() {
    super();
    this._rows = [];
    this._countries = [];
    this.f = { q: "", country: "", kind: "", state: "" };
    this.sort = "date";
    this.open = null; // the row whose preview menu is open
    this.asking = false; // "Clear my changes" waits for its confirm
    this._li = new Map(); // id → its <li>, kept between draws (focus stays)
  }
  set rows(r) { this._rows = r || []; this._draw(); }
  get rows() { return this._rows; }
  set dated(v) { this._dated = !!v; this._draw(); }
  set disabled(v) { this._disabled = !!v; this.toggleAttribute("disabled", !!v); this._draw(); }
  set previewOff(v) { this._pvOff = v || null; this._draw(); }
  // The Country dropdown's choices; a chosen country no longer among them goes back to All.
  set countries(c) { this._countries = c || []; if (this.f.country && !this._countries.some((x) => x.value === this.f.country)) this._set({ country: "" }); this._draw(); }
  set group(g) { this._group = g || null; this._draw(); }
  set changes(n) { this._changes = n || 0; if (!n) this.asking = false; this._draw(); }
  connectedCallback() { this._build(); this._draw(); }
  _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
  // New filter values: the controls follow, the editor hears of it.
  _set(part) {
    this.f = { ...this.f, ...part };
    this._fire("sf-filter", { f: { ...this.f } });
  }
  // "Show in list" of a country block: that country alone, the other filters cleared.
  showCountry(c) {
    this._set({ q: "", country: c, kind: "", state: "" });
    this._draw(true);
    const r = this.shadowRoot;
    if (r && r.querySelector(".bar") && r.querySelector(".bar").scrollIntoView) r.querySelector(".bar").scrollIntoView({ block: "nearest" });
  }
  // The skeleton, once.
  _build() {
    if (this.shadowRoot) return;
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>${LIST_CSS}</style>
      <div class="bar"><input type="search">
        <label class="fc"><span></span> <select data-f="country"></select></label>
        <label class="fk"><span></span> <select data-f="kind"></select></label>
        <label class="fs"><span></span> <select data-f="state"></select></label>
        <label class="srt"><span></span> <select><option value="date"></option><option value="name"></option></select></label></div>
      <label class="grp" hidden><input type="checkbox" role="switch"><span></span></label>
      <div class="acts"><button type="button" class="clr"></button><span class="ask" role="group" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></span></div>
      <p class="count" aria-live="polite"></p><ul></ul>`;
    const $ = (s) => r.querySelector(s);
    const search = $("input[type=search]");
    search.placeholder = tr("search");
    search.maxLength = SEARCH_MAX;
    search.setAttribute("aria-label", tr("searchLabel"));
    search.addEventListener("input", () => { this._set({ q: search.value.slice(0, SEARCH_MAX) }); this._draw(true); });
    for (const [cls, key] of [[".fc", "country"], [".fk", "kind"], [".fs", "state"], [".srt", "sort"]]) { $(`${cls} span`).textContent = tr(key); $(`${cls} select`).setAttribute("aria-label", tr(key)); }
    const opts = (sel, list) => sel.replaceChildren(...list.map(([v, l]) => new Option(l, v)));
    opts($('[data-f="kind"]'), [["", tr("all")], ["national", tr("kindNational")], ["regional", tr("kindRegional")]]);
    opts($('[data-f="state"]'), [["", tr("all")], ["on", tr("stateOn")], ["off", tr("stateOff")]]);
    for (const k of FILTERS) $(`[data-f="${k}"]`).addEventListener("change", (e) => { this._set({ [k]: e.target.value }); this._draw(true); });
    const so = $(".srt select");
    so.options[0].textContent = tr("sortDate");
    so.options[1].textContent = tr("sortName");
    so.addEventListener("change", () => { this.sort = so.value; this._draw(); });
    $(".grp input").addEventListener("change", () => this._fire("sf-follow", {}));
    $(".clr").textContent = tr("clear");
    $(".clr").addEventListener("click", () => { this.asking = true; this._draw(); $(".no").focus(); });
    $(".yes").textContent = tr("clearYes");
    $(".no").textContent = tr("keep");
    $(".yes").addEventListener("click", () => { this.asking = false; this._fire("sf-clear", {}); this._draw(); });
    $(".no").addEventListener("click", () => { this.asking = false; this._draw(); $(".clr").focus(); });
  }
  // The rows the filters leave, sorted.
  _visible() {
    const rows = this._dated ? filterRows(this._rows, this.f) : [...this._rows];
    const byName = (a, b) => a.name.localeCompare(b.name);
    return rows.sort(this.sort === "name" || !this._dated ? byName : (a, b) => (a.next == null) - (b.next == null) || a.next - b.next || byName(a, b));
  }
  _draw(searched) {
    const r = this.shadowRoot;
    if (!r) return;
    const $ = (s) => r.querySelector(s), dated = !!this._dated;
    for (const s of [".bar", ".acts", ".count"]) $(s).hidden = !dated;
    // the controls show the filters
    const search = $("input[type=search]");
    if (search.value !== this.f.q) search.value = this.f.q;
    const cs = $('[data-f="country"]'), want = [["", tr("all")], ...this._countries.map((c) => [c.value, c.label])];
    if (cs.options.length !== want.length || want.some(([v], i) => cs.options[i].value !== v)) cs.replaceChildren(...want.map(([v, l]) => new Option(l, v)));
    for (const k of FILTERS) $(`[data-f="${k}"]`).value = this.f[k];
    const vis = this._visible();
    // the one group the filters name
    const grp = $(".grp"), g = dated ? this._group : null;
    grp.hidden = !g;
    if (g) { grp.querySelector("span").textContent = g.text; grp.querySelector("input").checked = !!g.on; grp.querySelector("input").disabled = !!this._disabled; }
    // "Clear my changes", with an inline confirm
    const n = this._changes || 0, clr = $(".clr"), ask = $(".ask");
    clr.hidden = !n || this.asking;
    clr.disabled = !!this._disabled;
    ask.hidden = !n || !this.asking;
    ask.firstElementChild.textContent = n === 1 ? tr("clearAsk1") : tr("clearAsk", { n });
    const count = $(".count"), text = tr("shown", { n: vis.length, all: this._rows.length });
    if (searched || count.textContent !== text) count.textContent = text;
    // the rows: kept by id, updated in place, in order
    const ul = $("ul"), many = this._rows.length > MANY, show = new Set(vis.map((x) => x.id));
    for (const [id, li] of this._li) if (!this._rows.some((x) => x.id === id) || (many && !show.has(id))) { li.remove(); this._li.delete(id); }
    let prev = null;
    for (const row of (many ? vis : this._rows.slice().sort((a, b) => vis.indexOf(a) - vis.indexOf(b)))) {
      const li = this._row(row);
      li.hidden = !show.has(row.id);
      if (show.has(row.id)) {
        if ((prev ? prev.nextElementSibling : ul.firstElementChild) !== li) ul.insertBefore(li, prev ? prev.nextElementSibling : ul.firstElementChild);
        prev = li;
      } else if (!li.parentNode) ul.append(li);
    }
  }
  // One row's <li>, made once and updated.
  _row(row) {
    let li = this._li.get(row.id);
    if (!li) {
      li = document.createElement("li");
      li.dataset.id = row.id;
      li.innerHTML = `<div class="top"><label><input type="checkbox"><span class="nm"></span></label><span class="tags"></span><span class="kd"></span><span class="by"></span><span class="new"></span><span class="now"></span><button type="button" class="pv" aria-expanded="false">▶</button><span class="why" hidden></span></div><div class="line"></div><div class="menu" role="group" hidden></div>`;
      const box = li.querySelector("input"), line = li.querySelector(".line"), pv = li.querySelector(".pv");
      line.id = `sf-d-${row.id}`;
      box.setAttribute("aria-describedby", line.id);
      if (!this._dated) box.setAttribute("role", "switch");
      li.querySelector(".why").id = `sf-w-${row.id}`;
      box.addEventListener("change", () => this._fire("sf-toggle", { id: row.id, on: box.checked }));
      pv.addEventListener("click", () => {
        const r = this._rows.find((x) => x.id === row.id);
        if (!r) return;
        if (!this._dated || !r.parts.length) return this._fire("sf-preview", { id: r.id, part: "day" }); // an everyday show: no menu
        this.open = this.open === r.id ? null : r.id;
        for (const [id, x] of this._li) this._menu(x, this._rows.find((y) => y.id === id));
      });
      this._li.set(row.id, li);
    }
    li.dataset.state = row.state;
    li.querySelector(".nm").textContent = row.name;
    const box = li.querySelector("input");
    box.checked = !!row.on;
    box.classList.toggle("inh", this._dated && row.state === "inherited");
    box.disabled = !!this._disabled;
    li.querySelector(".tags").replaceChildren(...row.tags.map((t) => Object.assign(document.createElement("span"), { className: "tag", textContent: t })));
    const set = (cls, text) => { const el = li.querySelector(cls); el.textContent = text || ""; el.hidden = !text; };
    set(".kd", row.kindText);
    set(".by", this._dated && row.state === "excluded" ? tr("offTag") : "");
    set(".new", row.fresh ? tr("newIn", { release: row.fresh }) : "");
    set(".now", row.now ? tr("onNow") : "");
    const pv = li.querySelector(".pv");
    // a disabled ▶ says why in words beside it, not only in a tooltip
    pv.disabled = !!(this._pvOff || this._disabled);
    const why = li.querySelector(".why"), reason = pv.disabled ? this._pvOff || "" : "";
    why.textContent = reason;
    why.hidden = !reason;
    if (reason) pv.setAttribute("aria-describedby", why.id);
    else pv.removeAttribute("aria-describedby");
    pv.setAttribute("aria-label", tr("preview", { name: row.name }));
    li.querySelector(".menu").setAttribute("aria-label", tr("preview", { name: row.name }));
    li.querySelector(".line").textContent = row.line;
    this._menu(li, row);
    return li;
  }
  // A row's preview menu: one button per part, and the link.
  _menu(li, row) {
    const m = li.querySelector(".menu"), pv = li.querySelector(".pv"), open = !!row && this.open === row.id && !pv.disabled;
    m.hidden = !open;
    pv.setAttribute("aria-expanded", String(open));
    if (!open) return m.replaceChildren();
    if (m.childElementCount) return;
    const btn = (text, type, part, off) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = off ? `${text} (${off})` : text;
      b.disabled = !!off;
      b.dataset.part = part;
      b.addEventListener("click", () => { pv.focus(); this.open = null; this._menu(li, row); this._fire(type, { id: row.id, part }); });
      return b;
    };
    const off = row.off || {};
    m.replaceChildren(...row.parts.map((p) => btn(tr(`part.${p}`), "sf-preview", p, off[p])), btn(tr("copyLink"), "sf-copy", row.parts.includes("day") ? "day" : row.parts[0]));
  }
}
