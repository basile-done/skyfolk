// ---------------------------------------------------------------- test hook
// For the tests and the self-test only (HA never imports it). Not an API.
export const __test = Object.freeze({
  VERSION, SELFTEST_API, selfTestUrl, showUrl, helperUrl, LOADER, kit, loadShow: (id) => LOADER.load(id), url: import.meta.url, ids: Object.freeze({ LAYER_ID, SHOW_ID, DECOR_ID }), names: NAMES,
  SF, ICONS, LABELS, layersFor,
  PAL, fr, paint, lazyArt, UMBRELLA, SHARED_ART, LOOKS, looks: LOOKS.of, TOOLKIT,
  ancestors, viewRoot, rivalOnView, perches, cardsKey, route, PERCH_TOP, zoneBox, capShape, CAP_H,
  KEEP, keepClear, zoneHits, showRects, keepBelow, keepAbove, scaleGrow, headroom, rigReach, turnsOf, platforms, PLATFORM_ROOM, KEEP_TOL, clearPath,
  CALENDAR, DAY, DATE, solarDate, afterNoon, resolveAll, forcedBeat, parsePick,
  SEASONS, season: (id) => SEASONS.find((s) => s.id === id) || null, makeSeason, defineSeason, factsOf, fromFacts, SHOW_FACTS, seasonOn, seasonFor, dueBeats, takeTurn, TURN, dueOwn, seasonCtx, beatCtx, phaseOk, beatNow, DAY_PHASES,
  parseUrlPreview, urlPreviewRead, urlPreview: () => URLP,
  PUDDLES, PUD, PUD_RAIN, PUD_FRAMES, PUD_PAL, pudArt, pudRate, pudReplay, pudSeen, pudFromHistory, pudLayout, pudStage, pudForced, footsteps,
  SHOW, DECOR, CAPS, DIALOG, ShowRun, SkyfolkCard, SkyfolkLegacyAlias, weatherEntity,
  CONFIG_DEFAULTS, CULTURES, DEFAULT_CULTURES, ROMANIA_REGIONAL_ON, CULTURE_COUNTRY, stubShows, sunOf, culturesOf, preselected, showsProblem, isEveryday,
  EDITOR, editorUrl, editorKit, editorPreview, EDITOR_PICK, SkyfolkEditorShell,
  lazyModule, TODAY, todayKit, todaySource, SkyfolkTodayCard, ownDialog,
});
