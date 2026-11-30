// ---------------------------------------------------------------- test hook
// For the unit tests (tests/unit, plain Node), the browser tests and the live
// self-test only: references to the internals, nothing new is computed.
// Home Assistant loads this file as a module resource and never imports it,
// so the export changes nothing there. Not an API: names may change.
// A season's own internals: __test.season(id).internals.
export const __test = Object.freeze({
  VERSION, SELFTEST_API, selfTestUrl, showUrl, LOADER, kit, loadShow: (id) => LOADER.load(id), url: import.meta.url, ids: Object.freeze({ LAYER_ID, SHOW_ID, DECOR_ID }), names: NAMES,
  SF, ICONS, LABELS, layersFor,
  PAL, fr, paint, lazyArt, UMBRELLA, SHARED_ART, LOOKS, looks: LOOKS.of, TOOLKIT,
  ancestors, viewRoot, rivalOnView, perches, cardsKey, route, PERCH_TOP, zoneBox, capShape, CAP_H,
  KEEP, keepClear, zoneHits, showRects, keepBelow, headroom, platforms, PLATFORM_ROOM, KEEP_TOL, clearPath,
  CALENDAR, DAY, DATE, resolveDate, forcedBeat, parsePick,
  SEASONS, season: (id) => SEASONS.find((s) => s.id === id) || null, makeSeason, defineSeason, factsOf, fromFacts, SHOW_FACTS, seasonOn, seasonFor, seasonCtx, beatCtx, phaseOk,
  parseUrlPreview, urlPreviewRead, urlPreview: () => URLP,
  SHOW, DECOR, CAPS, DIALOG, ShowRun, SkyfolkCard, SkyfolkLegacyAlias, weatherEntity,
});
