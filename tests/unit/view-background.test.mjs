// The view's own background (core/78-view-background.js; docs/DECISIONS.md,
// "The sky"): the rule for "it covers the sky" (from the view's
// configuration and from the page, as Home Assistant paints it), shared by
// the card and the editor; the sky paused under it (VIEW_COVER) and going on
// when it goes; nothing written to the page.
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { T, fake, paint } from "./env.mjs";
import { SRC, EDITOR_SRC } from "../../dev/build.mjs";

const MEDIA = { media_content_id: "media-source://media_source/local/bg.png", media_content_type: "image/png" };
// A hui-view-background as the page has it: its inline --view-background and --view-background-opacity.
const vb = (bg = "", opacity = "") => ({ localName: "hui-view-background", isConnected: true, style: { getPropertyValue: (k) => (k === "--view-background" ? bg : k === "--view-background-opacity" ? opacity : "") } });

describe("the rule: the view's own background covers the sky when it fills the view, opaque, at full opacity", () => {
  test("from the view's configuration: a CSS value that fills the view opaque (an image, a colour or a gradient), or the map of the view's settings with an image that fills it", () => {
    for (const v of [
      { background: "center / cover no-repeat url('/local/bg.png') fixed" }, { background: "linear-gradient(#123, #456)" }, { background: "url(/local/bg.png)" },
      { background: "#123456" }, { background: "Navy" }, { background: "rgb(1, 2, 3)" }, { background: "rgba(1, 2, 3, 1)" }, { background: "hsl(120 50% 50% / 100%)" }, { background: "#123f" },
      { background: "center / contain repeat url(a.png)" }, { background: "url(a.png) no-repeat, #000" },
      { background: { image: MEDIA } }, { background: { image: "/local/bg.png", size: "cover" } }, { background: { image: MEDIA, size: "cover", repeat: "no-repeat" } },
      { background: { image: MEDIA, size: "contain", repeat: "repeat" } }, { background: { image: MEDIA, size: "auto", repeat: "repeat" } }, { background: { image: MEDIA, repeat: "no-repeat" } },
      { background: { image: MEDIA, opacity: 100 } }, { background: { image: "/local/bg.png", opacity: "100" } }, { background: { image: MEDIA, opacity: 150 } },
    ]) assert.equal(T.viewHasBackground(v), true, JSON.stringify(v));
  });
  // Home Assistant's view settings (hui-view-background-editor.ts): size
  // Original (auto), Fill view (cover, the default), Fit view (contain);
  // repeat No repeat (the default) or Repeat (tile).
  test("from the view's configuration, not filling the view: Fit view or Original not repeated", () => {
    for (const v of [
      { background: { image: MEDIA, size: "contain" } }, { background: { image: MEDIA, size: "auto" } }, { background: { image: MEDIA, size: "contain", repeat: "no-repeat" } }, { background: { image: MEDIA, size: "Auto", repeat: "no-repeat" } },
    ]) assert.equal(T.viewHasBackground(v), false, JSON.stringify(v));
  });
  test("from the view's configuration, a CSS value that may let the sky through: a variable, a colour or gradient below full alpha, an image not filling the view, words that are not CSS", () => {
    for (const bg of [
      "var(--primary-color)", "url(a.png), var(--x)", "rgba(0, 0, 0, 0.5)", "rgb(0 0 0 / 50%)", "hsla(10, 20%, 30%, .9)", "hsl(10 20% 30% / 0.2)", "#12345680", "#1238", "transparent", "currentColor",
      "linear-gradient(transparent, #000)", "linear-gradient(to right, rgba(0,0,0,0.4), #000)", "url(a.png) no-repeat", "center / contain no-repeat url(a.png)", "center / 50% 50% no-repeat linear-gradient(#000, #111)",
      "color-mix(in srgb, red, blue)", "media-source://media_source/local/bg.png", "/media/local/bg.png?authSig=x",
    ]) assert.equal(T.viewHasBackground({ background: bg }), false, bg);
  });
  // Home Assistant sets --view-background-opacity only for an opacity that
  // is not 0 or empty: at 0 (the number) it paints the image in full.
  test("the opacity as Home Assistant reads it: unset, empty, 0 or unreadable is full; below 100 the sky shows through", () => {
    for (const o of [undefined, null, "", 0, "x"]) assert.equal(T.viewHasBackground({ background: { image: MEDIA, opacity: o } }), true, `opacity ${JSON.stringify(o)}`);
    for (const o of [99, 50, "50", 10, "0", 0.5]) assert.equal(T.viewHasBackground({ background: { image: MEDIA, opacity: o } }), false, `opacity ${JSON.stringify(o)}`);
  });
  test("nothing, none, transparent, no image, or not a view: none", () => {
    for (const v of [{}, { background: "" }, { background: "  " }, { background: "none" }, { background: "Transparent" }, { background: { opacity: 30 } }, { background: { opacity: 100 } }, { background: { image: "" } }, { background: { image: {} } }, { background: { image: { media_content_id: "" } } }, { background: { image: "none" } }, { background: 3 }, null, undefined, "x", []]) assert.equal(T.viewHasBackground(v), false, JSON.stringify(v));
  });
  test("from the page: the inline --view-background paints, and the inline --view-background-opacity is unset or at least 100%", () => {
    assert.equal(T.bgCovers(vb("center / cover no-repeat url('/local/bg.png')")), true);
    assert.equal(T.bgCovers(vb("rgb(20, 40, 60)")), true, "a colour written as the view's background too");
    assert.equal(T.bgCovers(vb("center / auto repeat url('/local/bg.png')")), true, "Original, repeated: it fills the view");
    for (const bg of ["center / contain no-repeat url('/local/bg.png')", "top left / auto no-repeat url('/local/bg.png')", "var(--primary-color)", "rgba(20, 40, 60, 0.5)", "#00000080", "/media/local/bg.png?authSig=x"]) assert.equal(T.bgCovers(vb(bg)), false, `not filling the view, or not opaque: ${bg}`);
    for (const o of ["", "100%", " 100% ", "1", "abc"]) assert.equal(T.bgCovers(vb("url(x)", o)), true, `opacity ${o}`);
    for (const o of ["99%", "50%", "0%", "0.5", "0"]) assert.equal(T.bgCovers(vb("url(x)", o)), false, `opacity ${o}`);
    for (const bg of ["", "none", " transparent ", "initial", "unset", "inherit"]) assert.equal(T.bgCovers(vb(bg)), false, `not painted: ${JSON.stringify(bg)}`);
    for (const el of [null, undefined, {}, { style: {} }]) assert.equal(T.bgCovers(el), false);
  });
  test("a theme's background is not the view's: only the view background's own inline variable counts", () => {
    const el = { localName: "hui-view-background", style: { getPropertyValue: (k) => (k === "--lovelace-background" || k === "--ha-panel-background" ? "url(theme.png)" : "") } };
    assert.equal(T.bgCovers(el), false);
  });
  test("found on the page through the shadow roots, a bounded look", () => {
    const el = (tag, bg, kids = [], shadow = null) => ({ localName: tag, style: { getPropertyValue: (k) => (k === "--view-background" ? bg : "") }, shadowRoot: shadow, kids });
    const root = (...els) => ({ querySelectorAll: (s) => { assert.equal(s, "*"); const out = []; const walk = (e) => { out.push(e); e.kids.forEach(walk); }; els.forEach(walk); return out; } });
    const page = (bg) => root(el("home-assistant", "", [], root(el("ha-panel-lovelace", "", [el("hui-root", "", [], root(el("div", ""), el("hui-view-background", bg)))]))));
    assert.equal(T.pageViewBackground(page("center / cover url('/local/bg.png')")), true);
    assert.equal(T.viewBgEl(page("")).localName, "hui-view-background");
    for (const bg of ["", "none", " transparent "]) assert.equal(T.pageViewBackground(page(bg)), false, bg);
    assert.equal(T.pageViewBackground(root(el("div", "url(x)"))), false, "only Home Assistant's view background counts");
    assert.equal(T.pageViewBackground(null), false);
    assert.equal(T.pageViewBackground(undefined), false, "no root found: none");
    const many = root(...Array.from({ length: T.VIEW_BG.nodes + 1 }, () => el("div", "")), el("hui-view-background", "url(x)"));
    assert.equal(T.viewBgEl(many), null, "a bounded look");
  });
  test("one copy: the editor uses the core's, and neither writes to the view background", () => {
    const read = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
    const ed = read(EDITOR_SRC), core = read(path.join(SRC, "core")), card = read(path.join(SRC, "card"));
    for (const name of ["function viewHasBackground", "function viewBgRoot", "pageViewBackground =", "const VIEW_BG", "const NO_PAINT", "function bgTextCovers"]) {
      assert.ok(core.includes(name), `${name} in the core`);
      assert.ok(!ed.includes(name), `${name} not in the editor`);
    }
    for (const src of [ed, core, card]) assert.doesNotMatch(src, /setProperty\(\s*(["'`]--view-background|VIEW_BG\.)/);
    assert.doesNotMatch(ed, /documentElement\.style/);
  });
});

describe("the sky paused while the view's background covers it", () => {
  const C = T.VIEW_COVER, S = T.SkyfolkCard, html = () => fake.doc.documentElement.style;
  const NIGHT = "clear-night|night|false|cool";
  afterEach(() => { C.on = false; C.el = null; S._text = null; });
  test("paused: the layer not drawn, the theme's own text colours; going on: drawn again, the sky's colours back", () => {
    html().setProperty("--app-header-text-color", "rgb(4, 5, 6)");
    S._prior = { "--app-header-text-color": "rgb(4, 5, 6)" };
    paint({}, NIGHT);
    assert.equal(fake.layer().hidden, false);
    assert.equal(html().getPropertyValue("--app-header-text-color"), "#f2f5f8", "night: light text over the sky");
    C.set(true);
    assert.equal(fake.layer().hidden, true, "not drawn");
    assert.equal(html().getPropertyValue("--app-header-text-color"), "rgb(4, 5, 6)", "the theme's own");
    assert.equal(html().getPropertyValue("--app-header-background-color"), "");
    paint({}, NIGHT);
    assert.equal(fake.layer().hidden, true, "a repaint while paused stays paused");
    assert.equal(html().getPropertyValue("--app-header-text-color"), "rgb(4, 5, 6)");
    assert.equal(html().getPropertyValue("--lovelace-background"), "transparent", "the theme's background stays neutralised");
    C.set(false);
    assert.equal(fake.layer().hidden, false, "drawn again");
    assert.equal(html().getPropertyValue("--app-header-text-color"), "#f2f5f8");
    S._prior = null;
  });
  test("the watched element: covering, then not (its style changed), then gone from the page", () => {
    paint({}, NIGHT);
    const el = vb("url(x)");
    S._live.add("a card");
    try {
      C.el = el;
      C.check();
      assert.equal(C.on, true);
      assert.equal(fake.layer().hidden, true);
      el.style = vb("url(x)", "50%").style;
      C.check();
      assert.equal(C.on, false, "below full opacity: the sky goes on");
      el.style = vb("url(x)").style;
      C.check();
      assert.equal(C.on, true);
      el.isConnected = false;
      C.check();
      assert.equal(C.on, false, "an element no longer on the page covers nothing");
    } finally { S._live.delete("a card"); }
  });
  test("touch() is free while the watched element is on the page; stop() lets the sky go on", () => {
    let looked = 0;
    const find = C.find;
    C.find = () => { looked++; };
    try {
      C.el = vb("url(x)");
      C.touch();
      assert.equal(looked, 0);
      C.el.isConnected = false;
      C.t = Date.now();
      C.touch();
      assert.equal(looked, 0, `at most every ${C.REFIND_MS} ms`);
      C.t = Date.now() - C.REFIND_MS;
      C.touch();
      assert.equal(looked, 1);
      C.el = null;
      C.touch();
      assert.equal(looked, 1, "nothing found before: no looking on every update");
    } finally { C.find = find; }
    paint({}, NIGHT);
    C.on = true;
    C.stop();
    assert.equal(C.on, false);
    assert.equal(fake.layer().hidden, false);
  });
});
