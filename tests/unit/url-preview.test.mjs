// Preview from the page address (?sf_preview=… or #sf_preview=…): the pure
// parser, what is remembered across addresses without the parameter, and the
// precedence URL > setPreview() > YAML preview / seasonal_preview.
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import { T, card, hass } from "./env.mjs";

const P = (search, hash = "") => T.parseUrlPreview(search, hash);
const at = (search, hash = "") => { globalThis.location = { search, hash }; return T.urlPreviewRead(); };
const reset = () => { at("?sf_preview=off"); at(""); };

describe("parseUrlPreview", () => {
  test("no parameter: null (nothing to change)", () => {
    assert.equal(P(""), null);
    assert.equal(P("?mode=inner&edit=1", "#x"), null);
    assert.equal(P(undefined, undefined), null);
  });

  test("tokens in any order are classified", () => {
    const want = { season: "paste-ro:day:1", overrides: { condition: "snowy", phase: "night", temperature: -5 }, force: false };
    for (const v of ["paste-ro:day:1,snowy,night,-5", "-5,night,snowy,paste-ro:day:1", " Night , SNOWY,,-5 ,paste-ro:day:1 "]) {
      const r = P(`?sf_preview=${encodeURIComponent(v)}`);
      assert.deepEqual({ season: r.season, overrides: r.overrides, force: r.force }, want, v);
      assert.deepEqual(r.unknown, []);
    }
    assert.equal(P("?sf_preview=paste-ro:day:1,snowy,night,-5").label, "paste-ro:day:1 · snowy · night · -5°");
  });

  test("every kind: conditions with hyphens, bands, phases, dates, force", () => {
    const r = P("?sf_preview=clear-night,freezing,dusk,2026-12-24,force,craciun-ro");
    assert.deepEqual(r.overrides, { condition: "clear-night", band: "freezing", phase: "dusk", date: "2026-12-24" });
    assert.equal(r.season, "craciun-ro");
    assert.equal(r.force, true);
    assert.equal(r.label, "craciun-ro · clear-night · dusk · freezing · 2026-12-24 · force");
    for (const c of Object.keys(T.SF.FAMILY)) assert.equal(P(`?sf_preview=${c}`).overrides.condition, c);
    for (const ph of ["night", "dawn", "morning", "afternoon", "dusk"]) assert.equal(P(`?sf_preview=${ph}`).overrides.phase, ph);
    for (const b of T.SF.ORDER) assert.equal(P(`?sf_preview=${b}`).overrides.band, b);
  });

  test("season specs: id, id:part, id:part:index; bad ones are unknown", () => {
    assert.equal(P("?sf_preview=craciun-ro:lead").season, "craciun-ro:lead");
    assert.equal(P("?sf_preview=craciun-ro:after:1").season, "craciun-ro:after:1");
    for (const bad of ["easter", "craciun-ro:soon", "craciun-ro:day:x", "craciun-ro:day:-1", "craciun-ro:day:", "craciun-ro:day:1:2"]) {
      const r = P(`?sf_preview=${bad}`);
      assert.equal(r.season, null, bad);
      assert.deepEqual(r.unknown, [bad]);
    }
  });

  test("at most one season (and one of each kind): later ones are listed as unknown", () => {
    const r = P("?sf_preview=craciun-ro,paste-ro,snowy,rainy");
    assert.equal(r.season, "craciun-ro");
    assert.equal(r.overrides.condition, "snowy");
    assert.deepEqual(r.unknown, ["paste-ro", "rainy"]);
  });

  test("numbers: negatives, decimals, a plus sign, a trailing degree sign", () => {
    for (const [v, n] of [["-5", -5], ["0", 0], ["21.5", 21.5], ["-0.5", -0.5], ["+3", 3], [".5", 0.5], ["7°", 7]]) assert.equal(P(`?sf_preview=${encodeURIComponent(v)}`).overrides.temperature, n, v);
    assert.deepEqual(P("?sf_preview=1e3,--5,5-").unknown, ["1e3", "--5", "5-"]);
  });

  test("dates: real calendar dates only, normalised to YYYY-MM-DD", () => {
    assert.equal(P("?sf_preview=2027-4-5").overrides.date, "2027-04-05");
    assert.deepEqual(P("?sf_preview=2026-02-30,2026-13-01").unknown, ["2026-02-30", "2026-13-01"]);
  });

  test("separate parameters, also mixed with sf_preview (sf_preview wins)", () => {
    const r = P("?sf_season=paste-ro:day&sf_weather=snowy&sf_phase=night&sf_band=cold&sf_temp=-2.5&sf_date=2027-05-02&sf_motion=force");
    assert.equal(r.season, "paste-ro:day");
    assert.deepEqual(r.overrides, { condition: "snowy", phase: "night", band: "cold", temperature: -2.5, date: "2027-05-02" });
    assert.equal(r.force, true);
    const m = P("?sf_preview=rainy&sf_weather=snowy&sf_phase=snowy");
    assert.equal(m.overrides.condition, "rainy");
    assert.deepEqual(m.unknown, ["sf_weather=snowy", "sf_phase=snowy"]);
  });

  test("query or hash; the hash wins key by key; a hash route with its own query", () => {
    assert.equal(P("", "#sf_preview=snowy").overrides.condition, "snowy");
    assert.equal(P("", "#/home?sf_preview=snowy").overrides.condition, "snowy");
    assert.equal(P("?sf_preview=rainy", "#sf_preview=snowy").overrides.condition, "snowy");
    const r = P("?sf_preview=rainy", "#sf_phase=dusk");
    assert.deepEqual(r.overrides, { condition: "rainy", phase: "dusk" });
  });

  test("rising: the token, its 0 and 1 forms, sf_rising, bad values", () => {
    assert.deepEqual(P("?sf_preview=night,rising").overrides, { phase: "night", rising: true });
    assert.equal(P("?sf_preview=rising:1").overrides.rising, true);
    assert.equal(P("?sf_preview=RISING:0").overrides.rising, false);
    assert.equal(P("?sf_preview=rising:0").label, "rising 0");
    assert.equal(P("?sf_preview=night,rising").label, "night · rising");
    assert.equal(P("?sf_rising=1").overrides.rising, true);
    assert.equal(P("", "#sf_rising=0").overrides.rising, false);
    assert.equal(P("?sf_preview=rising&sf_rising=0").overrides.rising, true, "sf_preview wins");
    for (const bad of ["rising:2", "rising:", "rising:true"]) assert.deepEqual(P(`?sf_preview=${bad}`).unknown, [bad], bad);
    assert.deepEqual(P("?sf_rising=yes").unknown, ["sf_rising=yes"]);
  });

  test("noon: the token, its 0 and 1 forms, sf_noon, bad values", () => {
    assert.deepEqual(P("?sf_preview=afternoon,noon").overrides, { phase: "afternoon", noon: true });
    assert.equal(P("?sf_preview=noon:1").overrides.noon, true);
    assert.equal(P("?sf_preview=NOON:0").overrides.noon, false);
    assert.equal(P("?sf_preview=noon:0").label, "noon 0");
    assert.equal(P("?sf_preview=afternoon,noon").label, "afternoon · noon");
    assert.equal(P("?sf_noon=1").overrides.noon, true);
    assert.equal(P("", "#sf_noon=0").overrides.noon, false);
    assert.equal(P("?sf_preview=noon&sf_noon=0").overrides.noon, true, "sf_preview wins");
    for (const bad of ["noon:2", "noon:", "noon:true", "noons"]) assert.deepEqual(P(`?sf_preview=${bad}`).unknown, [bad], bad);
    assert.deepEqual(P("?sf_noon=yes").unknown, ["sf_noon=yes"]);
  });

  test("last: the phase the date ends in, the token and sf_last, bad values", () => {
    for (const v of ["night", "dusk", "afternoon"]) {
      assert.deepEqual(P(`?sf_preview=dusk,last:${v}`).overrides, { phase: "dusk", last_phase: v });
      assert.equal(P("", `#sf_last=${v}`).overrides.last_phase, v);
    }
    assert.equal(P("?sf_preview=dusk,last:dusk").label, "dusk · last dusk");
    for (const bad of ["last", "last:", "last:dawn", "last:1"]) assert.deepEqual(P(`?sf_preview=${bad}`).unknown, [bad], bad);
    assert.deepEqual(P("?sf_last=morning").unknown, ["sf_last=morning"]);
  });
  test("noon reaches the card and the shows' context", () => {
    const el = card({}, hass("sunny", { temperature: 20 }));
    at("?sf_preview=afternoon,noon");
    el.hass = el._hass;
    assert.deepEqual([el._sc.phase, el._sc.noon, T.seasonCtx(el).noon], ["afternoon", true, true]);
    at("?sf_preview=afternoon,noon:0");
    el.hass = el._hass;
    assert.equal(T.seasonCtx(el).noon, false);
    at("?sf_preview=afternoon");
    el.hass = el._hass;
    assert.equal(T.seasonCtx(el).noon, null, "a forced phase alone: unknown");
    reset();
  });

  test("rising reaches the card: night + rising is the small hours", () => {
    const el = card({}, hass("clear-night", { temperature: 10 }));
    at("?sf_preview=night,rising");
    el.hass = el._hass;
    assert.deepEqual([el._sc.phase, el._sc.rising], ["night", true]);
    at("?sf_preview=night,rising:0");
    el.hass = el._hass;
    assert.deepEqual([el._sc.phase, el._sc.rising], ["night", false]);
    reset();
  });

  test("off alone clears; off with other tokens is unknown", () => {
    assert.equal(P("?sf_preview=off").off, true);
    assert.equal(P("?sf_preview=OFF").off, true);
    const r = P("?sf_preview=off,snowy");
    assert.equal(r.off, false);
    assert.deepEqual(r.unknown, ["off"]);
  });

  test("sf_selftest present: the self-test owns the page", () => {
    const r = P("?sf_selftest=1&sf_season=craciun-ro&sf_preview=snowy");
    assert.equal(r.selftest, true);
    assert.equal(r.season, null);
    assert.deepEqual(r.overrides, {});
  });

  test("malformed input never throws", () => {
    for (const s of ["?sf_preview=%E0%A4%A", "?sf_preview=", "?sf_preview=,,,", "?sf_preview=" + "x".repeat(5000), "?sf_preview=:::,-,.,°", "?sf_temp=&sf_date=2026-99-99"]) {
      assert.doesNotThrow(() => P(s, "#sf_preview=%%%"), s);
    }
    assert.doesNotThrow(() => T.parseUrlPreview({ toString() { throw new Error("x"); } }, null));
    assert.equal(P("?sf_preview=").label, "");
  });
});

describe("remembered for the page (module variable, nothing stored)", () => {
  afterEach(reset);

  test("set from the address, kept when the parameter goes, cleared by off", () => {
    assert.equal(at("?sf_preview=snowy,night"), true);
    assert.equal(T.urlPreview().label, "snowy · night");
    assert.equal(at("?sf_preview=snowy,night"), false, "same address: no change");
    assert.equal(at(""), false, "an address without it keeps it");
    assert.equal(T.urlPreview().label, "snowy · night");
    assert.equal(at("", "#sf_preview=off"), true);
    assert.equal(T.urlPreview(), null);
  });

  test("an address with only unknown tokens forces nothing; sf_selftest clears", () => {
    at("?sf_preview=snowy");
    at("?sf_preview=nonsense");
    assert.equal(T.urlPreview(), null);
    at("?sf_preview=snowy");
    at("?sf_selftest=1&sf_season=craciun-ro");
    assert.equal(T.urlPreview(), null);
  });

  test("unknown tokens are warned about once per list", () => {
    const seen = [], warn = console.warn;
    console.warn = (m) => seen.push(m);
    try {
      at("?sf_preview=snowy,bogus");
      at("?sf_preview=rainy,bogus");
      at("?sf_preview=rainy,bogus2");
    } finally { console.warn = warn; }
    assert.equal(seen.length, 2);
    assert.match(seen[0], /sf_preview ignored: bogus/);
  });
});

describe("precedence: URL > setPreview() > YAML", () => {
  afterEach(reset);

  test("URL keys win over setPreview, setPreview over YAML; other keys still come through", () => {
    const el = card({ preview: { condition: "rainy", phase: "dawn", band: "hot" } }, hass("sunny", { temperature: 10 }));
    assert.equal(el._sc.condition, "rainy");
    el.setPreview({ condition: "fog", phase: "dusk" });
    assert.deepEqual([el._sc.condition, el._sc.phase, el._sc.band], ["fog", "dusk", "cool"], "setPreview replaces the YAML block");
    at("?sf_preview=snowy");
    el.hass = el._hass;
    assert.deepEqual([el._sc.condition, el._sc.phase], ["snowy", "dusk"]);
    el.clearPreview();
    assert.deepEqual([el._sc.condition, el._sc.phase, el._sc.band], ["snowy", "dawn", "hot"]);
    at("?sf_preview=off");
    el.hass = el._hass;
    assert.equal(el._sc.condition, "rainy");
  });

  test("the URL season wins over seasonal_preview; an explicit playSeasonal id over both", () => {
    const el = card({ seasonal_preview: "craciun-ro:day:1" }, hass("sunny", { temperature: 10 }));
    assert.equal(T.seasonFor(el).id, "craciun-ro");
    at("?sf_preview=paste-ro:day:0");
    assert.deepEqual([T.seasonFor(el).id, T.seasonFor(el).part], ["paste-ro", "day"]);
    assert.equal(T.seasonFor(el, "snowman").id, "snowman");
  });

  test("a URL date picks the season by the calendar; with a season spec the spec wins", () => {
    const el = card({}, hass("sunny", { temperature: 10 }));
    at("?sf_preview=2026-12-25");
    assert.equal(T.seasonFor(el).id, "craciun-ro");
    at("?sf_preview=2026-12-25,paste-ro");
    assert.equal(T.seasonFor(el).id, "paste-ro");
  });

  test("the strip tag names the URL spec; force overrides reduced motion only while set", () => {
    const el = card({}, hass("sunny", { temperature: 10 }));
    const tag = el.shadowRoot.querySelector(".p");
    assert.equal(tag.hidden, true);
    at("?sf_preview=paste-ro:day:1,snowy,night,-5");
    el.hass = el._hass;
    assert.deepEqual([tag.hidden, tag.textContent], [false, "PREVIEW paste-ro:day:1 · snowy · night · -5°"]);
    at("?sf_preview=off");
    el.setPreview({ condition: "fog" });
    assert.deepEqual([tag.hidden, tag.textContent], [false, "preview"]);
    const mm = globalThis.window.matchMedia;
    globalThis.window.matchMedia = () => ({ matches: true });
    try {
      assert.equal(T.SHOW.reduced(), true);
      at("?sf_preview=force");
      assert.equal(T.SHOW.reduced(), false);
      at("?sf_preview=off");
      assert.equal(T.SHOW.reduced(), true);
    } finally { globalThis.window.matchMedia = mm; }
  });
});

describe("the sky token (sky:0, sky:1, sf_sky)", () => {
  afterEach(reset);
  test("parsed like rising and noon, labelled sky 0 or sky 1", () => {
    assert.deepEqual(P("?sf_preview=sky:0").overrides, { sky: false });
    assert.deepEqual(P("#sf_preview=snowy,sky:1").overrides, { condition: "snowy", sky: true });
    assert.equal(P("?sf_preview=sky").overrides.sky, true);
    assert.equal(P("?sf_preview=sky:0").label, "sky 0");
    assert.equal(P("?sf_preview=snowy,sky:1").label, "snowy · sky 1");
    assert.equal(P("?sf_sky=0").overrides.sky, false);
    assert.equal(P("", "#sf_sky=1").overrides.sky, true);
    assert.equal(P("?sf_preview=sky:1&sf_sky=0").overrides.sky, true, "sf_preview wins");
    for (const bad of ["sky:2", "sky:", "sky:true", "skies"]) assert.deepEqual(P(`?sf_preview=${bad}`).unknown, [bad], bad);
    assert.deepEqual(P("?sf_sky=off").unknown, ["sf_sky=off"]);
  });
  test("the address wins over the option, both ways; the strip shows the PREVIEW tag", () => {
    const off = card({ sky: false }, hass("sunny", { temperature: 10 })), on = card({}, hass("sunny", { temperature: 10 }));
    at("?sf_preview=sky:1");
    assert.equal(T.skyOn(off), true);
    off.hass = off._hass;
    const tag = off.shadowRoot.querySelector(".p");
    assert.deepEqual([tag.hidden, tag.textContent], [false, "PREVIEW sky 1"]);
    at("?sf_preview=sky:0");
    assert.equal(T.skyOn(on), false);
    assert.equal(T.puddlesOn(on), false, "the puddles follow the forced sky");
    at("?sf_preview=off");
    assert.deepEqual([T.skyOn(on), T.skyOn(off)], [true, false]);
  });
});
