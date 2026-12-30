// Skyfolk 0.3.5, calendar file "uk": the calendar facts of its holidays, built from src/seasons/ and src/entries/ by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when a card follows this calendar, or names a show it does not know yet, and when the visual editor opens (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const calendar = "uk";
export default [
  {"id":"braemar-gathering-gb","name":"Braemar Gathering","date":["nthWeekday",9,6,1,1],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{"phases":["morning","afternoon"]},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Scotland"],"since":"0.3.4"},
  {"id":"calennig-gb","name":"Calennig","date":["fixed",1,1,1,1],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{"phases":["dawn","morning"]},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Wales"],"since":"0.3.4"},
  {"id":"christmas-gb","name":"Christmas (United Kingdom)","date":["fixed",12,24,12,26],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.4"},
  {"id":"easter-gb","name":"Easter (United Kingdom)","date":["westernEaster",0,2],"cultures":["uk"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.4"},
  {"id":"edinburgh-fringe-gb","name":"Edinburgh Fringe","date":["weekdayOnOrAfter",8,1,5,25,0],"cultures":["uk"],"parts":{"lead":{"days":2},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["Scotland"],"since":"0.3.6"},
  {"id":"halloween-gb","name":"Halloween (United Kingdom)","date":["fixed",10,31,10,31],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Scotland"],"since":"0.3.4"},
  {"id":"hogmanay-gb","name":"Hogmanay","date":["fixed",12,31,1,2],"cultures":["uk"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Scotland"],"since":"0.3.4"},
  {"id":"horn-dance-gb","name":"Abbots Bromley Horn Dance","date":["weekdayOnOrAfter",9,6,1,1,0],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Staffordshire"],"since":"0.3.4"},
  {"id":"may-day-gb","name":"May Day","date":["fixed",5,1,5,1],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["England"],"since":"0.3.4"},
  {"id":"notting-hill-carnival-gb","name":"Notting Hill Carnival","date":["weekdayOnOrAfter",8,24,0,2,0],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["London"],"since":"0.3.4"},
  {"id":"obby-oss-gb","name":"'Obby 'Oss","date":["fixedMoved",5,1,0,1,1],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Cornwall"],"since":"0.3.4"},
  {"id":"pancake-day-gb","name":"Pancake Day","date":["westernEaster",-47,1],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.4"},
  {"id":"stir-up-sunday-gb","name":"Stir-up Sunday","date":["weekdayOnOrAfter",11,20,0,1,0],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["nationwide"],"since":"0.3.4"},
  {"id":"up-helly-aa-gb","name":"Up Helly Aa","date":["nthWeekday",1,2,-1,1],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Scotland"],"since":"0.3.4"},
  {"id":"wassail-gb","name":"Wassailing","date":["fixed",1,17,1,17],"cultures":["uk"],"parts":{"lead":{"days":0},"day":{"phases":["dusk","night"]},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Somerset","Devon"],"since":"0.3.4"},
];
