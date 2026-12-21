// Skyfolk 0.3.2, calendar file "france": the calendar facts of its holidays, built from src/seasons/ and src/entries/ by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when a card follows this calendar, or names a show it does not know yet, and when the visual editor opens (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const calendar = "france";
export default [
  {"id":"chandeleur-fr","name":"La Chandeleur","date":["fixed",2,2,2,2],"cultures":["france"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"fete-de-la-musique-fr","name":"Fête de la musique","date":["fixed",6,21,6,21],"cultures":["france"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"jour-de-l-an-fr","name":"Jour de l'An","date":["fixed",12,31,1,1],"cultures":["france"],"parts":{"lead":{"days":0},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.8"},
  {"id":"noel-fr","name":"Noël","date":["fixed",12,24,12,25],"cultures":["france"],"parts":{"lead":{"days":2},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.8"},
  {"id":"paques-fr","name":"Pâques","date":["westernEaster",0,2],"cultures":["france"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.8"},
  {"id":"poisson-d-avril-fr","name":"Poisson d'avril","date":["fixed",4,1,4,1],"cultures":["france"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"premier-mai-fr","name":"Le 1er mai","date":["fixed",5,1,5,1],"cultures":["france"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
  {"id":"quatorze-juillet-fr","name":"Le 14 juillet","date":["fixed",7,14,7,14],"cultures":["france"],"parts":{"lead":{"days":1},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.2.6"},
];
