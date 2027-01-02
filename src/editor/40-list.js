// ---------------------------------------------------------------- the show list
// One element (NAMES.editorList) for both lists: the holidays (dated: a
// search field and the Country, Kind and State dropdowns in a block that
// sticks to the top of the dialog's column while the list scrolls by, the
// switch of the one group the filters name, the count line with "Clear my
// changes" and the sort, a short list with "Show all") and the everyday
// shows (a short list of switches). Native controls: every checkbox has a
// <label> with the show's name and is described by its second line; the
// list is a <ul>; the count of matches is announced politely. The search
// filters rows already in memory as the user types, ignoring case and
// accents; it is never stored. Above about 300 rows only the visible ones
// are drawn. Nothing animates. No box scrolls inside the dialog's column
// (docs/DECISIONS.md, "Visual editor"): with more than OVER rows matching,
// the first CAP show and "Show all n" opens the rest ("Show fewer" closes
// them); the choice lasts while the editor is open and is never stored.
// The Country filter opens on "Followed countries" (the holidays of the
// followed groups, those ticked by hand and those "switched off by you");
// "All countries" lists every holiday of every calendar. A row the user
// ticked or unticked stays in view until the filters or any other setting
// change (forget(), which the editor calls), so that a mis-click can be
// undone where it was made. The row of the preview picked is always shown
// (beyond the short list, or outside the filters), so its line and Cancel
// stay in reach. No row left: one line says so.
// A holiday's checkbox has four states (docs/DECISIONS.md, "Visual
// editor"): a grey tick (on with its followed group), empty and tagged
// "switched off by you", a coloured tick (ticked by hand), empty.
// A row, closed, is a grid of four cells: the checkbox; the name with its
// second line (countries, kind and region, "switched off by you" or "added
// by you"; an everyday show: the weather it needs); the next date, short,
// with ON NOW and "New in" over it; ▶, fixed at the right (a long name
// wraps, ▶ never does). ▶ opens the row in place, one at a time: what the
// holiday is, its full dates, the "take turns" note, "Preview" with its
// parts, and "Copy preview link" (an everyday show has no parts: ▶ picks
// it at once). Nothing floats over the list, so nothing is clipped. A pick
// closes the row, which then says what plays, with "Cancel preview", its ▶
// filled. Escape closes an open row and stays in it.
// Properties: rows (see holidayRows), dated, disabled, previewOff (why
// previews are off, or null), countries ([{ value, label }]), group (the
// group the filters name: { text, on }, or null), changes (hand-made changes,
// for "Clear my changes"), picked (the preview picked: { id, text }, drawn in
// its row with "Cancel preview", its ▶ filled), copied (the copy of a
// preview link: { id, text, link }, drawn in its row; link: a read-only
// field holding the link, when copying did not work).
// Events (on the element): sf-toggle { id }, sf-follow {} (the group line's
// switch), sf-filter { f } (the filters changed), sf-clear, sf-preview { id,
// part }, sf-copy { id, part }, sf-cancel { id } (Cancel preview).
const LIST_CSS = `
:host{display:block}
.flt{position:sticky;top:0;z-index:1;display:flex;flex-direction:column;gap:6px;padding:6px 0;margin:0 0 4px;background:var(--ha-dialog-surface-background,var(--mdc-theme-surface,var(--card-background-color,Canvas)))}
.bar{display:flex;flex-wrap:wrap;gap:6px}
input[type=search]{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:6px 8px}
select{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px;max-width:100%}
.bar select{flex:1 1 9em;min-width:0}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:3px 10px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
.grp{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:6px 10px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px)}
.cnt{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:0 0 6px}
.count{flex:1 1 auto;margin:0;color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px)}
.ask{display:inline-flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:var(--ha-font-size-s,12px)}
.srt{font-size:var(--ha-font-size-s,12px)}
ul,.empty{border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px)}
ul{list-style:none;margin:0;padding:0}
.empty{margin:0;padding:8px 10px;color:var(--secondary-text-color,GrayText)}
.empty.note{border:0;padding:6px 2px 0;font-size:var(--ha-font-size-s,12px)}
li{padding:8px 10px;border-top:1px solid var(--divider-color,GrayText)}
li,.pk,.op,.cp,li input,li button{scroll-margin-top:var(--sf-flt-h,0px)}
li:first-child{border-top:0}
.top{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:2px 10px;align-items:start}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:2px 0 0}
input.inh{accent-color:var(--disabled-text-color,GrayText)}
.who{min-width:0}
.nm{display:block;font-weight:500;overflow-wrap:anywhere;cursor:pointer}
.sub,.dt,.why,.pk,.cp,.op{font-size:var(--ha-font-size-s,12px)}
.sub,.dt,.why{color:var(--secondary-text-color,GrayText)}
.sub{display:block;overflow-wrap:anywhere}
.dt{display:flex;flex-direction:column;align-items:flex-end;gap:2px;white-space:nowrap;text-align:right}
.flags{display:flex;gap:4px}
.now,.new{font-size:var(--ha-font-size-xs,10px);font-weight:700;letter-spacing:.05em;color:var(--primary-color,Highlight);border:1px solid currentColor;border-radius:var(--ha-border-radius-sm,6px);padding:0 4px}
.new{font-weight:500;letter-spacing:0}
.pv{min-width:34px;min-height:30px;padding:0 8px}
.pv.on{background:var(--primary-color,Highlight);border-color:var(--primary-color,Highlight);color:var(--text-primary-color,HighlightText)}
.pv[aria-expanded=true]{border-color:var(--primary-color,Highlight)}
.why{margin:4px 0 0 28px}
.op{margin:8px 0 2px 28px;padding:8px 10px;border-left:3px solid var(--primary-color,Highlight);background:var(--secondary-background-color,Canvas);border-radius:var(--ha-border-radius-sm,6px);color:var(--primary-text-color,CanvasText)}
.op p,.op .ds{margin:0 0 6px}
.op .ds p{margin:0}
.pp{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 6px}
.pl{font-weight:500;margin-right:2px}
.pp button,.cl,.cx{min-height:28px}
.pk,.cp{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin:6px 0 2px 28px;color:var(--primary-text-color,CanvasText)}
.lk{flex:1 1 16em;min-width:0;font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px 6px}
.more{display:block;width:100%;margin:8px 0 0;min-height:34px;border-radius:var(--ha-border-radius-md,8px)}
[hidden]{display:none!important}
:host([disabled]) ul{opacity:.6}
`;
const MANY = 300; // above this, only the visible rows are drawn
const CAP = 8; // the short list: the first rows shown …
const OVER = 10; // … when more than this many match
const FILTERS = ["country", "kind", "state"];
// Is el wholly inside the visible area of every box that scrolls around it
// (across shadow roots: the list, Home Assistant's dialog) and of the window?
const wholly = (el) => {
  const r = el.getBoundingClientRect(), inside = (b) => r.top >= b.top - 0.5 && r.bottom <= b.bottom + 0.5;
  if (el.hidden || (!r.width && !r.height)) return false;
  for (let n = el.parentNode || el.host; n; n = n.parentNode || n.host) {
    if (n.nodeType !== 1) continue;
    if (/auto|scroll|hidden/.test(getComputedStyle(n).overflowY) && !inside(n.getBoundingClientRect())) return false;
  }
  return inside({ top: 0, bottom: window.innerHeight || 0 });
};
// The top padding of the nearest box that scrolls around el (through shadow
// roots and slots: Home Assistant's dialog), or 0.
const padTop = (el) => {
  for (let n = el.assignedSlot || el.parentNode || el.host; n; n = n.assignedSlot || n.parentNode || n.host) {
    if (n.nodeType === 1 && /auto|scroll|hidden/.test(getComputedStyle(n).overflowY)) return parseFloat(getComputedStyle(n).paddingTop) || 0;
  }
  return 0;
};

class SfShowList extends HTMLElement {
  constructor() {
    super();
    this._rows = [];
    this._countries = [];
    this.f = { q: "", country: FOLLOWED, kind: "", state: "" };
    this.sort = "date";
    this.open = null; // the row opened by its ▶
    this._ab = null; // the row whose about file this opening asked for
    this.all = false; // "Show all": the whole list, not the first CAP rows
    this.asking = false; // "Clear my changes" waits for its confirm
    this._li = new Map(); // id → its <li>, kept between draws (focus stays)
    this._kept = new Set(); // rows ticked or unticked since the filters last changed: kept in view
    this._picked = null;
    this._copied = null;
  }
  set rows(r) { this._rows = r || []; this._draw(); }
  get rows() { return this._rows; }
  set dated(v) { this._dated = !!v; this._draw(); }
  set disabled(v) { this._disabled = !!v; this.toggleAttribute("disabled", !!v); this._draw(); }
  set previewOff(v) { this._pvOff = v || null; this._draw(); }
  // The Country dropdown's choices; a chosen country no longer among them goes back to All.
  set countries(c) { this._countries = c || []; if (this.f.country && this.f.country !== FOLLOWED && !this._countries.some((x) => x.value === this.f.country)) this._set({ country: "" }); this._draw(); }
  set group(g) { this._group = g || null; this._draw(); }
  set changes(n) { this._changes = n || 0; if (!n) this.asking = false; this._draw(); }
  // The preview picked ({ id, text }) and the last copy of a link ({ id,
  // text, link }), each drawn in its row; a new one is scrolled into view.
  set picked(v) { const was = this._picked; if (v === was) return; this._picked = v || null; this._draw(); if (v) this._reveal(v.id, ".pk"); }
  get picked() { return this._picked; }
  set copied(v) { const was = this._copied; if (v === was) return; this._copied = v || null; this._draw(); if (v) this._reveal(v.id, v.link ? ".cp" : ".cl"); }
  get copied() { return this._copied; }
  connectedCallback() { this._build(); this._draw(); }
  _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
  _reveal(id, sel) {
    const li = this._li.get(id), el = li && li.querySelector(sel);
    if (el && !el.hidden && el.offsetParent !== null && el.scrollIntoView) this._into(el);
  }
  // Scrolled into sight, clear of the search and filters that stick to the
  // top (their height, as scroll-margin-top of the rows and their lines;
  // they stick under the scrolling box's own padding, so with that).
  _into(el) {
    const flt = this.shadowRoot && this.shadowRoot.querySelector(".flt");
    this.style.setProperty("--sf-flt-h", `${flt && !flt.hidden ? flt.offsetHeight + padTop(this) + 4 : 0}px`);
    el.scrollIntoView({ block: "nearest" });
  }
  // The link field of a row whose copy did not work, focused and selected.
  selectLink(id) {
    const li = this._li.get(id), f = li && li.querySelector(".lk");
    if (!f || f.hidden) return;
    f.focus({ preventScroll: true });
    f.select();
  }
  // The rows kept in view after a click go: the editor calls it for every
  // change that is not a row's own tick (a country followed or removed,
  // Clear my changes, Reset all, an entry dropped, the group's switch).
  forget() {
    if (!this._kept.size) return;
    this._kept.clear();
    this._draw();
  }
  // New filter values: the controls follow, the editor hears of it; the
  // rows kept in view after a click go.
  _set(part) {
    this.f = { ...this.f, ...part };
    this._kept.clear();
    this._fire("sf-filter", { f: { ...this.f } });
  }
  // The skeleton, once.
  _build() {
    if (this.shadowRoot) return;
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>${LIST_CSS}</style>
      <div class="flt"><input type="search"><div class="bar"><select data-f="country"></select><select data-f="kind"></select><select data-f="state"></select></div></div>
      <label class="grp" hidden><input type="checkbox" role="switch"><span></span></label>
      <div class="cnt"><p class="count" aria-live="polite"></p><button type="button" class="clr"></button><span class="ask" role="group" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></span>
        <select class="srt"><option value="date"></option><option value="name"></option></select></div>
      <ul></ul><p class="empty" hidden></p><button type="button" class="more" hidden></button>`;
    const $ = (s) => r.querySelector(s);
    const search = $("input[type=search]");
    search.placeholder = tr("search");
    search.maxLength = SEARCH_MAX;
    search.setAttribute("aria-label", tr("searchLabel"));
    search.addEventListener("input", () => { this._set({ q: search.value.slice(0, SEARCH_MAX) }); this._draw(true); });
    // the dropdowns name themselves; aria-label keeps what they choose
    for (const k of FILTERS) $(`[data-f="${k}"]`).setAttribute("aria-label", tr(k));
    $(".srt").setAttribute("aria-label", tr("sort"));
    const opts = (sel, list) => sel.replaceChildren(...list.map(([v, l]) => new Option(l, v)));
    opts($('[data-f="kind"]'), [["", tr("anyKind")], ["national", tr("kindNational")], ["regional", tr("kindRegional")]]);
    opts($('[data-f="state"]'), [["", tr("onAndOff")], ["on", tr("stateOn")], ["off", tr("stateOff")]]);
    for (const k of FILTERS) $(`[data-f="${k}"]`).addEventListener("change", (e) => { this._set({ [k]: e.target.value }); this._draw(true); });
    const so = $(".srt");
    so.options[0].textContent = tr("sortDate");
    so.options[1].textContent = tr("sortName");
    so.addEventListener("change", () => { this.sort = so.value; this._draw(); });
    $(".grp input").addEventListener("change", () => this._fire("sf-follow", {}));
    $(".clr").addEventListener("click", () => { this.asking = true; this._draw(); $(".no").focus(); });
    $(".yes").textContent = tr("clearYes");
    $(".no").textContent = tr("keep");
    $(".yes").addEventListener("click", () => { this.asking = false; this._fire("sf-clear", {}); this._draw(); });
    $(".no").addEventListener("click", () => { this.asking = false; this._draw(); $(".clr").focus(); });
    // moved to with the keyboard: never left under the search and the filters
    // (the browser takes what the sticky block covers for being in sight)
    $("ul").addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible") && e.target.scrollIntoView) this._into(e.target); });
    $(".more").addEventListener("click", () => {
      this.all = !this.all;
      this._draw();
      const m = $(".more");
      if (!m.hidden && m.scrollIntoView) m.scrollIntoView({ block: "nearest" });
    });
  }
  // The rows the filters leave (and those kept in view after a click), sorted.
  _visible() {
    const match = this._dated ? new Set(filterRows(this._rows, this.f).map((x) => x.id)) : null;
    const rows = this._dated ? this._rows.filter((x) => match.has(x.id) || this._kept.has(x.id)) : [...this._rows];
    const byName = (a, b) => a.name.localeCompare(b.name);
    return rows.sort(this.sort === "name" || !this._dated ? byName : (a, b) => (a.next == null) - (b.next == null) || a.next - b.next || byName(a, b));
  }
  // The line shown when no row is left: none followed at all, none of those
  // followed matches, or nothing matches. other: only the picked row is
  // shown, outside the filters, so the line speaks of the other holidays.
  _emptyText(other = false) {
    if (this.f.country !== FOLLOWED) return tr(other ? "noOtherMatch" : "noMatch");
    if (!this._rows.some((x) => x.state !== "off")) return tr("noneFollowed");
    return tr(other ? "noOtherMatchFollowed" : "noMatchFollowed");
  }
  // The count line: "The next 8 of 16 holidays" while the list is short, else "16 holidays".
  _countText(shown, all) {
    if (shown < all) return tr(this.sort === "name" ? "countFirst" : "countNext", { n: shown, all });
    return all === 0 ? tr("countNone") : all === 1 ? tr("countAll1") : tr("countAll", { n: all });
  }
  _draw(searched) {
    const r = this.shadowRoot;
    if (!r) return;
    const $ = (s) => r.querySelector(s), dated = !!this._dated;
    for (const s of [".flt", ".cnt"]) $(s).hidden = !dated;
    // the controls show the filters
    const search = $("input[type=search]");
    if (search.value !== this.f.q) search.value = this.f.q;
    const cs = $('[data-f="country"]'), want = [[FOLLOWED, tr("followed")], ["", tr("allCountries")], ...this._countries.map((c) => [c.value, c.label])];
    if (cs.options.length !== want.length || want.some(([v], i) => cs.options[i].value !== v)) cs.replaceChildren(...want.map(([v, l]) => new Option(l, v)));
    for (const k of FILTERS) $(`[data-f="${k}"]`).value = this.f[k];
    const vis = this._visible(), capped = dated && !this.all && vis.length > OVER, first = capped ? vis.slice(0, CAP) : vis;
    // the row of the preview picked, always among them (its line and Cancel in reach)
    const pr = this._picked && !first.some((x) => x.id === this._picked.id) ? this._rows.find((x) => x.id === this._picked.id) : null;
    const shown = pr ? [...first, pr] : first;
    // the one group the filters name
    const grp = $(".grp"), g = dated ? this._group : null;
    grp.hidden = !g;
    if (g) { grp.querySelector("span").textContent = g.text; grp.querySelector("input").checked = !!g.on; grp.querySelector("input").disabled = !!this._disabled; }
    // "Clear my changes", with an inline confirm
    const n = this._changes || 0, clr = $(".clr"), ask = $(".ask");
    clr.hidden = !n || this.asking;
    clr.disabled = !!this._disabled;
    clr.textContent = n === 1 ? tr("clear1") : tr("clearN", { n });
    ask.hidden = !n || !this.asking;
    ask.firstElementChild.textContent = n === 1 ? tr("clearAsk1") : tr("clearAsk", { n });
    // the picked row shown although the filters leave it out (#78): the
    // count line says so, and the line for no match reads as a note under it
    // (also when it is among the matches but after the first 8: one row more)
    const outside = !!pr && !vis.some((x) => x.id === pr.id);
    const count = $(".count"), text = pr ? (vis.length ? tr("countAndPicked", { count: this._countText(first.length, vis.length) }) : tr("countPickedOnly")) : this._countText(first.length, vis.length);
    if (searched || count.textContent !== text) count.textContent = text;
    // "Show all n" / "Show fewer"
    const more = $(".more");
    more.hidden = !dated || vis.length <= OVER;
    more.textContent = this.all ? tr("showFewer") : tr("showAll", { n: vis.length });
    more.setAttribute("aria-expanded", String(!!this.all));
    // no row left: one line instead of an empty box
    const ul = $("ul"), empty = $(".empty"), none = dated && !vis.length;
    ul.hidden = !shown.length;
    empty.hidden = !none;
    empty.classList.toggle("note", none && outside);
    empty.textContent = none ? this._emptyText(outside) : "";
    // the rows: kept by id, updated in place, in order
    const many = this._rows.length > MANY, show = new Set(shown.map((x) => x.id));
    for (const [id, li] of this._li) if (!this._rows.some((x) => x.id === id) || (many && !show.has(id))) { li.remove(); this._li.delete(id); }
    if (this.open && !show.has(this.open)) this.open = null;
    let prev = null;
    for (const row of (many ? shown : [...shown, ...this._rows.filter((x) => !show.has(x.id))])) {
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
      li.innerHTML = `<div class="top"><input type="checkbox"><div class="who"><label class="nm"></label><span class="sub"></span></div><span class="dt"><span class="flags"><span class="now"></span><span class="new"></span></span><span class="nx"></span></span><button type="button" class="pv">▶</button></div><p class="why" hidden></p><div class="op" role="group" hidden><p class="ab"></p><div class="ds"></div><p class="tn"></p><div class="pp"><span class="pl"></span></div><button type="button" class="cl"></button></div><p class="pk" hidden><span></span><button type="button" class="cx"></button></p><p class="cp" hidden><span></span><input type="text" class="lk" readonly hidden></p>`;
      const box = li.querySelector("input"), pv = li.querySelector(".pv"), key = this._dated ? "h" : "e";
      box.id = `sf-c${key}-${row.id}`;
      li.querySelector(".nm").htmlFor = box.id;
      li.querySelector(".sub").id = `sf-d${key}-${row.id}`;
      box.setAttribute("aria-describedby", li.querySelector(".sub").id);
      if (!this._dated) box.setAttribute("role", "switch");
      li.querySelector(".why").id = `sf-w${key}-${row.id}`;
      li.querySelector(".op").id = `sf-o${key}-${row.id}`;
      li.querySelector(".pl").textContent = tr("previewWord");
      li.querySelector(".cx").textContent = tr("cancelPreview");
      box.addEventListener("change", () => { this._kept.add(row.id); this._fire("sf-toggle", { id: row.id, on: box.checked }); });
      pv.addEventListener("click", () => {
        const r = this._rows.find((x) => x.id === row.id);
        if (!r) return;
        if (!this._dated || !r.parts.length) return this._fire("sf-preview", { id: r.id, part: "day" }); // an everyday show: picked at once
        this.open = this.open === r.id ? null : r.id;
        this._ab = null; // an opening asks for its about file again if it is not here
        for (const [id, x] of this._li) this._opened(x, this._rows.find((y) => y.id === id));
        const op = li.querySelector(".op");
        if (this.open && !op.hidden && op.scrollIntoView) this._into(op); // the opened row in sight in the dialog
      });
      // Escape closes the open row, here: it never reaches the dialog (which would close)
      li.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || this.open !== row.id) return;
        e.preventDefault();
        e.stopPropagation();
        this.open = null;
        this._opened(li, this._rows.find((y) => y.id === row.id));
        pv.focus();
      });
      li.querySelector(".cl").addEventListener("click", () => {
        const r = this._rows.find((x) => x.id === row.id);
        if (r) this._fire("sf-copy", { id: r.id, part: r.parts.includes("day") ? "day" : r.parts[0] });
      });
      li.querySelector(".cx").addEventListener("click", () => { pv.focus(); this._fire("sf-cancel", { id: row.id }); });
      this._li.set(row.id, li);
    }
    li.dataset.state = row.state;
    li.querySelector(".nm").textContent = row.name;
    li.querySelector(".sub").textContent = row.sub || "";
    const box = li.querySelector("input");
    box.checked = !!row.on;
    box.classList.toggle("inh", this._dated && row.state === "inherited");
    box.disabled = !!this._disabled;
    const set = (cls, text) => { const el = li.querySelector(cls); el.textContent = text || ""; el.hidden = !text; };
    set(".nx", row.short);
    set(".new", row.fresh ? tr("newIn", { release: row.fresh }) : "");
    set(".now", row.now ? tr("onNow") : "");
    li.querySelector(".flags").hidden = !row.fresh && !row.now;
    const pv = li.querySelector(".pv");
    // a disabled ▶ says why in words under it, not only in a tooltip
    pv.disabled = !!(this._pvOff || this._disabled);
    const why = li.querySelector(".why"), reason = pv.disabled ? this._pvOff || "" : "";
    why.textContent = reason;
    why.hidden = !reason;
    if (reason) pv.setAttribute("aria-describedby", why.id);
    else pv.removeAttribute("aria-describedby");
    pv.setAttribute("aria-label", tr("preview", { name: row.name }));
    li.querySelector(".op").setAttribute("aria-label", tr("more", { name: row.name }));
    // the preview picked in this row: its line with Cancel preview, ▶ filled
    const pk = this._picked && this._picked.id === row.id ? this._picked : null;
    pv.classList.toggle("on", !!pk);
    set(".pk > span", pk && pk.text);
    li.querySelector(".pk").hidden = !pk;
    li.querySelector(".cx").textContent = tr(pk && pk.here ? "stop" : "cancelPreview");
    li.querySelector(".cx").setAttribute("aria-label", tr(pk && pk.here ? "stopOf" : "cancelPreviewOf", { name: row.name }));
    // the copy of its link: "copied" on the button, or a field to copy it from by hand
    const cp = this._copied && this._copied.id === row.id ? this._copied : null, lk = li.querySelector(".lk");
    li.querySelector(".cl").textContent = cp && !cp.link ? cp.text : tr("copyLink");
    set(".cp > span", cp && cp.link ? cp.text : "");
    li.querySelector(".cp").hidden = !(cp && cp.link);
    lk.hidden = !(cp && cp.link);
    if (cp && cp.link && lk.value !== cp.link) lk.value = cp.link;
    lk.setAttribute("aria-label", tr("linkLabel", { name: row.name }));
    this._opened(li, row);
    return li;
  }
  // A row opened by its ▶: what it is, its dates, the "take turns" note,
  // one button per part, and the link. Closed: none of it.
  _opened(li, row) {
    const op = li.querySelector(".op"), pv = li.querySelector(".pv"), dated = this._dated && row && row.parts.length;
    const open = !!dated && this.open === row.id && !pv.disabled;
    op.hidden = !open;
    if (dated) { pv.setAttribute("aria-expanded", String(open)); pv.setAttribute("aria-controls", op.id); }
    else { pv.removeAttribute("aria-expanded"); pv.removeAttribute("aria-controls"); }
    if (!open) return;
    const set = (cls, text) => { const el = op.querySelector(cls); el.textContent = text || ""; el.hidden = !text; };
    // what it is: the summary of its about file (docs/DECISIONS.md, "About
    // files"), asked for when the row opens, for this holiday only, once per
    // page (the core's ABOUT keeps it); nothing in its place while it loads
    // or when it cannot be loaded (tried again at the row's next opening)
    const ab = ABOUT.get(row.id);
    set(".ab", ab && ab.summary);
    if (!ab && this._ab !== row.id) {
      this._ab = row.id;
      // the summary arriving makes the opened row taller: kept wholly in
      // sight while some of it is on screen (it was just opened in sight)
      ABOUT.load(row.id).then((d) => {
        if (!d || this.open !== row.id || !li.isConnected) return;
        const seen = wholly(op);
        set(".ab", d.summary);
        if (seen && op.scrollIntoView) this._into(op);
      });
    }
    set(".tn", row.turnsText);
    const ds = op.querySelector(".ds");
    ds.replaceChildren(...row.dates.map((d) => Object.assign(document.createElement("p"), { textContent: d })));
    ds.hidden = !row.dates.length;
    const pp = op.querySelector(".pp"), off = row.off || {};
    pp.setAttribute("aria-label", tr("preview", { name: row.name }));
    const have = [...pp.querySelectorAll("button")].map((b) => `${b.dataset.part}:${b.disabled}`).join();
    if (have !== row.parts.map((p) => `${p}:${!!off[p]}`).join()) {
      pp.replaceChildren(pp.querySelector(".pl"), ...row.parts.map((part) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = off[part] ? `${tr(`part.${part}`)} (${off[part]})` : tr(`part.${part}`);
        b.disabled = !!off[part];
        b.dataset.part = part;
        // a pick closes the row; the focus goes back to its ▶
        b.addEventListener("click", () => { pv.focus(); this.open = null; this._opened(li, row); this._fire("sf-preview", { id: row.id, part }); });
        return b;
      }));
    }
  }
}
