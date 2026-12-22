// The module as a whole: what it registers at load, and the test hook.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ROOT } from "../../dev/build.mjs";
import { T, fake, events, FILE } from "./env.mjs";

test("registers skyfolk-card, the old name as an alias, and one card picker entry (and the today card's)", () => {
  assert.equal(fake.registry.get("skyfolk-card"), T.SkyfolkCard);
  const Alias = fake.registry.get("weather-background");
  assert.equal(Alias, T.SkyfolkLegacyAlias, "the old name stays registered");
  assert.notEqual(Alias, T.SkyfolkCard, "a class can be defined only once: the alias is a subclass");
  assert.ok(Alias.prototype instanceof T.SkyfolkCard);
  const old = new Alias();
  old.setConfig({ entity: "weather.home" });
  old.hass = { states: { "weather.home": { state: "rainy", attributes: { temperature: 7, temperature_unit: "°C" } } } };
  assert.equal(old._sc.condition, "rainy", "the alias renders like the card");
  assert.equal(old.shadowRoot.querySelector(".t").textContent, "Rainy");
  assert.deepEqual(Alias.getStubConfig(), {});
  assert.deepEqual(window.customCards.map(({ getEntitySuggestion, ...c }) => c), [
    { type: "skyfolk-card", name: "Skyfolk", description: window.customCards[0].description, preview: false, documentationURL: "https://github.com/basile-done/skyfolk#configuration" },
    { type: "skyfolk-today-card", name: "Skyfolk: what's on today", description: window.customCards[1].description, preview: false },
  ], "and the \"what's on today\" card's entry (today.test.mjs)");
  assert.ok(window.customCards[0].description.length > 20 && !/\n/.test(window.customCards[0].description), "a one-line description");
});

test("one version: in the source, on the class, in package.json", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert.match(T.VERSION, /^\d+\.\d+\.\d+(-beta\.\d+)?$/); // a pre-release is X.Y.Z-beta.N
  assert.equal(T.SkyfolkCard.version, T.VERSION);
  assert.equal(T.SkyfolkLegacyAlias.version, T.VERSION);
  assert.equal(pkg.version, T.VERSION);
  const src = fs.readFileSync(FILE, "utf8");
  assert.equal(src.match(/const VERSION = "/g).length, 1, "written once");
  assert.equal(src.match(/console\.info\(/g).length, 1, "one console banner");
  assert.match(src, /console\.info\(`\$\{NAMES\.banner\} \$\{VERSION\}\$\{NAMES\.stamp\}`\)/);
  assert.deepEqual([T.names.channel, T.names.banner, T.names.stamp], ["release", "Skyfolk", ""], 'the release banner is "Skyfolk 0.1.0"');
});

describe("selfTestUrl(): the self-test file from the card module's own URL", () => {
  const u = (x) => T.selfTestUrl(x);
  test("a manual install under /local/, with and without ?v=", () => {
    assert.equal(u("http://ha.example.org:8123/local/skyfolk.js?v=7"), "http://ha.example.org:8123/local/skyfolk-selftest.js?v=7");
    assert.equal(u("http://ha.example.org/local/skyfolk.js"), "http://ha.example.org/local/skyfolk-selftest.js");
    assert.equal(u("https://ha.example.org/local/cards/skyfolk.js?v=12"), "https://ha.example.org/local/cards/skyfolk-selftest.js?v=12");
  });
  test("a Marketplace install: its folder and its cache tag", () => {
    assert.equal(u("http://ha.example.org/local/community/skyfolk/skyfolk.js?v=a1b2c3-0.1.0"), "http://ha.example.org/local/community/skyfolk/skyfolk-selftest.js?v=a1b2c3-0.1.0");
    assert.equal(u("http://ha.example.org/hacsfiles/skyfolk/skyfolk.js?hacstag=123456789"), "http://ha.example.org/hacsfiles/skyfolk/skyfolk-selftest.js?hacstag=123456789");
  });
  test("the whole query string is carried over, the hash dropped", () => {
    assert.equal(u("http://ha.example.org/local/skyfolk.js?v=3&x=a%20b#frag"), "http://ha.example.org/local/skyfolk-selftest.js?v=3&x=a%20b");
    assert.equal(u("http://ha.example.org/local/skyfolk.js?"), "http://ha.example.org/local/skyfolk-selftest.js");
  });
  test("the test server and a renamed module file", () => {
    assert.equal(u("http://127.0.0.1:4567/tests/.build/skyfolk.js?v=test"), "http://127.0.0.1:4567/tests/.build/skyfolk-selftest.js?v=test");
    assert.equal(u("http://127.0.0.1:4567/__alt/other-name.js?v=1"), "http://127.0.0.1:4567/__alt/skyfolk-selftest.js?v=1");
  });
  test("the module's own URL resolves to the self-test next to it", () => {
    const want = new URL("skyfolk-selftest.js", T.url).href;
    assert.equal(u(T.url), want);
    assert.ok(fs.existsSync(fileURLToPath(want)), "the test build has the self-test next to the module");
  });
});

test("at load it only adds listeners: HA dialog events, popstate and visibilitychange", () => {
  assert.deepEqual(events.slice(0, 5).sort(), ["dialog-closed", "hass-more-info", "popstate", "show-dialog", "visibilitychange"]);
});

test("the test hook is one frozen export", async () => {
  const mod = await import(pathToFileURL(FILE).href);
  assert.deepEqual(Object.keys(mod), ["__test"]);
  assert.ok(Object.isFrozen(mod.__test));
  assert.equal(mod.__test.SELFTEST_API, 6);
  assert.match(mod.__test.url, /\/skyfolk\.js$/);
  assert.deepEqual({ ...mod.__test.ids }, { LAYER_ID: "skyfolk-layer", SHOW_ID: "skyfolk-show", DECOR_ID: "skyfolk-decor" });
  assert.equal(T.SkyfolkCard.SF, T.SF, "the console handles stay");
  assert.equal(T.SkyfolkCard.SEASONS, T.SEASONS);
});
