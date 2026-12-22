// ---------------------------------------------------------------- test hook
// For the tests and the self-test only (HA never imports it). Not an API.
export const __test = Object.freeze({
  VERSION, SELFTEST_API, selfTestUrl, showUrl, helperUrl, LOADER, kit, loadShow: (id) => LOADER.load(id), url: import.meta.url, ids: Object.freeze({ LAYER_ID, SHOW_ID, DECOR_ID }), names: NAMES,
  SF, ICONS, LABELS, layersFor, CSS, SKY_CLOUDS, SKY_CLOUD_FADE,
  PAL, fr, paint, lazyArt, UMBRELLA, SHARED_ART, LOOKS, looks: LOOKS.of, TOOLKIT,
  ancestors, viewRoot, rivalOnView, perches, cardsKey, route, PERCH_TOP, zoneBox, capShape, CAP_H,
  KEEP, keepClear, zoneHits, showRects, keepBelow, keepAbove, foldTranslates, axisMoves, scaleGrow, headroom, rigReach, turnsOf, platforms, PLATFORM_ROOM, KEEP_TOL, clearPath,
  CALENDAR, DAY, DATE, solarDate, afterNoon, resolveAll, forcedBeat, parsePick,
  SEASONS, season: (id) => showById(id), SHOW_ALIASES, showId, showIds, showById, makeSeason, defineSeason, factsOf, fromFacts, SHOW_FACTS, addFacts, CALENDARS, calendarUrl, calendarsOf, unknownIds, calendarsArrived, seasonOn, seasonFor, dueBeats, takeTurn, TURN, dueOwn, seasonCtx, beatCtx, phaseOk, beatNow, DAY_PHASES,
  parseUrlPreview, urlPreviewRead, urlPreview: () => URLP,
  PUDDLES, PUD, PUD_RAIN, PUD_FRAMES, PUD_PAL, pudArt, pudRate, pudReplay, pudSeen, pudFromHistory, pudLayout, pudStage, pudForced, footsteps, puddlesOn, skyOn,
  SHOW, DECOR, CAPS, DIALOG, dialogEvent, dialogReset, editDialogOpen, framedPage, ShowRun, SkyfolkCard, SkyfolkLegacyAlias, weatherEntity,
  CONFIG_DEFAULTS, CULTURES, CALENDAR_ORDER, CULTURE_COUNTRY, HOME_COUNTRY, homeFrom, calendarOf, defaultCultures, uncoveredHome, countryName, stubConfig, sunOf, culturesOf, preselected, showsProblem, isEveryday,
  SETTINGS, SHOWS_PARTS, settingsGate, versionsFor, storedVersion, wholeIn, bandsOf, BAND_KEYS, BAND_RANGE, cardSettings, SKY_PERCENT,
  HALVES, holidayKind, parseGroup, groupsOf, followedGroups, groupHas, showsReadable, groupsText, showsCanonical, withShows, showsFollow, showsSet, showsClear, newIn, releaseOf, RELEASE_RE,
  EDITOR, editorUrl, editorKit, editorPreview, editorPicked, EDITOR_PICK, SkyfolkEditorShell,
  lazyModule, TODAY, todayKit, todaySource, SkyfolkTodayCard, SkyfolkTodayPointer, ownDialog,
  ROOM_DOMAINS, dashboardRooms, dashboardConfig, SkyfolkDashboard, inSuggestion,
  ABOUT, aboutUrl,
  BACKGROUND_TYPES, TODAY_TYPE, HA_CARD_KEYS, viewCards, dashTarget, viewFromUrl, resetSettings, lovelaceOf, pageLovelace, dashReadOnly, VIEW_WALK,
  NO_PAINT, bgPaints, bgTextCovers, fullOpacity, viewHasBackground, bgCovers, viewBgRoot, viewBgEl, pageViewBackground, VIEW_BG, VIEW_COVER,
});
