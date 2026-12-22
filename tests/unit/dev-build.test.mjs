// The dev build (npm run build:dev, dist-dev/): the same code as the release
// build with its own page names (core/01-names.js), so both can load on one
// page. Both modules are imported here into one fake page (env.mjs).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { aboutFiles, build, devText, gitStamp, seasonFiles, helperFiles, ROOT, SELFTEST, DEV_OUT, DEV_SELFTEST, TEST_STAMP } from "../../dev/build.mjs";
import { T, fake, BUILDS } from "./env.mjs";

// The release module is loaded by env.mjs; now the dev build, on the same page.
const banners = [];
const info = console.info;
console.info = (...a) => banners.push(a.join(" "));
let D;
try {
  D = (await import(pathToFileURL(BUILDS.dev).href)).__test;
} finally {
  console.info = info;
}

// The names a build puts on the page (from its table), as a flat list.
const pageNames = (n) => [n.tag, n.alias, n.layer, `${n.layer}-style`, n.show, n.decor, n.keyframes, n.glow, n.capMask, n.selfTestFile, n.selfTestGlobal, n.selfTestPanel, n.selfTestPill, n.title, n.editorTag, n.editorFile, n.editorForm, n.editorList, n.todayTag, n.todayFile, n.todayTitle].filter(Boolean);
// A build's text without the names table itself (which holds both channels).
const code = (s) => s.replace(/const CHANNELS = \{[\s\S]*?\n\};\n/, "");

describe("dev build", () => {
  test("both builds load in one page: no registration error, three cards, two editor shells and a today card each, four picker entries, a dashboard each", () => {
    assert.equal(fake.registry.get("skyfolk-card"), T.SkyfolkCard);
    assert.equal(fake.registry.get("weather-background"), T.SkyfolkLegacyAlias, "the alias stays the release card's");
    assert.equal(fake.registry.get("skyfolk-card-dev"), D.SkyfolkCard);
    assert.notEqual(D.SkyfolkCard, T.SkyfolkCard);
    assert.equal(fake.registry.get("skyfolk-card-editor"), T.SkyfolkEditorShell);
    assert.equal(fake.registry.get("skyfolk-card-dev-editor"), D.SkyfolkEditorShell);
    assert.equal(fake.registry.get("skyfolk-today-card"), T.SkyfolkTodayCard);
    assert.equal(fake.registry.get("skyfolk-today-card-dev"), D.SkyfolkTodayCard);
    assert.equal(fake.registry.get("skyfolk-today-card-editor"), T.SkyfolkTodayPointer);
    assert.equal(fake.registry.get("skyfolk-today-card-dev-editor"), D.SkyfolkTodayPointer);
    assert.equal(fake.registry.get("ll-strategy-dashboard-skyfolk"), T.SkyfolkDashboard);
    assert.equal(fake.registry.get("ll-strategy-dashboard-skyfolk-dev"), D.SkyfolkDashboard);
    assert.deepEqual(window.customStrategies.map((s) => s.type), ["skyfolk", "skyfolk-dev"]);
    assert.equal(fake.registry.size, 11, "the dev build registers no alias");
    assert.deepEqual(window.customCards.map((c) => [c.type, c.name, c.preview]), [["skyfolk-card", "Skyfolk", false], ["skyfolk-today-card", "Skyfolk: what's on today", false], ["skyfolk-card-dev", "Skyfolk (dev)", false], ["skyfolk-today-card-dev", "Skyfolk (dev): what's on today", false]]);
    for (const c of window.customCards) assert.ok(c.description.length > 20 && !/\n/.test(c.description), c.type);
  });

  test("the dev names: card type, ids, globals, self-test file, notice", () => {
    const n = D.names;
    assert.equal(n.channel, "dev");
    assert.equal(n.tag, "skyfolk-card-dev");
    assert.equal(n.alias, null);
    assert.deepEqual({ ...D.ids }, { LAYER_ID: "skyfolk-dev-layer", SHOW_ID: "skyfolk-dev-show", DECOR_ID: "skyfolk-dev-decor" });
    assert.equal(n.selfTestGlobal, "skyfolkDevSelfTest");
    assert.equal(n.selfTestFile, "skyfolk-dev-selftest.js");
    assert.equal(n.off, "Skyfolk (dev) is off: this view also has the release card");
    assert.deepEqual(n.rivals, ["skyfolk-card", "weather-background"]);
    assert.deepEqual(T.names.rivals, [], "the release card refuses nothing");
  });

  test("no page name is shared between the two builds", () => {
    const rel = pageNames(T.names), dev = pageNames(D.names);
    for (const x of dev) assert.ok(!rel.includes(x), `shared: ${x}`);
    // and no dev id is matched by a release id prefix selector, or the other way
    for (const k of ["layer", "show", "decor"]) assert.notEqual(T.names[k], D.names[k]);
  });

  test("both sky layers coexist, each with its own CSS keyframes", () => {
    const paint = (M) => M.SkyfolkCard.prototype._paint.call({ _connected: true, _config: { entity: "weather.test" } }, "snowy|night|false|freezing");
    paint(T);
    paint(D);
    const rel = fake.doc.getElementById("skyfolk-layer"), dev = fake.doc.getElementById("skyfolk-dev-layer");
    assert.ok(rel && dev && rel !== dev);
    const css = (id) => fake.doc.getElementById(`${id}-style`).textContent;
    assert.match(css("skyfolk-dev-layer"), /@keyframes sf-dev-snow\{/);
    assert.match(css("skyfolk-dev-layer"), /#skyfolk-dev-layer \.snow\{/);
    assert.doesNotMatch(css("skyfolk-dev-layer"), /@keyframes sf-snow\{|animation:sf-(?!dev-)/);
    assert.match(css("skyfolk-layer"), /@keyframes sf-snow\{/);
    assert.doesNotMatch(css("skyfolk-layer"), /sf-dev-|skyfolk-dev-/);
  });

  test("a build leaving the page leaves the variables on <html> to the other build's sky", () => {
    // Its own state: both builds paint a night sky (which also sets the text colours on <html>).
    const paint = (M) => M.SkyfolkCard.prototype._paint.call({ _connected: true, _config: { entity: "weather.test" } }, "clear-night|night|false|cool");
    paint(T);
    paint(D);
    const st = fake.doc.documentElement.style;
    assert.ok(fake.doc.getElementById("skyfolk-layer") && fake.doc.getElementById("skyfolk-dev-layer"));
    assert.equal(st.getPropertyValue("--app-header-text-color"), "#f2f5f8");
    assert.equal(st.getPropertyValue("--lovelace-background"), "transparent");
    D.SkyfolkCard._remove();
    assert.equal(fake.doc.getElementById("skyfolk-dev-layer"), null);
    assert.equal(st.getPropertyValue("--lovelace-background"), "transparent", "the release sky still needs it");
    assert.equal(st.getPropertyValue("--app-header-text-color"), "#f2f5f8", "night text colours stay");
    T.SkyfolkCard._remove();
    assert.equal(st.getPropertyValue("--lovelace-background"), "");
    assert.equal(st.getPropertyValue("--app-header-text-color"), "");
  });

  test("the console banner: Skyfolk dev <version><stamp>; the test build's stamp is fixed", () => {
    assert.equal(banners.length, 1);
    assert.equal(banners[0], `Skyfolk dev ${D.VERSION}${D.names.stamp}`);
    assert.match(banners[0], /^Skyfolk dev \d+\.\d+\.\d+(-beta\.\d+)?\+test$/);
    assert.equal(D.names.stamp, TEST_STAMP, "the test builds do not depend on git");
    assert.match(devText(build(), "+unknown"), /const BUILD_STAMP = "\+unknown";\n/);
  });

  test("gitStamp(): +<short commit>, -dirty with uncommitted changes, +unknown without git", () => {
    assert.match(gitStamp(), /^\+([0-9a-f]{4,}(-dirty)?|unknown)$/);
  });

  test("the dev build's warnings and errors carry its banner name", () => {
    assert.equal(D.names.log, "Skyfolk dev");
    assert.equal(T.names.log, "skyfolk");
    assert.throws(() => new D.SkyfolkCard().setConfig({ entity: 3 }), /^Error: Skyfolk dev: 'entity' must be/);
    assert.throws(() => new T.SkyfolkCard().setConfig({ entity: 3 }), /^Error: skyfolk: 'entity' must be/);
    assert.throws(() => D.makeSeason({ id: "Bad Id", date: D.DATE.fixed(1, 1), play() {} }), /^Error: Skyfolk dev: bad season id/);
  });

  test("the dev text is the release text with two lines swapped (and a first comment)", () => {
    const rel = build(), dev = build({ dev: true, stamp: "+abc1234-dirty" });
    const body = dev.split("\n").slice(2).join("\n");
    assert.equal(body.replace('const CHANNEL = "dev";', 'const CHANNEL = "release";').replace('const BUILD_STAMP = "+abc1234-dirty";', 'const BUILD_STAMP = "";'), rel);
    assert.match(dev, /^\/\/ Skyfolk dev build\+abc1234-dirty: card type custom:skyfolk-card-dev/);
    assert.equal(build({ dev: true, stamp: "+x" }), build({ dev: true, stamp: "+x" }), "deterministic");
  });

  test("no page name is written outside the names table (in either build)", () => {
    for (const [name, text] of [["release", build()], ["dev", build({ dev: true, stamp: "+x" })]]) {
      const c = code(text);
      assert.doesNotMatch(c, /["'`]skyfolk-(layer|show|decor|card|card-dev)["'`]|["'`]weather-background["'`]/, `${name}: an element name or id outside NAMES`);
      assert.doesNotMatch(c, /@keyframes sf-|animation:sf-|wbs-glow|sf-cap-/, `${name}: a keyframe or mask name outside NAMES`);
      assert.doesNotMatch(c, /window\.skyfolk(Dev)?SelfTest\s*=|["'`]skyfolk(-dev)?-selftest\.js["'`]/, `${name}: a self-test name outside NAMES`);
      assert.doesNotMatch(c, /customElements\.define\("/, `${name}: a literal element name`);
    }
  });

  test("the dev self-test: its own file next to the dev card, a copy of the shipped one", () => {
    assert.equal(D.selfTestUrl("http://ha.example.org/local/skyfolk-dev/skyfolk-dev.js?v=12"), "http://ha.example.org/local/skyfolk-dev/skyfolk-dev-selftest.js?v=12");
    assert.equal(T.selfTestUrl("http://ha.example.org/local/skyfolk-dev/skyfolk-dev.js?v=12"), "http://ha.example.org/local/skyfolk-dev/skyfolk-selftest.js?v=12");
    const next = path.join(path.dirname(BUILDS.dev), "skyfolk-dev-selftest.js");
    assert.equal(fs.readFileSync(next, "utf8"), fs.readFileSync(SELFTEST, "utf8").replace(/\r\n/g, "\n").replace(/\s+$/, "") + "\n");
    const st = fs.readFileSync(SELFTEST, "utf8");
    assert.doesNotMatch(st.replace(/const RELEASE = .*\n/, ""), /["'`]skyfolk-(layer|show|decor)["'`]|sf-selftest-(panel|pill)["'`]|\[id\^="skyfolk/, "the self-test takes its page names from the card");
  });

  test("dist-dev/ stays out of git, the release and the Marketplace", () => {
    assert.equal(path.relative(ROOT, DEV_OUT).split(path.sep)[0], "dist-dev");
    assert.equal(path.relative(ROOT, DEV_SELFTEST).split(path.sep)[0], "dist-dev");
    assert.match(fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8"), /^dist-dev\/$/m);
    const wf = fs.readFileSync(path.join(ROOT, ".github/workflows/release.yml"), "utf8");
    assert.doesNotMatch(wf, /dist-dev/);
    assert.match(wf, / dist\/\*\.js\n/, "the release attaches every shipped file of dist/");
    assert.match(wf, /dist\/\*\.js is exactly the build's files and the self-test/, "after checking that list against the build");
    assert.match(wf, /^ +dist\/\*\.js \\\n +skyfolk\.zip\n/m, "the release attaches skyfolk.zip beside the flat files, which stay");
    assert.match(wf, /zip -X -D -j -9 skyfolk\.zip dist\/\*\.js\n/, "skyfolk.zip holds every dist/*.js file at its root, no folder entries");
    const pack = wf.indexOf("zip -X -D -j"), check = wf.indexOf("skyfolk.zip holds exactly the build's files and the self-test"), create = wf.indexOf("gh release create");
    assert.ok(pack > 0 && pack < check && check < create, "the ZIP is packed, then checked against the build, then attached");
    assert.match(wf.slice(check, create), /buildFiles\(\)[\s\S]*skyfolk-selftest\.js[\s\S]*unzip", \["-p"[\s\S]*dist\/\$\{f\}/, "the check compares the ZIP's names with the build's and its bytes with dist/");
    const hacs = JSON.parse(fs.readFileSync(path.join(ROOT, "hacs.json"), "utf8"));
    assert.ok(!("filename" in hacs) && !hacs.content_in_root, "the Marketplace looks only in releases and dist/");
    if (process.env.SF_SKIP_BUILT_CHECK === "1") return; // dist/ is not rebuilt in a holiday branch: its file names are the reviewer's check
    assert.deepEqual(fs.readdirSync(path.join(ROOT, "dist")).filter((f) => f.endsWith(".js")).sort(), ["skyfolk-selftest.js", "skyfolk-editor.js", "skyfolk-today.js", ...seasonFiles().map((s) => `skyfolk-show-${s.id}.js`), ...helperFiles().map((h) => `skyfolk-helpers-${h.family}.js`), ...aboutFiles().map((a) => `skyfolk-about-${a.id}.js`), ...Object.keys(T.CULTURES).map((c) => `skyfolk-calendar-${c}.js`), "skyfolk.js"].sort());
  });

  test("rivalOnView(): a release card in the same view, through shadow roots; not one in another view", () => {
    // minimal element trees: { localName, children, shadow }
    const el = (localName, children = [], shadow) => {
      const n = { localName, nodeType: 1, children, parentNode: null, host: null, shadowRoot: null };
      if (shadow) { n.shadowRoot = { nodeType: 11, host: n, children: shadow }; for (const c of shadow) c.parentNode = n.shadowRoot; }
      for (const c of children) c.parentNode = n;
      const kids = (p) => { for (let i = 0; i < p.children.length; i++) { p.children[i].previousElementSibling = p.children[i - 1] || null; } p.lastElementChild = p.children[p.children.length - 1] || null; };
      kids(n);
      if (n.shadowRoot) kids(n.shadowRoot);
      return n;
    };
    const devCard = el("skyfolk-card-dev"), relCard = el("skyfolk-card");
    const viewWith = (...cards) => el("hui-view", [], [el("hui-sections-view", [], cards.map((c) => el("hui-card", [c])))]);
    const v1 = viewWith(devCard, relCard);
    assert.equal(D.viewRoot(devCard), v1);
    assert.equal(D.rivalOnView(devCard), true);
    const dev2 = el("skyfolk-card-dev"), v2 = viewWith(dev2, el("hui-tile-card", [], [el("ha-card")]));
    el("hui-root", [v1, v2]); // two views side by side: only the card's own view counts
    assert.equal(D.rivalOnView(dev2), false);
    const old = el("weather-background"), dev3 = el("skyfolk-card-dev");
    viewWith(dev3, old);
    assert.equal(D.rivalOnView(dev3), true, "the old name counts too");
    assert.equal(T.rivalOnView(relCard), false, "the release card never refuses");
  });

  test("viewRoot(): outside a dashboard view (the card editor's preview), the document body, so the whole page is searched", () => {
    const node = (localName, parentNode = null) => ({ localName, nodeType: 1, parentNode, host: null });
    const preview = node("skyfolk-card-dev", node("hui-card-preview", node("ha-dialog", node("home-assistant"))));
    assert.equal(D.viewRoot(preview), fake.doc.body);
    assert.equal(D.viewRoot(node("skyfolk-card-dev")), fake.doc.body, "a card attached nowhere");
    const panel = node("hui-panel-view");
    assert.equal(D.viewRoot(node("skyfolk-card-dev", panel)), panel, "no hui-view: the nearest *-view ancestor");
    // rivalOnView() then walks the body: a release card anywhere on the page counts
    const rel = { localName: "skyfolk-card", nodeType: 1, shadowRoot: null, lastElementChild: null, previousElementSibling: null };
    const body = fake.doc.body, keep = body.lastElementChild;
    try {
      body.lastElementChild = rel;
      assert.equal(D.rivalOnView(preview), true);
      body.lastElementChild = null;
      assert.equal(D.rivalOnView(preview), false);
    } finally {
      body.lastElementChild = keep;
    }
  });
});
