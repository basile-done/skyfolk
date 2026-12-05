// ---------------------------------------------------------------- the show list
// One element (NAMES.editorList) for both lists: the holidays (dated: a
// search field, region chips, sort, check all) and the everyday shows. Native
// controls: every checkbox sits in a <label> with the show's name and is
// described by its second line; the list is a <ul>; the count of matches is
// announced politely. The search filters rows already in memory as the user
// types, ignoring case and accents. Above about 300 rows only the visible
// ones are drawn. Nothing animates.
// Properties: rows (see holidayRows), dated, regions, back (the "Back to …"
// text, or null), disabled, previewOff (why previews are off, or null).
// Events (on the element): sf-toggle { id, on }, sf-all { ids, on }, sf-back,
// sf-preview { id, part }, sf-copy { id, part }.
const LIST_CSS = `
:host{display:block}
.bar,.acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}
input[type=search]{flex:1 1 12em;font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:6px 8px}
select{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:3px 10px;cursor:pointer}
button[aria-pressed=true]{background:var(--primary-color,Highlight);color:var(--text-primary-color,HighlightText);border-color:transparent}
button:disabled{opacity:.5;cursor:default}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}
.hint,.count{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin:0 0 6px}
ul{list-style:none;margin:0;padding:0;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px);max-height:420px;overflow:auto}
li{padding:6px 10px;border-top:1px solid var(--divider-color,GrayText)}
li:first-child{border-top:0}
.top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.top label{display:flex;align-items:center;gap:8px;font-weight:500;flex:1 1 auto;min-width:8em;cursor:pointer}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
.tag{font-size:var(--ha-font-size-s,12px);color:var(--secondary-text-color,GrayText);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:0 6px}
.chg{font-size:var(--ha-font-size-s,12px);font-style:italic;color:var(--secondary-text-color,GrayText)}
.now{font-size:var(--ha-font-size-xs,10px);font-weight:700;letter-spacing:.05em;color:var(--primary-color,Highlight);border:1px solid currentColor;border-radius:var(--ha-border-radius-sm,6px);padding:0 4px}
.pv{min-width:32px;min-height:28px;padding:0 8px}
.why{font-size:var(--ha-font-size-s,12px);color:var(--secondary-text-color,GrayText)}
.line{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin:2px 0 0 26px}
.menu{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px 26px}
.menu button{min-height:28px}
[hidden]{display:none!important}
:host([disabled]) ul{opacity:.6}
`;
const MANY = 300; // above this, only the visible rows are drawn

class SfShowList extends HTMLElement {
  constructor() {
    super();
    this._rows = [];
    this._regions = [];
    this.q = "";
    this.region = "";
    this.sort = "date";
    this.open = null; // the row whose preview menu is open
    this._li = new Map(); // id → its <li>, kept between draws (focus stays)
  }
  set rows(r) { this._rows = r || []; this._draw(); }
  get rows() { return this._rows; }
  // The chips; a chosen region no longer among them (another calendar) goes back to All.
  set regions(r) { this._regions = r || []; if (this.region && !this._regions.includes(this.region)) this.region = ""; this._draw(); }
  set dated(v) { this._dated = !!v; this._draw(); }
  set back(v) { this._back = v || null; this._draw(); }
  set disabled(v) { this._disabled = !!v; this.toggleAttribute("disabled", !!v); this._draw(); }
  set previewOff(v) { this._pvOff = v || null; this._draw(); }
  set label(v) { this._label = v; this._draw(); }
  connectedCallback() { this._build(); this._draw(); }
  _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
  // The skeleton, once.
  _build() {
    if (this.shadowRoot) return;
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>${LIST_CSS}</style>
      <div class="bar"><input type="search"><label class="srt"><span></span> <select><option value="date"></option><option value="name"></option></select></label></div>
      <div class="chips" role="group"></div>
      <div class="acts"><button type="button" class="all"></button><button type="button" class="none"></button><button type="button" class="back"></button></div>
      <p class="hint"></p><p class="count" aria-live="polite"></p><ul></ul>`;
    const $ = (s) => r.querySelector(s);
    const search = $("input[type=search]");
    search.placeholder = tr("search");
    search.setAttribute("aria-label", tr("searchLabel"));
    search.addEventListener("input", () => { this.q = search.value; this._draw(true); });
    $(".srt span").textContent = tr("sort");
    const so = $(".srt select");
    so.options[0].textContent = tr("sortDate");
    so.options[1].textContent = tr("sortName");
    so.addEventListener("change", () => { this.sort = so.value; this._draw(); });
    $(".chips").setAttribute("aria-label", tr("regions"));
    $(".all").addEventListener("click", () => this._fire("sf-all", { ids: this._visible().map((x) => x.id), on: true }));
    $(".none").addEventListener("click", () => this._fire("sf-all", { ids: this._visible().map((x) => x.id), on: false }));
    $(".back").addEventListener("click", () => this._fire("sf-back", {}));
    $(".hint").textContent = tr("checkAllHint");
  }
  // The rows the search and the chip leave, sorted.
  _visible() {
    const q = fold(this.q.trim());
    const rows = this._rows.filter((x) => (!q || x.hay.includes(q)) && (!this.region || x.regions.includes(this.region)));
    const byName = (a, b) => a.name.localeCompare(b.name);
    return rows.sort(this.sort === "name" || !this._dated ? byName : (a, b) => (a.next == null) - (b.next == null) || a.next - b.next || byName(a, b));
  }
  _draw(searched) {
    const r = this.shadowRoot;
    if (!r) return;
    const $ = (s) => r.querySelector(s), dated = !!this._dated;
    for (const s of [".bar", ".acts", ".hint"]) $(s).hidden = !dated;
    const vis = this._visible();
    // region chips
    const chips = $(".chips");
    chips.hidden = !dated || !this._regions.length;
    const want = ["", ...this._regions];
    if (chips.childElementCount !== want.length || [...chips.children].some((b, i) => b.dataset.r !== want[i])) {
      chips.replaceChildren(...want.map((g) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.r = g;
        b.textContent = g ? regionName(g) : tr("regionAll");
        b.addEventListener("click", () => { this.region = g; this._draw(true); });
        return b;
      }));
    }
    for (const b of chips.children) b.setAttribute("aria-pressed", String(b.dataset.r === this.region));
    const all = $(".all"), none = $(".none"), back = $(".back");
    all.textContent = tr("checkAll", { n: vis.length });
    none.textContent = tr("uncheckAll", { n: vis.length });
    all.disabled = none.disabled = this._disabled || !vis.length;
    back.hidden = !this._back;
    back.textContent = this._back || "";
    back.disabled = !!this._disabled;
    const count = $(".count");
    count.hidden = !dated;
    const text = tr("shown", { n: vis.length, all: this._rows.length });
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
      li.innerHTML = `<div class="top"><label><input type="checkbox"><span class="nm"></span></label><span class="tags"></span><span class="chg"></span><span class="now"></span><button type="button" class="pv" aria-expanded="false">▶</button><span class="why" hidden></span></div><div class="line"></div><div class="menu" role="group" hidden></div>`;
      const box = li.querySelector("input"), line = li.querySelector(".line"), pv = li.querySelector(".pv");
      line.id = `sf-d-${row.id}`;
      box.setAttribute("aria-describedby", line.id);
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
    li.querySelector(".nm").textContent = row.name;
    const box = li.querySelector("input");
    box.checked = !!row.on;
    box.disabled = !!this._disabled;
    li.querySelector(".tags").replaceChildren(...row.tags.map((t) => Object.assign(document.createElement("span"), { className: "tag", textContent: t })));
    const chg = li.querySelector(".chg"), now = li.querySelector(".now"), pv = li.querySelector(".pv");
    chg.textContent = row.changed ? tr("changed") : "";
    chg.hidden = !row.changed;
    now.textContent = row.now ? tr("onNow") : "";
    now.hidden = !row.now;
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
