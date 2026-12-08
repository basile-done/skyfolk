// ---------------------------------------------------------------- the editor's own small form
// Home Assistant's form (ha-form) is an internal component that it loads on
// demand; a custom editor cannot count on it. When it is not there, the
// editor draws the same schema with this form (NAMES.editorForm): a <select>
// of the matching entities from hass.states for an entity field, a checkbox
// for a boolean, a range or number input for a number, checkboxes for a
// multiple select. It takes the same properties (hass, data, schema,
// computeLabel, computeHelper, disabled) and fires the same value-changed
// ({ value }: the whole data). Native controls, theme colours.
const FORM_CSS = `
:host{display:block}
.f{margin:0 0 12px}
.f>label:not(.c),.f>legend{display:block;font-weight:500;margin:0 0 4px}
fieldset{border:0;margin:0 0 12px;padding:0}
.h{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin-top:2px}
.c{display:flex;align-items:center;gap:8px;font-weight:400;margin:4px 0}
select,input[type=number]{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:6px 8px;min-width:12em}
input[type=range]{width:min(100%,320px);accent-color:var(--primary-color,AccentColor);vertical-align:middle}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
output{margin-left:8px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(var(--sf-col,160px),1fr));gap:0 16px}
`;
// The fields of a schema, groups flattened: [{ field, group }].
const fieldsOf = (schema) => (schema || []).flatMap((f) => (f.type === "grid" || f.type === "expandable" ? fieldsOf(f.schema) : [f]));

class SfForm extends HTMLElement {
  constructor() {
    super();
    this._data = {};
    this._schema = [];
    this._key = null;
  }
  set hass(h) { this._hass = h; this._draw(); }
  get hass() { return this._hass; }
  set schema(s) { this._schema = s || []; this._draw(); }
  get schema() { return this._schema; }
  set data(d) { this._data = d || {}; this._sync(); }
  get data() { return this._data; }
  // new label or help functions: drawn again when their texts changed
  set computeLabel(f) { this._label = f; this._draw(); }
  get computeLabel() { return this._label; }
  set computeHelper(f) { this._help = f; this._draw(); }
  get computeHelper() { return this._help; }
  set disabled(v) { this._disabled = !!v; this._sync(); }
  get disabled() { return !!this._disabled; }
  connectedCallback() { this._draw(); }
  // The entities of a domain in hass.states, sorted (and the value, kept when missing).
  _entities(domain, value) {
    const ids = Object.keys((this._hass && this._hass.states) || {}).filter((id) => !domain || id.startsWith(`${domain}.`)).sort();
    if (value && !ids.includes(value)) ids.unshift(value);
    return ids;
  }
  _draw() {
    if (!this.isConnected) return;
    const fields = fieldsOf(this._schema);
    const label = (f) => (this.computeLabel ? this.computeLabel(f) : f.name) || f.name;
    const help = (f) => (this.computeHelper ? this.computeHelper(f) : "") || "";
    // redraw only when the schema, its labels and help, or the entity lists change
    const key = JSON.stringify([this._schema, fields.map((f) => [label(f), help(f)]), fields.filter((f) => f.selector && f.selector.entity).map((f) => this._entities(f.selector.entity.domain, this._data[f.name]))]);
    if (key === this._key) return this._sync();
    this._key = key;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const root = this.shadowRoot;
    const style = document.createElement("style");
    style.textContent = FORM_CSS;
    const draw = (schema, into) => {
      for (const f of schema || []) {
        if (f.type === "grid" || f.type === "expandable") {
          const g = document.createElement("div");
          g.className = "g";
          if (f.column_min_width) g.style.setProperty("--sf-col", f.column_min_width);
          draw(f.schema, g);
          into.append(g);
          continue;
        }
        into.append(this._field(f, label(f), help(f)));
      }
    };
    root.replaceChildren(style);
    draw(this._schema, root);
    this._sync();
  }
  // One field's markup and its listener.
  _field(f, text, helper) {
    const sel = f.selector || {}, id = `sf-f-${f.name}`, wrap = document.createElement(sel.select && sel.select.multiple ? "fieldset" : "div");
    wrap.className = "f";
    wrap.dataset.name = f.name;
    const h = document.createElement("div");
    h.className = "h";
    h.id = `${id}-h`;
    h.textContent = helper;
    const send = (v) => this._send(f.name, v);
    if (sel.boolean) {
      const l = document.createElement("label"), c = document.createElement("input");
      l.className = "c";
      c.type = "checkbox";
      c.addEventListener("change", () => send(c.checked));
      l.append(c, document.createTextNode(text));
      wrap.append(l);
    } else if (sel.select && sel.select.multiple) {
      const lg = document.createElement("legend");
      lg.textContent = text;
      wrap.append(lg);
      for (const o of sel.select.options || []) {
        const l = document.createElement("label"), c = document.createElement("input");
        l.className = "c";
        c.type = "checkbox";
        c.value = o.value;
        c.addEventListener("change", () => send([...wrap.querySelectorAll("input:checked")].map((x) => x.value)));
        l.append(c, document.createTextNode(o.label));
        wrap.append(l);
      }
    } else {
      const l = document.createElement("label");
      l.htmlFor = id;
      l.textContent = text;
      let c;
      if (sel.entity) {
        c = document.createElement("select");
        c.append(new Option("", ""));
        for (const e of this._entities(sel.entity.domain, this._data[f.name])) {
          const st = this._hass && this._hass.states[e], name = st && st.attributes && st.attributes.friendly_name;
          c.append(new Option(name ? `${name} (${e})` : e, e));
        }
        c.addEventListener("change", () => send(c.value));
      } else if (sel.number) {
        const n = sel.number;
        c = document.createElement("input");
        c.type = n.mode === "slider" ? "range" : "number";
        c.min = n.min;
        c.max = n.max;
        c.step = n.step;
        c.addEventListener("change", () => send(c.value === "" ? undefined : Number(c.value)));
        if (c.type === "range") c.addEventListener("input", () => { const o = c.nextElementSibling; if (o) o.textContent = c.value; });
      } else {
        c = document.createElement("input");
        c.addEventListener("change", () => send(c.value));
      }
      c.id = id;
      c.dataset.name = f.name;
      wrap.append(l, c);
      if (c.type === "range") wrap.append(Object.assign(document.createElement("output"), { htmlFor: id }));
    }
    for (const c of wrap.querySelectorAll("input,select")) if (helper) c.setAttribute("aria-describedby", h.id);
    if (helper) wrap.append(h);
    return wrap;
  }
  // The controls show the data.
  _sync() {
    const root = this.shadowRoot;
    if (!root) return;
    for (const f of fieldsOf(this._schema)) {
      const wrap = root.querySelector(`[data-name="${f.name}"]`), v = this._data[f.name];
      if (!wrap) continue;
      for (const c of wrap.querySelectorAll("input,select")) {
        c.disabled = this.disabled;
        if (c.type === "checkbox") c.checked = wrap.tagName === "FIELDSET" ? Array.isArray(v) && v.includes(c.value) : !!v;
        else c.value = v == null ? "" : String(v);
      }
      const o = wrap.querySelector("output");
      if (o) o.textContent = v == null ? "" : String(v);
    }
  }
  _send(name, value) {
    const data = { ...this._data };
    if (value === undefined || value === "") delete data[name];
    else data[name] = value;
    this._data = data;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: data }, bubbles: true, composed: true }));
  }
}
